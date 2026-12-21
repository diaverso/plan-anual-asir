# Semana 11 — Switches: funcionamiento, tabla CAM y STP

> ✅ **Semana completa**: cinco días, **4 laboratorios** y test semanal.

---

## Tema y objetivos

La Semana 10 fue Ethernet: cómo viaja una trama. Esta semana se abre el aparato que la reparte: el **conmutador**.
Se estudia cómo decide, cuánto tarda, qué le ocurre a una red con dos caminos y cómo se configura uno real.

> **Un conmutador aprende del origen, decide por el destino, y necesita STP en cuanto hay un bucle.**

Al terminar deberías poder:

1. Aplicar la regla **origen → aprende, destino → decide** y distinguir **reenviar, filtrar e inundar**.
2. Describir la **tabla CAM**, su envejecimiento y el ataque de **desbordamiento**.
3. Calcular el **tiempo de serialización** y comparar **almacenar y reenviar** con la **conmutación por corte**.
4. Explicar el papel de la **memoria intermedia** y calcular la **capacidad de conmutación**.
5. Explicar por qué un **bucle** provoca una tormenta de difusión.
6. Elegir la **raíz**, calcular **costes** y asignar los **roles de puerto** de STP.
7. Configurar un conmutador **Cisco**: modos, contraseñas, IP de gestión, seguridad de puerto y PortFast.

---

## Aviso sobre las fuentes de esta semana

El libro trata el conmutador en el apartado 4.3.1 y en el 8.3 (tabla CAM, caminos redundantes, resumen de STP y RSTP,
configuración en Cisco). Los **métodos de reenvío, el búfer y los tipos de conmutador** salen de la presentación Cisco ITN
(capítulo 5). Los **valores numéricos de STP** (prioridad, costes, temporizadores) salen de IEEE 802.1D y de Cisco, y se marcan con 🟡.

> ⚠️ **`fuentes.md` señala el apartado 4.1 para el conmutador, pero ese apartado trata módems, tarjetas de red, concentradores
> y puntos de acceso.** La información está en 4.3.1, 4.4 y 8.3.

> ⚠️ **El libro usa sintaxis antigua de Cisco** (`set spantree portfast enable`, `port security action ...`). El Día 4 da las
> formas actuales, y las compara una a una.

> ⚠️ Los comandos de IOS y sus salidas son **ilustrativos**: Packet Tracer no está instalado en el equipo de desarrollo.
> Los comandos de **Linux** no se han podido ejecutar. Los de Windows y `tshark` sí están probados. En el equipo de
> referencia, la captura de **BPDU reales** dio 0 resultados (una red doméstica no ejecuta STP); el laboratorio del Día 3
> no depende de ello.

---

## Conocimientos previos necesarios

| Concepto | De dónde viene |
|---|---|
| La trama y la dirección MAC | Semana 9 |
| ARP (IP → MAC) | Semana 9, Día 5 |
| Dominios de colisión; CSMA/CD | Semana 10 |
| Dúplex y autonegociación | Semana 10, Día 4 |
| Concentrador frente a conmutador | Mes 1, Semana 4 |

---

## Conceptos nuevos

| Concepto | Día | Se usará después en |
|---|---|---|
| Aprender, reenviar, filtrar e inundar | 1 | Toda la semana; **Semana 13** (VLAN) |
| Tabla CAM y su desbordamiento | 1 | Seguridad (Mes 11) |
| Almacenar y reenviar, corte, búfer | 2 | Calidad de servicio |
| Bucle y tormenta de difusión | 3 | Diagnóstico de redes |
| STP: raíz, costes, roles y estados | 3 | **Semana 33** (RSTP y PVST+) |
| Modos de la CLI de Cisco, IP de gestión | 4 | Todo el curso de Cisco |
| Seguridad de puerto y PortFast | 4 | Mes 11 |

---

## Distribución de los cinco días

| Día | Tema | Duración | Materiales |
|-----|------|---------:|------------|
| **[Día 1](Dia_01/README.md)** · lunes | **El conmutador por dentro**: aprender, decidir y la tabla CAM | 4 h 13 min | [Teoría y quiz](Dia_01/teoria.html) · [Ejercicios](Dia_01/ejercicios.html) · [Laboratorio](Dia_01/laboratorio.html) |
| **[Día 2](Dia_02/README.md)** · martes | **Cuánto tarda**: métodos de reenvío, memoria y tipos | 4 h 09 min | [Teoría y quiz](Dia_02/teoria.html) · [Ejercicios](Dia_02/ejercicios.html) · [Laboratorio](Dia_02/laboratorio.html) |
| **[Día 3](Dia_03/README.md)** · miércoles | **Bucles y STP**: la raíz, los costes y los puertos bloqueados | 4 h 14 min | [Teoría y quiz](Dia_03/teoria.html) · [Ejercicios](Dia_03/ejercicios.html) · [Laboratorio](Dia_03/laboratorio.html) |
| **[Día 4](Dia_04/README.md)** · jueves | **Configurar un conmutador Cisco**: modos, seguridad y PortFast | 4 h 49 min | [Teoría y quiz](Dia_04/teoria.html) · [Ejercicios](Dia_04/ejercicios.html) · [Laboratorio](Dia_04/laboratorio.html) |
| **[Día 5](Dia_05/README.md)** · viernes | Síntesis y **test semanal** de 22 preguntas | 3 h 26 min | [Síntesis y test](Dia_05/teoria.html) · [Recuperación](Dia_05/ejercicios.html) |

**Semana completa: 20 h 51 min.**

---

## Evaluación

- **Quiz diario** al final de cada teoría.
- **Ejercicios** autocorregibles y laboratorio con datos del propio equipo.
- **Viernes**: test semanal de 22 preguntas con desglose por día.

Criterios: 70 % test, 30 % ejercicios. Aprobado: 5/10.

---

[🏠 Centro de Aprendizaje](../../web_interactiva/index.html) · [Índice del mes](../README.md) · [← Semana 10](../Semana_10/README.md)
