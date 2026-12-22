# Semana 14 — Día 1 (lunes)

```text
📅 Día: Semana 14 — Día 1
⏱️ Duración prevista: 4 h 16 min
📚 Objetivo: La dirección IPv4: red, host y clases A, B y C
🛠️ Práctica: 8 ejercicios y laboratorio con tu propia IP
```

---

## De qué va hoy

Una IPv4 son 32 bits con dos partes: la **red** y el **host**. Hoy se aprende cómo se reparten esos bits en el sistema por **clases**, cómo se reconoce la clase y cuántos equipos caben en cada una.

> ⚠️ **Fuentes.** Apartado 5.2 del libro. Tiene tres erratas que se corrigen en la teoría: la tabla 5.2 da 127 redes de clase A (son 128, de las que 126 se usan), la clase E aparece con el mismo campo que la D y su rango acaba en 247 en lugar de 255.

---

## Objetivos concretos

- Describir una IPv4 como 32 bits con parte de red y parte de host.
- Reconocer la **clase** (A, B o C) por el primer octeto.
- Escribir el **prefijo** por defecto: /8, /16, /24.
- Calcular los hosts de una red: **2ʰ − 2**.
- Identificar la dirección de **red** y la de **difusión** de una dirección con clase.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso de lo fallado en la Semana 13 | 15 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 66 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 10 min | En la misma página |
| ❓ Quiz cronometrado | 20 min | Al final de la teoría |
| 🛠️ Ejercicios | 75 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio (con escenario en Packet Tracer) | 120 min | [laboratorio.html](laboratorio.html) · archivo `packet_tracer/s14_clases_abc.pkt` |
| 🧾 Cierre | 10 min | — |
| | **316 min** | **5 h 16 min** |

---

## Cierre de la sesión

Anota las clases y los rangos que has dudado: mañana se usan para **calcular** la máscara, la red, la difusión y el rango de hosts de cualquier dirección. Si todavía confundes 191 y 192, repite el ejercicio 2.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Semana 13](../../Semana_13/Dia_05/README.md) · [Día 2 →](../Dia_02/README.md)
