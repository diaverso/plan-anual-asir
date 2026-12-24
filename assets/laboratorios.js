/* Generador procedural de laboratorios de Packet Tracer.
   No hay laboratorios escritos: cada red (empresa, sedes, departamentos, Wi-Fi, enlaces, módulos,
   direcciones, encaminamiento, ACL y avería) sale de una semilla. La misma semilla repite el mismo laboratorio.
   Los módulos y puertos usados se han probado en Packet Tracer 9. */
const LABS = (() => {
    const { texto, numero, mascara, tamano, prefijoPara } = Redes;
    const ip = texto;
    const conM = (n, p) => `${ip(n)} ${ip(mascara(p))}`;
    const wild = p => ip((~mascara(p)) >>> 0);

    const NEGOCIOS = [
        ['Academia', ['Aulas', 'Profesorado', 'Secretaria', 'Biblioteca', 'Invitados'], ['Central', 'Norte', 'Sur', 'Puerto']],
        ['Clinica', ['Consultas', 'Recepcion', 'Laboratorio', 'Radiologia', 'Pacientes'], ['Hospital', 'Ambulatorio', 'Urgencias', 'Analisis']],
        ['Hotel', ['Recepcion', 'Huespedes', 'Cocina', 'Eventos', 'Direccion'], ['Playa', 'Centro', 'Aeropuerto', 'Montana']],
        ['Fabrica', ['Produccion', 'Oficinas', 'Calidad', 'Muelle', 'Visitas'], ['Planta', 'Almacen', 'Logistica', 'Tienda']],
        ['Ayuntamiento', ['Registro', 'Urbanismo', 'Policia', 'Plenos', 'Ciudadanos'], ['Plaza', 'Polideportivo', 'Archivo', 'Museo']],
        ['Estudio', ['Diseno', 'Animacion', 'Audio', 'Gestion', 'Clientes'], ['Loft', 'Plato', 'Granja', 'Atico']]
    ];

    function azarCon(semilla) {
        let a = semilla >>> 0;
        const r = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
        return {
            n: (min, max) => min + Math.floor(r() * (max - min + 1)),
            de: l => l[Math.floor(r() * l.length)],
            si: p => r() < p,
            baraja: l => { const c = [...l]; for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1));[c[i], c[j]] = [c[j], c[i]]; } return c; }
        };
    }

    function crear({ semilla, nivel, wifi, vlan, wan, modulos, internet, dhcp, acl, averia, ruta }) {
        const R = azarCon(semilla);
        const [tipo, deps, lugares] = R.de(NEGOCIOS);
        const nombreSedes = R.baraja(lugares);
        const nSedes = [1, 2, R.n(3, 4)][nivel];
        const forma = nSedes < 3 || !wan ? 'cadena' : R.de(['cadena', 'estrella']);
        const L = { devices: [], links: [], modules: [], pruebas: [], filas: [], notas: [], wifi: [] };
        const dev = (n, m, x, y) => { const d = { n, m, x, y }; L.devices.push(d); return d; };
        const cab = (a, pa, b, pb, t = 'straight') => L.links.push([a, pa, b, pb, t]);

        /* ---------- sedes y routers ---------- */
        const sedes = Array.from({ length: nSedes }, (_, i) => {
            const x = 200 + i * 340, r = 'R' + (i + 1);
            dev(r, '2911', x, 190);
            return { i, r, x, nombre: nombreSedes[i], ranura: 0, gi: i === 0 && internet ? ['GigabitEthernet0/1'] : ['GigabitEthernet0/1', 'GigabitEthernet0/2'], serie: [], ifs: [], lin: [], usuarios: [], padre: i === 0 ? -1 : forma === 'cadena' ? i - 1 : 0 };
        });
        const modulo = (s, m) => { const n = s.ranura++; L.modules.push({ device: s.r, slot: `0/${n}`, module: m }); return n; };

        /* ---------- enlaces entre sedes ---------- */
        const enlaces = [];
        const redundante = nivel === 2 && nSedes > 2 && R.si(.7);
        const pares = sedes.slice(1).map(s => [sedes[s.padre], s]);
        if (redundante) pares.push(forma === 'cadena' ? [sedes[0], sedes[nSedes - 1]] : [sedes[1], sedes[2]]);
        const puertoWan = (s, t) => {
            if (t === 'cobre') return s.gi.shift();
            if (t === 'serie') {
                if (!s.serie.length) { if (s.ranura > 2) return null; const n = modulo(s, 'HWIC-2T'); s.serie = [`Serial0/${n}/0`, `Serial0/${n}/1`]; }
                return s.serie.shift();
            }
            if (s.ranura > 2) return null;
            const n = modulo(s, 'HWIC-1GE-SFP');
            L.modules.push({ device: s.r, slot: `0/${n}/0`, module: 'GLC-LH-SMD' });
            return `GigabitEthernet0/${n}/0`;
        };
        pares.forEach(([a, b]) => {
            const quiero = R.baraja(wan ? ['serie', 'fibra', 'serie', 'cobre'] : ['cobre']);
            if (wan) quiero.push('fibra');
            const t = quiero.find(t => t !== 'cobre' || (a.gi.length && b.gi.length));
            if (!t) return;
            const pa = puertoWan(a, t), pb = puertoWan(b, t);
            if (!pa || !pb) return;
            cab(a.r, pa, b.r, pb, { cobre: 'cross', serie: 'serial', fibra: 'fiber' }[t]);
            enlaces.push({ a, b, pa, pb, t, ppp: t === 'serie' && nivel === 2 && R.si(.6) });
        });
        const dinamico = enlaces.length > sedes.length - 1;
        const via = ruta && ruta !== 'azar' ? (dinamico && ruta === 'static' ? 'ospf' : ruta) : dinamico ? R.de(['rip', 'ospf']) : R.de(nSedes === 1 ? ['static'] : ['static', 'rip', 'ospf']);

        /* ---------- departamentos ---------- */
        const libres = R.baraja(deps);
        let letra = 0;
        sedes.forEach(s => {
            const cuantos = vlan ? [2, R.n(2, 3), R.n(2, 3)][nivel] : 1;
            for (let k = 0; k < cuantos; k++) {
                const nombre = libres[letra++ % libres.length];
                s.usuarios.push({ sede: s, nombre, vlan: 10 * (k + 1), hosts: R.de([R.n(5, 12), R.n(14, 28), R.n(30, 55), R.n(60, 110)]), acceso: wifi && R.si(.5) ? 'wifi' : 'cable' });
            }
        });
        const todos = () => sedes.flatMap(s => s.usuarios);
        if (wifi && !todos().some(d => d.acceso === 'wifi')) R.de(todos()).acceso = 'wifi';
        /* departamentos especiales que cuelgan del propio router gracias a un módulo */
        if (modulos && nivel > 0) {
            const hueco = R.baraja(sedes).filter(s => s.ranura < 4);
            if (hueco[0]) hueco[0].usuarios.push({ sede: hueco[0], nombre: 'Conserjeria', hosts: R.n(2, 5), acceso: 'hwic', vlan: 90 });
            const h2 = wifi ? hueco.find(s => s.ranura < (s === hueco[0] ? 3 : 4)) : null;
            if (h2) h2.usuarios.push({ sede: h2, nombre: 'SalaJuntas', hosts: R.n(4, 14), acceso: 'radio' });
        }
        const central = sedes[0];
        const srv = { sede: central, nombre: 'Servidores', vlan: 99, hosts: R.n(3, 10), acceso: 'servidor' };
        central.usuarios.push(srv);

        /* ---------- VLSM ---------- */
        const base = numero(R.de([`10.${R.n(1, 250)}.0.0`, `172.${R.n(16, 31)}.0.0`]));
        let libre = base;
        [...todos()].sort((a, b) => b.hosts - a.hosts).forEach(d => { d.p = prefijoPara(d.hosts + 1); d.red = libre; libre += tamano(d.p); d.gw = d.red + 1; });
        libre = Math.ceil(libre / 256) * 256;
        enlaces.forEach(e => { e.red = libre; e.ipa = libre + 1; e.ipb = libre + 2; libre += 4; });
        const pub = numero(`${R.de([200, 201, 203])}.${R.n(1, 250)}.${R.n(1, 250)}.0`);
        const inet = numero(`198.${R.n(18, 100)}.${R.n(1, 250)}.0`);
        const ipSrv = srv.red + tamano(srv.p) - 2, ipWeb = inet + 10;
        const dominio = `${tipo.toLowerCase()}.lab`;

        /* ---------- LAN de cada sede ---------- */
        const hosts = [];
        sedes.forEach(s => {
            const enSwitch = s.usuarios.filter(d => d.acceso === 'cable' || d.acceso === 'wifi' || d.acceso === 'servidor');
            const trunk = enSwitch.length > 1;
            const sw = 'SW' + (s.i + 1);
            dev(sw, '2960-24TT', s.x, 320);
            cab(s.r, 'GigabitEthernet0/0', sw, 'GigabitEthernet0/1');
            const swl = [];
            let puerto = 1, columna = 0;
            const host = (d, n, extra) => { const h = { n, d, ...extra }; hosts.push(h); (d.equipos = d.equipos || []).push(h); return h; };
            enSwitch.forEach(d => {
                d.iface = trunk ? `GigabitEthernet0/0.${d.vlan}` : 'GigabitEthernet0/0';
                if (trunk) swl.push(`vlan ${d.vlan}`, ` name ${d.nombre}`);
                const acceso = n => { if (trunk) swl.push(`interface FastEthernet0/${n}`, ' switchport mode access', ` switchport access vlan ${d.vlan}`, ' spanning-tree portfast'); };
                const cx = s.x - 120 + columna++ * 85;
                if (d.acceso === 'servidor') {
                    const n = 'SRV' + (s.i + 1); dev(n, 'Server-PT', cx, 450); cab(sw, `FastEthernet0/${puerto}`, n, 'FastEthernet0'); acceso(puerto++);
                    host(d, n, { fijo: ipSrv });
                } else if (d.acceso === 'cable') {
                    for (let k = 1; k <= 2; k++) { const n = `PC-${s.i + 1}${d.nombre.slice(0, 3)}${k}`; dev(n, 'PC-PT', cx + (k - 1) * 30, 420 + k * 55); cab(sw, `FastEthernet0/${puerto}`, n, 'FastEthernet0'); acceso(puerto++); host(d, n, {}); }
                } else {
                    const ap = `AP-${s.i + 1}${d.nombre.slice(0, 3)}`; dev(ap, 'AccessPoint-PT', cx, 430); cab(sw, `FastEthernet0/${puerto}`, ap, 'Port 0'); acceso(puerto++);
                    d.ssid = `${d.nombre}-${s.nombre}`; d.clave = `${d.nombre.slice(0, 4)}${R.n(1000, 9999)}`;
                    L.wifi.push({ ap, ssid: d.ssid, clave: d.clave });
                    for (let k = 1; k <= 2; k++) { const n = `LT-${s.i + 1}${d.nombre.slice(0, 3)}${k}`; dev(n, 'Laptop-PT', cx + (k - 1) * 40, 490 + k * 50); L.modules.push({ device: n, slot: '0', module: R.si(.5) ? 'PT-LAPTOP-NM-1W' : 'Linksys-WPC300N', quitar: true }); host(d, n, { ap }); }
                }
            });
            if (trunk) { swl.push('interface GigabitEthernet0/1', ' switchport mode trunk'); }
            s.sw = { n: sw, lin: swl, trunk };
            /* módulos del router */
            s.usuarios.filter(d => d.acceso === 'hwic').forEach(d => {
                const n = modulo(s, 'HWIC-4ESW');
                d.iface = `Vlan${d.vlan}`;
                for (let k = 1; k <= 2; k++) {
                    const pc = `PC-${s.i + 1}CON${k}`; dev(pc, 'PC-PT', s.x + 90 + k * 40, 150 + k * 50);
                    cab(s.r, `FastEthernet0/${n}/${k - 1}`, pc, 'FastEthernet0');
                    s.lin.push(`interface FastEthernet0/${n}/${k - 1}`, ' switchport mode access', ` switchport access vlan ${d.vlan}`);
                    host(d, pc, {});
                }
            });
            s.usuarios.filter(d => d.acceso === 'radio').forEach(d => {
                const n = modulo(s, 'HWIC-AP-AG-B');
                d.iface = `Dot11Radio0/${n}/0`; d.ssid = `Juntas-${s.nombre}`;
                L.wifi.push({ ap: s.r, ssid: d.ssid, radio: true });
                s.lin.push(`dot11 ssid ${d.ssid}`, ' authentication open', ' guest-mode', ' exit', `interface ${d.iface}`, ` ssid ${d.ssid}`);
                for (let k = 1; k <= 2; k++) { const nl = `LT-${s.i + 1}JUN${k}`; dev(nl, 'Laptop-PT', s.x - 130 + k * 45, 80 + k * 30); L.modules.push({ device: nl, slot: '0', module: 'PT-LAPTOP-NM-1W', quitar: true }); host(d, nl, { ap: s.r }); }
            });
        });

        /* ---------- direcciones de los equipos ---------- */
        const conDhcp = d => dhcp && d !== srv;
        todos().forEach(d => (d.equipos || []).forEach((h, k) => {
            if (conDhcp(d)) h.dhcp = true;
            else { h.ip = h.fijo || d.gw + 1 + k; h.mask = ip(mascara(d.p)); h.gw = d.gw; h.dns = ipSrv; }
        }));
        if (internet) {
            dev('ISP', '2911', central.x, 60); dev('WEB', 'Server-PT', central.x + 190, 40);
            cab(central.r, 'GigabitEthernet0/2', 'ISP', 'GigabitEthernet0/0', 'cross');
            cab('ISP', 'GigabitEthernet0/1', 'WEB', 'FastEthernet0', 'cross');
            hosts.push({ n: 'WEB', ip: ipWeb, mask: '255.255.255.0', gw: inet + 1 });
        }

        /* ---------- política de seguridad ---------- */
        let politica = null;
        const usuarios = todos().filter(d => d !== srv);
        if (acl && usuarios.length > 1) {
            const origen = R.de(usuarios.filter(d => d.acceso === 'wifi').concat(usuarios));
            const destino = R.de(usuarios.filter(d => d !== origen).concat(srv));
            politica = { origen, destino };
        }

        /* ---------- configuración de routers ---------- */
        const vecinos = s => enlaces.flatMap(e => e.a === s ? [{ s: e.b, via: e.ipb, e }] : e.b === s ? [{ s: e.a, via: e.ipa, e }] : []);
        const saltoHacia = (desde, destinos) => {
            const vistos = new Set([desde]);
            const cola = vecinos(desde).map(v => ({ s: v.s, primero: v.via }));
            cola.forEach(c => vistos.add(c.s));
            while (cola.length) {
                const c = cola.shift();
                if (destinos.includes(c.s)) return c.primero;
                vecinos(c.s).forEach(v => { if (!vistos.has(v.s)) { vistos.add(v.s); cola.push({ s: v.s, primero: c.primero }); } });
            }
            return null;
        };
        sedes.forEach(s => {
            const lin = s.lin;
            const natIn = internet && s === central ? [' ip nat inside'] : [];
            if (s.sw.trunk) lin.push('interface GigabitEthernet0/0', ' no shutdown');
            s.usuarios.forEach(d => {
                if (!d.iface) return;
                lin.push(`interface ${d.iface}`);
                if (d.iface.includes('.')) lin.push(` encapsulation dot1Q ${d.vlan}`);
                lin.push(` ip address ${conM(d.gw, d.p)}`, ...natIn);
                if (politica && politica.origen === d) lin.push(' ip access-group 101 in');
                if (!d.iface.includes('.')) lin.push(' no shutdown');
            });
            vecinos(s).forEach(v => {
                const e = v.e, soyA = e.a === s, p = soyA ? e.pa : e.pb;
                lin.push(`interface ${p}`, ` ip address ${conM(soyA ? e.ipa : e.ipb, 30)}`, ...natIn);
                if (e.ppp) lin.push(' encapsulation ppp', ' ppp authentication chap');
                if (e.t === 'serie' && soyA) lin.push(' clock rate 64000');
                lin.push(' no shutdown');
                if (e.ppp) lin.push(`username ${soyA ? e.b.r : e.a.r} password chap123`);
            });
            if (dhcp) s.usuarios.filter(d => conDhcp(d) && d.iface).forEach(d => lin.push(`ip dhcp excluded-address ${ip(d.gw)}`, `ip dhcp pool ${d.nombre}`, ` network ${conM(d.red, d.p)}`, ` default-router ${ip(d.gw)}`, ` dns-server ${ip(ipSrv)}`, ' exit'));
            if (internet && s === central) {
                lin.push('interface GigabitEthernet0/2', ` ip address ${conM(pub + 1, 30)}`, ' ip nat outside', ' no shutdown',
                    `access-list 1 permit ${ip(base)} 0.0.255.255`, 'ip nat inside source list 1 interface GigabitEthernet0/2 overload', `ip route 0.0.0.0 0.0.0.0 ${ip(pub + 2)}`);
            }
            if (politica && politica.origen.sede === s) lin.push(`access-list 101 deny ip ${ip(politica.origen.red)} ${wild(politica.origen.p)} ${ip(politica.destino.red)} ${wild(politica.destino.p)}`, 'access-list 101 permit ip any any');
            if (via === 'static' && nSedes > 1) {
                const conocidas = new Set();
                sedes.filter(o => o !== s).forEach(o => o.usuarios.forEach(d => { const g = saltoHacia(s, [o]); if (g) lin.push(`ip route ${conM(d.red, d.p)} ${ip(g)}`); }));
                enlaces.filter(e => e.a !== s && e.b !== s).forEach(e => { const g = saltoHacia(s, [e.a, e.b]); if (g && !conocidas.has(e.red)) lin.push(`ip route ${conM(e.red, 30)} ${ip(g)}`); conocidas.add(e.red); });
                if (internet && s !== central) lin.push(`ip route 0.0.0.0 0.0.0.0 ${ip(saltoHacia(s, [central]))}`);
            } else if (via === 'rip' && nSedes > 1) {
                lin.push('router rip', ' version 2', ' no auto-summary', ` network ${ip(Redes.red(base, base >>> 24 === 10 ? 8 : 16))}`, ...(internet && s === central ? [' default-information originate'] : []), ' exit');
            } else if (via === 'ospf' && nSedes > 1) {
                lin.push('router ospf 1', ` router-id ${s.i + 1}.${s.i + 1}.${s.i + 1}.${s.i + 1}`,
                    ...s.usuarios.filter(d => d.iface).map(d => ` network ${ip(d.red)} ${wild(d.p)} area 0`),
                    ...enlaces.filter(e => e.a === s || e.b === s).map(e => ` network ${ip(e.red)} 0.0.0.3 area 0`),
                    ...(internet && s === central ? [' default-information originate'] : []), ' exit');
            }
        });
        const config = [];
        sedes.forEach(s => {
            config.push({ n: s.r, sede: s.nombre, lin: s.lin });
            if (s.sw.lin.length) config.push({ n: s.sw.n, sede: s.nombre, lin: s.sw.lin });
        });
        if (internet) config.push({ n: 'ISP', sede: 'Internet', lin: ['interface GigabitEthernet0/0', ` ip address ${conM(pub + 2, 30)}`, ' no shutdown', 'interface GigabitEthernet0/1', ` ip address ${conM(inet + 1, 24)}`, ' no shutdown'] });

        /* ---------- pruebas ---------- */
        const test = (en, cmd, espera) => L.pruebas.push({ en, cmd, espera });
        const bloqueado = (a, b) => politica && ((politica.origen === a && politica.destino === b) || (politica.origen === b && politica.destino === a));
        const primero = d => d.equipos[0];
        const dirDe = d => primero(d).ip ? ip(primero(d).ip) : `(IP actual de ${primero(d).n})`;
        L.wifi.forEach(w => { const h = hosts.find(h => h.ap === w.ap && h.d.ssid === w.ssid); test(h.n, `Conectarse a ${w.ssid}`, 'Enlace inalámbrico y, después, IP.'); });
        if (dhcp) { const d = R.de(usuarios); test(primero(d).n, 'ipconfig /renew', `IP de ${ip(d.red)}/${d.p}, puerta ${ip(d.gw)}.`); }
        R.baraja(usuarios).slice(0, 4).forEach(d => {
            const otro = R.de(usuarios.filter(o => o !== d && !bloqueado(d, o)));
            if (otro) test(primero(d).n, `ping ${dirDe(otro)}`, `Responde ${primero(otro).n} (${otro.nombre}, ${otro.sede.nombre}).`);
        });
        const testigo = R.de(usuarios.filter(d => !bloqueado(d, srv)));
        if (testigo) { test(primero(testigo).n, `ping ${ip(ipSrv)}`, 'Responde el servidor.'); test(primero(testigo).n, `Web Browser: http://intranet.${dominio}`, 'Carga la intranet.'); }
        if (internet && testigo) { test(primero(testigo).n, `ping ${ip(ipWeb)}`, 'Responde el servidor de Internet.'); test(central.r, 'show ip nat translations', `Direcciones privadas traducidas a ${ip(pub + 1)}.`); }
        if (politica) test(primero(politica.origen).n, `ping ${dirDe(politica.destino)}`, 'Destination host unreachable: la política lo prohíbe.');
        if (nSedes > 1) test(central.r, 'show ip route', `Las redes remotas con ${{ static: 'S', rip: 'R', ospf: 'O' }[via]}.`);
        if (redundante && enlaces.length > nSedes - 1) test(central.r, 'Apaga un enlace WAN (shutdown) y repite un ping', 'Sigue respondiendo por el otro camino.');

        /* ---------- avería oculta ---------- */
        let fallo = null;
        if (averia) {
            const quitar = (c, linea) => { const i = c.lin.indexOf(linea); if (i >= 0) c.lin.splice(i, 1); };
            const cambiar = (c, linea, nueva) => { const i = c.lin.indexOf(linea); if (i >= 0) c.lin[i] = nueva; };
            const cfg = n => config.find(c => c.n === n);
            const op = [];
            sedes.filter(s => s.sw.trunk).forEach(s => {
                op.push({ sede: s, hacer: () => cambiar(cfg(s.sw.n), ' switchport mode trunk', ' switchport mode access'), causa: `${s.sw.n} G0/1 no está en modo trunk.`, arreglo: 'interface g0/1 → switchport mode trunk' });
                const d = s.usuarios.find(d => d.acceso === 'cable');
                if (d) op.push({ sede: s, dep: d, hacer: () => cambiar(cfg(s.sw.n), ` switchport access vlan ${d.vlan}`, ' switchport access vlan 77'), causa: `El puerto de ${primero(d).n} está en una VLAN equivocada.`, arreglo: `switchport access vlan ${d.vlan}` });
            });
            if (dhcp) usuarios.filter(d => d.iface).forEach(d => op.push({ sede: d.sede, dep: d, hacer: () => cambiar(cfg(d.sede.r), ` default-router ${ip(d.gw)}`, ` default-router ${ip(d.gw + 1)}`), causa: `El pool ${d.nombre} reparte mal la puerta de enlace.`, arreglo: `default-router ${ip(d.gw)} y ipconfig /renew` }));
            if (internet) op.push({ sede: central, texto: 'Nadie puede salir a Internet, pero la red interna funciona.', hacer: () => quitar(cfg(central.r), ' ip nat outside'), causa: `${central.r} G0/2 sin ip nat outside.`, arreglo: 'ip nat outside' });
            if (via === 'ospf') sedes.slice(1).forEach(s => { const d = s.usuarios.find(d => d.iface); if (d) op.push({ sede: s, dep: d, texto: `Desde otras sedes no se llega a ${d.nombre} (${s.nombre}).`, hacer: () => quitar(cfg(s.r), ` network ${ip(d.red)} ${wild(d.p)} area 0`), causa: `${s.r} no anuncia la red de ${d.nombre} en OSPF.`, arreglo: `router ospf 1 → network ${ip(d.red)} ${wild(d.p)} area 0` }); });
            if (nSedes > 1 && via === 'rip') sedes.slice(1).forEach(s => op.push({ sede: s, hacer: () => quitar(cfg(s.r), ` network ${ip(Redes.red(base, base >>> 24 === 10 ? 8 : 16))}`), causa: `${s.r} no tiene la sentencia network en RIP.`, arreglo: `router rip → network ${ip(Redes.red(base, base >>> 24 === 10 ? 8 : 16))}` }));
            enlaces.filter(e => e.ppp).forEach(e => op.push({ sede: e.b, hacer: () => cambiar(cfg(e.b.r), `username ${e.a.r} password chap123`, `username ${e.a.r} password chap321`), causa: `Clave CHAP distinta en ${e.b.r}.`, arreglo: `username ${e.a.r} password chap123` }));
            if (op.length) {
                const f = R.de(op); f.hacer();
                const quien = f.dep ? `${f.dep.nombre} de ${f.sede.nombre}` : `la sede ${f.sede.nombre}`;
                fallo = { ticket: f.texto || `${R.de(['Ana', 'Marcos', 'Lucía', 'Iván', 'Noa'])} llama desde ${quien}: «esta mañana no va nada». Averigua qué pasa.`, causa: f.causa, arreglo: f.arreglo };
            }
        }

        /* ---------- informe ---------- */
        const ACCESO = { cable: 'PC por cable', wifi: 'portátiles por punto de acceso (WPA2)', radio: 'portátiles contra la radio del router', hwic: 'PC en el switch del propio router', servidor: 'servidor' };
        const brief = `<p>La empresa <strong>${tipo} ${central.nombre}</strong> te encarga su red: ${nSedes} sede${nSedes > 1 ? 's' : ''} (${sedes.map(s => s.nombre).join(', ')}).</p>
<ul>${sedes.map(s => `<li><strong>${s.nombre}</strong>: ${s.usuarios.map(d => `${d.nombre} (${d.hosts} equipos, ${ACCESO[d.acceso]})`).join('; ')}.</li>`).join('')}</ul>
<ul>
<li>Direcciona con VLSM desde <strong>${ip(base)}</strong>: primero las LAN de mayor a menor y después un /30 por enlace. El router usa la primera dirección de cada LAN${srv ? ' y el servidor la última' : ''}.</li>
${enlaces.length ? `<li>Enlaces: ${enlaces.map(e => `${e.a.nombre}–${e.b.nombre} por ${e.t === 'cobre' ? 'cobre' : e.t === 'serie' ? 'línea serie' + (e.ppp ? ' con PPP y CHAP (clave chap123)' : '') : 'fibra'}`).join('; ')}.</li>` : ''}
${nSedes > 1 ? `<li>Encaminamiento: <strong>${{ static: 'rutas estáticas', rip: 'RIPv2', ospf: 'OSPF área 0' }[via]}</strong>.</li>` : ''}
${dhcp ? '<li>Los equipos reciben IP por DHCP de su router; el servidor, fija.</li>' : '<li>Todas las direcciones son fijas.</li>'}
${internet ? `<li>Salida a Internet desde ${central.nombre} con PAT. Enlace ${ip(pub)}/30 (tu router la primera). Internet: red ${ip(inet)}/24, ISP .1, servidor WEB .10.</li>` : ''}
<li>El servidor de ${central.nombre} publica <code>intranet.${dominio}</code> (DNS y HTTP).</li>
${politica ? `<li><strong>Seguridad:</strong> ${politica.origen.nombre} (${politica.origen.sede.nombre}) no puede comunicarse con ${politica.destino.nombre} (${politica.destino.sede.nombre}). El resto del tráfico sí.</li>` : ''}
</ul>`;

        L.filas = [...todos().map(d => [`${d.nombre} (${d.sede.nombre})`, `${ip(d.red)}/${d.p}`, ip(d.gw), d.iface ? `${d.sede.r} ${d.iface}` : '—']),
            ...enlaces.map(e => [`${e.a.r}–${e.b.r}`, `${ip(e.red)}/30`, `${ip(e.ipa)} / ${ip(e.ipb)}`, `${e.pa} — ${e.pb}`])];
        L.hosts = hosts.map(h => ({ n: h.n, dhcp: !!h.dhcp, ip: h.ip ? ip(h.ip) : '', mask: h.mask || '', gw: h.gw ? ip(h.gw) : '', dns: h.dns ? ip(h.dns) : '', wifi: h.ap ? h.d.ssid : '' }));
        L.config = config.map(c => ({ n: c.n, sede: c.sede, cli: ['enable', 'configure terminal', `hostname ${c.n}`, ...c.lin, 'end'].join('\n') }));
        L.servidor = { ip: ip(ipSrv), web: internet ? ip(ipWeb) : '', dominio };
        L.brief = brief;
        L.titulo = `${tipo} ${central.nombre}`;
        L.fallo = fallo;
        L.politica = !!politica;
        return L;
    }

    /* Script para la extensión PTBuilder / MCP Builder: monta toda la red. La asociación Wi-Fi de los portátiles es manual. */
    function script(L) {
        const j = JSON.stringify;
        const s = ['var err=[];'];
        L.devices.forEach(d => s.push(`addDevice(${j(d.n)},${j(d.m)},${d.x},${d.y});`));
        L.modules.forEach(m => s.push(`(function(){var d=ipc.network().getDevice(${j(m.device)});d.setPower(false);${m.quitar ? `d.removeModule(${j(m.slot)});` : ''}d.addModule(${j(m.slot)},allModuleTypes[${j(m.module)}],${j(m.module)});d.setPower(true);if(d.skipBoot)d.skipBoot();})();`));
        L.links.forEach(l => s.push(`addLink(${l.map(x => j(x)).join(',')});`));
        // línea a línea: configureIosDevice de PTBuilder se salta órdenes
        L.config.forEach(c => s.push(`(function(n,c){var d=ipc.network().getDevice(n);if(d.skipBoot)d.skipBoot();var mal=[];c.split("\\n").slice(2,-1).forEach(function(l){var r=d.enterCommand(l,l.charAt(0)===" "?"":"global");if(r.first!==0&&l!==" exit")mal.push(l)});if(mal.length&&typeof reportResult==="function")err.push(n+" rechaza: "+mal.join(" / "));d.enterCommand("write memory","enable");})(${j(c.n)},${j(c.cli)});`));
        L.wifi.filter(w => !w.radio).forEach(w => s.push(`ipc.network().getDevice(${j(w.ap)}).getProcess("WirelessServerProcess").setSsid(${j(w.ssid)});`));
        L.hosts.forEach(h => {
            const p = h.wifi ? 'Wireless0' : 'FastEthernet0';
            s.push(h.dhcp ? `ipc.network().getDevice(${j(h.n)}).setDhcpFlag(true);`
                : `(function(){var d=ipc.network().getDevice(${j(h.n)});d.setDhcpFlag(false);var p=d.getPort(${j(p)});p.setIpSubnetMask(${j(h.ip)},${j(h.mask)});d.setDefaultGateway(${j(h.gw)});${h.dns ? `p.setDnsServerIp(${j(h.dns)});` : ''}})();`);
        });
        return s.join('\n');
    }

    /* Plano de la red en SVG, con las mismas posiciones que usa el script. */
    function plano(L) {
        const pos = Object.fromEntries(L.devices.map(d => [d.n, d]));
        const color = m => m === '2911' ? '#2563eb' : m.startsWith('29') ? '#0d9488' : m === 'Server-PT' ? '#7c3aed' : m.startsWith('AccessPoint') ? '#ea580c' : m === 'Laptop-PT' ? '#b45309' : '#475569';
        const w = Math.max(...L.devices.map(d => d.x)) + 90, h = Math.max(...L.devices.map(d => d.y)) + 40;
        // los enlaces entre routers no contiguos se curvan por arriba para que no se pisen
        const linea = (a, b, extra) => {
            const p = pos[a], q = pos[b];
            return p.y === q.y && Math.abs(p.x - q.x) > 340 ? `<path fill="none" d="M${p.x} ${p.y}Q${(p.x + q.x) / 2} ${p.y - 140} ${q.x} ${q.y}" ${extra}/>` : `<line x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}" ${extra}/>`;
        };
        const cables = L.links.map(l => linea(l[0], l[2], { serial: 'stroke="#dc2626" stroke-width="3"', fiber: 'stroke="#f59e0b" stroke-width="3"', cross: 'stroke="currentColor" stroke-width="2" stroke-dasharray="9 4"' }[l[4]] || 'stroke="currentColor" stroke-width="1.5"'));
        const aire = L.hosts.filter(h => h.wifi).map(h => linea(h.n, L.wifi.find(x => x.ssid === h.wifi).ap, 'stroke="#ea580c" stroke-width="1.5" stroke-dasharray="2 5"'));
        const nodos = L.devices.map(d => `<g><rect x="${d.x - 34}" y="${d.y - 14}" width="68" height="28" rx="6" fill="${color(d.m)}"/><text x="${d.x}" y="${d.y + 4}" text-anchor="middle" font-size="10" fill="#fff">${d.n}</text></g>`);
        return `<svg viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="Plano de la red de ${L.titulo}" style="max-width:100%;height:auto">${cables.join('')}${aire.join('')}${nodos.join('')}</svg>`;
    }

    return { crear, script, plano };
})();
