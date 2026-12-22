# Semana 16 — Día 3 (miércoles)

```text
📅 Día: Semana 16 — Día 3
⏱️ Duración prevista: 4 h 28 min
📚 Objetivo: FLSM: dado el número de hosts, y subredes y hosts a la vez
🛠️ Práctica: 8 ejercicios y laboratorio en Packet Tracer (extremos de la subred y cabida)
```

---

## De qué va hoy

Hoy se parte de los **equipos** que necesita cada red: se elige la máscara, se cuentan las subredes que salen y, cuando piden las dos cosas a la vez, se comprueba si **cabe**. Se estudia también el defecto de FLSM: una sola máscara para todas.

> 🟡 **Fuentes.** El cálculo por hosts sale de Cisco ITN (capítulo 9). El ejercicio «8 subredes con al menos 25 hosts» sale del enunciado «Ejercicio CIDR» de clase. El desperdicio de una sola máscara sale del libro (ejemplo 10.3).
>
> ⚠️ **Dos errores detectados en las fuentes:** la solución de alumno del Ejercicio CIDR da 32 hosts asignables por /27 (son **30**), y el libro da 954 direcciones libres en la tercera subred del ejemplo 10.3 (2 046 − 1 200 = **846**). Aquí se usan las cifras recalculadas.
>
> ⚠️ Los comandos de Packet Tracer y los programas de Python se han ejecutado; los de Linux, no.

---

## Objetivos concretos

- Calcular la **máscara y las subredes** a partir de los equipos de cada red.
- Decidir si una petición de **N subredes con M hosts** cabe, con el prefijo mínimo y el máximo.
- Ver el **desperdicio** de FLSM (el enlace entre routers ocupa una subred entera).
- Comprobar en Packet Tracer qué pasa con la **red, la difusión y el último host** de una subred.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso de lo fallado ayer | 20 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 60 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 12 min | En la misma página |
| ❓ Quiz cronometrado | 20 min | Al final de la teoría |
| 🛠️ Ejercicios | 75 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio (Packet Tracer) | 66 min | [laboratorio.html](laboratorio.html) · `packet_tracer/s16_subnetting_flsm.pkt` |
| 🧾 Cierre | 15 min | — |
| | **268 min** | **4 h 28 min** |

---

## Cierre de la sesión

Mañana se pone todo junto: dada una IP, **a qué subred pertenece**, cómo se comunican las subredes por un router y cómo se diagnostican las averías. Repasa el cálculo de la red con el bloque.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Día 2](../Dia_02/README.md) · [Día 4 →](../Dia_04/README.md)
