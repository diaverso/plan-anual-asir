# Semana 12 — Día 1 (lunes)

```text
📅 Día: Semana 12 — Día 1
⏱️ Duración prevista: 4 h 00 min
📚 Objetivo: Fundamentos de las redes inalámbricas (IEEE 802.11)
🛠️ Práctica: Analizar tu propio adaptador Wi-Fi y las redes que ves
```

---

## De qué va hoy

Hasta ahora la trama viajaba por un cable. Esta semana viaja por el **aire**, un medio compartido, semidúplex y que
cualquiera puede oír. Hoy se aprende **cómo se organiza** una red inalámbrica: la norma **IEEE 802.11**, los modos
**ad hoc** e **infraestructura**, el vocabulario (SSID, BSSID, BSS, ESS), los **estándares** a, b, g, n, ac y ax, la
**tasa adaptativa** y la **trama 802.11** con sus tres direcciones.

---

## Objetivos concretos

- Explicar qué cambia al pasar del cable al aire y qué se conserva (LLC e IP).
- Distinguir **ad hoc** de **infraestructura** y usar bien **SSID, BSSID, BSS y ESS**.
- Diferenciar un **punto de acceso** de un **router wifi** doméstico.
- Reconocer la banda y la velocidad de cada estándar y saber que **802.11ac es solo de 5 GHz**.
- Calcular el **tiempo de transmisión** de una trama y ver por qué un equipo lento frena a todos.
- Leer las **tres direcciones** de una trama 802.11 según el sentido.

---

## Orden de la sesión

| Bloque | Tiempo | Material |
|---|---:|---|
| 🧠 Repaso: CSMA/CD y el dúplex de la Semana 10 | 15 min | Aparece al abrir la teoría |
| 📖 Teoría con paradas de escritura | 56 min | [teoria.html](teoria.html) |
| 🃏 Flashcards | 10 min | En la misma página |
| ❓ Quiz cronometrado | 20 min | Al final de la teoría |
| 🛠️ Ejercicios | 62 min | [ejercicios.html](ejercicios.html) |
| 💻 Laboratorio: tu adaptador Wi-Fi | 62 min | [laboratorio.html](laboratorio.html) |
| 🧾 Cierre | 15 min | — |
| | **240 min** | **4 h 00 min** |

---

## Un aviso sobre las fuentes

El libro habla de las redes inalámbricas de forma dispersa: velocidades por versión (capítulos 2 y 3), puntos de acceso
(4.1.5) y configuración (8.4). La **tabla de estándares** y el **formato de la trama 802.11** salen de la presentación
Cisco ITN (capítulo 4). Lo marcado con 🟡 —BSS, ESS, BSSID, las tres direcciones, Wi-Fi 4/5/6— sale de IEEE 802.11 y de la
Wi-Fi Alliance.

> ⚠️ **Inconsistencia detectada:** una diapositiva de Cisco sitúa 802.11ac en «2,4 GHz y 5,5 GHz» y otra en 5 GHz. Es solo de
> **5 GHz**; «5,5 GHz» es una errata. La teoría usa 5 GHz.

> ⚠️ **Verificación del laboratorio:** `netsh wlan show drivers` y `show interfaces` se ejecutaron en el equipo de desarrollo.
> Los datos de una **conexión activa** no se pudieron comprobar porque el Wi-Fi de ese equipo estaba desactivado, y los
> comandos de **Linux** no se han ejecutado.

---

## Cierre de sesión

Sin mirar: dibuja una oficina con tres plantas, un AP por planta y un conmutador, y rotula **SSID, BSSID y ESS**.

**Qué reforzar**: SSID es el **nombre**, BSSID es la **MAC del AP**. Y el aire es compartido: lo que transmite despacio, ocupa más.

---

## Lo que viene mañana

**Día 2 — Canales y CSMA/CA.** Si el aire es compartido, ¿cómo se reparte sin chocar? Se estudian los canales de 2,4 y
5 GHz, por qué se usan solo el 1, el 6 y el 11, y el método que sustituye a CSMA/CD: **CSMA/CA**.

---

[🏠 Centro de Aprendizaje](../../../web_interactiva/index.html) · [Índice de la semana](../README.md) · [Teoría →](teoria.html)
