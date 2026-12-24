# Prompts de imagen — Mes 5

Estilo común para todos: diagrama técnico plano, limpio, sin 3D ni sombras, fondo blanco puro, formato horizontal 16:9 (1600x900), texto en español exactamente como se indica, sin texto añadido ni inventado.

## Semana 17

📁 `imagenes/m05_s17_d01_reparto_vlsm.png`

```text
Diagrama técnico plano, fondo blanco, 16:9, sin 3D ni sombras. Una barra horizontal que representa la red 192.168.30.0/24, dividida en cinco tramos proporcionales a su tamaño: 128, 64, 32, 4 y 28 unidades. Etiquetas exactas: "A /25 · 128 direcciones", "B /26 · 64", "C /27 · 32", "Enlace /30 · 4", "Libre · 28" (el tramo libre rayado en gris). Marcas bajo la barra: 0, 128, 192, 224, 228, 255. Título: "192.168.30.0/24 repartida con VLSM". No añadas más texto.
```

📁 `imagenes/m05_s17_d02_orden_asignacion.png`

```text
Diagrama técnico plano, fondo blanco, 16:9, sin 3D. Dos barras horizontales de la misma longitud (256 direcciones), una encima de otra. Arriba, título "Mal: primero el enlace": un tramo mínimo "Enlace /30" en la posición 0, un hueco gris hasta 128 y el tramo "LAN A /25" de 128 a 255, con el texto "No caben B y C". Abajo, título "Bien: de mayor a menor": "LAN A /25" (0-127), "LAN B /26" (128-191), "LAN C /27" (192-223), "/30" (224-227) y "Libre" (228-255). No añadas más texto.
```

📁 `imagenes/m05_s17_d03_arbol_jerarquia.png`

```text
Diagrama de árbol técnico plano, fondo blanco, 16:9, sin 3D. Raíz: "163.18.0.0/16". Tres hijos: "163.18.0.0/21 · LAN de 1200 equipos", "163.18.8.0/21 · se vuelve a dividir" y "163.18.16.0/21 a 163.18.248.0/21 · libres". Del hijo central salen tres nodos: "163.18.8.0/27 · LAN pequeña 1", "163.18.8.32/27 · LAN pequeña 2" y "62 sub-subredes /27 libres". No añadas más texto.
```

📁 `imagenes/m05_s17_d03_ruta_resumen.png`

```text
Diagrama de red plano, fondo blanco, 16:9, sin 3D. A la izquierda, un router etiquetado "Router externo". En el centro, un router "Router interno". Una flecha del externo al interno con la etiqueta "163.18.8.0/21 (una sola ruta)". Del router interno salen tres líneas hacia tres nubes pequeñas: "163.18.8.0/27", "163.18.8.32/27" y "…". No añadas más texto.
```

📁 `imagenes/m05_s17_d03_hueco_libre.png`

```text
Diagrama técnico plano, fondo blanco, 16:9, sin 3D. Una barra horizontal que representa las direcciones .228 a .255, dividida en tres bloques proporcionales: ".228/30 (4)", ".232/29 (8)", ".240/28 (16)". Debajo de cada bloque su rango: ".228-.231", ".232-.239", ".240-.255". Título: "El hueco libre, en bloques alineados". No añadas más texto.
```

📁 `imagenes/m05_s17_d04_prefijo_mas_largo.png`

```text
Diagrama técnico plano, fondo blanco, 16:9, sin 3D. Tres rectángulos anidados: el exterior "18.0.0.0/8", dentro "18.64.0.0/16" y dentro "18.64.159.0/24" (resaltado en verde). Un punto dentro del más pequeño con la etiqueta "Destino 18.64.159.223". Texto inferior: "Gana el prefijo más largo: /24". No añadas más texto.
```

## Semana 18

📁 `imagenes/m05_s18_d01_clases_cidr.png`

