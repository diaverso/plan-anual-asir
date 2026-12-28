# Plan de Estudios Anual — Planificación y Administración de Redes (PAR)
## Ciclo Superior ASIR · Estudio autónomo

### 👉 **[Abrir el curso](https://diaverso.github.io/plan-anual-asir/)**

Todo funciona **en el navegador**, sin instalar nada y sin registro. También puedes descargar el repositorio y abrir `index.html` con doble clic: no necesita servidor ni conexión.

---

## Qué es esto

Un curso completo del módulo **PAR** de ASIR, pensado para estudiar por libre. No es una colección de apuntes para leer: cada día es una **sesión de trabajo** con teoría, autoevaluación y práctica real en tu propio equipo.

### Cómo es cada día

| Bloque | En qué consiste |
|--------|-----------------|
| 📖 **Teoría con paradas** | Cada 2-3 secciones hay una pregunta que **exige escribir tu respuesta** antes de poder ver la del profesor |
| 🃏 **Flashcards** | Mazo de repaso con giro, marcando lo que sabías y lo que no |
| ❓ **Quiz cronometrado** | Autocorregible, con explicación del porqué y enlace al apartado de teoría que falta repasar |
| 🛠️ **Ejercicios interactivos** | Nueve tipos distintos (texto, cálculo, tablas, ordenar, relacionar, huecos…) con **pistas progresivas** en lugar de saltar a la solución |
| 💻 **Laboratorio** | Comandos reales en tu equipo, anotando **tus propios datos**: se valida que tengan la forma correcta y que sepas interpretarlos |

Además: **modo oscuro**, seguimiento de progreso guardado en el navegador y desglose de resultados por día para saber exactamente qué repasar.

## Estado del contenido

| Parte | Estado |
|-------|--------|
| **Mes 1 · Fundamentos** (Semanas 1-4) | ✅ Terminado — teoría, quizzes, ejercicios, laboratorios, proyecto de diseño y **examen mensual** |
| **Mes 2 · Capa física** (Semanas 5-8) | ✅ Terminado — señales, medios cableados e inalámbricos y cableado estructurado, con **examen mensual** |
| **Mes 3 · Capa de enlace** (Semanas 9-12) | ✅ Terminado — MAC, Ethernet, conmutadores, tabla CAM, STP y Wi-Fi, con **examen mensual** |
| **Mes 4 · Direccionamiento IP, parte 1** (Semanas 13-16) | ✅ Terminado — **binario, clases, máscaras y subnetting FLSM**. Las Semanas 14 a 16 llevan **laboratorios en Cisco Packet Tracer** (archivos `.pkt` en `packet_tracer/`), más el **examen mensual** |
| **Mes 5 · Direccionamiento IP, parte 2** (Semanas 17-20) | ✅ Terminado — **VLSM, CIDR, supernetting y classful frente a classless**, con laboratorios en Cisco Packet Tracer y **examen mensual** |
| **Mes 6 · Capa de red** (Semanas 21-24) | ✅ Terminado — **IP, ARP e ICMP, multicast e IPv6**, con laboratorios en Cisco Packet Tracer y **examen mensual** |
| **Mes 7 · Enrutamiento estático** (Semanas 25-28) | ✅ Terminado — **tabla de rutas, el router, configuración básica y rutas estáticas**, con laboratorios en Cisco Packet Tracer y **examen mensual** |
| **Mes 8 · Enrutamiento dinámico** (Semanas 29-32) | ✅ Terminado — **protocolos dinámicos, RIP y OSPF (IPv4 e IPv6)**, con laboratorios en Cisco Packet Tracer y **examen mensual** |
| **Mes 9 · Switches avanzados y VLAN** (Semanas 33-36) | ✅ Terminado — **STP, VLAN, enlaces troncales y enrutamiento inter-VLAN**, con laboratorios en Cisco Packet Tracer y **examen mensual** |
| **Mes 10 · Transporte y servicios** (Semanas 37-40) | ✅ Terminado — TCP, UDP, DNS, DHCP, web, ficheros y correo, con examen mensual |
| **Mes 11 · WAN y seguridad** (Semanas 41-44) | ✅ Terminado — WAN, acceso a Internet, NAT, PAT y ACL, con laboratorios en Cisco Packet Tracer y examen mensual |
| **Mes 12 · Administración y proyectos** (Semanas 45-48) | ✅ Terminado — VPN, SNMP, IPv6 y proyecto integrador, con examen mensual y examen final |

