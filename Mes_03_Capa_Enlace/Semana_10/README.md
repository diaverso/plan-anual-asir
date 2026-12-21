# Semana 10 — Ethernet (IEEE 802.3)

> ✅ **Semana completa**: cinco días, **4 laboratorios** y test semanal.

---

## Tema y objetivos

La Semana 9 fue la capa de enlace *en general*. Esta semana se concreta en la tecnología que ganó: **Ethernet**.
Es la historia de una idea que se mantuvo mientras todo lo demás cambiaba: de 10 Mbps a más de 100 Gbps **sin
cambiar la trama**.

> **Ethernet no es una velocidad: es una trama, un método de acceso y una familia de capas físicas.**

Al terminar deberías poder:

1. Distinguir **Ethernet** de **IEEE 802.3** y leer un nombre como `10BASE-T` o `1000BASE-SX`.
2. Explicar el paso del **bus** a la **estrella** y qué cambió con concentradores y conmutadores.
3. Describir el algoritmo **CSMA/CD** con su señal JAM y el **retroceso exponencial**.
4. Calcular **tiempo de bit, ranura y hueco entre tramas**, y deducir por qué la trama mínima mide **64 bytes**.
5. Explicar cómo **Fast Ethernet y Gigabit** subieron la velocidad (4B5B, cuatro pares, baudios).
6. Calcular **tramas por segundo** y eficiencia de un enlace.
7. Explicar la **autonegociación**, detectar un **desajuste de dúplex** y configurarlo en un conmutador.

---

## Aviso sobre las fuentes de esta semana

El libro de la asignatura trata Ethernet en §2.3.8 (Xerox 1976, tabla 2.3 de nomenclatura, familia 802), en §8.3.4 (los
comandos `speed` y `duplex`) y en el capítulo de resolución de problemas (autonegociación, cable directo y cruzado, fibra).
Las presentaciones Cisco ITN (capítulo 5) añaden half y full-dúplex y Auto-MDIX.

**CSMA/CD no aparece en el libro**, ni la codificación de Fast y Gigabit, ni el mecanismo de la autonegociación: salen de
**IEEE 802.3** (cláusulas 4, 24, 28 y 40) y se marcan con 🟡 en las páginas.

> ⚠️ **Inconsistencia detectada**: el libro dice que el estándar 802.3 se elaboró en **1990**; el IEEE lo publicó en
> **1983**. 1990 es la fecha de 802.3i (10BASE-T). Se explica en el Día 1.

> ⚠️ Los `show interfaces` de Cisco IOS son **ejemplos ilustrativos**; Packet Tracer no está instalado en el equipo de
> desarrollo. Los comandos de **Linux** no se han podido ejecutar. Los de Windows y tshark sí están probados.

---

## Conocimientos previos necesarios

| Concepto | De dónde viene |
|---|---|
| La trama, sus campos, 64 y 1518 bytes | Semana 9, Día 2 |
| Acceso al medio y colisiones | Semana 9, Día 3 |
| Dominios de colisión | Mes 1, Semana 4 |
| Medios, atenuación y baudios | Mes 2 |
| Codificación y velocidad de una señal | Mes 2, Semana 5 |

---

## Conceptos nuevos

| Concepto | Día | Se usará después en |
|---|---|---|
| Nomenclatura `xBASE-y` | 1 | Toda la semana |
| Bus, hub y conmutador | 1 | **Semana 11** |
| CSMA/CD y retroceso exponencial | 2 | Mes 10 (retransmisión en TCP) |
| Ranura, tiempo de bit y alcance | 2 | Semana 12 (CSMA/CA) |
| 4B5B, PAM-5 y baudios | 3 | **Mes 11**, WAN |
| Tramas por segundo y eficiencia | 3 | Dimensionado de enlaces |
| Autonegociación y desajuste de dúplex | 4 | **Semana 11**, puertos del conmutador |
| `speed`, `duplex`, `show interfaces` | 4 | Todo el curso de Cisco |

---

## Distribución de los cinco días

| Día | Tema | Duración | Materiales |
|-----|------|---------:|------------|
| **[Día 1](Dia_01/README.md)** · lunes | **Ethernet y la familia 802.3**: nombres y evolución | 4 h 44 min | [Teoría y quiz](Dia_01/teoria.html) · [Ejercicios](Dia_01/ejercicios.html) · [Laboratorio](Dia_01/laboratorio.html) |
| **[Día 2](Dia_02/README.md)** · martes | **CSMA/CD**: el algoritmo, el retroceso y los 64 bytes | 4 h 56 min | [Teoría y quiz](Dia_02/teoria.html) · [Ejercicios](Dia_02/ejercicios.html) · [Laboratorio](Dia_02/laboratorio.html) |
| **[Día 3](Dia_03/README.md)** · miércoles | **Fast Ethernet y Gigabit**: cómo subir la velocidad | 4 h 09 min | [Teoría y quiz](Dia_03/teoria.html) · [Ejercicios](Dia_03/ejercicios.html) · [Laboratorio](Dia_03/laboratorio.html) |
| **[Día 4](Dia_04/README.md)** · jueves | **Dúplex y autonegociación**: diagnóstico de enlaces | 4 h 35 min | [Teoría y quiz](Dia_04/teoria.html) · [Ejercicios](Dia_04/ejercicios.html) · [Laboratorio](Dia_04/laboratorio.html) |
| **[Día 5](Dia_05/README.md)** · viernes | Síntesis y **test semanal** de 22 preguntas | 3 h 04 min | [Síntesis y test](Dia_05/teoria.html) · [Recuperación](Dia_05/ejercicios.html) |

**Semana completa: 21 h 28 min.**

---

## Evaluación

- **Quiz diario** al final de cada teoría.
- **Ejercicios** autocorregibles y laboratorio con datos del propio equipo.
- **Viernes**: test semanal de 22 preguntas con desglose por día.

Criterios: 70 % test, 30 % ejercicios. Aprobado: 5/10.

---

[🏠 Centro de Aprendizaje](../../web_interactiva/index.html) · [Índice del mes](../README.md) · [← Semana 9](../Semana_09/README.md)