```text
Diagrama técnico plano, fondo blanco, 16:9, sin 3D. Cuatro barras horizontales de 32 bits, una debajo de otra, divididas en parte de red (azul) y de host (gris). Etiquetas: "Clase A: red 8 · host 24", "Clase B: red 16 · host 16", "Clase C: red 24 · host 8" y "CIDR /22: red 22 · host 10". Título: "Con clases la frontera es fija; con CIDR la pone el prefijo". No añadas más texto.
```

📁 `imagenes/m05_s18_d02_alineacion.png`

```text
Diagrama técnico plano, fondo blanco, 16:9, sin 3D. Una recta numérica del tercer octeto de 8 a 20 con tres bloques de colores de 4 unidades: "172.16.8.0/22", "172.16.12.0/22", "172.16.16.0/22". Encima, una marca roja en 10 con la etiqueta "172.16.10.0/22 no existe". Título: "Un bloque /22 empieza en múltiplos de 4". No añadas más texto.
```

📁 `imagenes/m05_s18_d03_arbol_isp.png`

```text
Diagrama de árbol plano, fondo blanco, 16:9, sin 3D. Raíz: un router etiquetado "ISP 200.20.16.0/20". Cinco hijos: "Cliente A 200.20.16.0/22", "Cliente B 200.20.20.0/23", "Cliente C 200.20.22.0/24", "Cliente D 200.20.23.0/25" y "Libre" (en gris). Sobre la raíz, una flecha hacia una nube "Internet" con la etiqueta "Una sola ruta". No añadas más texto.
```

📁 `imagenes/m05_s18_d04_bits_comunes.png`

```text
Diagrama técnico plano, fondo blanco, 16:9, sin 3D. Tabla de cuatro filas con el tercer octeto en binario, en tipografía monoespaciada: "8 = 00001000", "9 = 00001001", "10 = 00001010", "11 = 00001011". Los seis primeros bits de cada fila resaltados en verde y los dos últimos en gris. Texto inferior: "16 + 6 = 22 bits comunes: 172.16.8.0/22". No añadas más texto.
```

📁 `imagenes/m05_s18_d04_resumen_cobertura.png`

```text
Diagrama técnico plano, fondo blanco, 16:9, sin 3D. Una fila de ocho casillas numeradas 8 a 15; las casillas 8, 9, 10 y 11 en verde (redes reales) y 12 a 15 en gris. Debajo, tres llaves: "/23: de menos" abarcando 8-9, "/22: exacto" abarcando 8-11 y "/21: de más" abarcando 8-15. No añadas más texto.
```

## Semana 19

📁 `imagenes/m05_s19_d01_superred.png`

```text
Diagrama técnico plano, fondo blanco, 16:9, sin 3D. Arriba dos bloques iguales: "192.168.0.0/24 · 256 direcciones" y "192.168.1.0/24 · 256 direcciones". Una flecha hacia abajo y un único bloque del doble de ancho: "192.168.0.0/23 · 512 direcciones · 510 hosts". No añadas más texto.
```

📁 `imagenes/m05_s19_d02_condiciones.png`

```text
Diagrama técnico plano, fondo blanco, 16:9, sin 3D. Dos filas de casillas numeradas. Fila 1: casillas 8, 9, 10, 11 en verde bajo una sola llave, con el texto "8 es múltiplo de 4 → /22". Fila 2: casillas 9, 10, 11, 12 en rojo, con una línea discontinua entre 11 y 12, y el texto "9 no es múltiplo de 4 → no es un /22". No añadas más texto.
```

📁 `imagenes/m05_s19_d03_hosts_intermedios.png`

```text
Diagrama técnico plano, fondo blanco, 16:9, sin 3D. Una barra horizontal que representa 192.168.0.0/23. En el extremo izquierdo un tramo rojo "0.0 red"; en el extremo derecho un tramo rojo "1.255 difusión". En el centro, dos marcas verdes contiguas: "0.255 host" y "1.0 host". El resto de la barra en verde claro. Título: "192.168.0.0/23". No añadas más texto.
```

📁 `imagenes/m05_s19_d03_mascara_desigual.png`

