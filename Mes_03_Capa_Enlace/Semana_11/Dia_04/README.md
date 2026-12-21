# Semana 11 — Día 4 (jueves)

```text
📅 Día: Semana 11 — Día 4
⏱️ Duración prevista: 4 h 49 min
📚 Objetivo: Configurar un conmutador Cisco: modos, gestión, seguridad de puerto y PortFast
🛠️ Práctica: Escribir la configuración completa de un conmutador de oficina
```

---

## De qué va hoy

Hasta ahora el conmutador funcionaba solo. Hoy se **administra**: los modos de la línea de comandos, las contraseñas
(`enable secret`, consola y `vty` con `login`), la **IP de gestión** en la interfaz virtual de la VLAN 1, la diferencia
entre *running-config* y *startup-config*, los comandos `show` que enseñan la tabla CAM y el árbol de expansión, la
**seguridad de puerto** y **PortFast**.

---

## Objetivos concretos

- Reconocer el modo en el que estás por el indicador y moverte entre modos.
- Configurar nombre y contraseñas de acceso, y saber por qué hace falta `login`.
- Dar una IP de gestión a un conmutador de capa 2 y guardar la configuración.
- Consultar la tabla de MAC, el estado de los puertos y el árbol de expansión.
- Configurar la seguridad de puerto y reactivar un puerto `err-disabled`.
- Aplicar PortFast solo donde corresponde.
- Traducir la sintaxis antigua del libro a la de un IOS actual.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso: bucles y STP de ayer | 20 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 66 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 12 min | En la misma página |
| ❓ Quiz cronometrado | 22 min | Al final de la teoría |
| 🛠️ Ejercicios | 84 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio: configurar un conmutador | 68 min | [laboratorio.html](laboratorio.html) |
| 🧾 Cierre | 17 min | — |
| | **289 min** | **4 h 49 min** |

---

## Un aviso sobre las fuentes

El libro (apartado 8.3) cubre los modos, el ejemplo de configuración inicial, la copia a TFTP y la tabla de MAC. Pero
**varios de sus comandos son de la sintaxis antigua** (`set spantree portfast enable`, `port security action ...`):
la teoría y el ejercicio 5 dan las formas actuales, que salen de la documentación de Cisco IOS y van marcadas con 🟡.

> ⚠️ **Packet Tracer no está instalado** en el equipo de desarrollo: los comandos y las salidas ilustrativas del
> laboratorio **no se han ejecutado en un aparato**. La comprobación de la página solo busca los comandos
> imprescindibles en el texto que se pega.

---

## Cierre de sesión

Sin mirar: escribe, en orden, los comandos para dejar un puerto de PC con seguridad (máximo 1, sticky, violación
shutdown) y PortFast, y el que guarda la configuración.

**Qué reforzar**: sin `login` la contraseña no se pide, y sin `copy running-config startup-config` todo se pierde al reiniciar.

---

## Lo que viene mañana

**Día 5 — Síntesis y test semanal.** Repaso de los cuatro días, flashcards de toda la semana y test cronometrado de 22
preguntas con desglose por día.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [← Día 3](../Dia_03/README.md) · [Teoría →](teoria.html)
