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