```text
Diagrama de red plano, fondo blanco, 16:9, sin 3D. Un switch en el centro, PC1 a la izquierda con "192.168.0.10/23", PC2 a la derecha con "192.168.1.20/24" y un router arriba con "192.168.0.1". Una flecha azul de PC1 a PC2 a través del switch con el texto "directo". Una flecha naranja de PC2 al router y del router a PC1 con el texto "por el router". No añadas más texto.
```

📁 `imagenes/m05_s19_d04_bucle.png`

```text
Diagrama de red plano, fondo blanco, 16:9, sin 3D. Dos routers, "R2" a la izquierda y "R1" a la derecha. Flecha superior de R2 a R1 con el texto "192.168.0.0/21". Flecha inferior de R1 a R2 con el texto "0.0.0.0/0". Entre ellas, en el centro, el texto "destino 192.168.5.1". No añadas más texto.
```

📁 `imagenes/m05_s19_d04_null0.png`

```text
Diagrama de red plano, fondo blanco, 16:9, sin 3D. Un router "R1" en el centro. A la izquierda entra una flecha "destino 192.168.5.1" que termina en una papelera etiquetada "Null0". A la derecha, dos redes conectadas: "192.168.0.0/23" y "192.168.2.0/24". Bajo la papelera: "192.168.0.0/21". No añadas más texto.
```

## Semana 20 — Classful frente a classless

Común: diagrama técnico plano, fondo blanco, 16:9, sin 3D ni sombras. Todo el texto en español, sin añadir nada.

### 📁 `imagenes/m05_s20_d01_clases.png`

```text
Diagrama técnico plano, fondo blanco, 16:9, sin 3D. Cinco filas. Cada fila: una letra grande, el rango del primer octeto y una barra de 32 casillas dividida en parte de red (azul) y parte de equipo (verde). Fila "A · 1-126 · /8": 8 azules y 24 verdes. Fila "B · 128-191 · /16": 16 y 16. Fila "C · 192-223 · /24": 24 y 8. Fila "D · 224-239 · multidifusión": barra gris. Fila "E · 240-255 · reservada": barra gris. No añadas más texto.
```

### 📁 `imagenes/m05_s20_d02_prefijos.png`

```text
Diagrama técnico plano, fondo blanco, 16:9, sin 3D. Arriba la dirección "172.20.5.9". Debajo tres ramas: "/16 → red 172.20.0.0 · 65 534 hosts", "/22 → red 172.20.4.0 · 1 022 hosts", "/28 → red 172.20.5.0 · 14 hosts". Cada rama con un bloque cuyo ancho decrece de la primera a la tercera. No añadas más texto.
```

### 📁 `imagenes/m05_s20_d03_mensaje_rip.png`

```text
Diagrama de red plano, fondo blanco, 16:9, sin 3D. Dos filas. Fila superior: router R1, un sobre y router R2; sobre el sobre "172.16.0.0"; a la izquierda "RIPv1". Fila inferior: router R1, un sobre y router R2; sobre el sobre "172.16.2.0 /24"; a la izquierda "RIPv2". Flechas de izquierda a derecha, con una sola punta. No añadas más texto.
```

### 📁 `imagenes/m05_s20_d04_discontigua.png`

```text
Diagrama de red plano, fondo blanco, 16:9, sin 3D. En línea: una nube azul "172.16.1.0/24", un router "R1", un enlace etiquetado "10.0.0.0/30", un router "R2", una nube azul "172.16.2.0/24". Las dos nubes del mismo color y el enlace central en naranja. Sin flechas. No añadas más texto.
```

### 📁 `imagenes/m05_s20_d04_autosummary.png`

```text
Diagrama de red plano, fondo blanco, 16:9, sin 3D. Dos filas, cada una con router R2 a la derecha enviando un sobre a router R1 a la izquierda (flecha de una sola punta, de derecha a izquierda). Fila superior: rótulo "auto-summary", sobre "172.16.0.0/16". Fila inferior: rótulo "no auto-summary", sobre "172.16.2.0/24". No añadas más texto.
```
