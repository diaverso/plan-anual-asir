# Semana 10 — Día 3 (miércoles)

```text
📅 Día: Semana 10 — Día 3
⏱️ Duración prevista: 4 h 09 min
📚 Objetivo: Fast Ethernet y Gigabit Ethernet
🛠️ Práctica: Capturar tramas de tamaño conocido y medir los límites de 64 y 1518 bytes
```

---

## De qué va hoy

Ayer se vio que subir la velocidad encoge el dominio de colisión. Hoy se ve **cómo se resolvió cada salto**:
Fast Ethernet (100 Mbps) y Gigabit (1 Gbps), con una idea de fondo: **no tocar la trama ni la MAC y cambiar solo
la capa física**.

El centro del día es una cuenta que conecta con el Mes 2: cómo consigue 1000BASE-T un gigabit sobre cobre sin
pedirle al cable más baudios que Fast Ethernet. Y se cierra con otra de dimensionado: cuántas tramas por segundo
caben en un enlace y por qué un Gigabit nunca lleva un gigabit de datos.

---

## Objetivos concretos

- Describir **100BASE-TX**, **100BASE-FX** y por qué **100BASE-T4** fracasó.
- Explicar la diferencia entre **bps y baudios** aplicada a 4B5B y a PAM-5.
- Deducir por qué **1000BASE-T** necesita los cuatro pares y funciona en los dos sentidos a la vez.
- Elegir entre **cobre, fibra multimodo y fibra monomodo** según la distancia y el entorno.
- Calcular el **máximo de tramas por segundo** y la eficiencia de un enlace.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso: lo fallado ayer | 16 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 62 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 12 min | En la misma página |
| ❓ Quiz cronometrado | 20 min | Al final de la teoría |
| 🛠️ Ejercicios (con cálculo) | 68 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio: límites de la trama | 56 min | [laboratorio.html](laboratorio.html) |
| 🧾 Cierre | 15 min | — |
| | **249 min** | **4 h 09 min** |

---

## Un aviso sobre las fuentes

El libro solo da los **nombres** de las variantes en su tabla 2.3 (*100Base-T*, *1000Base-T*, *10GBase-S*…) y no
explica cómo funcionan. La presentación Cisco ITN (capítulo 5) añade la lista de velocidades y alguna distancia.
El resto —4B5B, MLT-3, PAM-5, uso de pares, alcances por tipo de fibra— sale de **IEEE 802.3** y se marca con 🟡
en la teoría. Las cuentas se han recalculado, y la captura del laboratorio se ha ejecutado en el equipo de
referencia: sus salidas son reales (1514, 60 y 43 bytes).

> ⚠️ Los comandos de **Linux** del laboratorio están escritos con la misma lógica que los de Windows, pero no se
> han podido ejecutar en este equipo. Se indica en la propia página.

---

## Cierre de sesión

Escribe la cuenta de 1000BASE-T de memoria (1 000 ÷ 4 pares ÷ 2 bits por símbolo) y el número de tramas por
segundo de tu enlace con tramas de 1518 bytes.

**Qué reforzar**: la diferencia entre **bps y baudios**, que volverá en el Mes 11 con las WAN, y el cálculo
de bytes en el cable (**sumar los 20 bytes** de preámbulo y hueco).

---

## Lo que viene mañana

**Día 4 — Dúplex, autonegociación y diagnóstico.** Hasta ahora, la velocidad y el dúplex «se negocian». Mañana,
cómo, qué pasa cuando falla y cómo se lee un `show interfaces` para encontrar al culpable.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Día 2](../Dia_02/README.md) · [Teoría →](teoria.html)
