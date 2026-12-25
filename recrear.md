# Páginas hechas con generador, pendientes de reescribir a mano

## Por qué

Estas páginas se montaron con scripts a partir de textos resumidos. La teoría quedó muy por debajo
del nivel del Mes 1 (sección 3 de `CLAUDE.md`).

## Regla

Cada página se escribe **a mano, sin scripts**, después de leer en la bibliografía los rangos que
indica el mapa de fuentes. El contenido se ciñe **al libro y a las presentaciones de Cisco**: sin
añadidos propios.

## Qué debe llevar cada `teoria.html`

- Arranque: qué se aprende, por qué importa y con qué enlaza.
- Apartados desarrollados paso a paso, con los ejemplos del libro y de las presentaciones.
- Tablas y diagramas; contenido principal, ampliación y práctica diferenciados.
- Cuatro paradas de escritura.
- Apartado final «Resumen y errores frecuentes».
- Quiz contestable con la teoría.

En el resto: método y ejemplo resuelto en los ejercicios de cálculo, laboratorios con salidas
probadas en Packet Tracer y síntesis desarrollada el viernes.

## Estado

✅ reescrita a mano · ⬜ pendiente. Se sigue el orden de la tabla, de arriba abajo.

Las columnas «Ejercicios» y «Laboratorios» se marcan cuando están revisados los cuatro días.

**Semanas 15 y 16:** completas (teoría, ejercicios, laboratorios y viernes), y el examen mensual del Mes 4 revisado.

| Semana | Tema | Teoría D1 | D2 | D3 | D4 | Viernes | Ejercicios | Laboratorios |
|---|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| 15 | Máscaras y subredes | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 16 | Subnetting FLSM | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 17 | VLSM | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 18 | CIDR | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 19 | Supernetting | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 20 | Classful y classless | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 21 | Protocolo IP | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 22 | ARP e ICMP | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 23 | IGMP y multicast | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ |
| 24 | IPv6 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 29 | Protocolos dinámicos | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 30 | RIP | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 31 | OSPF, parte 1 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 32 | OSPF, parte 2 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

Exámenes mensuales pendientes de revisar: Meses 4, 5 y 6. El del Mes 8 está sin crear.

## Fuera de la lista

Las herramientas de `web_interactiva/` generan contenido en el navegador por diseño.

## Imágenes pendientes (se entregan al final de todo)

| Archivo | Contenido |
|---|---|
| `m04_s13_d05_mapa_semana.png` | Mapa de la Semana 13 con «AND (IP y máscara)», sin OR ni NOT |
| `m05_s17_d01_desperdicio.png` | /24 en ocho /27: el enlace WAN usa 2 de 30 direcciones |
| `m05_s17_d02_cisco_vlsm.png` | Cuatro edificios y la /27 número 7 subdividida en /30 |
| `m05_s17_d03_niveles.png` | 163.18.0.0/16 en /21 y la subred #1 en /27 |
| `m05_s17_d04_ruta_mayor.png` | 18.64.159.223 coincide con /8, /16 y /24; gana /24 |
| `m05_s18_d02_alineacion.png` | Un /23 solo empieza en tercer octeto par: 193.16.0.0/23 y 193.16.2.0/23; 193.16.1.0/23 no existe |
| `m05_s18_d03_superred.png` | 193.16.1.0 y 193.16.2.0: el /23 no llega, el /22 (0 a 3) es el ajustado |
| `m05_s18_d04_bits_comunes.png` | Segundo octeto de 130.16 a 130.25 en binario con los 4 bits comunes marcados: 130.16.0.0/12 |
| `m05_s18_d04_cobertura.png` | El /12 llega a 130.31; /13 + /15 cubren justo de 130.16 a 130.25 |
| `m06_s21_d04_mtu_camino.png` | PC, R1, R2 y servidor con enlaces de 1500, 1400 y 1500; la MTU del camino es 1400 |
| `m08_s29_d03_vector_enlace.png` | Vector distancia (letreros) frente a estado de enlace (mapa completo) sobre los mismos tres routers |
| `m08_s29_d04_cuenta_infinito.png` | R2 y R3 anunciándose la red X caída: 2, 3, 4… hasta 16 |
| `m07_s25_d04_salto_a_salto.png` | PC1, R1, R2 y PC2: en cada tramo cambian las MAC y las IP se mantienen |
| `m07_s28_d01_ida_vuelta.png` | Dos routers: la petición llega por la ruta de ida y la respuesta necesita la ruta de vuelta en R2 |
| `m07_s28_d03_anillo.png` | Cuatro routers en anillo con sus LAN 192.168.1-4.0 y enlaces 10.0.12/23/34/41.0/30 |
| `m07_s28_d04_respaldo.png` | R1 y R2 con dos enlaces serie: principal (distancia 1) y respaldo (distancia 5) |
| `m08_s32_d01_triangulo.png` | Red de la semana: R1, R2 y R3 en triángulo (dos Gigabit y una serie), ISP y tres PC, con sus subredes |
