/*
 * Seguimiento de progreso del Plan Anual ASIR.
 *
 * Guarda en localStorage el resultado de cada quiz y de cada hoja de
 * ejercicios, y mantiene el resumen que lee `web_interactiva/index.html`.
 *
 * Dos claves:
 *
 *   parProgress          resumen que consume el panel del Centro de Aprendizaje
 *                        { exercisesDone, correctAnswers, totalAnswers,
 *                          timeSpent (min), currentWeek }
 *
 *   parProgresoDetalle   resultado por actividad, indexado por su ruta:
 *                        { "Mes_01/Semana_01/Dia_03/teoria": { correctas,
 *                          total, minutos, semana, fecha } }
 *
 * El resumen se recalcula siempre a partir del detalle. Así, repetir un quiz
 * SUSTITUYE su resultado anterior en lugar de sumarse, y las cifras nunca se
 * inflan por volver a hacer la misma actividad.
 */

const PARProgreso = (function () {

    const CLAVE_RESUMEN = 'parProgress';
    // Topes para no llenar localStorage ni abrumar en el repaso
    const MAX_FALLOS = 20;
    const MAX_REPASO = 8;
    const CLAVE_DETALLE = 'parProgresoDetalle';

    // Tope por actividad: si se deja la pestaña abierta toda la noche, no
    // queremos contabilizar 9 horas de estudio.
    const MAX_MINUTOS_ACTIVIDAD = 180;

    const cargadaEn = Date.now();

    function leer(clave, porDefecto) {
        try {
            return JSON.parse(localStorage.getItem(clave)) || porDefecto;
        } catch (e) {
            return porDefecto;
        }
    }

    function escribir(clave, valor) {
        try {
            localStorage.setItem(clave, JSON.stringify(valor));
        } catch (e) {
            // localStorage puede fallar en modo privado o con file:// restringido.
            // El progreso es accesorio: la página debe seguir funcionando.
            console.warn('No se pudo guardar el progreso:', e.message);
        }
    }

    // Identificador estable de la actividad a partir de su ruta:
    // .../Mes_01_Fundamentos/Semana_01/Dia_03/teoria.html
    //   → "Mes_01_Fundamentos/Semana_01/Dia_03/teoria"
    function idActividad() {
        const partes = decodeURIComponent(location.pathname).split('/').filter(Boolean);
        const archivo = (partes.pop() || 'pagina').replace(/\.html?$/i, '');
        const relevantes = partes.filter(p => /^(Mes_\d+|Semana_\d+|Dia_\d+)/i.test(p));
        return (relevantes.length ? relevantes.join('/') + '/' : '') + archivo;
    }

    function semanaDeLaRuta() {
        const m = decodeURIComponent(location.pathname).match(/Semana_(\d+)/i);
        return m ? parseInt(m[1], 10) : 1;
    }

    function minutosEnPagina() {
        const min = Math.round((Date.now() - cargadaEn) / 60000);
        return Math.min(Math.max(min, 1), MAX_MINUTOS_ACTIVIDAD);
    }

    // Recalcula el resumen desde cero a partir del detalle completo
    function recalcularResumen(detalle) {
        const resumen = {
            exercisesDone: 0,
            correctAnswers: 0,
            totalAnswers: 0,
            timeSpent: 0,
            currentWeek: 1
        };

        Object.values(detalle).forEach(act => {
            resumen.exercisesDone++;
            resumen.correctAnswers += act.correctas || 0;
            resumen.totalAnswers += act.total || 0;
            resumen.timeSpent += act.minutos || 0;
            resumen.currentWeek = Math.max(resumen.currentWeek, act.semana || 1);
        });

        escribir(CLAVE_RESUMEN, resumen);
        return resumen;
    }

    /**
     * Registra el resultado de la actividad actual.
     * @param {number} correctas  aciertos obtenidos
     * @param {number} total      apartados evaluables
     */
    function registrar(correctas, total, fallos) {
        const detalle = leer(CLAVE_DETALLE, {});
        anotarFallos(fallos);

        detalle[idActividad()] = {
            correctas: correctas,
            total: total,
            minutos: minutosEnPagina(),
            semana: semanaDeLaRuta(),
            fecha: new Date().toISOString(),
            // Preguntas falladas, para que reaparezcan en el repaso del día
            // siguiente. Si se repite la actividad, la lista se sustituye:
            // lo que ya se domina deja de aparecer.
            fallos: Array.isArray(fallos) ? fallos.slice(0, MAX_FALLOS) : []
        };

        escribir(CLAVE_DETALLE, detalle);
        return recalcularResumen(detalle);
    }

    /*
     * Preguntas falladas en actividades ANTERIORES a la actual, de más
     * reciente a más antigua. La página de hoy las muestra al empezar, que es
     * cuando el repaso rinde: recuperar lo que fallaste ayer fija mucho más
     * que releerlo.
     */
    function fallosPendientes(limite) {
        const actual = idActividad();
        const detalle = leer(CLAVE_DETALLE, {});

        return Object.keys(detalle)
            .filter(k => k !== actual)
            .map(k => ({ clave: k, act: detalle[k] }))
            .filter(x => x.act.fallos && x.act.fallos.length)
            .sort((a, b) => (a.act.fecha < b.act.fecha ? 1 : -1))
            .flatMap(x => x.act.fallos.map(f => Object.assign({ origen: x.clave }, f)))
            .slice(0, limite || MAX_REPASO);
    }

    /*
     * Repaso mensual: todas las preguntas falladas de un mes, agrupadas por
     * actividad y ordenadas por semana y dia.
     *
     * A diferencia de `fallosPendientes`, que alimenta el recordatorio corto
     * del principio de cada teoria, esta se usa en el examen mensual: no
     * excluye la actividad actual, no mezcla los fallos en una lista plana y
     * admite un tope mucho mas alto, porque cubre cuatro semanas.
     *
     * `mes` acepta 1, '1' o 'Mes_01'. Devuelve:
     *   [{ clave, semana, dia, archivo, fecha, fallos: [...] }, ...]
     */
    function fallosDelMes(mes, limite) {
        const n = String(mes).match(/\d+/);
        if (!n) return [];
        const prefijo = 'Mes_' + String(parseInt(n[0], 10)).padStart(2, '0');
        const detalle = leer(CLAVE_DETALLE, {});
        let restantes = limite || 40;

        return Object.keys(detalle)
            .filter(k => k.indexOf(prefijo) === 0)
            .filter(k => detalle[k].fallos && detalle[k].fallos.length)
            .map(k => {
                const s = k.match(/Semana_(\d+)/i);
                const d = k.match(/Dia_(\d+)/i);
                return {
                    clave: k,
                    semana: s ? parseInt(s[1], 10) : 0,
                    dia: d ? parseInt(d[1], 10) : 0,
                    archivo: k.split('/').pop(),
                    fecha: detalle[k].fecha || 0,
                    fallos: detalle[k].fallos
                };
            })
            // por semana y dia, para que el repaso siga el orden del temario
            .sort((a, b) => (a.semana - b.semana) || (a.dia - b.dia)
                          || a.archivo.localeCompare(b.archivo))
            .map(a => {
                const cabe = a.fallos.slice(0, Math.max(restantes, 0));
                restantes -= cabe.length;
                return Object.assign({}, a, { fallos: cabe });
            })
            .filter(a => a.fallos.length);
    }

    /* ------------------------------------------------------------ cola de repaso
     * Cada pregunta o tarjeta fallada vuelve a los 1, 7, 21 y 75 días. Si se
     * acierta las cuatro veces queda dominada; si se falla, empieza de nuevo.
     */
    const CLAVE_REPASO = 'parRepaso';
    const INTERVALOS = [1, 7, 21, 75];

    // Fecha local AAAA-MM-DD, con `dias` de margen
    function fechaEn(dias) {
        const h = new Date();
        const d = new Date(h.getFullYear(), h.getMonth(), h.getDate() + dias);
        const dos = n => String(n).padStart(2, '0');
        return d.getFullYear() + '-' + dos(d.getMonth() + 1) + '-' + dos(d.getDate());
    }

    // El enlace a la teoría es relativo a la página donde se falló; la página
    // de repaso necesita la ruta desde la raíz del curso.
    function enlaceDesdeRaiz(origen, repaso) {
        if (!repaso) return '';
        const u = new URL(repaso, 'http://curso/' + origen + '.html');
        return u.pathname.slice(1) + u.hash;
    }

    function anotar(cola, f, origen, dias) {
        const tipo = f.tipo || 'pregunta';
        const id = tipo + '|' + f.texto;
        const antes = cola[id];
        cola[id] = {
            tipo: tipo,
            texto: f.texto,
            solucion: f.solucion || '',
            porque: f.porque || '',
            tema: f.tema || '',
            titulo: f.titulo || '',
            origen: origen,
            enlace: enlaceDesdeRaiz(origen, f.repaso),
            fallos: (antes ? antes.fallos : 0) + 1,
            nivel: 0,
            dominada: false,
            proxima: fechaEn(dias),
            modificado: new Date().toISOString()
        };
    }

    // Mete en la cola los fallos guardados antes de que existiera
    function sembrar(cola, detalle) {
        Object.keys(detalle).forEach(k => {
            (detalle[k].fallos || []).forEach(f => {
                if (f && f.texto && !cola['pregunta|' + f.texto]) anotar(cola, f, k, 0);
            });
        });
        return cola;
    }

    function leerCola() {
        let cola = leer(CLAVE_REPASO, null);
        if (!cola) {
            cola = sembrar({}, leer(CLAVE_DETALLE, {}));
            escribir(CLAVE_REPASO, cola);
        }
        return cola;
    }

    function anotarFallos(fallos) {
        const cola = leerCola();
        (fallos || []).forEach(f => {
            if (f && f.texto) anotar(cola, f, idActividad(), INTERVALOS[0]);
        });
        escribir(CLAVE_REPASO, cola);
    }

    // Resultado de un repaso. Acertar antes de la fecha no adelanta nada.
    function repasada(id, bien) {
        const cola = leerCola();
        const x = cola[id];
        if (!x) return;
        if (bien) {
            if (x.dominada || x.proxima > fechaEn(0)) return;
            x.nivel++;
            x.dominada = x.nivel >= INTERVALOS.length;
            if (!x.dominada) x.proxima = fechaEn(INTERVALOS[x.nivel]);
        } else {
            x.fallos++;
            x.nivel = 0;
            x.dominada = false;
            x.proxima = fechaEn(INTERVALOS[0]);
        }
        x.modificado = new Date().toISOString();
        escribir(CLAVE_REPASO, cola);
    }

    function colaRepaso() {
        const cola = leerCola();
        return Object.keys(cola).map(id => Object.assign({ id: id }, cola[id]));
    }

    // Lo que toca hoy (o está atrasado), lo más antiguo primero
    function pendientesHoy() {
        const hoy = fechaEn(0);
        return colaRepaso()
            .filter(x => !x.dominada && x.proxima <= hoy)
            .sort((a, b) => a.proxima.localeCompare(b.proxima) || b.fallos - a.fallos);
    }

    function detalle() {
        return leer(CLAVE_DETALLE, {});
    }

    function resumen() {
        return leer(CLAVE_RESUMEN, {
            exercisesDone: 0,
            correctAnswers: 0,
            totalAnswers: 0,
            timeSpent: 0,
            currentWeek: 1
        });
    }

    /* ------------------------------------------------------- copia de seguridad
     * El progreso vive en localStorage, que es de este navegador y de este
     * equipo: se pierde al limpiar los datos de navegación y no viaja al móvil.
     * Estas dos funciones permiten sacarlo a un fichero y volver a meterlo.
     */
    const FORMATO = 'par-asir-progreso';
    const VERSION_COPIA = 1;

    function exportar() {
        return JSON.stringify({
            formato: FORMATO,
            version: VERSION_COPIA,
            fecha: new Date().toISOString(),
            detalle: leer(CLAVE_DETALLE, {}),
            repaso: leerCola()
        }, null, 2);
    }

    // Lee la copia sin aplicarla, para poder avisar antes de tocar nada
    function analizarCopia(texto) {
        let datos;
        try {
            datos = JSON.parse(texto);
        } catch (e) {
            return { ok: false, error: 'El archivo no es un JSON válido.' };
        }
        if (!datos || datos.formato !== FORMATO || typeof datos.detalle !== 'object' || !datos.detalle) {
            return { ok: false, error: 'Este archivo no es una copia de progreso de este curso.' };
        }
        if (datos.version > VERSION_COPIA) {
            return { ok: false, error: 'La copia se hizo con una versión más nueva del curso.' };
        }

        const propias = leer(CLAVE_DETALLE, {});
        const claves = Object.keys(datos.detalle);
        return {
            ok: true,
            fecha: datos.fecha,
            actividades: claves.length,
            nuevas: claves.filter(k => !propias[k]).length,
            existentes: Object.keys(propias).length
        };
    }

    /*
     * Se FUNDE con lo que ya hay, quedándose con el resultado más reciente de
     * cada actividad. Así nunca se pierde trabajo: importar la copia del
     * portátil en el móvil suma en lugar de sustituir.
     */
    function importar(texto) {
        const info = analizarCopia(texto);
        if (!info.ok) return info;

        const copia = JSON.parse(texto);
        const entrante = copia.detalle;
        const detalle = leer(CLAVE_DETALLE, {});
        let nuevas = 0, actualizadas = 0;

        Object.keys(entrante).forEach(k => {
            const act = entrante[k];
            if (!act || typeof act.total !== 'number') return;   // línea corrupta: se salta
            if (!detalle[k]) {
                detalle[k] = act; nuevas++;
            } else if ((act.fecha || '') > (detalle[k].fecha || '')) {
                detalle[k] = act; actualizadas++;
            }
        });

        escribir(CLAVE_DETALLE, detalle);
        recalcularResumen(detalle);

        // La cola de repaso se funde igual: gana lo modificado más tarde
        const cola = leerCola();
        Object.keys(copia.repaso || {}).forEach(id => {
            const x = copia.repaso[id];
            if (!x || !x.texto) return;
            if (!cola[id] || (x.modificado || '') > (cola[id].modificado || '')) cola[id] = x;
        });
        escribir(CLAVE_REPASO, sembrar(cola, entrante));
        return { ok: true, nuevas: nuevas, actualizadas: actualizadas };
    }

    function reiniciar() {
        try {
            localStorage.removeItem(CLAVE_DETALLE);
            localStorage.removeItem(CLAVE_RESUMEN);
            localStorage.removeItem(CLAVE_REPASO);
        } catch (e) {
            console.warn('No se pudo borrar el progreso:', e.message);
        }
    }

    return {
        registrar: registrar,
        fallosPendientes: fallosPendientes,
        fallosDelMes: fallosDelMes,
        anotarFallos: anotarFallos,
        repasada: repasada,
        colaRepaso: colaRepaso,
        pendientesHoy: pendientesHoy,
        exportar: exportar,
        analizarCopia: analizarCopia,
        importar: importar,
        detalle: detalle,
        resumen: resumen,
        reiniciar: reiniciar
    };

})();
