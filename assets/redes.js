/* Cálculo de redes IPv4 compartido por las herramientas de web_interactiva/. */
const Redes = (() => {
    const texto = n => [24, 16, 8, 0].map(d => (n >>> d) & 255).join('.');
    const numero = s => {
        const p = String(s).trim().split('.');
        if (p.length !== 4 || p.some(o => !/^\d{1,3}$/.test(o) || +o > 255)) return null;
        return p.reduce((a, o) => a * 256 + +o, 0);
    };
    const mascara = p => p === 0 ? 0 : (0xFFFFFFFF << (32 - p)) >>> 0;
    const red = (ip, p) => (ip & mascara(p)) >>> 0;
    const tamano = p => 2 ** (32 - p);
    const difusion = (ip, p) => red(ip, p) + tamano(p) - 1;
    const hosts = p => tamano(p) - 2;
    const prefijoPara = equipos => {
        let h = 2;
        while (2 ** h - 2 < equipos) h++;
        return 32 - h;
    };
    const azar = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
    const elegir = lista => lista[azar(0, lista.length - 1)];
    const ipPrivada = () => numero(elegir([
        `10.${azar(0, 255)}.${azar(0, 255)}.${azar(1, 254)}`,
        `172.${azar(16, 31)}.${azar(0, 255)}.${azar(1, 254)}`,
        `192.168.${azar(0, 255)}.${azar(1, 254)}`]));
    /* Acepta "a.b.c.d/p" y lo devuelve sin espacios ni ceros a la izquierda. */
    const normalizar = s => {
        const [ip, p, sobra] = String(s).replace(/\s+/g, '').split('/');
        const n = numero(ip);
        if (n === null || sobra !== undefined) return String(s).trim();
        return p === undefined ? texto(n) : (/^\d+$/.test(p) ? texto(n) + '/' + +p : String(s).trim());
    };
    /* Empresa inventada para dar contexto a los enunciados. */
    const empresa = () => {
        const tipo = elegir(['la academia', 'la clínica', 'el hotel', 'la fábrica', 'el ayuntamiento', 'el estudio', 'la bodega', 'el museo', 'la cooperativa']);
        const nombre = elegir(['Alborada', 'Cierzo', 'La Encina', 'Mirasol', 'Océano', 'Peñalta', 'Ribera', 'Trébol', 'Zarza', 'Faro']);
        const zonas = ['Ventas', 'Soporte', 'Dirección', 'Almacén', 'Aulas', 'Laboratorio', 'Recepción', 'Wi-Fi invitados', 'Cámaras', 'Telefonía', 'Contabilidad', 'Taller', 'Impresoras', 'Servidores'].sort(() => Math.random() - 0.5);
        return { nombre: `${tipo} ${nombre}`, zonas };
    };
    /* Barra proporcional: cómo se reparte un bloque. bloques = [{ip, p, nombre}] */
    const mapa = (base, pb, bloques) => {
        const colores = ['#2563eb', '#0d9488', '#7c3aed', '#c2410c', '#b91c1c', '#4d7c0f', '#0369a1', '#a21caf'];
        const orden = [...bloques].sort((a, b) => a.ip - b.ip);
        let pos = base, html = '';
        const trozo = (tam, color, titulo) => `<span title="${titulo}" style="flex:${tam} 0 0;min-width:3px;background:${color};color:#fff;overflow:hidden;white-space:nowrap;font-size:.75rem;padding:6px 0;text-align:center">${tam / tamano(pb) > .08 ? titulo : '&nbsp;'}</span>`;
        orden.forEach((b, i) => {
            if (b.ip > pos) html += trozo(b.ip - pos, '#64748b', 'libre');
            html += trozo(tamano(b.p), colores[i % colores.length], `${b.nombre} /${b.p}`);
            pos = b.ip + tamano(b.p);
        });
        if (pos < base + tamano(pb)) html += trozo(base + tamano(pb) - pos, '#64748b', 'libre');
        return `<div style="display:flex;gap:2px;border-radius:6px;overflow:hidden;margin:12px 0" role="img" aria-label="Reparto del bloque ${texto(base)}/${pb}">${html}</div>`;
    };
    return { empresa, mapa, texto, numero, mascara, red, tamano, difusion, hosts, prefijoPara, azar, elegir, ipPrivada, normalizar };
})();

/* Marca un campo como correcto o no y devuelve si lo era. */
function marcar(campo, esperado) {
    const ok = Redes.normalizar(campo.value) === String(esperado);
    campo.classList.toggle('bien', ok);
    campo.classList.toggle('mal', !ok);
    return ok;
}
