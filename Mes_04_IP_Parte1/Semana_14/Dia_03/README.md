# Semana 14 — Día 3 (miércoles)

```text
📅 Día: Semana 14 — Día 3
⏱️ Duración prevista: 4 h 48 min
📚 Objetivo: Direcciones especiales: difusión, multicast, privadas y reservadas
🛠️ Práctica: 8 ejercicios y laboratorio con tu IP y el loopback
```

---

## De qué va hoy

No todas las direcciones sirven para un equipo. Hoy se estudian las que tienen un papel especial: **difusión, multicast** (clases D y E), las **privadas**, el **loopback**, la de **enlace local** y por qué IPv4 se quedó sin direcciones.

> ⚠️ **Fuentes.** El libro (apartado 5.2) tiene erratas: la tabla 5.2 escribe la clase E con el campo «1110» y su rango acaba en 247, y llama «multidifusión o broadcast» a la clase D. Se corrigen en la teoría.
>
> 🟡 Enlace local (169.254/16), TEST-NET, difusión limitada y dirigida salen de Cisco ITN (capítulo 8). Los nombres de RFC y el espacio 100.64/10 se citan como 💡 ampliación. Los comandos de Windows y el programa de Python se han ejecutado; los de Linux, no.

---

## Objetivos concretos

- Distinguir **unicast, difusión y multicast**.
- Reconocer las **clases D y E**.
- Memorizar los **tres bloques privados** y el límite 172.16 – 172.31.
- Reconocer **loopback, enlace local y 0.0.0.0**.
- Clasificar cualquier IP siguiendo un **orden** de comprobaciones.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso de lo fallado ayer | 25 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 66 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 12 min | En la misma página |
| ❓ Quiz cronometrado | 20 min | Al final de la teoría |
| 🛠️ Ejercicios | 80 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio (con escenario en Packet Tracer) | 110 min | [laboratorio.html](laboratorio.html) · archivo `packet_tracer/s14_clases_abc.pkt` |
| 🧾 Cierre | 20 min | — |
| | **333 min** | **5 h 33 min** |

---

## Cierre de la sesión

Mañana se junta todo en situaciones reales: configurar un equipo (IP, máscara y puerta de enlace), decidir si dos equipos se hablan directamente, y detectar errores de configuración. Repasa los tres bloques privados y la ficha de red del Día 2.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Día 2](../Dia_02/README.md) · [Día 4 →](../Dia_04/README.md)
