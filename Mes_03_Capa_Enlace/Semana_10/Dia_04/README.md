# Semana 10 — Día 4 (jueves)

```text
📅 Día: Semana 10 — Día 4
⏱️ Duración prevista: 4 h 35 min
📚 Objetivo: Dúplex, autonegociación y diagnóstico de enlaces
🛠️ Práctica: Auditar velocidad, dúplex y contadores de tu tarjeta; analizar informes show interfaces
```

---

## De qué va hoy

Hasta ahora, la velocidad y el dúplex «se negocian». Hoy se ve **cómo**, qué pasa cuando falla y cómo se lee un
`show interfaces` para encontrar al culpable.

El centro del día es el **desajuste de dúplex**: el fallo más típico de la capa de enlace, porque el enlace
*sube*, hace *ping* y aun así va lento. Se aprende a reconocerlo por sus contadores (colisiones tardías en un
lado, CRC y runts en el otro) y a evitarlo con una regla sencilla: **los dos extremos en automático, o los dos
forzados igual**.

---

## Objetivos concretos

- Distinguir **half-dúplex** y **full-dúplex** y saber cuándo existe cada uno.
- Explicar cómo funciona la **autonegociación** (pulsos FLP, tabla de prioridad) y la **detección paralela**.
- Predecir el resultado de cualquier combinación de extremos (automático / forzado).
- Leer los contadores de un informe `show interfaces` y deducir la causa.
- Configurar `speed` y `duplex` en un puerto de Cisco IOS y comprobarlo.
- Explicar el papel del **Auto-MDIX** frente a cables directos y cruzados.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso: lo fallado ayer | 18 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 64 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 12 min | En la misma página |
| ❓ Quiz cronometrado | 22 min | Al final de la teoría |
| 🛠️ Ejercicios | 80 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio: auditar un enlace | 64 min | [laboratorio.html](laboratorio.html) |
| 🧾 Cierre | 15 min | — |
| | **275 min** | **4 h 35 min** |

---

## Un aviso sobre las fuentes

El libro cubre los comandos `duplex` y `speed` (apartado 8.3.4) y, en su capítulo de resolución de problemas, que la
autonegociación falla entre fabricantes distintos y que las tramas erróneas sin colisiones apuntan al dúplex. La
presentación Cisco ITN (capítulo 5) añade half/full-dúplex y Auto-MDIX. El mecanismo de la autonegociación (FLP,
prioridades, detección paralela) sale de **IEEE 802.3, cláusula 28**, y se marca con 🟡 en la teoría.

> ⚠️ El informe `show interfaces` de la teoría y los de ejercicios y laboratorio son **ejemplos ilustrativos** con el
> formato de Cisco IOS. No se han podido generar con Packet Tracer (no está instalado en este equipo), y los comandos
> IOS no se han ejecutado. Los datos de la tarjeta (Parte 1 y 2 del laboratorio, en Windows) sí son reales. Los
> comandos de **Linux** no se han podido ejecutar.

---

## Cierre de sesión

Escribe de memoria la regla del dúplex y qué síntoma ves en cada lado de un desajuste.

**Qué reforzar**: que un enlace «up» no es un enlace sano, y la diferencia entre lo que **cree** cada extremo y lo
que **hay** en el cable.

---

## Lo que viene mañana

**Día 5 — Síntesis y test semanal.** Repaso de los cuatro días (del formato 802.3 a la autonegociación),
flashcards de la semana, test de 22 preguntas con desglose por día y hoja de recuperación de errores.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Día 3](../Dia_03/README.md) · [Teoría →](teoria.html)
