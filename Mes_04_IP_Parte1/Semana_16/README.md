# Semana 16 — Subnetting básico (FLSM)

> ✅ **Semana completa**: cinco días, **4 laboratorios con Packet Tracer**, test semanal y examen mensual del Mes 4.

---

## Tema y objetivos

Con la máscara dominada, se **reparte una red** en subredes del mismo tamaño (FLSM, *Fixed Length Subnet Mask*): se piden bits prestados a la parte de host y cada combinación es una subred.

> **Pide bits al host: 2^n subredes, prefijo + n, y cada subred tiene 2^h − 2 hosts.**

Al terminar deberías poder:

1. Dividir una red en **N subredes** (por bits prestados) y construir la **tabla de subredes**.
2. Dividir una red para **H hosts** por subred y decidir si un requisito doble **cabe**.
3. Decir **a qué subred pertenece** una IP.
4. **Configurar y diagnosticar** una red subneteada en Packet Tracer (solapes, gateway y rutas).

---

## Fuentes de esta semana

Libro, apartados 5.2.3 y 10.4.1 (ejemplos 5.6 y 10.3), y presentaciones de Cisco ITN, capítulos 8 y 9. Los síntomas de averías y las salidas de los laboratorios se obtuvieron en Packet Tracer 9.2.

> El ejemplo 10.3 del libro cuenta 2^n − 1 subredes porque no usa la de ceros; Cisco cuenta las 2^n, que es lo que se usa aquí. El libro da 954 direcciones libres en la tercera subred de ese ejemplo; la resta (2046 − 1200) da **846**.

💻 **Packet Tracer es obligatorio**: se monta la red `192.168.20.0/24` en cuatro subredes /26 con dos routers. El archivo `packet_tracer/s16_subnetting_flsm.pkt` sirve para comparar.

---

## Conocimientos previos necesarios

| Concepto | De dónde viene |
|---|---|
| AND, binario y pesos | Semana 13 |
| Clases y máscaras por defecto | Semana 14 |
| Prefijo, AND, red, difusión y hosts 2^h − 2 | Semana 15 |
| Puerta de enlace y decisión «directo o router» | Semana 14, Día 4 |

---

## Conceptos nuevos

| Concepto | Día | Se usará después en |
|---|---|---|
| Bits prestados y tres niveles (red, subred, host) | 1 | **Semanas 17 a 20** |
| Subredes por número de redes: bits, prefijo y tabla | 2 | **Semana 17** (VLSM) |
| Subredes por número de hosts y equilibrio | 3 | **Semanas 17 y 18** |
| Subred de una IP y diagnóstico de redes subneteadas | 4 | Todo el enrutamiento (Mes 6) |

---

## Distribución de los cinco días

| Día | Tema | Duración | Materiales |
|-----|------|---------:|------------|
| **[Día 1](Dia_01/README.md)** · lunes | **Por qué y cómo se divide una red: bits prestados y tres niveles de dirección** | 4 h 14 min | [Teoría y quiz](Dia_01/teoria.html) · [Ejercicios](Dia_01/ejercicios.html) · [Laboratorio](Dia_01/laboratorio.html) |
| **[Día 2](Dia_02/README.md)** · martes | **Subredes por número de redes: bits, prefijo y tabla** | 4 h 55 min | [Teoría y quiz](Dia_02/teoria.html) · [Ejercicios](Dia_02/ejercicios.html) · [Laboratorio](Dia_02/laboratorio.html) |
| **[Día 3](Dia_03/README.md)** · miércoles | **Subredes por número de hosts y desperdicio** | 4 h 28 min | [Teoría y quiz](Dia_03/teoria.html) · [Ejercicios](Dia_03/ejercicios.html) · [Laboratorio](Dia_03/laboratorio.html) |
| **[Día 4](Dia_04/README.md)** · jueves | **¿A qué subred pertenece una IP? Router y diagnóstico** | 4 h 51 min | [Teoría y quiz](Dia_04/teoria.html) · [Ejercicios](Dia_04/ejercicios.html) · [Laboratorio](Dia_04/laboratorio.html) |
| **[Día 5](Dia_05/README.md)** · viernes | Síntesis, **test semanal** de 24 preguntas y **examen mensual del Mes 4** | 3 h 52 min | [Síntesis y test](Dia_05/teoria.html) · [Recuperación](Dia_05/ejercicios.html) · [Examen mensual](../examen_mensual.html) |

**Semana completa: 22 h 20 min** (el viernes incluye el examen mensual).

---

## Evaluación

- **Quiz diario** al final de cada teoría.
- **Ejercicios** autocorregibles y laboratorio en Packet Tracer con salidas reales.
- **Viernes**: test semanal de 24 preguntas con desglose por día y **examen mensual** del Mes 4.

Criterios: 70 % test, 30 % ejercicios. Aprobado: 5/10.

---

[🏠 Centro de Aprendizaje](../../web_interactiva/index.html) · [Índice del mes](../README.md)
