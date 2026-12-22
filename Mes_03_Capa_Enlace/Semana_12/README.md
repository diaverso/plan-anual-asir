# Semana 12 — Redes inalámbricas IEEE 802.11: Wi-Fi y seguridad WPA2/WPA3

> ✅ **Semana completa**: cinco días, **4 laboratorios**, test semanal y examen mensual del Mes 3.

---

## Tema y objetivos

Hasta ahora las tramas viajaban por un cable. Esta semana viajan por el **aire**, un medio compartido, sin garantías y que cualquiera puede escuchar.
De ahí salen tres consecuencias: otro método de acceso al medio (CSMA/CA), la necesidad de cifrar, y el reparto cuidadoso de canales.

> **El aire es de todos: se comparte con CSMA/CA, se reparte con los canales 1-6-11 y se protege con WPA2 o WPA3.**

Al terminar deberías poder:

1. Situar **802.11** frente a Ethernet y distinguir **ad hoc** e **infraestructura**, **SSID**, **BSSID**, **BSS** y **ESS**.
2. Comparar los estándares **a, b, g, n, ac y ax** por banda y velocidad.
3. Calcular el **solape entre canales** de 2,4 GHz y elegir **1, 6 y 11**.
4. Explicar **CSMA/CA**, el **ACK**, el **nodo oculto** y **RTS/CTS**, y calcular tiempos de espera.
5. Explicar por qué el **SSID oculto** y el **filtro MAC** no protegen, y por qué cayó **WEP**.
6. Elegir entre **WPA2/WPA3**, **Personal** y **Enterprise**.
7. Configurar y **diagnosticar** una red inalámbrica por capas.

---

## Aviso sobre las fuentes de esta semana

El libro trata la configuración del punto de acceso en el apartado 8.4 (con el ejemplo 8.6), y los canales en el 3.3.5. **CSMA/CA, los estándares y
la trama** salen de la presentación Cisco ITN. **WPA2, WPA3, los ataques y las cifras de potencia en dBm** salen de IEEE 802.11i, la Wi-Fi Alliance
y documentación de fabricantes, y se marcan con 🟡.

> ⚠️ **Errata de Cisco:** la presentación sitúa 802.11ac en «2,4 y 5,5 GHz». 802.11ac trabaja **solo en 5 GHz**. Las páginas lo corrigen y lo señalan.

> ⚠️ **El libro explica el ejemplo 8.6 con WEP** y aconseja el filtrado MAC. Ambas cosas están superadas: el Día 4 repite el ejemplo con WPA2-PSK y el Día 3
> explica por qué esos mecanismos no sirven.

> ⚠️ **Packet Tracer no está instalado** en el equipo de desarrollo: las salidas de IOS son ilustrativas. Los comandos de **Linux** (`iw`, `nmcli`, `ip`) no se han
> ejecutado. Los de Windows (`ipconfig`, `ping`, `netsh wlan show drivers/profiles`) sí están probados, pero con la radio apagada: **`netsh wlan show networks` y
> `show interfaces` conectado no se han podido verificar**. Los scripts de Python de los laboratorios sí se ejecutaron y la derivación de clave reproduce el vector de prueba de IEEE 802.11i.

> 🔒 Los laboratorios piden **no pegar el SSID, el BSSID ni contraseñas reales** en ningún sitio y **nunca usar `key=clear`**.

---

## Conocimientos previos necesarios

| Concepto | De dónde viene |
|---|---|
| Ondas, frecuencia, ancho de banda y Shannon | Mes 2 |
| Medios inalámbricos y espectro | Mes 2, Semana 7 |
| Trama, dirección MAC y LLC | Semana 9 |
| CSMA/CD y Ethernet | Semana 10 |
| Conmutador y tabla CAM | Semana 11 |

---

## Conceptos nuevos

| Concepto | Día | Se usará después en |
|---|---|---|
| 802.11, SSID, BSSID, BSS, ESS | 1 | Toda la semana |
| Trama con tres direcciones | 1 | Análisis con Wireshark |
| Canales y solape; 1-6-11 | 2 | Diseño de cobertura |
| CSMA/CA, ACK, nodo oculto, RTS/CTS | 2 | Rendimiento de redes |
| WEP, WPA2, WPA3, Personal y Enterprise | 3 | **Mes 11** (seguridad, 802.1X, RADIUS) |
| Dos AP, celdas, itinerancia y dBm | 4 | Proyecto integrador (semana 48) |

---

## Distribución de los cinco días

| Día | Tema | Duración | Materiales |
|-----|------|---------:|------------|
| **[Día 1](Dia_01/README.md)** · lunes | **Del cable al aire**: 802.11, modos, estándares y trama | 4 h 00 min | [Teoría y quiz](Dia_01/teoria.html) · [Ejercicios](Dia_01/ejercicios.html) · [Laboratorio](Dia_01/laboratorio.html) |
| **[Día 2](Dia_02/README.md)** · martes | **Canales y CSMA/CA**: solape, nodo oculto y espera | 4 h 07 min | [Teoría y quiz](Dia_02/teoria.html) · [Ejercicios](Dia_02/ejercicios.html) · [Laboratorio](Dia_02/laboratorio.html) |
| **[Día 3](Dia_03/README.md)** · miércoles | **Seguridad**: de WEP a WPA3 | 4 h 02 min | [Teoría y quiz](Dia_03/teoria.html) · [Ejercicios](Dia_03/ejercicios.html) · [Laboratorio](Dia_03/laboratorio.html) |
| **[Día 4](Dia_04/README.md)** · jueves | **Configurar y diagnosticar** una WLAN | 4 h 53 min | [Teoría y quiz](Dia_04/teoria.html) · [Ejercicios](Dia_04/ejercicios.html) · [Laboratorio](Dia_04/laboratorio.html) |
| **[Día 5](Dia_05/README.md)** · viernes | Síntesis, **test semanal** de 24 preguntas y **examen mensual** | 3 h 11 min | [Síntesis y test](Dia_05/teoria.html) · [Examen mensual](../examen_mensual.html) |

**Semana completa: 20 h 13 min.**

---

## Evaluación

- **Quiz diario** al final de cada teoría.
- **Ejercicios** autocorregibles y laboratorio con datos del propio equipo.
- **Viernes**: test semanal de 24 preguntas con desglose por día, y examen mensual.

Criterios: 70 % test, 30 % ejercicios. Aprobado: 5/10.

---

[🏠 Centro de Aprendizaje](../../web_interactiva/index.html) · [Índice del mes](../README.md) · [← Semana 11](../Semana_11/README.md)
