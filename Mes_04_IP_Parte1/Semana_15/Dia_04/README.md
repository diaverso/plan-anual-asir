# Semana 15 — Día 4 (jueves)

```text
📅 Día: Semana 15 — Día 4
⏱️ Duración prevista: 4 h 38 min
📚 Objetivo: Elegir la máscara y diagnosticar una red
🛠️ Práctica: 6 ejercicios y laboratorio en Packet Tracer (máscaras erróneas)
```

---

## De qué va hoy

Se da la vuelta al problema: en vez de partir de la máscara, se parte de **cuántos equipos hacen falta** para elegirla. Y se aprende a reconocer cómo falla una máscara equivocada, con averías provocadas en Packet Tracer.

> 🟡 **Fuentes.** Elegir la máscara para un número de equipos sale de Cisco ITN (capítulo 9) y del ejercicio 2 de los apuntes de subredes (4095 equipos); el margen de crecimiento, también de Cisco. La ampliación sobre bits prestados es de Cisco y de los apuntes. Los **síntomas** de una máscara ancha o estrecha están **medidos en Packet Tracer 9.2**: la bibliografía solo da la regla general.
>
> ⚠️ Los programas de Python y los comandos de Packet Tracer se han ejecutado; los de Linux, no.

---

## Objetivos concretos

- Elegir el **prefijo** que cubre un número de equipos (con la puerta de enlace y un margen).
- Comprobar que la **puerta de enlace** está en la red del equipo.
- Distinguir el síntoma de una máscara **ancha** y de una **estrecha**.
- Usar el **TTL** para saber si un ping cruzó routers.
- Entender cómo los bits prestados parten una red (adelanto de la Semana 16).

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso de lo fallado ayer | 20 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 64 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 12 min | En la misma página |
| ❓ Quiz cronometrado | 22 min | Al final de la teoría |
| 🛠️ Ejercicios | 80 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio (Packet Tracer) | 66 min | [laboratorio.html](laboratorio.html) · red de apoyo `packet_tracer/s15_mascaras.pkt` |
| 🧾 Cierre | 14 min | — |
| | **278 min** | **4 h 38 min** |

---

## Cierre de la sesión

Mañana es **viernes**: síntesis de la semana, flashcards y el test semanal. Repasa los cuatro métodos: prefijo ↔ máscara, bloque, ficha completa y elegir la máscara.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Día 3](../Dia_03/README.md) · [Día 5 →](../Dia_05/README.md)
