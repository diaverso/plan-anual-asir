# Semana 10 — Día 2 (martes)

```text
📅 Día: Semana 10 — Día 2
⏱️ Duración prevista: 4 h 56 min
📚 Objetivo: CSMA/CD, el método de acceso de Ethernet
🛠️ Práctica: Calcular el retroceso exponencial con un script
```

---

## De qué va hoy

La semana pasada se vio que la contienda consiste en escuchar antes de hablar y reaccionar si hay choque.
Hoy se ve **el método exacto de Ethernet**, con sus números: qué significa cada letra de CSMA/CD, cuánto espera
una tarjeta tras chocar, de dónde sale la ranura de 512 bits y por qué de ella nacen los 64 bytes de la
trama mínima y el tamaño máximo del dominio de colisión.

Es el día de más cálculo de la semana. Todo se reduce a un paso: convertir **bits en tiempo**.

---

## Objetivos concretos

- Explicar el significado de **CS**, **MA** y **CD** y ordenar los pasos del algoritmo.
- Describir la señal de **JAM** y el límite de **16 intentos**.
- Aplicar el **retroceso exponencial binario truncado**: rango de K, espera máxima y probabilidad de repetir.
- Convertir **bits en microsegundos** a cualquier velocidad: tiempo de bit, ranura y hueco entre tramas.
- Explicar por qué la trama mínima son **64 bytes** y cómo eso limita el **tamaño del dominio de colisión**.
- Distinguir una colisión normal de una **colisión tardía**.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso: lo fallado ayer | 20 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 70 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 14 min | En la misma página |
| ❓ Quiz cronometrado | 24 min | Al final de la teoría |
| 🛠️ Ejercicios (con cálculo) | 88 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio: el reloj de CSMA/CD | 64 min | [laboratorio.html](laboratorio.html) |
| 🧾 Cierre | 16 min | — |
| | **296 min** | **4 h 56 min** |

---

## Un aviso sobre las fuentes

**CSMA/CD no aparece en el libro de la asignatura**: cero menciones. La guía y los apuntes lo nombran de
pasada, y la presentación Cisco ITN (capítulo 5) le dedica una diapositiva, que se cita en la teoría. Todo lo
demás —algoritmo, JAM, retroceso, ranura de 512 bits, 16 intentos, colisiones tardías— sale de
**IEEE 802.3, cláusula 4**, y la página lo marca con 🟡 donde corresponde. Los números se han comprobado con
cálculo (los dos scripts del laboratorio se ejecutaron y su salida figura en la página).

---

## Cierre de sesión

Escribe de memoria la cadena **64 bytes = 512 bits = una ranura = ida y vuelta máxima**, y calcula en tu
cuaderno la ranura y el hueco entre tramas de la velocidad de tu tarjeta.

**Qué reforzar**: las **unidades** en los cálculos de tiempo (ns, µs, ms) y la diferencia entre
colisión temprana (normal) y tardía (avería).

---

## Lo que viene mañana

**Día 3 — Fast Ethernet y Gigabit.** Hoy se ha visto que más velocidad encoge el dominio de colisión. Mañana,
cómo resolvió el IEEE cada salto: 100BASE-TX, 1000BASE-T, qué cable necesita cada uno y de dónde salen los
1 488 095 tramas por segundo de un Gigabit.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Día 1](../Dia_01/README.md) · [Teoría →](teoria.html)
