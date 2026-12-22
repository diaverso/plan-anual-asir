# Semana 14 — IPv4 y clases

> ✅ **Semana completa**: cinco días, **4 laboratorios** y test semanal.

---

## Tema y objetivos

La Semana 13 dio las herramientas (binario, hexadecimal y AND). Ahora se aplican a lo que es el corazón del direccionamiento: la **dirección IPv4**, su reparto en **red y host**, las **clases A, B, C, D y E**, las direcciones especiales y la configuración de un equipo.

> **Una IPv4 son 32 bits; el primer octeto dice la clase, la clase dice la máscara por defecto, y la máscara separa la red del host.**

Al terminar deberías poder:

1. Explicar las dos partes de una IPv4 (red y host) y clasificarla en **A, B o C** por su primer octeto.
2. Calcular, con la máscara por defecto, la **dirección de red, la difusión y el rango de hosts**.
3. Reconocer las direcciones **especiales**: bucle local, link-local, difusión, multidifusión, privadas y reservadas.
4. Configurar IP, máscara y **puerta de enlace**, decidir si un destino es local o remoto y **diagnosticar con ping**.

---

## Aviso sobre las fuentes de esta semana

La base es el apartado 5.2 del libro, los apuntes de clase de direccionamiento IP y el capítulo 8 de Cisco ITN.

> ⚠️ **Erratas del libro, corregidas en las páginas:** la tabla 5.2 dice 127 redes de clase A (son 128, de las que 126 son utilizables); el campo de la clase E aparece como «1110» (es `1111`) y su rango acaba en 247 (acaba en 255); la clase D se describe como «multidifusión o broadcast» (es solo multidifusión); y el libro no resta 2 a los hosts por red.
>
> 🟡 **Fuera de la bibliografía** (sale de Cisco ITN cap. 8 y de los apuntes de clase): link-local 169.254/16, TEST-NET, difusión limitada y dirigida, los nombres de los RFC, el cálculo de primer y último host, y el orden del diagnóstico con ping. 💡 Ampliación: 224.0.0.5 como OSPF, RIPE NCC y 100.64.0.0/10.
>
> ⚠️ Los comandos de **Windows** y los scripts de **Python** se han ejecutado. Los de **Linux** no se han podido probar.
>
> 🔒 Los laboratorios usan tus datos reales (IP, máscara, puerta de enlace). No los publiques en foros.

---

## Conocimientos previos necesarios

| Concepto | De dónde viene |
|---|---|
| Binario, pesos 128-1 y octetos | Semana 13, Días 1 y 2 |
| AND de una IP con una máscara | Semana 13, Día 4 |
| Router y puerta de enlace (idea básica) | Mes 1 |

---

## Conceptos nuevos

| Concepto | Día | Se usará después en |
|---|---|---|
| Red y host; clases A, B, C, D, E | 1 | **Semana 15** (máscaras) |
| Máscara por defecto, red, difusión y rango de hosts | 2 | **Semanas 15 y 16** (subnetting) |
| Loopback, link-local, difusión, privadas y reservadas | 3 | **Semana 20** (NAT y CIDR) |
| Puerta de enlace, tabla de rutas y diagnóstico con ping | 4 | **Semanas 17 a 20** (enrutamiento) |

---

## Distribución de los cinco días

| Día | Tema | Duración | Materiales |
|-----|------|---------:|------------|
| **[Día 1](Dia_01/README.md)** · lunes | **La IPv4 y las clases**: red, host y A, B, C | 4 h 16 min | [Teoría y quiz](Dia_01/teoria.html) · [Ejercicios](Dia_01/ejercicios.html) · [Laboratorio](Dia_01/laboratorio.html) |
| **[Día 2](Dia_02/README.md)** · martes | **Red, difusión y rango** con la máscara por defecto | 4 h 29 min | [Teoría y quiz](Dia_02/teoria.html) · [Ejercicios](Dia_02/ejercicios.html) · [Laboratorio](Dia_02/laboratorio.html) |
| **[Día 3](Dia_03/README.md)** · miércoles | **Direcciones especiales**: difusión, multidifusión, privadas y reservadas | 4 h 48 min | [Teoría y quiz](Dia_03/teoria.html) · [Ejercicios](Dia_03/ejercicios.html) · [Laboratorio](Dia_03/laboratorio.html) |
| **[Día 4](Dia_04/README.md)** · jueves | **Configurar y diagnosticar**: puerta de enlace, tabla de rutas y ping | 4 h 08 min | [Teoría y quiz](Dia_04/teoria.html) · [Ejercicios](Dia_04/ejercicios.html) · [Laboratorio](Dia_04/laboratorio.html) |
| **[Día 5](Dia_05/README.md)** · viernes | Síntesis y **test semanal** de 24 preguntas | 3 h 32 min | [Síntesis y test](Dia_05/teoria.html) · [Recuperación](Dia_05/ejercicios.html) |

**Semana completa: 21 h 13 min.**

---

## Evaluación

- **Quiz diario** al final de cada teoría.
- **Ejercicios** autocorregibles y laboratorio con datos del propio equipo.
- **Viernes**: test semanal de 24 preguntas con desglose por día.

Criterios: 70 % test, 30 % ejercicios. Aprobado: 5/10.

---

[🏠 Centro de Aprendizaje](../../web_interactiva/index.html) · [Índice del mes](../README.md)
