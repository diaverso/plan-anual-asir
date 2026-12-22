# Semana 12 — Día 3 (miércoles)

```text
📅 Día: Semana 12 — Día 3
⏱️ Duración prevista: 4 h 02 min
📚 Objetivo: Seguridad inalámbrica: de WEP a WPA3
🛠️ Práctica: Revisar la seguridad de tu adaptador y de tu red, y derivar la clave de WPA2
```

---

## De qué va hoy

El aire lo oye cualquiera, así que una red inalámbrica necesita **confidencialidad, autenticación e integridad**. Hoy se ve qué **no**
es seguridad (ocultar el SSID, filtrar por MAC), por qué **WEP** está roto (IV de 24 bits), cómo mejoran **WPA** (TKIP) y **WPA2**
(AES-CCMP), la diferencia entre **Personal** (contraseña común) y **Enterprise** (802.1X con RADIUS), cuánto aguanta una contraseña
frente a la fuerza bruta, qué aporta **WPA3** (SAE, PMF, OWE) y los ataques más frecuentes: gemelo malvado, desautenticación y WPS.

---

## Objetivos concretos

- Nombrar las tres propiedades de seguridad y decir cuál falla en cada ataque.
- Explicar por qué el **SSID oculto** y el **filtro MAC** no protegen.
- Situar **WEP, WPA, WPA2 y WPA3** por año, cifrado y estado.
- Elegir entre **Personal** y **Enterprise** según el caso.
- Calcular cuándo se agotan los **IV de WEP** y cuánto tarda una **fuerza bruta**.
- Reconocer **gemelo malvado, desautenticación y WPS** y su defensa.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso: CSMA/CA, canales y ACK de ayer | 16 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 60 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 11 min | En la misma página |
| ❓ Quiz cronometrado | 22 min | Al final de la teoría |
| 🛠️ Ejercicios | 66 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio: la seguridad de tu Wi-Fi | 51 min | [laboratorio.html](laboratorio.html) |
| 🧾 Cierre | 16 min | — |
| | **242 min** | **4 h 02 min** |

---

## Un aviso sobre las fuentes

El libro (4.1.5, 6.2 y 8.4) plantea los dos mecanismos —**cifrado** y **lista de equipos autorizados**— y nombra WEP y WPA. Sus **valores de
clave** (32, 64, 128, 256 bits), su recomendación del **filtro MAC** y el **ejemplo 8.6 con WEP** son de una época anterior y se matizan en la teoría.
La guía general menciona WPA2 y WPA3 sin detalle. El funcionamiento de WPA2/WPA3, 802.1X y los ataques sale de IEEE 802.11i, 802.11w, la Wi-Fi
Alliance y RFC 8110, y va marcado con 🟡.

> ⚠️ **Verificación del laboratorio:** `netsh wlan show drivers`, `show profiles` y `show profile` **se ejecutaron**. El script `psk.py` también, y su
> resultado coincide con el vector de prueba de IEEE 802.11i. Los comandos de **Linux** no se ejecutaron. El laboratorio **no usa** `key=clear`
> para no mostrar contraseñas, y pide no pegar el nombre de la red.

---

## Cierre de sesión

Sin mirar: escribe la tabla WEP, WPA, WPA2 y WPA3 con año y cifrado, y subraya cuál es el punto débil de cada una.

**Qué reforzar**: SSID oculto y filtro MAC **no protegen**. WPA2-Personal depende de la **longitud de la contraseña**; WPA3 elimina la fuerza bruta fuera de línea.

---

## Lo que viene mañana

**Día 4 — Configurar y diagnosticar una WLAN.** Se pasa de la teoría a la práctica: parámetros de un AP (SSID, canal, seguridad, IP), la práctica
del libro con **WPA2** en lugar de WEP, el diseño de **celdas** con canales 1-6-11 y un método de diagnóstico para los fallos más comunes.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Día 2](../Dia_02/README.md) · [Teoría →](teoria.html)
