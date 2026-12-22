# Prompts de imagen — Mes 4

Cada prompt va en un bloque listo para copiar. Estilo: diagrama técnico plano y limpio, fondo blanco, sin sombras ni 3D, 1344×756 px, texto en español con las tildes exactas, sin texto inventado ni elementos de más.

Tras generarlas: comprueba que son PNG de verdad (no WebP) y pásamelas para insertarlas junto al ASCII, que se queda como reserva.

## 1. Mes 4 · Semana 13 · Día 1 — Posiciones y pesos (ya entregado antes; se repite aquí)

📁 Guárdala como: `imagenes/m04_s13_d01_posiciones_pesos.png`

```text
Una tabla de tres filas y cuatro columnas, con cajas redondeadas. Fila 1, etiqueta «Posición»: 3, 2, 1, 0. Fila 2, etiqueta «Valor (base b)»: b³, b², b¹, b⁰. Fila 3, etiqueta «Número»: a₃, a₂, a₁, a₀. A la derecha de la fila 3, una flecha grande hacia una caja con «a₃·b³ + a₂·b² + a₁·b¹ + a₀·b⁰». Una columna de color distinto por posición. Subíndices y superíndices exactos.
Estilo: diagrama técnico plano y limpio, fondo blanco, sin sombras ni 3D, 1344×756 px, texto en español con las tildes exactas, sin texto inventado ni elementos de más.
```

## 2. Mes 4 · Semana 13 · Día 1 — 101100101 en decimal (ya entregado antes)

📁 Guárdala como: `imagenes/m04_s13_d01_binario_357.png`

```text
Título «101100101 en decimal». Tabla de nueve columnas. Fila «Pesos»: 256, 128, 64, 32, 16, 8, 4, 2, 1. Fila «Bits»: 1, 0, 1, 1, 0, 0, 1, 0, 1. Columnas con bit 1 (256, 64, 32, 4, 1) en azul; las de bit 0 en gris claro. Fila «Suma»: bajo cada columna azul su peso. Línea final: «256 + 64 + 32 + 4 + 1 = 357».
Estilo: diagrama técnico plano y limpio, fondo blanco, sin sombras ni 3D, 1344×756 px, texto en español con las tildes exactas, sin texto inventado ni elementos de más.
```

## 3. Mes 4 · Semana 14 · Día 1 — Una IPv4 son 32 bits en cuatro octetos, y red + host

📁 Guárdala como: `imagenes/m04_s14_d01_32_bits_octetos.png`

```text
Arriba, una barra de 32 casillas agrupadas en cuatro bloques de 8 con los bits «11000000», «10101000», «00000001» y «00100010»; bajo cada bloque, su valor decimal: 192, 168, 1 y 34, unidos por puntos, y una llave «8 bits» por bloque. Bajo la barra, la etiqueta «32 bits en total». Abajo, la misma dirección «192.168.1.34» con una llave azul bajo «192.168.1» («red») y una verde bajo «34» («host»), y el pie «con la máscara por defecto de la clase C».
Estilo: diagrama técnico plano y limpio, fondo blanco, sin sombras ni 3D, 1344×756 px, texto en español con las tildes exactas, sin texto inventado ni elementos de más.
```

## 4. Mes 4 · Semana 14 · Día 2 — AND de la IP con la máscara por defecto (clase B)

📁 Guárdala como: `imagenes/m04_s14_d02_and_red.png`

```text
Tabla en tres filas con la operación AND, en decimal y en binario a la derecha. IP: «172 . 30 . 1 . 33» / «10101100.00011110.00000001.00100001». Máscara: «255 . 255 . 0 . 0» / «11111111.11111111.00000000.00000000». Línea horizontal y fila «AND»: «172 . 30 . 0 . 0» / «10101100.00011110.00000000.00000000». Resalta en verde los octetos que se conservan y en gris los que pasan a cero. Rótulo final «dirección de red».
Estilo: diagrama técnico plano y limpio, fondo blanco, sin sombras ni 3D, 1344×756 px, texto en español con las tildes exactas, sin texto inventado ni elementos de más.
```

## 5. Mes 4 · Semana 14 · Día 3 — Decisión para clasificar una dirección

📁 Guárdala como: `imagenes/m04_s14_d03_decision_especiales.png`

```text
Un diagrama de flujo vertical de ocho preguntas encadenadas; cada una tiene una salida lateral con su resultado y la de abajo continúa. 1) «¿255.255.255.255?» → «difusión limitada». 2) «¿Empieza por 0?» → «esta red (0.0.0.0)». 3) «¿Empieza por 127?» → «loopback». 4) «¿169.254.x.x?» → «enlace local (DHCP ha fallado)». 5) «¿10.x · 172.16-31.x · 192.168.x?» → «privada». 6) «¿224 a 239?» → «multicast (clase D)». 7) «¿240 o más?» → «reservada (clase E)». 8) «Cualquier otra» → «pública (clase A, B o C)». Colores: resultados especiales en naranja, privada en azul, pública en verde.
Estilo: diagrama técnico plano y limpio, fondo blanco, sin sombras ni 3D, 1344×756 px, texto en español con las tildes exactas, sin texto inventado ni elementos de más.
```

## 6. Mes 4 · Semana 14 · Día 4 — Dos redes unidas por un router

📁 Guárdala como: `imagenes/m04_s14_d04_dos_redes_router.png`

