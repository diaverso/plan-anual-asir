# Semana 15 — Día 3 (miércoles)

```text
📅 Día: Semana 15 — Día 3
⏱️ Duración prevista: 4 h 09 min
📚 Objetivo: Difusión, rango de hosts y hosts utilizables con cualquier máscara
🛠️ Práctica: 7 ejercicios y laboratorio en Packet Tracer (direcciones reservadas)
```

---

## De qué va hoy

Con la red ya calculada, se completa la ficha: **dirección de difusión, primer y último host y número de hosts**, para cualquier máscara. La red y la difusión no se asignan a ningún equipo, y un router lo comprueba por ti.

> 🟡 **Fuentes.** La tabla de red, difusión, primera y última dirección de las subredes /27 sale de los apuntes de subredes; red OR NOT máscara, de los apuntes de direccionamiento y de Cisco ITN (capítulos 8 y 9); la fórmula 2^n − 2, de Cisco ITN (capítulo 9). La difusión como **red + bloque − 1** es el atajo de ayer aplicado al otro extremo: no está así en la bibliografía, pero equivale a la operación binaria.
>
> ⚠️ Lo que hace Packet Tracer con las direcciones de red y de difusión (rechazo en el router, aceptación en el PC) está **medido en el simulador**; los programas de Python se han ejecutado; Linux no.

---

## Objetivos concretos

- Calcular la **difusión** con el bloque y comprobarla con red OR NOT máscara.
- Obtener el **primer y último host** y el **número de hosts**.
- Rellenar la **ficha completa** de una red con cualquier máscara.
- Saber que la **red y la difusión no se asignan**.
- Ver cómo un router rechaza esas direcciones.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso de lo fallado ayer | 16 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 60 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 10 min | En la misma página |
| ❓ Quiz cronometrado | 20 min | Al final de la teoría |
| 🛠️ Ejercicios | 68 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio (Packet Tracer) | 60 min | [laboratorio.html](laboratorio.html) · red de apoyo `packet_tracer/s15_mascaras.pkt` |
| 🧾 Cierre | 15 min | — |
| | **249 min** | **4 h 09 min** |

---

## Cierre de la sesión

Mañana se da la vuelta al problema: en vez de partir de la máscara, se parte de **cuántos equipos hacen falta** para elegir la máscara. Repasa 2^h − 2 y la tabla de /24 a /30.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Día 2](../Dia_02/README.md) · [Día 4 →](../Dia_04/README.md)
