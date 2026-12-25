# Semana 11 — Día 1 (lunes)

```text
📅 Día: Semana 11 — Día 1
⏱️ Duración prevista: 4 h 37 min
📚 Objetivo: El conmutador por dentro: aprender, reenviar y la tabla CAM
🛠️ Práctica: Medir en tu red cuántas tramas ajenas te llegan y simular un conmutador
```

---

## De qué va hoy

En el Mes 1 viste qué hace un conmutador. Hoy se ve **cómo lo hace**: la regla de dos pasos (*aprender del
origen, decidir por el destino*), las cuatro acciones (aprender, reenviar, filtrar, inundar) y la **tabla CAM**
con sus cuatro propiedades: un puerto puede tener muchas MAC, una MAC solo está en un puerto, las entradas
caducan y las hay estáticas.

Se cierra con lo que ocurre cuando la tabla se llena: el conmutador **se comporta como un concentrador**, y de
ahí sale el ataque de desbordamiento de la CAM.

---

## Objetivos concretos

- Aplicar la regla **origen → aprende, destino → decide** a una secuencia de tramas.
- Distinguir cuándo **reenvía, filtra e inunda**, y por qué filtrar no es descartar por error.
- Describir la **tabla CAM**: campos, envejecimiento (300 s), entradas estáticas.
- Calcular cuántas entradas necesita la tabla de un conmutador.
- Explicar el desbordamiento de la CAM y su defensa.
- Separar dominios de **colisión** y de **difusión**.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso: Semana 10 | 16 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 62 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 12 min | En la misma página |
| ❓ Quiz cronometrado | 20 min | Al final de la teoría |
| 🛠️ Ejercicios | 80 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio: tu conmutador, medido | 70 min | [laboratorio.html](laboratorio.html) · [s11_dos_switches.pkt](../../../packet_tracer/s11_dos_switches.pkt) |
| 🧾 Cierre | 17 min | — |
| | **277 min** | **4 h 37 min** |

---

## Un aviso sobre las fuentes

El libro explica el conmutador en el apartado 4.3.1 (segmentación, inundación, dominios de colisión) y en el 8.3
(construcción de la tabla, entradas estáticas). La presentación Cisco añade el paso a paso. Los **300 segundos** de
envejecimiento, los campos de la tabla y el **desbordamiento de la CAM** salen de la documentación de Cisco y de
IEEE 802.1D, y se marcan con 🟡.

> ⚠️ Los comandos de **Linux** del laboratorio no se han podido ejecutar en el equipo de desarrollo. Los de Windows
> y `tshark` sí están probados, y el simulador de la Parte 2 se ha ejecutado en PowerShell y en Python.

---

## Cierre de sesión

Sin mirar: escribe la secuencia de seis tramas del ejemplo y la tabla final, y explica por qué una de ellas se
filtra.

**Qué reforzar**: no confundir la tabla **CAM** (MAC → puerto, en el conmutador) con la **ARP** (IP → MAC, en el
equipo).

---

## Lo que viene mañana

**Día 2 — Métodos de reenvío y forma de los conmutadores.** Hoy el conmutador *decide*; mañana, cuánto tarda en
hacerlo: almacenar y reenviar frente a corte, memoria intermedia y los tipos de conmutador.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Semana 10](../../Semana_10/Dia_05/README.md) · [Teoría →](teoria.html)
