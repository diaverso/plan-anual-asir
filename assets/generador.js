/* Generadores de ejercicios de cálculo por semana. Nivel: 0 fácil, 1 medio, 2 difícil.
   Cada uno devuelve { q, s, e } y, si es de elegir, opciones. num: admite 1 % de error. */
const CALCULO = (() => {
    const { texto, red, difusion, mascara, tamano, hosts, prefijoPara, azar, elegir, ipPrivada, numero } = Redes;
    const num = (q, v, e) => ({ q, s: String(+v.toFixed(3)), e, num: true });
    const t = (q, s, e, opciones) => ({ q, s: String(s), e, opciones });
    const cidr = (n, p) => texto(n) + '/' + p;
    const bin = (n, w) => n.toString(2).padStart(w, '0');
    const hex = (n, w = 2) => n.toString(16).toUpperCase().padStart(w, '0');
    const mac = primero => [primero, ...Array.from({ length: 5 }, () => azar(0, 255))].map(o => hex(o)).join(':');
    const rango = n => [[24, 30], [20, 30], [9, 23]][n];
    const dirAzar = n => { const p = azar(...rango(n)); return [ipPrivada(), p]; };
    const cubre = (a, b) => { let p = 32; while (red(a, p) !== red(b, p)) p--; return [red(a, p), p]; };
    const clase = o => o < 128 ? ['A', 8] : o < 192 ? ['B', 16] : ['C', 24];
    const publica = () => `${elegir([azar(11, 126), azar(128, 171), azar(193, 223)])}.${azar(0, 255)}.${azar(0, 255)}.${azar(1, 254)}`;

    return {
        5: n => {
            if (n === 0) { const f = elegir([10, 20, 50, 100, 200, 500, 1000]);
                return num(`Periodo, en milisegundos, de una señal de ${f} Hz`, 1000 / f, `T = 1/f = 1/${f} s; × 1000 para pasar a ms.`); }
            if (n === 1) { const f = elegir([2, 4, 5, 10, 20, 25, 50]);
                return num(`Periodo, en microsegundos, de una señal de ${f} kHz`, 1000 / f, `T = 1/${f * 1000} s; × 1 000 000 para pasar a µs.`); }
            const b = azar(2, 20) * 100;
            if (azar(0, 1)) { const m = elegir([2, 4, 8, 16]);
                return num(`Nyquist: capacidad máxima en bit/s con B = ${b} Hz y ${m} niveles, sin ruido`, 2 * b * Math.log2(m), `C = 2·B·log₂(M) = 2 · ${b} · ${Math.log2(m)}.`); }
            const db = elegir([10, 20, 30]);
            return num(`Shannon: capacidad en bit/s con B = ${b} Hz y relación señal/ruido de ${db} dB`, b * Math.log2(1 + 10 ** (db / 10)), `S/N = 10^(${db}/10) = ${10 ** (db / 10)}; C = B·log₂(1 + S/N).`);
        },
        9: n => {
            if (n === 0) { const tipo = elegir(['unidifusión', 'multidifusión', 'difusión']);
                const d = tipo === 'difusión' ? 'FF:FF:FF:FF:FF:FF' : mac(tipo === 'multidifusión' ? 0x01 : elegir([0x00, 0x08, 0x3C]));
                return t(`¿De qué tipo es la dirección MAC de destino ${d}?`, tipo, 'Todo FF es difusión; si el bit menos significativo del primer octeto es 1, multidifusión; si es 0, unidifusión.', ['unidifusión', 'multidifusión', 'difusión']); }
            if (n === 1) { const d = mac(elegir([0x00, 0x08, 0x3C, 0xA4]));
                return t(`Escribe el OUI (parte del fabricante) de ${d}`, d.slice(0, 8), 'El OUI son los tres primeros octetos.'); }
            const datos = azar(1, 1500);
            return num(`Tamaño en bytes de la trama Ethernet II (sin preámbulo ni etiqueta 802.1Q) que lleva ${datos} bytes de datos`, Math.max(datos, 46) + 18, `6 + 6 + 2 de cabecera + ${Math.max(datos, 46)} de datos (mínimo 46) + 4 de FCS.`);
        },
        10: n => {
            const v = elegir(n === 0 ? [10, 100] : [10, 100, 1000]);
            const bytes = n === 0 ? elegir([125, 250, 500, 1000, 1250]) : n === 1 ? azar(64, 1518) : azar(2, 200) * 1500;
            return num(`Tiempo de transmisión, en microsegundos, de ${bytes} bytes a ${v} Mbit/s (solo transmisión)`, bytes * 8 / v, `t = ${bytes} × 8 bits / ${v} Mbit/s; bits entre Mbit/s da µs.`);
        },
        11: n => {
            const puertos = [1, 2, 3, 4, 5, 6].sort(() => Math.random() - 0.5);
            const equipos = ['A', 'B', 'C', 'D'].slice(0, n + 2);
            const tabla = equipos.map((e, i) => [e, puertos[i]]);
            if (n === 2) tabla[1][1] = tabla[0][1];   // dos equipos tras el mismo puerto
            const origen = tabla[0];
            const destino = elegir([...tabla.slice(1), ['Z', null], ['difusión', null]]);
            const s = destino[1] === null ? 'inunda' : destino[1] === origen[1] ? 'descarta' : 'puerto ' + destino[1];
            return t(`Tabla CAM: ${tabla.map(x => `${x[0]} en puerto ${x[1]}`).join(', ')}. Llega de ${origen[0]}, por el puerto ${origen[1]}, una trama para ${destino[0]}. ¿Qué hace el switch?`,
                s, 'Destino desconocido o difusión: inunda. Mismo puerto de entrada: descarta (filtra). Si no, reenvía solo por su puerto.',
                [...new Set(['inunda', 'descarta', ...tabla.map(x => 'puerto ' + x[1])])]);
        },
        13: n => {
            const [min, max, w] = [[0, 31, 8], [32, 255, 8], [256, 65535, 16]][n];
            const v = azar(min, max);
            return elegir([
                () => t(`Pasa ${v} a binario`, bin(v, w), `Pesos de ${w} bits.`),
                () => t(`Pasa ${bin(v, w)} (binario) a decimal`, v, 'Suma los pesos de los unos.'),
                () => t(`Pasa ${v} a hexadecimal`, hex(v, w / 4), 'Grupos de 4 bits.'),
                () => t(`Pasa ${hex(v, w / 4)} (hexadecimal) a decimal`, v, 'Cada cifra vale 16 veces la de su derecha.')])();
        },
        14: n => {
            if (n === 0) { const o = azar(1, 223) === 127 ? 126 : azar(1, 126); const o1 = elegir([o, azar(128, 191), azar(192, 223)]);
                return t(`Clase de ${o1}.${azar(0, 255)}.${azar(0, 255)}.${azar(1, 254)}`, clase(o1)[0], 'A 1-126, B 128-191, C 192-223.', ['A', 'B', 'C']); }
            if (n === 1) { const priv = azar(0, 1); const ip = priv ? texto(ipPrivada()) : publica();
                const esPriv = /^10\.|^192\.168\.|^172\.(1[6-9]|2\d|3[01])\./.test(ip);
                return t(`¿Es privada o pública ${ip}?`, esPriv ? 'privada' : 'pública', 'Privadas: 10/8, 172.16/12 y 192.168/16.', ['privada', 'pública']); }
            const ip = numero(publica()), p = clase(ip >>> 24)[1];
            return t(`Dirección de difusión con clases de ${texto(ip)}`, texto(difusion(ip, p)), `Clase ${clase(ip >>> 24)[0]}: /${p}.`);
        },
        15: n => {
            const [ip, p] = dirAzar(n);
            return elegir([
                () => t(`Dirección de red de ${cidr(ip, p)}`, texto(red(ip, p)), `Máscara ${texto(mascara(p))}.`),
                () => t(`Difusión de ${cidr(ip, p)}`, texto(difusion(ip, p)), `El bloque tiene ${tamano(p)} direcciones.`),
                () => t(`Máscara en decimal de /${p}`, texto(mascara(p)), `${p} unos seguidos.`),
                () => num(`Hosts útiles de una red /${p}`, hosts(p), `2^${32 - p} − 2.`)])();
        },
        16: n => {
            const base = [24, 24, 16][n];
            const origen = red(ipPrivada(), base);
            if (n === 0) { const k = azar(1, 5); return num(`Subredes que salen al tomar ${k} bits prestados de un /${base}`, 2 ** k, `2^${k}.`); }
            const k = azar(2, n === 1 ? 4 : 7), cuantas = azar(2 ** (k - 1) + 1, 2 ** k);
            if (n === 1) return t(`FLSM: necesitas ${cuantas} subredes de ${cidr(origen, base)}. ¿Qué prefijo usas? (/número)`, '/' + (base + k), `2^${k} = ${2 ** k} ≥ ${cuantas}.`);
            const i = azar(2, 2 ** k);
            return t(`Divides ${cidr(origen, base)} en ${2 ** k} subredes iguales. Dirección de red de la subred número ${i} (la primera es la 1)`,
                texto(origen + (i - 1) * tamano(base + k)), `/${base + k}: salto de ${tamano(base + k)} direcciones.`);
        },
        17: n => {
            if (n === 0) { const h = azar(2, 200), p = prefijoPara(h);
                return t(`VLSM: prefijo más largo para ${h} equipos (/número)`, '/' + p, `/${p} da ${hosts(p)} hosts.`); }
            const origen = red(ipPrivada(), n === 1 ? 24 : 22);
            const eq = n === 1 ? [azar(60, 120), azar(20, 50)] : [azar(200, 500), azar(100, 120), azar(30, 60), azar(10, 25)];
            const ps = eq.map(prefijoPara);
            const usado = ps.slice(0, -1).reduce((a, p) => a + tamano(p), 0);
            return t(`Asignas con VLSM, de mayor a menor, desde ${texto(origen)}: redes de ${eq.join(', ')} equipos. Red/prefijo de la de ${eq.at(-1)} equipos`,
                cidr(origen + usado, ps.at(-1)), `Prefijos: ${ps.map(p => '/' + p).join(', ')}. Las anteriores ocupan ${usado} direcciones.`);
        },
        18: n => {
            if (n < 2) { const p = azar(...[[24, 29], [17, 23]][n]), ip = ipPrivada();
                return t(`Bloque CIDR al que pertenece ${cidr(ip, p)} (red/prefijo)`, cidr(red(ip, p), p), `Acaba en ${texto(difusion(ip, p))}.`); }
            const k = azar(2, 4), c = 2 ** k, ini = numero(`172.${azar(16, 31)}.${c * azar(0, 256 / c - 1)}.0`);
            return t(`Ruta resumen de ${texto(ini)}/24 a ${texto(ini + (c - 1) * 256)}/24 (red/prefijo)`, cidr(ini, 24 - k), `${c} redes alineadas: ${k} bits menos.`);
        },
        19: n => {
            if (n < 2) { const h = n === 0 ? azar(255, 1000) : azar(1001, 8000), p = prefijoPara(h);
                return t(`Superred: prefijo más largo para ${h} equipos en una LAN (/número)`, '/' + p, `/${p} da ${hosts(p)} hosts.`); }
            const x = azar(0, 240), y = x + azar(1, 14), a = numero(`192.168.${x}.0`), b = numero(`192.168.${y}.0`);
            const [r, p] = cubre(a, b + 255);
            return t(`Bloque más pequeño que contiene ${texto(a)}/24 y ${texto(b)}/24 (red/prefijo)`, cidr(r, p), `Va de ${texto(r)} a ${texto(difusion(r, p))}.`);
        },
        20: n => {
            if (n < 2) { const ip = numero(n === 0 ? publica() : texto(ipPrivada())), p = clase(ip >>> 24)[1];
                return t(`Red con clases (classful) de ${texto(ip)}`, texto(red(ip, p)), `Clase ${clase(ip >>> 24)[0]}: /${p}.`); }
            const a = azar(0, 254), b = azar(0, 255);
            const rutas = [['A', '10.0.0.0', 8], ['B', `10.${a}.0.0`, 16], ['C', `10.${a}.${b}.0`, 24]];
            const g = elegir(rutas), otro = v => (v + azar(1, 200)) % 255;
            const d = g[0] === 'C' ? `10.${a}.${b}.7` : g[0] === 'B' ? `10.${a}.${otro(b)}.7` : `10.${otro(a)}.${b}.7`;
            return t(`Rutas: ${rutas.map(r => `${r[1]}/${r[2]} → ${r[0]}`).join(', ')}. ¿Por qué salida va ${d}?`, g[0], `Gana ${g[1]}/${g[2]}, la coincidencia más larga.`, ['A', 'B', 'C']);
        }
    };
})();
