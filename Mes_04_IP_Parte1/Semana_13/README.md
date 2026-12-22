# Semana 13 — Sistemas de numeración

> ✅ **Semana completa**: cinco días, **4 laboratorios** y test semanal.

---

## Tema y objetivos

El Mes 3 terminó con la capa de enlace. Empieza ahora el direccionamiento IP, y una dirección IPv4 son **32 bits** escritos como cuatro números. Para entender las máscaras y el subnetting hay que
manejar el **binario** con soltura. Esta semana se aprende a pasar entre **decimal, binario y hexadecimal**, y se añaden las operaciones lógicas que usarán las máscaras.

> **Una IPv4 son cuatro octetos de 8 bits; con los pesos 128, 64, 32, 16, 8, 4, 2, 1 se pasa de un sistema a otro sin calculadora.**

Al terminar deberías poder:

1. Explicar qué es un sistema **posicional** y por qué las redes usan binario.
2. Convertir **binario → decimal** sumando pesos, y calcular el rango de *n* bits (0 a 2ⁿ − 1).
3. Convertir **decimal → binario** por divisiones sucesivas y por pesos, y escribir una IPv4 en binario.
4. Usar el **hexadecimal**: pasar a binario por grupos de 4 bits y leer una MAC.
5. Aplicar **AND, OR y NOT** a octetos, y el AND de una IP con una máscara.
6. Recitar las potencias de 2 hasta 2¹⁶ y sumar en binario.

---

## Aviso sobre las fuentes de esta semana

La base es el apartado 1.1 del libro (sistemas de numeración) y los apuntes de conversiones de clase.

> ⚠️ **Erratas del libro, corregidas en las páginas:** el rango `[0, 2^(n−1)]` debe ser `2ⁿ − 1`; el ejemplo 1.6 muestra 0,81225 en lugar de 0,8125; el ejemplo 1.9 `(5F6C.AB8)₁₆` pierde un bit
> (correcto: 101111101101100.101010111); y la tabla 1.2 escribe 22 con 9 bits (debería ser 00010110).
>
> 🟡 **Fuera de la bibliografía:** las operaciones **AND, OR y NOT** y la **suma binaria** no están en el libro; salen de la presentación Cisco ITN (capítulo 8) y de la lógica booleana. El método de los
> **pesos por restas** también es de Cisco. Cada página lo marca.
>
> ⚠️ Los comandos de **Windows** y los scripts de **Python** se han ejecutado. Los de **Linux** (`bc`, `ip`, `nmcli`, `printf`) no se han podido probar. No hace falta Packet Tracer.
>
> 🔒 Los laboratorios usan tus datos reales (IP, MAC). No los publiques en foros.

---

## Conocimientos previos necesarios

| Concepto | De dónde viene |
|---|---|
| La dirección MAC y sus bits I/G y U/L | Semana 9 |
| Una IPv4 como cuatro números separados por puntos | Mes 1, Semana 2 |
| Máscara de subred (idea básica) | Mes 1 |

---

## Conceptos nuevos

| Concepto | Día | Se usará después en |
|---|---|---|
| Sistema posicional, base y peso | 1 | Toda la semana |
| Binario ↔ decimal, rango 2ⁿ − 1 | 1 | **Semana 14** (clases), **Semana 15** (máscaras) |
| Divisiones sucesivas y pesos; IPv4 en binario | 2 | **Semanas 15 y 16** (subnetting) |
| Hexadecimal y nibble | 3 | **Semana 21** (IPv6) |
| AND, OR, NOT; IP AND máscara | 4 | **Semana 15** (dirección de red) |
| Potencias de 2 y suma binaria | 4 | **Semana 16** (cuántas subredes y hosts) |

---

## Distribución de los cinco días

| Día | Tema | Duración | Materiales |
|-----|------|---------:|------------|
| **[Día 1](Dia_01/README.md)** · lunes | **Binario**: sistemas posicionales, pesos y rango | 4 h 52 min | [Teoría y quiz](Dia_01/teoria.html) · [Ejercicios](Dia_01/ejercicios.html) · [Laboratorio](Dia_01/laboratorio.html) |
| **[Día 2](Dia_02/README.md)** · martes | **Decimal a binario**: divisiones, pesos y la IPv4 | 4 h 19 min | [Teoría y quiz](Dia_02/teoria.html) · [Ejercicios](Dia_02/ejercicios.html) · [Laboratorio](Dia_02/laboratorio.html) |
| **[Día 3](Dia_03/README.md)** · miércoles | **Hexadecimal**: nibbles, conversiones y MAC | 4 h 57 min | [Teoría y quiz](Dia_03/teoria.html) · [Ejercicios](Dia_03/ejercicios.html) · [Laboratorio](Dia_03/laboratorio.html) |
| **[Día 4](Dia_04/README.md)** · jueves | **Las tres bases y la lógica binaria**: AND, OR, NOT, potencias y suma | 4 h 43 min | [Teoría y quiz](Dia_04/teoria.html) · [Ejercicios](Dia_04/ejercicios.html) · [Laboratorio](Dia_04/laboratorio.html) |
| **[Día 5](Dia_05/README.md)** · viernes | Síntesis y **test semanal** de 24 preguntas | 3 h 02 min | [Síntesis y test](Dia_05/teoria.html) · [Recuperación](Dia_05/ejercicios.html) |

**Semana completa: 21 h 53 min.**

---

## Evaluación

- **Quiz diario** al final de cada teoría.
- **Ejercicios** autocorregibles y laboratorio con datos del propio equipo.
- **Viernes**: test semanal de 24 preguntas con desglose por día.

Criterios: 70 % test, 30 % ejercicios. Aprobado: 5/10.

---

[🏠 Centro de Aprendizaje](../../web_interactiva/index.html) · [Índice del mes](../README.md)
