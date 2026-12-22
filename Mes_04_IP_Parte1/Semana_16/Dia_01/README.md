# Semana 16 — Día 1 (lunes)

```text
📅 Día: Semana 16 — Día 1
⏱️ Duración prevista: 4 h 14 min
📚 Objetivo: Por qué y cómo se divide una red: bits prestados
🛠️ Práctica: 7 ejercicios y laboratorio en Packet Tracer (montar una red partida)
```

---

## De qué va hoy

La Semana 15 enseñó a **leer** una máscara. Hoy se da el paso contrario: **repartir** una red entre varios departamentos. Se ve por qué se parten las redes, que la dirección pasa a tener tres niveles (red, subred y host) y cómo se «piden bits prestados» a la parte de host.

> 🟡 **Fuentes.** Los motivos y los tres niveles salen del libro (apartado 5.2.3) y de la guía docente (apartados 8.1 y 8.2). Los bits prestados y la fórmula de subredes salen de los apuntes de subredes y de la guía (8.3.1); los hosts 2^h − 2, de Cisco ITN (capítulo 9).
>
> ⚠️ **Discrepancia entre fuentes:** el libro (ejemplo 10.3) cuenta 2^n − 1 subredes, con la regla antigua que descartaba la subred de ceros y la de unos; los apuntes, la guía y Packet Tracer usan las 2^n. Aquí se usan las 2^n.
>
> ⚠️ Los comandos de Packet Tracer y Windows y el programa de Python se han ejecutado; los de Linux, no. El laboratorio se montó y probó con el MCP de Packet Tracer 9.2.

---

## Objetivos concretos

- Explicar **tres ventajas** de dividir una red en subredes.
- Distinguir los **tres niveles** de una dirección: red, subred y host.
- Calcular las **subredes** (2^n), el **prefijo** y los **hosts** al pedir n bits prestados.
- Entender que cada subred **pierde dos direcciones** y que más subredes dan menos hosts.
- **Montar** en Packet Tracer una clase C partida en cuatro subredes /26.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso de lo fallado en la Semana 15 | 18 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 55 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 12 min | En la misma página |
| ❓ Quiz cronometrado | 20 min | Al final de la teoría |
| 🛠️ Ejercicios | 68 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio (Packet Tracer) | 66 min | [laboratorio.html](laboratorio.html) · red de apoyo `packet_tracer/s16_subnetting_flsm.pkt` |
| 🧾 Cierre | 15 min | — |
| | **254 min** | **4 h 14 min** |

---

## Cierre de la sesión

Mañana se hace el método completo: dado un número de subredes, sacar la máscara y **la tabla de todas las subredes** (red, rango, difusión). Repasa el tamaño del bloque (256 − octeto de la máscara) de la Semana 15.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Semana 15](../../Semana_15/README.md) · [Día 2 →](../Dia_02/README.md)
