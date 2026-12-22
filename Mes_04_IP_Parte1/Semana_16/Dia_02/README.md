# Semana 16 — Día 2 (martes)

```text
📅 Día: Semana 16 — Día 2
⏱️ Duración prevista: 4 h 43 min
📚 Objetivo: FLSM: dado el número de subredes, máscara y tabla completa
🛠️ Práctica: 8 ejercicios y laboratorio en Packet Tracer (leer subredes y construir la tabla)
```

---

## De qué va hoy

Hoy se resuelve el problema típico del administrador: **«tengo esta red y necesito N subredes»**. El método tiene cinco pasos siempre iguales (n, máscara, hosts, salto y tabla) y funciona igual con clases C, B y A.

> 🟡 **Fuentes.** El método completo sale de la guía docente (apartado 8.3.1, ejemplo de 192.168.1.0 con 5 subredes) y de los apuntes de subredes de clase (ejemplo de 199.134.3.0). Los ejemplos de clase B y A siguen la misma lógica; todas las cifras están **recalculadas y comprobadas con un programa** (las soluciones de alumno de `pdf_markdown` traen errores, p. ej. dan 10 bits para 100 subredes de una clase A, cuando bastan 7).
>
> ⚠️ Los comandos de Packet Tracer y los programas de Python se han ejecutado; los de Linux, no.

---

## Objetivos concretos

- Aplicar los **cinco pasos** del método FLSM por número de subredes.
- Construir la **tabla de direccionamiento** (red, primer host, último host, difusión).
- Calcular la **subred número k** con el salto.
- Aplicar el método a **clases B y A**, donde el salto cae en el tercer o segundo octeto.
- Comprobar en Packet Tracer que **no hay hueco** para una subred que solape.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso de lo fallado ayer | 20 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 62 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 12 min | En la misma página |
| ❓ Quiz cronometrado | 20 min | Al final de la teoría |
| 🛠️ Ejercicios | 80 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio (Packet Tracer) | 72 min | [laboratorio.html](laboratorio.html) · `packet_tracer/s16_subnetting_flsm.pkt` |
| 🧾 Cierre | 17 min | — |
| | **283 min** | **4 h 43 min** |

---

## Cierre de la sesión

Mañana se invierte el problema: dado el número de **hosts** que necesita cada red, elegir la máscara, y combinar «N subredes con al menos M hosts». Repasa «hosts = 2^h − 2» y cómo se elige h.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Día 1](../Dia_01/README.md) · [Día 3 →](../Dia_03/README.md)
