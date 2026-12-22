# Glosario — Mes 4: Direccionamiento IP (parte 1)

Términos de las semanas 13 a 16, por orden alfabético.

---

**AND — operación lógica**
Resultado 1 solo si los dos bits son 1. Aplicada a IP y máscara da la dirección de red.

**Bit prestado**
Bit de la parte de host que se pasa a la parte de subred al dividir una red.

**Bloque (tamaño del bloque)**
Número de direcciones de cada subred en el octeto interesante: 256 − valor del octeto de la máscara.

**Clase (A, B, C, D, E)**
Categoría de una dirección IPv4 según sus primeros bits. A, B y C son para equipos; D es multidifusión y E está reservada.

**Difusión (broadcast)**
Última dirección de una red; llega a todos sus equipos. No se asigna a ningún host.

**Dirección de red**
Primera dirección de una red, con todos los bits de host a 0. No se asigna a ningún host.

**FLSM — Fixed Length Subnet Mask**
División de una red en subredes que usan todas la misma máscara y, por tanto, el mismo tamaño.

**Hexadecimal**
Sistema de numeración en base 16, con dígitos 0-9 y A-F.

**Host**
Equipo con dirección IP en una red. Hosts utilizables = 2^h − 2.

**IPv4**
Versión 4 del protocolo IP, con direcciones de 32 bits.

**Loopback**
Dirección 127.0.0.1 que apunta al propio equipo.

**Máscara de red**
Valor de 32 bits con unos seguidos y luego ceros que separa la parte de red de la de host.

**Octeto interesante**
Primer octeto de la máscara que no es 255 ni 0; en él cae la frontera de la subred.

**Prefijo (/n)**
Número de unos de la máscara. /26 equivale a 255.255.255.192.

**Puerta de enlace (gateway)**
Dirección del router por la que un equipo sale de su subred.

**Subred**
Parte de una red resultante de dividirla con bits prestados.

**Subred cero**
Primera subred, con todos los bits de subred a 0. Este curso la usa; el libro, con la regla antigua, la descarta.

**Subnetting**
Proceso de dividir una red en subredes.

**VLSM — Variable Length Subnet Mask**
División en subredes de distinto tamaño. Corrige el desperdicio de FLSM (Semana 17).
