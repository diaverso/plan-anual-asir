# Semana 11 — Día 3 (miércoles)

```text
📅 Día: Semana 11 — Día 3
⏱️ Duración prevista: 4 h 14 min
📚 Objetivo: Bucles, tormentas de difusión y el árbol de expansión (STP)
🛠️ Práctica: Simular la elección de STP y buscar BPDU reales
```

---

## De qué va hoy

Ayer el conmutador era rápido; hoy se ve qué ocurre cuando **la red tiene dos caminos** entre los mismos puntos. La
trama Ethernet no lleva TTL, así que un bucle provoca **tormentas de difusión**, tramas duplicadas y una tabla CAM
inestable. **STP** (802.1D) deja todos los cables pero **bloquea los puertos justos** para formar un árbol sin
ciclos: elige una raíz, un puerto raíz por conmutador, un puerto designado por enlace, y bloquea el resto.

---

## Objetivos concretos

- Explicar por qué un bucle de capa 2 no se corta solo y qué tres efectos produce.
- Elegir el puente raíz comparando **prioridad y MAC**.
- Calcular el **coste de un camino** (10 Mbps = 100, 100 Mbps = 19, 1 Gbps = 4, 10 Gbps = 2).
- Asignar el rol de cada puerto en una topología de tres o cuatro conmutadores.
- Conocer los estados de STP, los temporizadores y el peor tiempo de convergencia (50 s).
- Saber qué mejora RSTP.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso: métodos de reenvío de ayer | 18 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 64 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 12 min | En la misma página |
| ❓ Quiz cronometrado | 22 min | Al final de la teoría |
| 🛠️ Ejercicios | 70 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio: simular STP | 52 min | [laboratorio.html](laboratorio.html) |
| 🧾 Cierre | 16 min | — |
| | **254 min** | **4 h 14 min** |

---

## Un aviso sobre las fuentes

El libro (apartado 8.3) plantea el problema de los caminos redundantes y resume STP y RSTP en cuatro pasos. Los
**valores numéricos** —prioridad 32768, costes 19 y 4, temporizadores de 2, 15 y 20 s, dirección de los BPDU— salen
de IEEE 802.1D y de Cisco, y van marcados con 🟡. RSTP, PVST+ y la protección de STP se tratarán en la Semana 33.

> ⚠️ El simulador de la Parte 1 está **ejecutado**: sus salidas coinciden con la teoría. La captura de **BPDU reales**
> no se pudo comprobar con datos: en la red doméstica de referencia, 40 s de captura dieron 0 BPDU, porque no hay
> conmutadores con STP. El laboratorio lo explica y no depende de ello para aprobar.

---

## Cierre de sesión

Sin mirar: dibuja el triángulo A–B–C del ejemplo (100 Mbps entre A y B; 1 Gbps en los otros dos), elige la raíz y
marca el puerto bloqueado.

**Qué reforzar**: STP compara **costes**, no saltos. Y la prioridad se mira antes que la MAC.

---

## Lo que viene mañana

**Día 4 — Configurar un conmutador Cisco.** Hasta hoy el conmutador era una caja que funcionaba sola; mañana se
configura: modos, contraseñas, dirección de gestión, tabla de MAC, seguridad de puerto y PortFast.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Día 2](../Dia_02/README.md) · [Teoría →](teoria.html)