Están publicadas las **48 semanas**: los **12 meses están completos**. Desde la Semana 3 cada semana tiene cinco días (cuatro de contenido y el viernes de evaluación); las Semanas 1 y 2 conservan siete.

> Nota: los tipos de red y las topologías que el calendario original asignaba a la Semana 2 ya se cubrieron en la Semana 1, así que la Semana 2 desarrolla la otra mitad de su título: los **componentes** de una red.

## Información general

- **Duración prevista**: 12 meses (48 semanas)
- **Modalidad**: estudio autónomo por libre
- **Nivel**: Ciclo Formativo de Grado Superior
- **Herramientas**: navegador, terminal y, para algunos laboratorios, Cisco Packet Tracer o Docker (opcionales)

## Cómo usarlo

1. Entra en **[el Centro de Aprendizaje](https://diaverso.github.io/plan-anual-asir/)**.
2. Elige el día que toque y sigue el orden del plan: teoría → flashcards → quiz → ejercicios → laboratorio.
3. En los laboratorios, ten una terminal abierta: se trata de ejecutar los comandos de verdad.

> Los laboratorios usan **datos de tu propio equipo** (tu IP, tu latencia, tus dispositivos). No hay una solución única: se comprueba que el dato tenga el formato correcto y que sepas explicarlo.

---

## Calendario de 12 Meses

### MES 1: FUNDAMENTOS DE REDES (Septiembre)
**Semanas 1-4**

| Semana | Tema | Contenido Principal | Evaluación |
|--------|------|---------------------|------------|
| 1 | Introducción a las Redes | Sistemas de comunicación, evolución histórica | Test 1 |
| 2 | Componentes de una red | Tarjeta de red y MAC, medios y cableado, software y modelos | Test 2 |
| 3 | Arquitecturas y Modelos | OSI, TCP/IP, normalización | Test 3 |
| 4 | Dispositivos de Red | Hub, Switch, Router, AP | Examen Mensual 1 |

**Archivos**: [Mes_01_Fundamentos/](Mes_01_Fundamentos/)

---

### MES 2: CAPA FÍSICA Y MEDIOS DE TRANSMISIÓN (Octubre)
**Semanas 5-8**

| Semana | Tema | Contenido Principal | Evaluación |
|--------|------|---------------------|------------|
| 5 | Conceptos de Transmisión | Señales, perturbaciones, ruido | Test 5 |
| 6 | Medios Cableados | Par trenzado, coaxial, fibra óptica | Test 6 |
| 7 | Medios Inalámbricos | Radio, microondas, satélite | Test 7 |
| 8 | Cableado Estructurado | Instalación, certificación | Examen Mensual 2 |

**Archivos**: [Mes_02_Capa_Fisica/](Mes_02_Capa_Fisica/)

---

### MES 3: CAPA DE ENLACE Y ETHERNET (Noviembre)
**Semanas 9-12**

| Semana | Tema | Contenido Principal | Evaluación |
|--------|------|---------------------|------------|
| 9 | Capa de Enlace | Direcciones MAC, tramas, LLC | Test 9 |
| 10 | Ethernet (IEEE 802.3) | CSMA/CD, estándares, Fast/Gigabit | Test 10 |
| 11 | Switches | Funcionamiento, tabla CAM, STP | Test 11 |
| 12 | Redes Inalámbricas (IEEE 802.11) | Wi-Fi, seguridad WPA2/WPA3 | Examen Mensual 3 |

**Archivos**: [Mes_03_Capa_Enlace/](Mes_03_Capa_Enlace/)

---

### MES 4: DIRECCIONAMIENTO IP - PARTE 1 (Diciembre)
**Semanas 13-16**

| Semana | Tema | Contenido Principal | Evaluación |
|--------|------|---------------------|------------|
| 13 | Sistemas de Numeración | Binario, decimal, hexadecimal, conversiones | Test 13 |
| 14 | IPv4 y Clases | Clases A, B, C, D, E, direcciones especiales | Test 14 |
| 15 | Máscaras de Red | Cálculo de red, broadcast, hosts | Test 15 |
| 16 | **Subnetting Básico** | División de redes, FLSM | Examen Mensual 4 |

**Archivos**: [Mes_04_IP_Parte1/](Mes_04_IP_Parte1/)
**ENFOQUE ESPECIAL**: Introducción a subnetting

---

### MES 5: DIRECCIONAMIENTO IP - PARTE 2 (Enero)
**Semanas 17-20**

| Semana | Tema | Contenido Principal | Evaluación |
|--------|------|---------------------|------------|
| 17 | **VLSM (Variable Length Subnet Mask)** | Subredes de tamaño variable | Test 17 |
| 18 | **CIDR (Classless Inter-Domain Routing)** | Notación /prefijo, agregación | Test 18 |
| 19 | **Supernetting** | Sumarización de rutas | Test 19 |
| 20 | **Classful vs Classless** | Comparativa, ejercicios avanzados | Examen Mensual 5 |

**Archivos**: [Mes_05_IP_Parte2/](Mes_05_IP_Parte2/)
**ENFOQUE ESPECIAL**: VLSM, CIDR, FLSM en profundidad

---

### MES 6: CAPA DE RED Y PROTOCOLOS (Febrero)
**Semanas 21-24**

| Semana | Tema | Contenido Principal | Evaluación |
|--------|------|---------------------|------------|
| 21 | Protocolo IP | Encabezado IPv4, fragmentación | Test 21 |
| 22 | ARP e ICMP | Resolución MAC, ping, traceroute | Test 22 |
| 23 | IGMP y Multicast | Direcciones multicast, snooping | Test 23 |
| 24 | IPv6 Introducción | Formato, tipos de direcciones | Examen Mensual 6 |

**Archivos**: [Mes_06_Capa_Red/](Mes_06_Capa_Red/)

---

### MES 7: ENRUTAMIENTO ESTÁTICO (Marzo)
**Semanas 25-28**

| Semana | Tema | Contenido Principal | Evaluación |
|--------|------|---------------------|------------|
| 25 | Conceptos de Enrutamiento | Tabla de rutas, métricas | Test 25 |
| 26 | Routers - Hardware | Componentes, interfaces, IOS | Test 26 |
| 27 | Configuración Cisco Básica | CLI, modos, interfaces | Test 27 |
| 28 | Enrutamiento Estático | ip route, rutas por defecto | Examen Mensual 7 |

**Archivos**: [Mes_07_Enrutamiento_Estatico/](Mes_07_Enrutamiento_Estatico/)

---

### MES 8: PROTOCOLOS DE ENRUTAMIENTO DINÁMICO (Abril)
**Semanas 29-32**

| Semana | Tema | Contenido Principal | Evaluación |
|--------|------|---------------------|------------|
| 29 | Protocolos Dinámicos - Teoría | Vector-distancia vs Estado de enlaces | Test 29 |
| 30 | RIP (v1 y v2) | Configuración, convergencia | Test 30 |
| 31 | OSPF - Parte 1 | Áreas, SPF, DR/BDR | Test 31 |
| 32 | OSPF - Parte 2 | Configuración avanzada | Examen Mensual 8 |

**Archivos**: [Mes_08_Enrutamiento_Dinamico/](Mes_08_Enrutamiento_Dinamico/)

---

### MES 9: SWITCHES AVANZADOS Y VLAN (Mayo)
**Semanas 33-36**

| Semana | Tema | Contenido Principal | Evaluación |
|--------|------|---------------------|------------|
| 33 | Spanning Tree Protocol (STP) | Prevención de bucles, RSTP | Test 33 |
| 34 | VLAN (IEEE 802.1Q) | Creación, asignación de puertos | Test 34 |
| 35 | Trunking | Enlaces trunk, etiquetado 802.1Q | Test 35 |
| 36 | Enrutamiento Inter-VLAN | Router on a stick, SVI | Examen Mensual 9 |

**Archivos**: [Mes_09_Switches_VLAN/](Mes_09_Switches_VLAN/)

---

### MES 10: CAPA DE TRANSPORTE Y SERVICIOS (Junio)
**Semanas 37-40**

| Semana | Tema | Contenido Principal | Evaluación |
|--------|------|---------------------|------------|
| 37 | TCP | Three-way handshake, control de flujo | Test 37 |
| 38 | UDP | Características, aplicaciones | Test 38 |
| 39 | DNS y DHCP | Resolución de nombres, asignación IP | Test 39 |
| 40 | HTTP, FTP, SMTP | Servicios de aplicación | Examen Mensual 10 |

**Archivos**: [Mes_10_Transporte_Servicios/](Mes_10_Transporte_Servicios/)

---

### MES 11: REDES WAN Y SEGURIDAD (Julio)
**Semanas 41-44**

| Semana | Tema | Contenido Principal | Evaluación |
|--------|------|---------------------|------------|
| 41 | Tecnologías WAN | Frame Relay, ATM, MPLS | Test 41 |
| 42 | xDSL y Acceso a Internet | ADSL, FTTH, 4G/5G | Test 42 |
| 43 | NAT/PAT | Traducción de direcciones | Test 43 |
| 44 | ACLs (Access Control Lists) | Estándar, extendida, wildcard | Examen Mensual 11 |

**Archivos**: [Mes_11_WAN_Seguridad/](Mes_11_WAN_Seguridad/)

---

### MES 12: ADMINISTRACIÓN Y PROYECTOS INTEGRADORES (Agosto)
**Semanas 45-48**

| Semana | Tema | Contenido Principal | Evaluación |
|--------|------|---------------------|------------|
| 45 | VPN | IPSec, SSL/TLS, túneles | Test 45 |
| 46 | Monitoreo y SNMP | Gestión de redes, herramientas | Test 46 |
| 47 | IPv6 Avanzado | Configuración, transición | Test 47 |
| 48 | Proyecto Integrador | Red empresarial completa | EXAMEN FINAL |

**Archivos**: [Mes_12_Administracion/](Mes_12_Administracion/)

---

## Recursos y Herramientas

### Software Necesario
- **Cisco Packet Tracer** (simulación de redes)
- **GNS3** (alternativa avanzada)
- **Wireshark** (análisis de tráfico)
- **Navegador web** (para ejercicios interactivos)

### Documentación de Referencia
- [GitHub - jamj2000/PlanificacionAdministracionRedes](https://github.com/jamj2000/PlanificacionAdministracionRedes)
- [Apuntes de PAR de Óscar Maestre](https://oscarmaestre.github.io/apuntes_redes/) (GPLv3)
- [Wikibooks - PAR](https://es.wikibooks.org/wiki/Planificaci%C3%B3n_y_Administraci%C3%B3n_de_Redes/Texto_completo)
- [Buscador de OUI](https://maclookup.app/) — para identificar el fabricante de una dirección MAC

### Calculadoras Online
- Calculadora de subredes (incluida en página web del proyecto)
- Conversores binario/decimal/hexadecimal

---

## Sistema de Evaluación

### Evaluación semanal (48 exámenes) — **los viernes**
- **Tipo test**: 20-30 preguntas, con desglose por día (70 % de la nota semanal)
- **Ejercicios prácticos**: recuperación de los errores de la semana (30 %)
- **Nota mínima para aprobar**: 5/10

### Evaluación mensual (12 exámenes) — **el viernes de la cuarta semana**
- **Tipo test**: 20-25 preguntas (50%)
- **Ejercicios prácticos**: 3-5 problemas (50%)
- **Nota mínima para aprobar**: 5/10

### Examen Final (Mes 12, Semana 48)
- **Proyecto integrador**: Diseño de red empresarial completa
- **Duración**: 4 horas
- **Peso**: 20% de la nota final del curso

### Cálculo de la Nota Final
```
Nota Final = (Media Exámenes Semanales × 0.45) +
             (Media Exámenes Mensuales × 0.35) +
             (Examen Final × 0.20)
```

---

## Contenido Especial: Subnetting

### Énfasis en:
- **FLSM (Fixed Length Subnet Mask)**: Mes 4, Semana 16
- **VLSM (Variable Length Subnet Mask)**: Mes 5, Semana 17
- **CIDR (Classless Inter-Domain Routing)**: Mes 5, Semana 18
- **Classful vs Classless**: Mes 5, Semana 20

### Herramientas interactivas

En [web_interactiva/](web_interactiva/), dentro del propio Centro de Aprendizaje:

| Herramienta | Para qué |
|---|---|
| [Generador de ejercicios](web_interactiva/generador.html) | Ejercicios nuevos de cada tema, con dificultad a elegir |
| [Generador de laboratorios](web_interactiva/laboratorios.html) | Escenarios de Cisco: equipos, configuración y pruebas |
| [VLSM](web_interactiva/vlsm.html) y [CIDR](web_interactiva/cidr.html) | Ejercicios aleatorios por niveles |
| [Calculadora de subredes](web_interactiva/calculadora.html) | Cálculo paso a paso |
| [Conversor de bases](web_interactiva/conversor.html) | Binario, decimal y hexadecimal |
| [Juego de subnetting](web_interactiva/juego.html) | Práctica rápida |

---

## Estructura de Carpetas

```
plan-anual-asir/
├── README.md
├── index.html            entrada al curso
├── assets/               estilos y motores comunes (quiz, ejercicios, progreso)
├── imagenes/             diagramas de la teoría
├── packet_tracer/        topologías .pkt de los laboratorios
├── web_interactiva/      Centro de Aprendizaje y generadores
├── Mes_01_Fundamentos/
│   ├── Semana_01/
│   │   ├── README.md
│   │   └── Dia_01/       README.md, teoria.html, ejercicios.html, laboratorio.html
│   ├── ...
│   └── examen_mensual.html
├── ...
└── Mes_12_Administracion/
    ├── ...
    ├── examen_mensual.html
    └── examen_final.html
```

El Mes 1 conserva además los archivos de su primera versión (`teoria.md` y los `semana_NN_*`).

---

## Consejos para el Estudio

### Organización del tiempo

La semana lectiva es de **cinco días, de lunes a viernes**. El fin de semana queda libre.

| Día | Qué se hace | Duración |
|---|---|---|
| **Lunes a jueves** | Contenido nuevo: teoría, quiz, ejercicios y laboratorio | 4-5 h cada día |
| **Viernes** | Síntesis de la semana, flashcards y **test semanal** | 3-4 h |
| Sábado y domingo | Libres | — |

Carga semanal: unas **19 a 24 horas**.

> Las **Semanas 1 y 2** se publicaron antes de adoptar esta organización y conservan sus siete días de 3-4 h. La estructura de cinco días rige a partir de la Semana 3.

### Técnicas de Estudio
- **Mapas conceptuales**: Crear diagramas de cada tema
- **Flashcards**: Para memorizar protocolos y puertos
- **Laboratorios prácticos**: Configurar topologías en Packet Tracer
- **Resolución de problemas**: Mínimo 5 ejercicios de subnetting diarios

### Comunidad
- Foros de ASIR en Reddit
- Grupos de Telegram/Discord de estudiantes ASIR
- Canal de YouTube para tutoriales de Cisco

---

## Certificaciones Complementarias

Este plan te prepara para:
- **Cisco CCNA** (Cisco Certified Network Associate)
- **CompTIA Network+**
- **Pruebas libres de ASIR** (FP Oficial)

---

## Autor y licencia

Plan de estudios elaborado con ayuda de **Claude Code**, basado en el currículo oficial del módulo PAR de ASIR.

**Licencia**: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es) — puedes usarlo, copiarlo y adaptarlo libremente, incluso con fines comerciales, siempre que **cites la fuente** y compartas las obras derivadas con la misma licencia.

### Contenido de terceros

Este repositorio **no incluye** libros de texto ni apuntes de terceros. Durante su elaboración se consultaron materiales de referencia que, por estar sujetos a derechos de autor, quedan deliberadamente fuera del repositorio.

Los enlaces a recursos externos (vídeos, documentación de Cisco, RFC) apuntan a sus fuentes originales.

### Contribuir

Si detectas un error de contenido, un enlace roto o un fallo en la corrección automática, abre una *issue* indicando el día y el apartado concreto.

---

## Registro de Progreso

Marca tu progreso semanal:

- [ ] Mes 1 - Semana 1
- [ ] Mes 1 - Semana 2
- [ ] Mes 1 - Semana 3
- [ ] Mes 1 - Semana 4
- [ ] Mes 2 - Semana 5
... (continuar hasta semana 48)

---

**¡Comienza tu viaje hacia la maestría en Planificación y Administración de Redes!**
