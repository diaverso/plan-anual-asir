# Semana 10 — Día 1 (lunes)

```text
📅 Día: Semana 10 — Día 1
⏱️ Duración prevista: 4 h 44 min
📚 Objetivo: Ethernet y la familia IEEE 802.3
🛠️ Práctica: Mirar tu tarjeta y capturar tramas reales con tshark
```

---

## De qué va hoy

La semana pasada viste el **problema** de la capa de enlace. Esta semana se estudia la **solución que ganó**: Ethernet. Hoy, de dónde viene, cómo se lee un nombre como 10BASE-T y por qué una tecnología de 1976 sigue funcionando a 100 Gbps.

---

## Objetivos concretos

- Distinguir **Ethernet** de **IEEE 802.3** y situarlos en el modelo.
- **Leer** un nombre del tipo 10BASE-T o 1000BASE-SX.
- Describir las tres variantes de **10 Mbps** y el paso del bus a la estrella.
- Explicar por qué un hub es estrella física y **bus lógico**.
- Enumerar las enmiendas principales de la familia y **qué conservaron** de la trama.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso: lo fallado del viernes | 20 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 66 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 12 min | En la misma página |
| ❓ Quiz cronometrado | 22 min | Al final de la teoría |
| 🛠️ Ejercicios | 82 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio: tu tarjeta y tus tramas | 66 min | [laboratorio.html](laboratorio.html) |
| 🧾 Cierre | 16 min | — |
| | **284 min** | **4 h 44 min** |

---

## Un aviso sobre las fuentes

El libro cubre Ethernet en **un único apartado corto** (2.3.8): origen, la norma 802.3 y una tabla de variantes. De ahí salen los nombres de 10 Mbps a 10 Gbps y los competidores (Token Ring, FDDI, 100VG-AnyLAN). Lo demás se apoya en la presentación **Cisco ITN, capítulo 5** (subcapas, velocidades, alcances de 10 Mbps) y en **IEEE 802.3** (regla de lectura de los nombres, enmiendas y fechas). Cada página lo marca donde corresponde.

> ⚠️ **Inconsistencia detectada.** El libro dice que IEEE 802.3 «fue elaborado en 1990»; el IEEE lo publicó en 1983, y lo que es de 1990 es la enmienda 802.3i (10BASE-T). El material usa las fechas del IEEE.

---

## Cierre de sesión

Apunta el nombre IEEE de tu enlace y la velocidad que negocia tu tarjeta, y explica con tus palabras si coincide con su máximo.

**Qué reforzar**: la diferencia entre **topología física y lógica**: es la que más se confunde y vuelve con VLAN en el Mes 9.

---

## Lo que viene mañana

**Día 2 — CSMA/CD.** La semana pasada viste que existe la contienda; mañana, el método exacto de Ethernet, con números: por qué la trama mínima es de 64 bytes y cuánto espera un equipo tras chocar.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Semana 9](../../Semana_09/Dia_05/README.md) · [Teoría →](teoria.html)
