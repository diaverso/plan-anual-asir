# Semana 15 — Día 2 (martes)

```text
📅 Día: Semana 15 — Día 2
⏱️ Duración prevista: 4 h 47 min
📚 Objetivo: La dirección de red con cualquier máscara: octeto interesante y bloque
🛠️ Práctica: 7 ejercicios y laboratorio en Packet Tracer (IP en la mitad equivocada)
```

---

## De qué va hoy

Ayer se entendió la máscara. Hoy se usa para lo principal: obtener la **dirección de red** de una IP cuando la frontera cae en medio de un octeto. Se hace con el AND en binario y con un atajo, el **tamaño del bloque**.

> 🟡 **Fuentes.** El AND de la IP con la máscara sale del libro (apartado 5.2.2) y de los apuntes de subredes, de donde se toman los ejemplos de `199.134.3.72/27` y de `174.25.129.45/18`. El **método del tamaño del bloque** no está desarrollado en la bibliografía: es un atajo habitual de los cursos Cisco que equivale al AND en binario, y así se comprueba en la teoría.
>
> ⚠️ Los programas de Python y los comandos de Packet Tracer se han ejecutado; los de Linux, no.

---

## Objetivos concretos

- Localizar el **octeto interesante** de una máscara.
- Calcular el **tamaño del bloque** (256 − octeto).
- Obtener la **dirección de red** con el bloque y comprobarla con el AND en binario.
- Decidir si dos IP están en la **misma red**.
- Provocar y arreglar una IP en la «mitad equivocada» en Packet Tracer.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso de lo fallado ayer | 20 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 66 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 12 min | En la misma página |
| ❓ Quiz cronometrado | 20 min | Al final de la teoría |
| 🛠️ Ejercicios | 84 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio (Packet Tracer) | 70 min | [laboratorio.html](laboratorio.html) · red de apoyo `packet_tracer/s15_mascaras.pkt` |
| 🧾 Cierre | 15 min | — |
| | **287 min** | **4 h 47 min** |

---

## Cierre de la sesión

Mañana, con la red calculada, se completa la ficha: **difusión, primer y último host y número de hosts**, para cualquier máscara. Repasa el método del bloque: la difusión sale de él.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Día 1](../Dia_01/README.md) · [Día 3 →](../Dia_03/README.md)
