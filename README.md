# Marauder — Emulador Didáctico (Academy)

Guía y emulador educativo del **ESP32 Marauder** (hardware v6.1, firmware de referencia **v1.19.1**). Recorre los menús del dispositivo y aprende qué hace cada función **sin ejecutar ataques**: no emite radio, no toca ninguna SD ni hace conexiones de red.

**Demo en vivo:** https://rogerf5-security.github.io/Marauder-Emulador-Didactico/

## Qué incluye

Un único HTML autónomo (**Marauder Academy**) con barra lateral:

- **Laboratorio** — dispositivo simulado con pantalla, consola y escenarios.
- **Ruta guiada** — recorrido paso a paso por las funciones.
- **Enciclopedia** — fichas de los temas del firmware.
- **Cada pantalla** — referencia de las pantallas del menú.
- **Módulos del código**, **Actualizar firmware**, **Glosario**, **Resolver problemas** y **Fuentes y cobertura**.

## Uso

Abre el sitio publicado, o descarga `index.html` y ábrelo con doble clic: es **autónomo** (todo el CSS/JS va embebido, sin dependencias ni CDN), así que funciona sin servidor.

Todos los datos (MAC, SSID, claves, coordenadas) son **ficticios** de laboratorio; ilustran mecanismos, no sirven para operar.

## Privacidad y seguridad

HTML/CSS/JavaScript local. CSP estricta sin conexiones de red (`connect-src 'none'`). Contenido orientado a pruebas autorizadas dentro de alcance: observar una red o capturar un handshake no equivale a comprometerla; un puerto abierto no es una vulnerabilidad confirmada.

## Atribución

Basado conceptualmente en el ESP32 Marauder de justcallmekoko. Este proyecto no es firmware oficial ni ejecuta código del ESP32.
