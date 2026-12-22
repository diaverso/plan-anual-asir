# Semana 16 — Día 4 (jueves)

```text
📅 Día: Semana 16 — Día 4
⏱️ Duración prevista: 4 h 51 min
📚 Objetivo: ¿A qué subred pertenece una IP? Router entre subredes y diagnóstico
🛠️ Práctica: 7 ejercicios y laboratorio en Packet Tracer (averías de direccionamiento)
```

---

## De qué va hoy

Hoy se une todo: localizar la **subred de una IP**, comprobar si dos equipos están en la **misma subred**, entender por qué entre subredes hace falta un **router**, escribir la **tabla de direccionamiento** de una empresa y diagnosticar averías.

> 🟡 **Fuentes.** Los ejemplos de «¿a qué subred pertenece?» y los ejercicios de misma subred y máscara para 4 095 equipos salen de los apuntes de subredes de clase. La necesidad de un router entre redes sale del libro (ejemplo 5.6). Los síntomas de las averías salen de **pruebas en Packet Tracer 9.2**, no de la bibliografía; el diagnóstico en orden es práctica habitual.
>
> ⚠️ **Packet Tracer difiere de un equipo real:** acepta una máscara de menos prefijo (proxy ARP), una puerta de enlace de otra subred y una IP igual a la red o a la difusión. Se avisa en la teoría y en el laboratorio.
>
> ⚠️ Los comandos de Packet Tracer y los programas de Python se han ejecutado; los de Linux, no.

---

## Objetivos concretos

- Hallar la **subred** de una IP y su número de orden.
- Decidir si dos IP están en la **misma subred**.
- Explicar por qué una subred necesita **su propia puerta de enlace** dentro de ella.
- Redactar una **tabla de direccionamiento**.
- **Diagnosticar** una IP de otra subred, una ruta ausente y los errores que el simulador perdona.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso de lo fallado ayer | 22 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 64 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 12 min | En la misma página |
| ❓ Quiz cronometrado | 22 min | Al final de la teoría |
| 🛠️ Ejercicios | 80 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio (Packet Tracer) | 76 min | [laboratorio.html](laboratorio.html) · `packet_tracer/s16_subnetting_flsm.pkt` |
| 🧾 Cierre | 15 min | — |
| | **291 min** | **4 h 51 min** |

---

## Cierre de la sesión

Mañana, viernes: **síntesis, test semanal y examen mensual del Mes 4**. Repasa las fichas de los cuatro días y, sobre todo, lo fallado en las Semanas 13 a 16: el examen te lo recuerda al abrirlo.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Día 3](../Dia_03/README.md) · [Día 5 →](../Dia_05/README.md)