```text
Dos recuadros, izquierda «Red 216.89.3.0/24» con PC-A (.3.3) y PC-B (.3.4) unidos a un conmutador, y derecha «Red 198.64.126.0/24» con PC-C (.126.3) y PC-D (.126.4) unidos a otro conmutador. En el centro, un router. Línea del lado izquierdo al router con la etiqueta «216.89.3.1» y del router al lado derecho con «198.64.126.1». Los dos recuadros de colores distintos.
Estilo: diagrama técnico plano y limpio, fondo blanco, sin sombras ni 3D, 1344×756 px, texto en español con las tildes exactas, sin texto inventado ni elementos de más.
```

## 7. Mes 4 · Semana 14 · Laboratorios Días 1 a 4 — Topología de las tres clases (la que mostraste)

📁 Guárdala como: `imagenes/m04_s14_lab_topologia_clases.png`

```text
Topología de red. Izquierda: PC1 «10.1.1.10/8» y PC2 «10.1.1.20/8» conectados a un conmutador SW1, que va a la interfaz Gi0/1 de un router R1 con «10.1.1.1/8». Centro: enlace grueso entre R1 Gi0/0 «192.168.12.1/24» y R2 Gi0/0 «192.168.12.2/24». Derecha: R2 Gi0/1 «172.16.0.1/16» conectado a un conmutador SW2, que va a PC3 «172.16.0.10/16» y PC4 «172.16.0.20/16». Sombrea de azul la LAN izquierda con la etiqueta «Clase A», de verde el enlace entre routers «Clase C» y de naranja la LAN derecha «Clase B». Iconos de Cisco para router, conmutador y PC.
Estilo: diagrama técnico plano y limpio, fondo blanco, sin sombras ni 3D, 1344×756 px, texto en español con las tildes exactas, sin texto inventado ni elementos de más.
```

## 8. Mes 4 · Semana 15 · Laboratorios — Dos LAN /26 y un enlace /30

📁 Guárdala como: `imagenes/m04_s15_lab_topologia_mascaras.png`

```text
Topología de red. Izquierda: PC1 «192.168.10.10/26» y PC2 «192.168.10.20/26» a un conmutador SW1, conectado a R1 Gi0/1 «192.168.10.1/26». Centro: enlace entre R1 Gi0/0 «10.0.0.1/30» y R2 Gi0/0 «10.0.0.2/30». Derecha: R2 Gi0/1 «192.168.10.65/26» a un conmutador SW2, con PC3 «192.168.10.70/26» y PC4 «192.168.10.80/26». Sombrea cada LAN de un color, rótulos «192.168.10.0/26», «10.0.0.0/30» y «192.168.10.64/26».
Estilo: diagrama técnico plano y limpio, fondo blanco, sin sombras ni 3D, 1344×756 px, texto en español con las tildes exactas, sin texto inventado ni elementos de más.
```

## 9. Mes 4 · Semana 16 · Laboratorios — Una /24 en cuatro /26 con dos routers

📁 Guárdala como: `imagenes/m04_s16_lab_topologia_flsm.png`

```text
Topología de red con cuatro zonas de color. Subred 1 «192.168.20.0/26»: PC1 «.10» y PC2 «.20» a SW1, conectado a R1 Gi0/1 «192.168.20.1». Subred 2 «192.168.20.64/26»: PC3 «.70» a SW2, conectado a R1 Gi0/2 «192.168.20.65». Subred 4 «192.168.20.192/26» (enlace): R1 Gi0/0 «.193» con R2 Gi0/0 «.194». Subred 3 «192.168.20.128/26»: R2 Gi0/1 «.129» a SW3, con PC4 «.140». Nota discreta en el enlace: «enlace: se desperdician 60 direcciones».
Estilo: diagrama técnico plano y limpio, fondo blanco, sin sombras ni 3D, 1344×756 px, texto en español con las tildes exactas, sin texto inventado ni elementos de más.
```

## 10. Mes 4 · Semana 16 · Día 4 — Método para saber la subred de una IP (ya entregado antes)

📁 Guárdala como: `imagenes/m04_s16_d04_subred_de_una_ip.png`

```text
Título «¿A qué subred pertenece 199.134.3.72/27?». Cuatro pasos numerados en cajas con flechas: 1 «Octeto interesante: el 4.º (224). Bloque: 256 − 224 = 32». 2 «72 ÷ 32 = 2,25 → parte entera 2 → red = 2 × 32 = 64». 3 «Subred: 199.134.3.64/27 (3.ª subred: 0, 32, 64)». 4 «Difusión: 64 + 32 − 1 = 95 · Hosts: .65 a .94». A la derecha, una regla de 0 a 127 con marcas 0, 32, 64, 96 y 128, el tramo 64–95 resaltado y una flecha al 72.
Estilo: diagrama técnico plano y limpio, fondo blanco, sin sombras ni 3D, 1344×756 px, texto en español con las tildes exactas, sin texto inventado ni elementos de más.
```

## 11. Mes 4 · Semana 16 · Día 4 — Recorrido de PC1 a PC4 (tracert)

📁 Guárdala como: `imagenes/m04_s16_d04_recorrido_tracert.png`

```text
Recorrido horizontal PC1 → SW1 → R1 → R2 → SW3 → PC4. PC1 «192.168.20.10/26», R1 con «.1 (puerta de enlace de PC1)», R2 con «.194», PC4 «192.168.20.140/26». Bajo el recorrido, tres marcas numeradas que coinciden con las líneas del tracert: «1 → 192.168.20.1 (R1)», «2 → 192.168.20.194 (R2)», «3 → 192.168.20.140 (PC4)». Arriba, un bucle corto entre PC1 y PC2 con «misma subred: directo».
Estilo: diagrama técnico plano y limpio, fondo blanco, sin sombras ni 3D, 1344×756 px, texto en español con las tildes exactas, sin texto inventado ni elementos de más.
```
