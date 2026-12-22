# Semana 15 — Máscaras de red

> ✅ **Semana completa**: cinco días, **4 laboratorios con Packet Tracer** y test semanal.

---

## Tema y objetivos

La Semana 14 dejó tres máscaras fijas, una por clase. Esta semana se **mueve la frontera**: la máscara puede cortar en cualquier bit, y de ella salen la **dirección de red, la difusión y los hosts** de una red de cualquier tamaño.

> **Una máscara son unos seguidos y luego ceros; el prefijo cuenta los unos; el bloque (256 − octeto) dice dónde empiezan las redes.**

Al terminar deberías poder:

1. Pasar de **prefijo a máscara** y de máscara a prefijo, y calcular los **hosts** de una red.
2. Obtener la **dirección de red** de una IP con cualquier máscara, con el AND y con el **tamaño del bloque**.
3. Calcular la **difusión, el primer y último host** y la **ficha completa** de una red.
4. **Elegir la máscara** para un número de equipos y **diagnosticar** una máscara errónea.

---

## Aviso sobre las fuentes de esta semana

La base es el apartado 5.2.1 del libro (prefijos), el ejemplo y los ejercicios de los apuntes de subredes y Cisco ITN (capítulo 9).

> 🟡 **Fuera de la bibliografía** (conocimiento técnico estándar o medido en el simulador): los **nueve valores de un octeto de máscara**, las **máscaras no válidas** (RFC 950), el **método del tamaño del bloque** y la difusión como red + bloque − 1 (equivalentes al AND y al OR binarios, que sí vienen en la bibliografía), y los **síntomas de una máscara ancha o estrecha**, que están **medidos en Packet Tracer 9.2**. El libro solo trata el prefijo de clase; la parte de cálculo se apoya en los apuntes de clase y en Cisco.
>
> ⚠️ Los comandos de Packet Tracer y de Windows y los programas de Python se han ejecutado; los de Linux, no.
>
> 💻 **Packet Tracer es obligatorio** en esta semana: cada laboratorio monta o usa la misma red (dos LAN /26 y un enlace /30), que se enseña a montar desde cero el Día 1. El archivo `packet_tracer/s15_mascaras.pkt` (raíz del proyecto) sirve para comparar.

---

## Conocimientos previos necesarios

| Concepto | De dónde viene |
|---|---|
| Binario, pesos 128-1, AND, OR y NOT | Semana 13 |
| Clases A, B, C y máscaras por defecto | Semana 14, Días 1 y 2 |
| Red, difusión, primer y último host con clase | Semana 14, Día 2 |
| Puerta de enlace y decisión «directo o router» | Semana 14, Día 4 |

---

## Conceptos nuevos

| Concepto | Día | Se usará después en |
|---|---|---|
| Máscara, prefijo /n, nueve valores de octeto y hosts 2^h − 2 | 1 | **Semana 16** (FLSM) |
| Octeto interesante, tamaño del bloque y «misma red» | 2 | **Semanas 16 y 17** (FLSM y VLSM) |
| Difusión, primer y último host con cualquier máscara | 3 | **Semanas 16 a 18** |
| Elegir la máscara por hosts y síntomas de máscaras erróneas | 4 | **Semanas 16 y 17**, y todo el enrutamiento |

---

## Distribución de los cinco días

| Día | Tema | Duración | Materiales |
|-----|------|---------:|------------|
| **[Día 1](Dia_01/README.md)** · lunes | **La máscara y el prefijo**: unos seguidos, /n y hosts | 4 h 21 min | [Teoría y quiz](Dia_01/teoria.html) · [Ejercicios](Dia_01/ejercicios.html) · [Laboratorio](Dia_01/laboratorio.html) |
| **[Día 2](Dia_02/README.md)** · martes | **La dirección de red** con cualquier máscara: bloque y octeto interesante | 4 h 47 min | [Teoría y quiz](Dia_02/teoria.html) · [Ejercicios](Dia_02/ejercicios.html) · [Laboratorio](Dia_02/laboratorio.html) |
| **[Día 3](Dia_03/README.md)** · miércoles | **Difusión, rango de hosts** y hosts utilizables | 4 h 09 min | [Teoría y quiz](Dia_03/teoria.html) · [Ejercicios](Dia_03/ejercicios.html) · [Laboratorio](Dia_03/laboratorio.html) |
| **[Día 4](Dia_04/README.md)** · jueves | **Elegir la máscara** y diagnosticar máscaras erróneas | 4 h 38 min | [Teoría y quiz](Dia_04/teoria.html) · [Ejercicios](Dia_04/ejercicios.html) · [Laboratorio](Dia_04/laboratorio.html) |
| **[Día 5](Dia_05/README.md)** · viernes | Síntesis y **test semanal** de 24 preguntas | 3 h 41 min | [Síntesis y test](Dia_05/teoria.html) · [Recuperación](Dia_05/ejercicios.html) |

**Semana completa: 21 h 36 min.**

---

## Evaluación

- **Quiz diario** al final de cada teoría.
- **Ejercicios** autocorregibles y laboratorio en Packet Tracer con salidas reales.
- **Viernes**: test semanal de 24 preguntas con desglose por día.

Criterios: 70 % test, 30 % ejercicios. Aprobado: 5/10.

---

[🏠 Centro de Aprendizaje](../../web_interactiva/index.html) · [Índice del mes](../README.md)
