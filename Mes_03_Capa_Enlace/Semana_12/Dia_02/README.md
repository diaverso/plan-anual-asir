# Semana 12 — Día 2 (martes)

```text
📅 Día: Semana 12 — Día 2
⏱️ Duración prevista: 4 h 07 min
📚 Objetivo: Canales de 2,4 y 5 GHz y el acceso al medio CSMA/CA
🛠️ Práctica: Calcular solapamientos, simular colisiones y elegir canal
```

---

## De qué va hoy

Ayer se vio que el aire es un medio compartido. Hoy se estudia **cómo se reparte**: los **canales** de 2,4 y 5 GHz (13 canales de
22 MHz separados 5 MHz, y por qué solo caben tres sin pisarse: 1, 6 y 11), cómo el **ancho de banda** del canal limita la velocidad
(Shannon, de la Semana 5) y el método **CSMA/CA**: escuchar, esperar un DIFS, retroceder un contador aleatorio, transmitir y
esperar un **ACK**. Se compara con el CSMA/CD de la Semana 10 y se explica el **nodo oculto** y RTS/CTS.

---

## Objetivos concretos

- Calcular la **frecuencia** de un canal y el **solapamiento** entre dos canales de 2,4 GHz.
- Elegir canales sin interferencia (1, 6 y 11) y justificar por qué.
- Comparar 2,4 GHz y 5 GHz en alcance, canales y ruido.
- Aplicar la fórmula de **Shannon** para ver el efecto del ancho de banda y de la relación señal/ruido.
- Explicar por qué Wi-Fi **no puede usar CSMA/CD** y qué es el **nodo oculto**.
- Calcular la **espera** de CSMA/CA (DIFS + contador × ranura) y la evolución de **CW**.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso: tipos de estándar y tiempos de transmisión de ayer | 18 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 60 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 12 min | En la misma página |
| ❓ Quiz cronometrado | 22 min | Al final de la teoría |
| 🛠️ Ejercicios | 66 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio: canales y CSMA/CA | 55 min | [laboratorio.html](laboratorio.html) |
| 🧾 Cierre | 14 min | — |
| | **247 min** | **4 h 07 min** |

---

## Un aviso sobre las fuentes

El libro (apartado 3.3.5) da la banda de 2,4 GHz, la tabla de canales y el efecto de usar canales contiguos. La presentación Cisco
solo enuncia que Wi-Fi usa **CSMA/CA**. El **procedimiento completo** (DIFS, SIFS, retroceso, ACK, CW), el **nodo oculto**, RTS/CTS y los
valores de 5 GHz salen de IEEE 802.11 y van marcados con 🟡. Los valores numéricos son los de **802.11b** (ranura 20 µs, SIFS 10 µs,
DIFS 50 µs, CW 31 a 1 023).

> ⚠️ **Verificación del laboratorio:** los dos scripts de Python (solapamiento y simulador CSMA/CA) **se ejecutaron** y las cifras que se
> piden salen de esa ejecución. La Parte 3, el **escaneo de redes** con `netsh wlan show networks` o `nmcli`, **no se pudo ejecutar**
> (Wi-Fi desactivado en el equipo de desarrollo y permiso de ubicación): el laboratorio da una lista de ejemplo inventada como alternativa.

---

## Cierre de sesión

Sin mirar: dibuja tres campanas de 22 MHz que representen los canales 1, 6 y 11 y rotula la separación entre centros.

**Qué reforzar**: solape = **22 − 5 × diferencia de canales**. Y en Wi-Fi la colisión no se detecta: **se evita**, y la falta de **ACK** la delata.

---

## Lo que viene mañana

**Día 3 — Seguridad inalámbrica.** El aire lo oye cualquiera. Se estudia cómo se cifra y se autentica: **WEP**, **WPA**, **WPA2** y **WPA3**,
la diferencia entre **Personal** y **Enterprise**, y los ataques más habituales.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Día 1](../Dia_01/README.md) · [Teoría →](teoria.html)
