# Semana 12 — Día 4 (jueves)

```text
📅 Día: Semana 12 — Día 4
⏱️ Duración prevista: 4 h 53 min
📚 Objetivo: Configurar y diagnosticar una red inalámbrica (WLAN)
🛠️ Práctica: Plan de dos AP, configuración WPA2 en Packet Tracer, medición de tu conexión y cuatro incidencias
```

---

## De qué va hoy

Hoy se pasa de la teoría a la práctica. Se ven los **parámetros de un punto de acceso** (modo, SSID, canal, seguridad, IP de gestión, potencia),
el **ejemplo del libro** con dos AP y dos portátiles —ahora con **WPA2** en lugar de WEP—, una lista de **endurecimiento** de un router doméstico, el
diseño de **celdas** con canales 1-6-11 y la **itinerancia**, cómo medir la **señal en dBm** (y su relación con el porcentaje de Windows) y un
**diagnóstico por capas**: radio, asociación, red y rendimiento.

---

## Objetivos concretos

- Configurar los parámetros de un AP y explicar por qué se hace **por cable**.
- Repetir el ejemplo del libro con dos AP, **mismo SSID y seguridad, canales 1 y 6**.
- Aplicar una lista de endurecimiento: contraseñas, **WPS desactivado**, red de invitados.
- Repartir canales por celdas y explicar la **itinerancia**.
- Pasar de **% a dBm** y aplicar la regla de −3 dB y −10 dB.
- Diagnosticar por capas y reconocer una dirección **169.254.x.x**.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso: seguridad inalámbrica de ayer | 20 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 66 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 12 min | En la misma página |
| ❓ Quiz cronometrado | 22 min | Al final de la teoría |
| 🛠️ Ejercicios | 84 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio: montar y diagnosticar una WLAN | 70 min | [laboratorio.html](laboratorio.html) |
| 🧾 Cierre | 19 min | — |
| | **293 min** | **4 h 53 min** |

---

## Un aviso sobre las fuentes

El libro (8.4) da los parámetros y el ejemplo 8.6, que usa **WEP**: hoy se actualiza a **WPA2-PSK**. Las **cifras de señal** (dBm, la conversión desde el
porcentaje de Windows) y el **método de diagnóstico** salen de la práctica habitual de Cisco y de los fabricantes, y van marcados con 🟡.

> ⚠️ **Packet Tracer no está instalado** en el equipo de desarrollo: los pasos y la salida del ping de la Parte 2 del laboratorio **no se han probado** en el
> simulador. `ipconfig` y `ping` sí se comprobaron en el equipo de desarrollo, pero **en cable**: su Wi-Fi estaba desactivado, así que el campo *Señal* de
> `netsh wlan show interfaces` no se vio en una conexión real. Los comandos de **Linux** no se han ejecutado.

---

## Cierre de sesión

Sin mirar: dibuja tres plantas de una oficina con un AP por planta y rotula **SSID, canal y seguridad** de cada uno.

**Qué reforzar**: mismo **SSID y seguridad**, **canales distintos y no solapados**. Y diagnostica siempre de abajo arriba: **radio → asociación → red → rendimiento**.

---

## Lo que viene mañana

**Día 5 — Síntesis, test semanal y examen mensual.** Viernes de evaluación de la semana y del mes: repaso de todo el Mes 3 (capa de enlace, Ethernet, conmutación
y Wi-Fi), test semanal con desglose por día y el examen mensual integrado.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Día 3](../Dia_03/README.md) · [Teoría →](teoria.html)
