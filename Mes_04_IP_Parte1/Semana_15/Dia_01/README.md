# Semana 15 — Día 1 (lunes)

```text
📅 Día: Semana 15 — Día 1
⏱️ Duración prevista: 4 h 21 min
📚 Objetivo: La máscara de red y el prefijo: de /n a máscara y a hosts
🛠️ Práctica: 8 ejercicios y laboratorio en Packet Tracer (montar la red)
```

---

## De qué va hoy

La Semana 14 dio tres máscaras fijas, una por clase. Hoy se entiende la **máscara de verdad**: una frontera de unos y ceros que puede estar en cualquier bit. Se aprende a pasar de prefijo a máscara y a calcular cuántos hosts caben.

> 📚 **Fuentes de la teoría.** Libro, apartados 5.2.1 y 5.2.3, y presentaciones de Cisco ITN, capítulos 8 y 9.
>
> ⚠️ El laboratorio se montó y probó con el MCP de Packet Tracer 9.2.

---

## Objetivos concretos

- Explicar que una máscara son **unos seguidos y luego ceros**.
- Escribir los **nueve valores** posibles de un octeto de máscara.
- Pasar de **prefijo a máscara** y de **máscara a prefijo**.
- Calcular los **hosts utilizables** con 2^h − 2.
- **Montar** en Packet Tracer una red con máscara /26 y leer sus máscaras.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso de lo fallado en la Semana 14 | 18 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 62 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 12 min | En la misma página |
| ❓ Quiz cronometrado | 20 min | Al final de la teoría |
| 🛠️ Ejercicios | 72 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio (Packet Tracer) | 62 min | [laboratorio.html](laboratorio.html) · red de apoyo `packet_tracer/s15_mascaras.pkt` |
| 🧾 Cierre | 15 min | — |
| | **261 min** | **4 h 21 min** |

---

## Cierre de la sesión

Mañana se usa la máscara para algo concreto: calcular la **dirección de red** de cualquier IP, incluso cuando la frontera cae en medio de un octeto. Repasa la tabla de los nueve valores y los pesos 128-64-32-16-8-4-2-1.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Semana 14](../../Semana_14/README.md) · [Día 2 →](../Dia_02/README.md)
