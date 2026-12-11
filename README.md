# Marauder — Emulador Didáctico

Emulador y guía educativa del **ESP32 Marauder** (hardware v6.1, firmware de referencia **v1.21.1**). Recorre los menús reales del dispositivo y, al entrar en cada función, **explica qué hace en vez de ejecutarla**. No emite radio, no toca ninguna SD ni hace conexiones de red.

**Demo en vivo:** https://rogerf5-security.github.io/Marauder-Emulador-Didactico/

## Qué incluye

Tres vistas en pestañas dentro de `index.html`:

- **▦ Laboratorio** — simulador interactivo con pantalla TFT, consola y escenarios (PMF, GPS, SD).
- **▸ Navegar firmware** — navegador tipo dispositivo: al seleccionar una función abre su ficha educativa (qué hace · uso en auditoría · mitigación · artefacto en SD · requisitos), sin ejecutar nada.
- **☰ Guía completa** — tabla de las 81 funciones del firmware con buscador, categorías y filtros por nivel de riesgo.

El árbol de menús y la CLI se reconstruyeron desde el firmware real (`help`/`info`) y la fuente pública [justcallmekoko/ESP32Marauder](https://github.com/justcallmekoko/ESP32Marauder) fijada a v1.21.1.

## Uso

Abre el sitio publicado, o clona y sirve la carpeta por HTTP:

```
python -m http.server 8777
```

y abre `http://127.0.0.1:8777/`. Todos los datos (MAC, SSID, claves, coordenadas) son **ficticios** y de laboratorio; sirven para ilustrar mecanismos, no para operar.

## Privacidad y seguridad

HTML/CSS/JavaScript local, sin dependencias ni CDN. CSP estricta: `connect-src 'none'` (sin red), `script-src 'self'`, `style-src 'self'`. Contenido orientado a pruebas autorizadas dentro de alcance: observar una red o capturar un handshake no equivale a comprometerla; un puerto abierto no es una vulnerabilidad confirmada.

## Atribución

Basado conceptualmente en el ESP32 Marauder de justcallmekoko. Este proyecto no es firmware oficial ni ejecuta código del ESP32.
