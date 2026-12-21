# Semana 11 — Día 2 (martes)

```text
📅 Día: Semana 11 — Día 2
⏱️ Duración prevista: 4 h 09 min
📚 Objetivo: Métodos de reenvío, memoria intermedia y tipos de conmutador
🛠️ Práctica: Medir el almacenar y reenviar con el RTT, en microsegundos
```

---

## De qué va hoy

Ayer el conmutador *decidía*; hoy se ve **cuánto tarda** en hacerlo. Se comparan los dos métodos de reenvío
—**almacenar y reenviar** frente a **corte** (*fast-forward* y *fragment-free*)—, se calcula el tiempo de
serialización de una trama a 10, 100 y 1000 Mbps y se explica por qué el conmutador necesita **memoria
intermedia** cuando la entrada va más rápida que la salida. Se cierra con la capacidad de un conmutador y con sus
tipos: fijo, modular y apilable.

---

## Objetivos concretos

- Calcular el tiempo de serialización de una trama a una velocidad dada.
- Explicar qué hace el almacenar y reenviar, qué ahorra el corte y qué pierde.
- Distinguir *fast-forward* de *fragment-free* (primeros 64 bytes).
- Calcular cuánto tarda en llenarse una memoria intermedia.
- Calcular la capacidad de un conmutador sin bloqueo (puertos × velocidad × 2).
- Elegir entre conmutador fijo, modular y apilable según el caso.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso: tabla CAM de ayer | 16 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 60 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 12 min | En la misma página |
| ❓ Quiz cronometrado | 20 min | Al final de la teoría |
| 🛠️ Ejercicios | 68 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio: el coste de cada salto, medido | 56 min | [laboratorio.html](laboratorio.html) |
| 🧾 Cierre | 17 min | — |
| | **249 min** | **4 h 09 min** |

---

## Un aviso sobre las fuentes

Los métodos de reenvío, la memoria intermedia y los tipos de conmutador salen de la presentación Cisco ITN
(capítulo 5); el libro solo los toca de pasada en el apartado 4.4. Todo ello se marca con 🟡.

> ⚠️ Los comandos de **Linux** del laboratorio no se han podido ejecutar en el equipo de desarrollo. El método con
> `tshark` en Windows sí está probado: en la red de referencia salieron unos 362 µs de media con 18 bytes y unos
> 468 µs con 1472. La pendiente medida (≈ 73 ns por byte) **no coincide** con la teórica (32 ns por byte): hay
> más cosas que la serialización, y eso es parte de lo que se pregunta.

---

## Cierre de sesión

Sin mirar: calcula cuánto tarda una trama de 1518 bytes en salir a 100 Mbps y cuánto sumarían cuatro conmutadores
de almacenar y reenviar.

**Qué reforzar**: el tiempo de serialización depende del **tamaño** de la trama; la latencia del corte, no.

---

## Lo que viene mañana

**Día 3 — Bucles y STP.** Hoy el conmutador es rápido; mañana, qué pasa si dos conmutadores se conectan por dos
caminos: tormentas de difusión y el protocolo de árbol de expansión.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Día 1](../Dia_01/README.md) · [Teoría →](teoria.html)
