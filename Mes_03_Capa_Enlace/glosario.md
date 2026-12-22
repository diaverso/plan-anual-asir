# Glosario — Mes 3: Capa de Enlace

Términos de las semanas 9 a 12, por orden alfabético.

---

**ACK — Acknowledgement**
Confirmación que el receptor envía tras recibir una trama. En Wi-Fi sustituye a la detección de colisiones.

**AES-CCMP — Advanced Encryption Standard, Counter Mode with CBC-MAC Protocol**
Cifrado y comprobación de integridad de WPA2.

**AP — Access Point (punto de acceso)**
Dispositivo que conecta los equipos Wi-Fi con la red cableada y actúa como puente.

**ARP — Address Resolution Protocol**
Protocolo que resuelve una dirección IPv4 en una dirección MAC dentro de la red local.

**Autonegociación**
Proceso por el que dos extremos Ethernet acuerdan velocidad y dúplex.

**BPDU — Bridge Protocol Data Unit**
Mensaje que los conmutadores intercambian en STP para elegir la raíz y calcular la topología.

**BSS / BSSID — Basic Service Set / identificador**
Celda formada por un AP y sus clientes; el BSSID es la MAC del AP.

**CAM — Content Addressable Memory**
Memoria donde el conmutador guarda su tabla de direcciones MAC y puertos.

**CRC — Cyclic Redundancy Check**
Código de detección de errores calculado sobre la trama; su resultado va en el FCS.

**CSMA/CA — Carrier Sense Multiple Access with Collision Avoidance**
Método de acceso de Wi-Fi: escuchar, esperar un tiempo aleatorio y confirmar con ACK.

**CSMA/CD — Carrier Sense Multiple Access with Collision Detection**
Método de acceso del Ethernet compartido: detecta la colisión, emite JAM y reintenta tras un retroceso aleatorio.

**Dominio de colisión**
Zona de la red donde dos transmisiones simultáneas chocan.

**Dúplex (half / full)**
Half: se transmite o se recibe, no a la vez. Full: ambas cosas simultáneamente.

**ESS — Extended Service Set**
Varios AP con el mismo SSID unidos por una red cableada.

**FCS — Frame Check Sequence**
Campo final de la trama que contiene el CRC.

**IEEE 802.1X**
Norma de autenticación por puerto; base de WPA2/WPA3-Enterprise.

**IEEE 802.3 / 802.11**
Normas de Ethernet y de las redes inalámbricas, respectivamente.

**IV — Initialization Vector**
Valor de 24 bits de WEP; su corta longitud lo hizo vulnerable.

**LLC — Logical Link Control (802.2)**
Subcapa superior de enlace, común a Ethernet y Wi-Fi.

**MAC — Media Access Control**
Subcapa inferior de enlace y, por extensión, la dirección física de 48 bits de una tarjeta.

**NAV — Network Allocation Vector**
Temporizador de Wi-Fi que indica cuánto tiempo está reservado el medio.

**PMF — Protected Management Frames (802.11w)**
Protección de las tramas de gestión frente a desautenticaciones falsas.

**PSK — Pre-Shared Key**
Contraseña compartida de WPA/WPA2/WPA3-Personal.

**RADIUS — Remote Authentication Dial-In User Service**
Servidor de autenticación usado por 802.1X.

**RSTP — Rapid Spanning Tree Protocol (802.1w)**
Versión de STP con convergencia mucho más rápida.

**RTS/CTS — Request to Send / Clear to Send**
Intercambio opcional de Wi-Fi para reservar el medio y evitar el problema del nodo oculto.

**SAE — Simultaneous Authentication of Equals**
Intercambio de claves de WPA3-Personal, resistente a ataques de diccionario fuera de línea.

**SIFS / DIFS**
Espacios entre tramas de Wi-Fi: SIFS (el más corto, antes del ACK) y DIFS (antes de competir por el medio).

**SSID — Service Set Identifier**
Nombre de una red Wi-Fi.

**STP — Spanning Tree Protocol (802.1D)**
Protocolo que evita bucles bloqueando puertos redundantes.

**Tormenta de difusión**
Circulación infinita de tramas de difusión en una red con bucles.

**Trama**
Unidad de datos de la capa de enlace.

**WEP — Wired Equivalent Privacy**
Cifrado original de Wi-Fi, roto y obsoleto.

**WPA2 / WPA3 — Wi-Fi Protected Access**
Estándares actuales de seguridad Wi-Fi; WPA3 añade SAE y PMF obligatoria.

**WPS — Wi-Fi Protected Setup**
Mecanismo de emparejamiento por PIN, vulnerable; conviene desactivarlo.
