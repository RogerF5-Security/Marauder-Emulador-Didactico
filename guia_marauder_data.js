/* ============================================================================
 * Datos de la guía — ESP32 Marauder v1.21.1 (window.GUIA)
 * Lo consume index.html (pestañas "Navegar firmware" y "Guía completa") a través
 * de gi.js; el árbol de menús vive en simulador_marauder_menu.js.
 *
 * Datos extraídos y verificados contra:
 *   - Respuesta real `help` y `info` del dispositivo (COM5, Marauder v6.1, v1.21.1)
 *   - Fuente pública justcallmekoko/ESP32Marauder @ v1.21.1
 *     (MenuFunctions.cpp, CommandLine.h/.cpp, WiFiScan.h/.cpp, configs.h, lang_var.h,
 *      ReconMission.h/.cpp, CsiMotionMonitor.h)
 *
 * Cada entrada separa: qué hace (mecánica), uso en auditoría, mitigación en
 * desarrollo/defensa, artefacto en SD y requisitos. Contenido para pruebas
 * autorizadas dentro de alcance. Observar una red o un handshake no equivale a
 * comprometerla; un puerto abierto no es una vulnerabilidad confirmada.
 * ========================================================================== */
window.GUIA = {
  meta: {
    firmware: "Marauder v1.21.1",
    hardware: "Marauder v6.1 (ESP32-D0WD-V3, Wi-Fi 2,4 GHz + BT/BLE)",
    idf: "ESP-IDF v5.5.1",
    fuente: "justcallmekoko/ESP32Marauder @ v1.21.1",
    nota: "Hardware v6.1: Wi-Fi 2,4 GHz y Bluetooth/BLE clásico+BLE, pantalla táctil, microSD, GPS externo, LED NeoPixel, batería IP5306. No incluye radio 5 GHz, Sub-GHz, NFC/RFID ni IR; instalar firmware con más opciones no añade esas radios."
  },

  /* Capacidades compiladas confirmadas para el perfil MARAUDER_V6_1 */
  capacidades: [
    { k: "HAS_BT / HAS_BT_REMOTE", v: "Bluetooth clásico y BLE (NimBLE 2)" },
    { k: "HAS_GPS", v: "GPS externo por UART (wardrive, NMEA, tracker, POI, geofences)" },
    { k: "HAS_SD / USE_SD", v: "microSD para PCAP, logs, GPX y Evil Portal" },
    { k: "HAS_TOUCH / HAS_FULL_SCREEN", v: "TFT táctil a color" },
    { k: "HAS_CSI_MOTION", v: "Monitor de movimiento por CSI" },
    { k: "HAS_NEOPIXEL_LED", v: "LED de estado direccionable" },
    { k: "HAS_BATTERY / HAS_IP5306", v: "Monitor de batería" },
    { k: "HAS_TEMP_SENSOR", v: "Sensor de temperatura interno" }
  ],

  categorias: [
    { id: "nav",      nombre: "Navegación y sistema",      icon: "▸", desc: "Control del equipo, canal, ajustes, almacenamiento y actualización." },
    { id: "recon",    nombre: "Recon (misión unificada)",  icon: "◎", desc: "Reconocimiento pasivo combinado Wi-Fi/BLE con panel y manifiesto en SD." },
    { id: "wifi-sniff", nombre: "WiFi · Sniffers",         icon: "☰", desc: "Captura y clasificación pasiva de tramas 802.11 y métricas de canal." },
    { id: "wifi-scan",  nombre: "WiFi · Scanners (IP)",    icon: "⊹", desc: "Descubrimiento de host y servicios dentro de una red ya unida." },
    { id: "wifi-atk",   nombre: "WiFi · Attacks",          icon: "✦", desc: "Tramas de gestión y control para pruebas de resistencia 802.11." },
    { id: "wifi-gen",   nombre: "WiFi · General",          icon: "⚙", desc: "Listas, selección de objetivos, MAC, unión a red y perfiles." },
    { id: "bt-sniff",   nombre: "Bluetooth · Sniffers",    icon: "❉", desc: "Detección y clasificación de dispositivos BLE/BT." },
    { id: "bt-atk",     nombre: "Bluetooth · Attacks",     icon: "✶", desc: "Publicidad BLE de prueba (spam de emparejamiento) y spoofing." },
    { id: "gps",        nombre: "GPS",                     icon: "◈", desc: "Datos de posición, NMEA, tracker, POI y geofences." },
    { id: "device",     nombre: "Device",                  icon: "▣", desc: "Información, ajustes persistentes, SPIFFS y navegador de SD." }
  ],

  herramientas: [
    /* ===================== NAVEGACIÓN / SISTEMA ===================== */
    {
      id: "info", cat: "nav", nombre: "info", path: "Device > Device Info", cmd: "info [-a <index>]",
      tags: ["consulta","sistema"], riesgo: "info",
      hace: "Imprime identidad del equipo: firmware y versión, modelo de hardware, FCC ID, partición de app, versión ESP-IDF, MAC de estación y de AP, estado y tamaño de la microSD, monitor y nivel de batería. Con `-a <index>` muestra el detalle de un AP concreto de la lista.",
      audit: "Primer comando de toda sesión: fija la línea base del equipo (versión y hardware) para el reporte y confirma que la SD está montada antes de operaciones que escriben capturas.",
      mitig: "N/A — operación de solo lectura sobre el propio dispositivo.",
      artifact: "", req: "Ninguno."
    },
    {
      id: "help", cat: "nav", nombre: "help", path: "— (solo CLI)", cmd: "help",
      tags: ["consulta","cli"], riesgo: "info",
      hace: "Lista todos los comandos de la CLI serie con su sintaxis y flags. Es la referencia canónica de la versión instalada; su salida varía según el firmware exacto.",
      audit: "Fuente de verdad de las capacidades reales del binario cargado. Compara su salida con la documentación para detectar funciones añadidas o retiradas entre versiones.",
      mitig: "N/A.", artifact: "", req: "Conexión serie a 115200 8N1."
    },
    {
      id: "channel", cat: "nav", nombre: "Canal", path: "— (contexto de scan)", cmd: "channel [-s <channel>]",
      tags: ["config"], riesgo: "info",
      hace: "Consulta el canal 802.11 activo o lo fija con `-s`. En v6.1 el rango es 2,4 GHz (1–14 según regulación). El salto de canal automático se controla con el ajuste ChanHop.",
      audit: "Para capturas dirigidas, fija el canal del AP objetivo y desactiva ChanHop para no perder tramas; para descubrimiento amplio, activa ChanHop.",
      mitig: "N/A.", artifact: "", req: "Ninguno."
    },
    {
      id: "settings", cat: "nav", nombre: "Ajustes", path: "Device > Settings", cmd: "settings [-s <setting> enable/disable] / [-r]",
      tags: ["config","persistente"], riesgo: "config",
      hace: "Lee y cambia ajustes persistentes en SPIFFS. Confirmados en el equipo: ForcePMKID (forzar solicitud PMKID), ForceProbe, SavePCAP (guardar capturas en SD), EnableLED, EPDeauth (deauth durante Evil Portal), ChanHop (salto de canal), ClientSSID/ClientPW (credenciales para unir a red), wu/wt/wdg_key (tokens de subida WiGLE/WDGWars), SavedWiFi, Geofences, Censor (ocultar parte de SSID/MAC en pantalla). `-r` restablece.",
      audit: "Deja constancia del estado de SavePCAP y ForcePMKID antes de capturar. Activa Censor para capturas de pantalla del reporte que no revelen SSID/MAC de terceros.",
      mitig: "Los tokens (wu/wt/wdg_key, ClientPW) quedan en la SD en claro; trata la tarjeta como material sensible y bórrala tras el encargo.",
      artifact: "SPIFFS (ajustes).", req: "Ninguno."
    },
    {
      id: "clearlist", cat: "nav", nombre: "Limpiar listas", path: "WiFi > General > Clear APs / Clear SSIDs / Clear Stations", cmd: "clearlist -a/-c/-s",
      tags: ["config"], riesgo: "config",
      hace: "Vacía en memoria las listas de APs (-a), de SSIDs (-c) y de estaciones (-s). No toca la SD.",
      audit: "Reinicia el inventario entre objetivos para que el reporte no mezcle resultados de dos redes.",
      mitig: "N/A.", artifact: "", req: "Ninguno."
    },
    {
      id: "reboot", cat: "nav", nombre: "Reboot", path: "Main Menu > Reboot", cmd: "reboot",
      tags: ["sistema"], riesgo: "info",
      hace: "Reinicia el ESP32. Cierra todo archivo abierto en SD antes de reiniciar.",
      audit: "Recurso limpio para salir de un estado colgado sin desconectar alimentación durante una escritura.",
      mitig: "N/A.", artifact: "", req: "Ninguno."
    },
    {
      id: "update", cat: "nav", nombre: "Update Firmware", path: "Device > Update Firmware", cmd: "update -s / -w",
      tags: ["sistema","sd"], riesgo: "config",
      hace: "Reflasha el firmware desde SD (`-s`, archivo .bin en la tarjeta) o por web (`-w`). Operación irreversible sobre la app en caso de imagen incorrecta.",
      audit: "Mantén un respaldo verificado de la flash de 4 MB (lectura doble + SHA-256 coincidente) antes de actualizar; registra versión origen y destino.",
      mitig: "No cambies eFuses ni uses --force; verifica tamaño, SHA-256 y cabeceras ESP32 del .bin antes de escribir.",
      artifact: "Lee .bin desde SD.", req: "SD con imagen válida o red (modo -w)."
    },
    {
      id: "ls", cat: "nav", nombre: "Listar SD", path: "Device > SD File Browser", cmd: "ls <directory>",
      tags: ["sd","consulta"], riesgo: "info",
      hace: "Lista el contenido de un directorio de la microSD. Complementa `sdstream` (volcado de un archivo como base64 enmarcado) para exfiltrar capturas por serie.",
      audit: "Inventaría los artefactos generados (PCAP/log/GPX) para adjuntarlos al reporte con su hash.",
      mitig: "N/A.", artifact: "", req: "SD montada."
    },

    /* ===================== RECON ===================== */
    {
      id: "recon", cat: "recon", nombre: "Recon (WiFi/BLE)", path: "Main Menu > Recon", cmd: "recon wifi|ble|status|stop",
      tags: ["pasivo","wifi","ble","sd"], riesgo: "pasivo",
      hace: "Misión de reconocimiento unificada (módulo ReconMission). En modo WiFi observa APs, estaciones, relaciones estación↔AP, probes y tramas de deauth; en modo BLE cuenta dispositivos e iBeacons. Mantiene un panel en pantalla con contadores y escribe en SD un manifiesto con las observaciones y las relaciones detectadas. Purga dispositivos inactivos de forma periódica.",
      audit: "Fase inicial de levantamiento: en una sola corrida construye el mapa de quién habla con quién sin emitir tramas. La relación STA↔AP es la base para delimitar objetivos antes de pruebas activas.",
      mitig: "La visibilidad de relaciones se reduce con PMF/802.11w y con direcciones MAC aleatorizadas por cliente; redes con rotación frecuente de BSSID dificultan la correlación.",
      artifact: "recon/ (observaciones + manifiesto).", req: "Mejor con SD; GPS opcional."
    },

    /* ===================== WIFI SNIFFERS ===================== */
    {
      id: "scanall", cat: "wifi-sniff", nombre: "Scan AP/STA", path: "WiFi > Sniffers > Scan AP/STA", cmd: "scanall / sniffraw",
      tags: ["pasivo","wifi","sd"], riesgo: "pasivo",
      hace: "Escucha pasiva en modo monitor que descubre simultáneamente APs y estaciones asociadas, poblando las listas internas que consumen los ataques y scanners. Guarda PCAP ap_sta si SavePCAP está activo.",
      audit: "Paso previo obligatorio para Select APs / Select Stations: sin esta lista los modos dirigidos no tienen objetivos. La PCAP sirve de evidencia de las redes presentes en el alcance.",
      mitig: "No evitable (es tráfico de gestión en claro); reduce exposición ocultando SSID y usando PMF para proteger la asociación observada.",
      artifact: "ap_sta_N.pcap", req: "SD para PCAP."
    },
    {
      id: "sniffbeacon", cat: "wifi-sniff", nombre: "Beacon Sniff", path: "WiFi > Sniffers > Beacon Sniff", cmd: "sniffbeacon",
      tags: ["pasivo","wifi","sd"], riesgo: "pasivo",
      hace: "Captura tramas beacon de los AP al alcance: SSID, BSSID, canal, cifrado y capacidades.",
      audit: "Inventario de redes del entorno; detecta SSID ocultos que emiten beacon y redes abiertas o con cifrado débil para el informe.",
      mitig: "El beacon es inherente a 802.11; endurece con WPA2/WPA3 y PMF en lugar de confiar en SSID oculto.",
      artifact: "beacon_N.pcap", req: "SD para PCAP."
    },
    {
      id: "sniffprobe", cat: "wifi-sniff", nombre: "Probe Request Sniff", path: "WiFi > Sniffers > Probe Request Sniff", cmd: "sniffprobe",
      tags: ["pasivo","wifi","sd"], riesgo: "pasivo",
      hace: "Captura solicitudes probe de los clientes, que revelan SSID de redes recordadas (PNL) y la MAC del cliente.",
      audit: "Evidencia de fuga de información de clientes (redes conocidas) y base para montar un Karma/Evil Portal dirigido. Útil para concienciación.",
      mitig: "Clientes modernos aleatorizan MAC y limitan el PNL; recomienda a usuarios eliminar redes abiertas guardadas y desactivar reconexión automática a redes abiertas.",
      artifact: "probe_N.pcap", req: "SD para PCAP."
    },
    {
      id: "sniffdeauth", cat: "wifi-sniff", nombre: "Deauth Sniff", path: "WiFi > Sniffers > Deauth Sniff", cmd: "sniffdeauth",
      tags: ["pasivo","wifi","sd"], riesgo: "pasivo",
      hace: "Detecta tramas de desautenticación/disociación en el aire y su motivo.",
      audit: "Detección de ataques de deauth en curso en el entorno (uso defensivo/monitorización) y verificación del efecto de un ataque propio autorizado.",
      mitig: "PMF/802.11w autentica las tramas de gestión y neutraliza la deauth clásica; su presencia frecuente indica actividad hostil o mala configuración.",
      artifact: "deauth_N.pcap", req: "SD para PCAP."
    },
    {
      id: "sniffpmkid", cat: "wifi-sniff", nombre: "EAPOL/PMKID Scan", path: "WiFi > Sniffers > EAPOL/PMKID Scan", cmd: "sniffpmkid [-c <channel>] [-d] [-l]",
      tags: ["pasivo","activo","wifi","sd"], riesgo: "captura",
      hace: "Modo pasivo (WIFI_SCAN_EAPOL): escucha el handshake WPA de 4 vías (M1–M4) y el PMKID del primer mensaje. Con `-d` fuerza una desautenticación suave para provocar la reconexión y capturar el handshake antes; con `-l` opera sobre una lista de APs seleccionados; `-c` fija canal. La captura se guarda como PCAP para análisis externo offline.",
      audit: "Recolección del material para una auditoría de robustez de la PSK fuera del dispositivo. Capturar el handshake o el PMKID NO recupera la contraseña: solo habilita un ataque de diccionario posterior, cuyo éxito depende de la fortaleza de la clave.",
      mitig: "WPA3-SAE elimina el PMKID offline; en WPA2 usa passphrase larga y aleatoria y PMF para encarecer el forzado de reconexión. Monitoriza deauths anómalas.",
      artifact: "eapol_N.pcap", req: "SD; AP objetivo con clientes activos (modo activo)."
    },
    {
      id: "sniffpwn", cat: "wifi-sniff", nombre: "Detect Pwnagotchi", path: "WiFi > Sniffers > Detect Pwnagotchi", cmd: "sniffpwn",
      tags: ["pasivo","wifi","sd"], riesgo: "pasivo",
      hace: "Busca beacons con la firma característica de dispositivos Pwnagotchi en el entorno.",
      audit: "Detección de otros equipos de captura WPA cerca (threat hunting en el alcance físico).",
      mitig: "N/A (detección).", artifact: "pwnagotchi_N.pcap", req: "SD para PCAP."
    },
    {
      id: "sniffpinescan", cat: "wifi-sniff", nombre: "Detect Pineapple", path: "WiFi > Sniffers > Detect Pineapple", cmd: "sniffpinescan",
      tags: ["pasivo","wifi"], riesgo: "pasivo",
      hace: "Heurística que marca APs con el patrón de un WiFi Pineapple (rogue AP comercial).",
      audit: "Detección de puntos de acceso maliciosos/MITM en el entorno auditado.",
      mitig: "Clientes con validación estricta de certificado (WPA2-Enterprise/EAP-TLS) y 802.11w resisten mejor la suplantación.",
      artifact: "", req: "Ninguno."
    },
    {
      id: "sniffmultissid", cat: "wifi-sniff", nombre: "Detect MultiSSID", path: "WiFi > Sniffers > Detect MultiSSID", cmd: "sniffmultissid",
      tags: ["pasivo","wifi","sd"], riesgo: "pasivo",
      hace: "Detecta un mismo BSSID/radio anunciando muchos SSID, patrón de ciertos rogue AP y de spammers de beacons.",
      audit: "Identifica emisores anómalos y posibles ataques de beacon spam activos en el entorno.",
      mitig: "N/A (detección).", artifact: "multissid_N.pcap", req: "SD para PCAP."
    },
    {
      id: "sniffsae", cat: "wifi-sniff", nombre: "SAE Commit (sniff)", path: "WiFi > Sniffers > SAE Commit", cmd: "sniffsae",
      tags: ["pasivo","wifi","sd"], riesgo: "pasivo",
      hace: "Observa los mensajes Commit del handshake SAE de WPA3.",
      audit: "Verifica que una red anuncia/usa WPA3-SAE y sirve de línea base para probar su resistencia a flood de commit.",
      mitig: "Implementaciones SAE con rate-limiting y anti-clogging tokens resisten el flood.",
      artifact: "sae_commit_N.pcap", req: "SD para PCAP."
    },
    {
      id: "packetcount", cat: "wifi-sniff", nombre: "Packet Count / Rate", path: "WiFi > Sniffers > Packet Count", cmd: "packetcount",
      tags: ["pasivo","wifi","sd"], riesgo: "pasivo",
      hace: "Cuenta tramas por segundo en el canal activo y las grafica (WIFI_SCAN_PACKET_RATE).",
      audit: "Medir carga/actividad de un canal para elegir dónde capturar o detectar saturación anómala.",
      mitig: "N/A.", artifact: "packet_rate_N.pcap", req: "SD opcional."
    },
    {
      id: "packetmonitor", cat: "wifi-sniff", nombre: "Packet Monitor", path: "WiFi > Sniffers > Packet Monitor", cmd: "— (menú)",
      tags: ["pasivo","wifi","sd"], riesgo: "pasivo",
      hace: "Monitor general de tramas 802.11 en pantalla con volcado opcional a PCAP completo del canal.",
      audit: "Captura de tráfico de propósito general para análisis posterior en Wireshark.",
      mitig: "Cifrado de capa superior (TLS) protege el contenido aunque la trama sea visible.",
      artifact: "packet_monitor_N.pcap", req: "SD para PCAP."
    },
    {
      id: "chananalyzer", cat: "wifi-sniff", nombre: "Channel Analyzer / Summary", path: "WiFi > Sniffers > Channel Analyzer / Channel Summary", cmd: "— (menú)",
      tags: ["pasivo","wifi"], riesgo: "pasivo",
      hace: "Analyzer grafica actividad por canal en tiempo real; Summary resume la ocupación del espectro 2,4 GHz.",
      audit: "Diagnóstico de interferencia y planificación de canal; evidencia de congestión en el informe de red.",
      mitig: "N/A.", artifact: "", req: "Ninguno."
    },
    {
      id: "rawcapture", cat: "wifi-sniff", nombre: "Raw Capture", path: "WiFi > Sniffers > Raw Capture", cmd: "sniffraw",
      tags: ["pasivo","wifi","sd"], riesgo: "pasivo",
      hace: "Captura cruda de todas las tramas del canal sin filtrar por tipo.",
      audit: "Máxima cobertura cuando el tipo de trama de interés es desconocido; genera PCAP grande.",
      mitig: "N/A.", artifact: "raw_N.pcap", req: "SD para PCAP."
    },
    {
      id: "remoteid", cat: "wifi-sniff", nombre: "Remote ID (drones)", path: "WiFi > Sniffers > Remote ID Scan / Devices", cmd: "remoteid <scan/list/track/clear> [index]",
      tags: ["pasivo","wifi","ble","gps","sd"], riesgo: "pasivo",
      hace: "Decodifica mensajes ASTM/ODID de identificación remota de drones por Wi-Fi (NAN/beacon) y BLE: ID del operador, posición y rumbo. `track` sigue un dron de la lista y registra su trayecto en GPX.",
      audit: "Detección y geolocalización de UAS en el perímetro físico de una instalación (seguridad física / counter-drone defensivo).",
      mitig: "N/A (detección). La propia emisión Remote ID es un requisito regulatorio del dron.",
      artifact: "GPX de seguimiento.", req: "GPS para track."
    },
    {
      id: "foxhunt", cat: "wifi-sniff", nombre: "Fox Hunt", path: "WiFi > Sniffers > Fox Hunt  ·  BT > Sniffers > Fox Hunt", cmd: "foxhunt -w <ap>/-s <ap> <sta>/-b <ble>/-t <findmy>/-f <flipper>/-p <pineapple>/-m <multissid>",
      tags: ["pasivo","wifi","ble"], riesgo: "pasivo",
      hace: "Radiogoniometría por intensidad de señal: muestra el RSSI del objetivo en vivo para acercarse físicamente a él. Objetivos: AP, estación, BLE, FindMy, Flipper, Pineapple, MultiSSID. Filtros por banda y por visto recientemente.",
      audit: "Localización física de un emisor (rogue AP, baliza sospechosa, dispositivo perdido) dentro de las instalaciones.",
      mitig: "N/A.", artifact: "", req: "Lista previa del objetivo."
    },
    {
      id: "mactrack", cat: "wifi-sniff", nombre: "MAC Monitor", path: "WiFi > Sniffers > MAC Monitor", cmd: "mactrack",
      tags: ["pasivo","wifi","sd"], riesgo: "pasivo",
      hace: "Sigue la presencia y el RSSI de MACs concretas en el tiempo (WIFI_SCAN_DETECT_FOLLOW), con registro en pcap mac_track.",
      audit: "Confirmar presencia/ausencia de un dispositivo objetivo y su patrón de actividad durante la ventana de prueba.",
      mitig: "La aleatorización de MAC del cliente degrada el seguimiento continuado.",
      artifact: "mac_track_N.pcap", req: "SD para PCAP."
    },
    {
      id: "csimotion", cat: "wifi-sniff", nombre: "CSI Motion Monitor", path: "WiFi > Sniffers > CSI Motion Monitor", cmd: "csimotion start <AP index> / recalibrate / status  (stop con stopscan)",
      tags: ["pasivo","wifi"], riesgo: "pasivo",
      hace: "Usa la Channel State Information de las tramas con un AP para detectar movimiento en el entorno físico (variación del canal radioeléctrico). Requiere calibración.",
      audit: "Detección de presencia/movimiento sin cámara en una sala; prueba de concepto de sensado por RF.",
      mitig: "N/A (sensado pasivo del medio).", artifact: "", req: "AP de referencia (del scan)."
    },

    /* ===================== WIFI SCANNERS (IP) ===================== */
    {
      id: "pingscan", cat: "wifi-scan", nombre: "Ping Scan", path: "WiFi > Scanners > Ping Scan", cmd: "pingscan",
      tags: ["activo","ip","sd"], riesgo: "activo",
      hace: "Tras unirse a una red (Join WiFi), descubre hosts vivos de la subred por ping y arma la lista de IPs que consumen los scanners de puerto.",
      audit: "Mapa de hosts activos de la LAN a la que se tiene acceso autorizado. Host vivo ≠ host vulnerable.",
      mitig: "Segmentación/VLAN y aislamiento de clientes (AP isolation) limitan el descubrimiento lateral.",
      artifact: "recon/pingscan_N.log", req: "Unido a red (Join WiFi)."
    },
    {
      id: "arpscan", cat: "wifi-scan", nombre: "ARP Scan", path: "WiFi > Scanners > ARP Scan", cmd: "arpscan [-f]",
      tags: ["activo","ip","sd"], riesgo: "activo",
      hace: "Descubre hosts por ARP en la subred (más fiable que ping si hay ICMP filtrado); `-f` modo completo.",
      audit: "Inventario de la capa 2 de la LAN; detecta hosts que no responden a ICMP.",
      mitig: "Aislamiento de clientes en el AP y detección ARP (DAI) en el switch.",
      artifact: "recon/arpscan_N.log", req: "Unido a red."
    },
    {
      id: "portscan", cat: "wifi-scan", nombre: "Port Scan All", path: "WiFi > Scanners > Port Scan All", cmd: "portscan [-a -t <ip index>] / [-s <ssh/telnet/dns/http/smtp/https/rdp>]",
      tags: ["activo","ip","sd"], riesgo: "activo",
      hace: "Dos flujos distintos: `-a -t <indice>` escanea los puertos de UN host de la lista (por índice de `list -i`); `-s <servicio>` barre toda la subred buscando ese servicio. En v1.21.1 no se combinan -t y -s a la vez.",
      audit: "Enumeración de servicios para priorizar objetivos. Un puerto abierto indica un servicio expuesto, no una vulnerabilidad confirmada: requiere validación posterior.",
      mitig: "Cierra puertos no usados, aplica firewall de host y segmenta por servicio; TELNET/RDP expuestos son hallazgos de configuración de alto impacto.",
      artifact: "recon/portscan_N.log", req: "Unido a red; lista de IPs (Ping/ARP Scan)."
    },
    {
      id: "svc-scans", cat: "wifi-scan", nombre: "SSH / Telnet / SMTP / DNS / HTTP / HTTPS / RDP Scan", path: "WiFi > Scanners > (servicio) Scan", cmd: "portscan -s <ssh|telnet|dns|http|smtp|https|rdp>",
      tags: ["activo","ip","sd"], riesgo: "activo",
      hace: "Barridos por servicio sobre la subred: localiza hosts que exponen el puerto del servicio indicado y lo registra por tipo.",
      audit: "Hallazgo rápido de superficies concretas (p. ej. Telnet en claro, RDP expuesto, SMTP abierto). Cada barrido genera su propio log para el reporte.",
      mitig: "Sustituye Telnet por SSH, limita RDP a VPN/NLA, cierra relays SMTP abiertos y restringe DNS recursivo.",
      artifact: "recon/sshscan_N.log, telnetscan, dns, http, https_N.log, smtp, rdp", req: "Unido a red."
    },

    /* ===================== WIFI ATTACKS ===================== */
    {
      id: "attack-flow", cat: "wifi-atk", nombre: "Flujo de ataque (plan de objetivos)", path: "WiFi > Attacks > (cualquier ataque dirigido)", cmd: "attack -t <modo> ...",
      tags: ["activo","wifi"], riesgo: "activo",
      hace: "v1.21.1 introduce un asistente de plan: al elegir un ataque dirigido pide el alcance (Broadcast / All Stations / Pick Stations), permite seleccionar APs y estaciones y muestra una pantalla Review / Continue antes de Start Attack. El comando CLI equivalente es `attack -t` con el modo y los flags de objetivo.",
      audit: "Obliga a confirmar explícitamente el alcance antes de emitir, lo que ayuda a no exceder el objetivo autorizado. Documenta en el reporte el alcance exacto revisado.",
      mitig: "N/A (control de interfaz).", artifact: "", req: "Scan AP/STA previo."
    },
    {
      id: "deauth", cat: "wifi-atk", nombre: "Deauth Flood / Targeted", path: "WiFi > Attacks > Deauth Flood", cmd: "attack -t deauth [-c] [-s <src mac>] [-d <dst mac>]",
      tags: ["activo","wifi"], riesgo: "activo-alto",
      hace: "Emite tramas de desautenticación 802.11 para interrumpir la asociación entre cliente(s) y AP. Admite broadcast, todas las estaciones de un AP o estaciones concretas (targeted), y spoofing de MAC origen/destino. `-c` continuo.",
      audit: "Prueba de resistencia frente a denegación de servicio de capa 2 y, de forma controlada, para forzar reconexión y capturar handshake (ver EAPOL). Es disruptivo: ejecútalo solo en ventana acordada y sobre BSSID dentro del alcance.",
      mitig: "PMF/802.11w (obligatorio en WPA3) autentica las tramas de gestión y neutraliza la deauth clásica; habilítalo y detecta ráfagas de deauth con el propio Deauth Sniff.",
      artifact: "", req: "Objetivos seleccionados; canal fijado."
    },
    {
      id: "beacon-list", cat: "wifi-atk", nombre: "Beacon Spam List", path: "WiFi > Attacks > Beacon Spam List", cmd: "attack -t beacon -l",
      tags: ["activo","wifi"], riesgo: "activo",
      hace: "Anuncia simultáneamente los SSID de una lista propia (generada o cargada), creando muchas redes falsas visibles para los clientes.",
      audit: "Prueba de cómo reaccionan clientes y WIDS ante proliferación de SSID; demostración de confusión de usuarios.",
      mitig: "WIDS que correlaciona BSSID/SSID anómalos y formación de usuarios para no conectarse a redes no verificadas.",
      artifact: "", req: "Lista de SSIDs."
    },
    {
      id: "beacon-random", cat: "wifi-atk", nombre: "Beacon Spam Random", path: "WiFi > Attacks > Beacon Spam Random", cmd: "attack -t beacon -r",
      tags: ["activo","wifi"], riesgo: "activo",
      hace: "Genera y emite SSID aleatorios en volumen.",
      audit: "Carga de estrés sobre el listado de redes de los clientes y sobre monitores de espectro.",
      mitig: "Igual que Beacon Spam List (WIDS + formación).", artifact: "", req: "Ninguno."
    },
    {
      id: "rickroll", cat: "wifi-atk", nombre: "Rick Roll Beacon", path: "WiFi > Attacks > Rick Roll Beacon", cmd: "attack -t rickroll",
      tags: ["activo","wifi"], riesgo: "activo",
      hace: "Caso particular de beacon spam cuyos SSID forman la letra de la canción. Inofensivo salvo por la contaminación del listado.",
      audit: "Demostración didáctica/ice-breaker de beacon spam en charlas de concienciación.",
      mitig: "Igual que beacon spam.", artifact: "", req: "Ninguno."
    },
    {
      id: "funnybeacon", cat: "wifi-atk", nombre: "Funny SSID Beacon", path: "WiFi > Attacks > Funny SSID Beacon", cmd: "attack -t beacon",
      tags: ["activo","wifi"], riesgo: "activo",
      hace: "Beacon spam con un conjunto de SSID predefinidos de muestra.",
      audit: "Variante de demostración de beacon spam.", mitig: "Igual que beacon spam.", artifact: "", req: "Ninguno."
    },
    {
      id: "probeflood", cat: "wifi-atk", nombre: "Probe Req Flood", path: "WiFi > Attacks > Probe Req Flood", cmd: "attack -t probe",
      tags: ["activo","wifi"], riesgo: "activo",
      hace: "Inunda el canal con solicitudes probe hacia los AP seleccionados.",
      audit: "Estrés del procesamiento de probe en el AP y ruido para probar la robustez del WIDS.",
      mitig: "Rate-limiting de gestión en el AP y filtrado de tramas malformadas.",
      artifact: "", req: "APs seleccionados."
    },
    {
      id: "apclone", cat: "wifi-atk", nombre: "AP Clone Spam", path: "WiFi > Attacks > AP Clone Spam", cmd: "attack -t beacon  (modo AP_SPAM)",
      tags: ["activo","wifi"], riesgo: "activo",
      hace: "Clona el SSID/parámetros de los AP seleccionados generando gemelos en el mismo canal.",
      audit: "Base de un ataque evil-twin para evaluar si los clientes distinguen la red legítima.",
      mitig: "WPA2/3-Enterprise con validación de certificado del servidor evita que el cliente acepte el gemelo.",
      artifact: "", req: "APs seleccionados."
    },
    {
      id: "evilportal", cat: "wifi-atk", nombre: "Evil Portal", path: "WiFi > Attacks > Evil Portal", cmd: "evilportal [-c start [-w html.html] / sethtml <html.html>]",
      tags: ["activo","wifi","sd"], riesgo: "activo-alto",
      hace: "Levanta un AP abierto con portal cautivo servido desde un HTML en la SD. Captura lo que el usuario introduce en el formulario (p. ej. credenciales de prueba) en un log. Con el ajuste EPDeauth puede combinar deauth para empujar clientes al portal.",
      audit: "Prueba de phishing de red / concienciación: mide cuántos usuarios entregan datos en un portal falso. Usa SIEMPRE datos y objetivos de laboratorio con consentimiento; no recojas credenciales reales de terceros.",
      mitig: "Formación anti-phishing, validación de certificado en portales corporativos (HTTPS con HSTS), y DNS/registro que impida portales no autorizados. 802.11w no evita el AP abierto gemelo: la defensa es de usuario y de proceso.",
      artifact: "evil_portal_N.log; lee html desde SD.", req: "SD con HTML; AP abierto."
    },
    {
      id: "karma", cat: "wifi-atk", nombre: "Karma", path: "WiFi > Attacks > Karma", cmd: "karma -p <index>",
      tags: ["activo","wifi"], riesgo: "activo-alto",
      hace: "Responde a las probe de clientes anunciando el SSID que el cliente busca (de su PNL), atrayéndolo a asociarse. En el firmware reutiliza el flujo de Evil Portal como destino.",
      audit: "Demuestra el riesgo del Preferred Network List: un cliente que recuerda redes abiertas se asocia a un AP controlado. Evidencia de exposición de clientes.",
      mitig: "Eliminar redes abiertas guardadas, desactivar reconexión automática y usar solo redes con autenticación mutua.",
      artifact: "", req: "SSIDs de probe seleccionados."
    },
    {
      id: "badmsg", cat: "wifi-atk", nombre: "Bad Msg", path: "WiFi > Attacks > Bad Msg", cmd: "attack -t badmsg [-c]",
      tags: ["activo","wifi"], riesgo: "activo-alto",
      hace: "Envía tramas de gestión malformadas a los objetivos para probar cómo gestionan entradas inesperadas (fuzzing ligero de 802.11).",
      audit: "Prueba de robustez del stack Wi-Fi del AP/cliente ante tramas inválidas; puede provocar cuelgues (riesgo de DoS).",
      mitig: "Firmware de AP/cliente actualizado que descarta tramas malformadas; reportar al fabricante cualquier cuelgue como vulnerabilidad.",
      artifact: "", req: "Objetivos seleccionados."
    },
    {
      id: "assocsleep", cat: "wifi-atk", nombre: "Assoc Sleep", path: "WiFi > Attacks > Assoc Sleep", cmd: "attack -t sleep [-c]",
      tags: ["activo","wifi"], riesgo: "activo-alto",
      hace: "Inyecta tramas que indican al AP que la estación entra en modo de ahorro de energía, haciendo que el AP retenga su tráfico (bufferizado) y degradando la conectividad de la víctima.",
      audit: "DoS sutil de capa 2 alternativo a la deauth; prueba de resistencia del AP al abuso del power-save.",
      mitig: "PMF protege parte de la gestión; AP con validación de origen de las tramas de power-save.",
      artifact: "", req: "Estaciones seleccionadas (STATION_SCOPE)."
    },
    {
      id: "saeflood", cat: "wifi-atk", nombre: "SAE Commit Flood", path: "WiFi > Attacks > SAE Commit Flood", cmd: "attack -t sae [-c]",
      tags: ["activo","wifi"], riesgo: "activo-alto",
      hace: "Inunda un AP WPA3 con mensajes SAE Commit para agotar sus recursos de handshake (DoS específico de WPA3).",
      audit: "Evalúa la resistencia de la implementación SAE del AP al flood.",
      mitig: "Anti-clogging tokens y rate-limiting de SAE en el AP (RFC/implementación correcta de 802.11).",
      artifact: "", req: "AP WPA3 seleccionado."
    },
    {
      id: "csa", cat: "wifi-atk", nombre: "Channel Switch (CSA)", path: "WiFi > Attacks > Channel Switch", cmd: "attack -t csa [-c]",
      tags: ["activo","wifi"], riesgo: "activo-alto",
      hace: "Inyecta un Channel Switch Announcement spoofeado que ordena a los clientes del AP saltar a otro canal, perdiendo la conexión (DoS por desincronización de canal).",
      audit: "Prueba si los clientes aceptan CSA no autenticados; DoS de capa 2.",
      mitig: "PMF autentica el beacon/action que porta el CSA y evita el salto forzado.",
      artifact: "", req: "AP seleccionado."
    },
    {
      id: "quiet", cat: "wifi-atk", nombre: "Quiet Time", path: "WiFi > Attacks > Quiet Time", cmd: "attack -t quiet [-c]",
      tags: ["activo","wifi"], riesgo: "activo-alto",
      hace: "Inyecta el elemento Quiet (silencio obligatorio del medio) spoofeado para que los clientes dejen de transmitir durante los intervalos indicados, degradando el throughput.",
      audit: "DoS por abuso del mecanismo de silencio; prueba de validación de elementos de gestión en el cliente.",
      mitig: "PMF y clientes que ignoren Quiet de fuentes no autenticadas.",
      artifact: "", req: "AP seleccionado."
    },

    /* ===================== WIFI GENERAL ===================== */
    {
      id: "listsel", cat: "wifi-gen", nombre: "list / select", path: "WiFi > General > Select APs / Select Stations / View AP Info", cmd: "list -s/-a/-c/-t/-i/-p/-b/-f/-x/-m  ·  select -a/-s/-c <idx> / -f \"equals/contains <str>\"",
      tags: ["config","wifi"], riesgo: "info",
      hace: "`list` imprime las distintas colecciones (APs, estaciones, SSIDs, IPs, etc.); `select` marca objetivos por índice o por filtro de texto (equals/contains). Los ataques y scanners dirigidos operan sobre lo seleccionado.",
      audit: "Delimita con precisión el alcance autorizado: selecciona solo los BSSID/estaciones dentro del contrato antes de cualquier ataque.",
      mitig: "N/A.", artifact: "", req: "Scan previo."
    },
    {
      id: "ssid", cat: "wifi-gen", nombre: "SSID List / Add / Generate", path: "WiFi > General > Generate SSIDs / Add SSIDs", cmd: "ssid -a [-g <count> / -n <name>]  ·  ssid -r <index>",
      tags: ["config","wifi"], riesgo: "config",
      hace: "Gestiona la lista de SSID propia: añade uno por nombre, genera N aleatorios o elimina por índice. Alimenta los modos de beacon spam y Start AP.",
      audit: "Prepara el conjunto de nombres de prueba para spam/evil-twin sin usar nombres de redes reales fuera de alcance.",
      mitig: "N/A.", artifact: "", req: "Ninguno."
    },
    {
      id: "saveload", cat: "wifi-gen", nombre: "Save / Load (listas)", path: "Device > Save/Load Files", cmd: "save -a/-s  ·  load -a/-s",
      tags: ["config","sd"], riesgo: "config",
      hace: "Guarda y recupera en SD las listas de APs, SSIDs y Airtags para reutilizarlas entre sesiones.",
      audit: "Persistir el inventario de un objetivo entre jornadas de auditoría conservando trazabilidad.",
      mitig: "N/A.", artifact: "Archivos de lista en SD.", req: "SD."
    },
    {
      id: "join", cat: "wifi-gen", nombre: "Join / Saved WiFi", path: "WiFi > General > Join WiFi / Join Saved WiFi / Manage Saved WiFi", cmd: "join -a <index> -p <password> / -s",
      tags: ["activo","wifi","config"], riesgo: "config",
      hace: "Une el ESP32 como cliente a un AP (por índice, con contraseña, o a una red guardada). Habilita los scanners IP (Ping/ARP/Port). Gestiona el perfil de redes guardadas.",
      audit: "Punto de pivote a la LAN: tras unirse, el equipo pasa de capa 2 a pruebas de capa 3+. Usa solo credenciales provistas por el cliente de la auditoría.",
      mitig: "WPA2/3 con PSK fuerte o 802.1X; rotación de credenciales tras el encargo.",
      artifact: "SavedWiFi en SPIFFS (credenciales en claro).", req: "Credenciales de la red."
    },
    {
      id: "startap", cat: "wifi-gen", nombre: "Start AP / Host AP Info", path: "WiFi > General > Start AP / Host AP Info", cmd: "— (menú)",
      tags: ["activo","wifi"], riesgo: "activo",
      hace: "Levanta el propio ESP32 como AP con un SSID de la lista; Host AP Info muestra sus parámetros.",
      audit: "Infraestructura base para evil-twin/portal propio controlado.",
      mitig: "Igual que AP Clone/Evil Portal.", artifact: "", req: "SSID en lista."
    },
    {
      id: "macs", cat: "wifi-gen", nombre: "Set MACs (rand/clone)", path: "WiFi > General > Set MACs", cmd: "randapmac / randstamac / cloneapmac [-a <idx>] / clonestamac [-s <idx>]",
      tags: ["config","wifi"], riesgo: "config",
      hace: "Aleatoriza la MAC de AP o estación del ESP32, o la clona desde un AP/estación de la lista.",
      audit: "Higiene de OPSEC durante la prueba y verificación de controles basados en MAC (filtrado, 802.1X por MAC).",
      mitig: "No confíes la autenticación en filtrado por MAC: es trivialmente suplantable (este modo lo demuestra).",
      artifact: "", req: "Lista para clonar."
    },
    {
      id: "upload", cat: "wifi-gen", nombre: "Upload Wardrive Logs", path: "WiFi > General > Upload Wardrive Logs", cmd: "upload -d <wdg/wigle/both>",
      tags: ["red","sd"], riesgo: "config",
      hace: "Sube los logs de wardrive a WiGLE y/o WDGWars usando los tokens configurados (wu/wt/wdg_key). Requiere unirse a una red con Internet.",
      audit: "Publicación de resultados de wardriving autorizado. Revisa implicaciones de privacidad antes de subir ubicaciones; no subas datos fuera de alcance.",
      mitig: "N/A.", artifact: "Lee wardrive_N.log de SD.", req: "Tokens + red con Internet."
    },
    {
      id: "shutdownwifi", cat: "wifi-gen", nombre: "Shutdown WiFi / BLE", path: "WiFi > General > Shutdown WiFi", cmd: "— (menú)",
      tags: ["sistema"], riesgo: "info",
      hace: "Apaga la radio Wi-Fi (o BLE) para ahorrar energía o dejar un estado limpio.",
      audit: "Cierre ordenado de la radio al terminar una fase.", mitig: "N/A.", artifact: "", req: "Ninguno."
    },

    /* ===================== BLUETOOTH SNIFFERS ===================== */
    {
      id: "btsniff", cat: "bt-sniff", nombre: "Bluetooth Sniffer", path: "BT > Sniffers > Bluetooth Sniffer", cmd: "sniffbt",
      tags: ["pasivo","ble"], riesgo: "pasivo",
      hace: "Escaneo general de dispositivos BLE/BT al alcance: MAC, nombre, RSSI y datos de fabricante.",
      audit: "Inventario de dispositivos Bluetooth del entorno (wearables, periféricos, balizas) para el informe de superficie inalámbrica.",
      mitig: "MAC aleatoria/resoluble y modo no-descubrible reducen la exposición de los dispositivos.",
      artifact: "", req: "Ninguno."
    },
    {
      id: "sniffairtag", cat: "bt-sniff", nombre: "AirTag / FindMy Sniff", path: "BT > Sniffers > FindMy Sniff / FindMy Monitor", cmd: "sniffbt -t airtag / findmy",
      tags: ["pasivo","ble"], riesgo: "pasivo",
      hace: "Filtra la publicidad BLE de la red Find My de Apple (AirTags y dispositivos compatibles). Monitor sigue su presencia en el tiempo.",
      audit: "Detección de rastreadores no deseados (anti-stalking) en una barrida física; inventario de AirTags en el perímetro.",
      mitig: "Rotación de identificadores de Find My; apps de detección de rastreadores para los usuarios.",
      artifact: "", req: "Ninguno."
    },
    {
      id: "ibeacon", cat: "bt-sniff", nombre: "iBeacon Sniff / Info", path: "BT > Sniffers > iBeacon Sniff / iBeacon Info", cmd: "sniffbt -t ibeacon",
      tags: ["pasivo","ble"], riesgo: "pasivo",
      hace: "Detecta iBeacons y muestra su UUID, major, minor, potencia medida y RSSI (Info detalla un dispositivo).",
      audit: "Mapeo de infraestructura de balizas (retail, indoor positioning) y evaluación de si exponen datos sensibles.",
      mitig: "UUID rotativos/efímeros si la baliza porta información de negocio.",
      artifact: "", req: "Ninguno."
    },
    {
      id: "flippersniff", cat: "bt-sniff", nombre: "Flipper Sniff", path: "BT > Sniffers > Flipper Sniff", cmd: "sniffbt -t flipper",
      tags: ["pasivo","ble"], riesgo: "pasivo",
      hace: "Identifica dispositivos Flipper Zero por su firma BLE.",
      audit: "Threat hunting de herramientas de hacking físico en el alcance.",
      mitig: "N/A (detección).", artifact: "", req: "Ninguno."
    },
    {
      id: "metadetect", cat: "bt-sniff", nombre: "Meta Detect / Ray-Ban", path: "BT > Sniffers > Meta Detect", cmd: "sniffbt -t meta",
      tags: ["pasivo","ble"], riesgo: "pasivo",
      hace: "Filtra la firma BLE de gafas Meta/Ray-Ban (identificadores de fabricante Meta).",
      audit: "Detección de dispositivos de grabación wearable en zonas restringidas (privacidad/contraespionaje).",
      mitig: "N/A (detección).", artifact: "", req: "Ninguno."
    },
    {
      id: "flocksniff", cat: "bt-sniff", nombre: "Flock Sniff", path: "BT > Sniffers > Flock Sniff", cmd: "sniffbt -t flock",
      tags: ["pasivo","ble","sd"], riesgo: "pasivo",
      hace: "Detecta cámaras/baterías de la marca Flock (lectores de matrículas) por OUI y firma de fabricante Xuntong.",
      audit: "Mapeo de vigilancia Flock en una zona (investigación de privacidad); registra en pcap flock.",
      mitig: "N/A (detección).", artifact: "flock_N.pcap", req: "SD para PCAP."
    },
    {
      id: "skimmers", cat: "bt-sniff", nombre: "Detect Card Skimmers", path: "BT > Sniffers > Detect Card Skimmers", cmd: "sniffskim",
      tags: ["pasivo","ble"], riesgo: "pasivo",
      hace: "Busca módulos Bluetooth baratos (HC-03, HC-05, HC-06) habituales en skimmers de tarjetas de surtidores y cajeros.",
      audit: "Barrido físico de puntos de pago en busca de skimmers. Una coincidencia es un INDICIO (hay muchos usos legítimos de HC-05): requiere inspección física para confirmar.",
      mitig: "Inspección de surtidores, precintos antimanipulación y pagos sin contacto/EMV.",
      artifact: "", req: "Ninguno."
    },
    {
      id: "btanalyzer", cat: "bt-sniff", nombre: "Bluetooth Analyzer", path: "BT > Sniffers > Bluetooth Analyzer", cmd: "— (menú)",
      tags: ["pasivo","ble"], riesgo: "pasivo",
      hace: "Gráfica de actividad BLE por canal/anuncios en el tiempo.",
      audit: "Diagnóstico de densidad BLE del entorno.", mitig: "N/A.", artifact: "", req: "Ninguno."
    },

    /* ===================== BLUETOOTH ATTACKS ===================== */
    {
      id: "sourapple", cat: "bt-atk", nombre: "Sour Apple", path: "BT > Attacks > Sour Apple", cmd: "blespam -t sourapple",
      tags: ["activo","ble"], riesgo: "activo-alto",
      hace: "Emite publicidad BLE que dispara ventanas emergentes de emparejamiento en dispositivos Apple cercanos, pudiendo saturar su interfaz.",
      audit: "Prueba de molestia/DoS de UX en flota iOS; demostración de concienciación. Afecta a TODOS los iPhone al alcance: restringe por tiempo y ubicación.",
      mitig: "Mantener iOS actualizado (Apple ha mitigado variantes); desactivar Bluetooth en zonas de riesgo.",
      artifact: "", req: "Ninguno."
    },
    {
      id: "applejuice", cat: "bt-atk", nombre: "Apple Juice", path: "BT > Attacks > Apple Juice", cmd: "blespam -t applejuice",
      tags: ["activo","ble"], riesgo: "activo-alto",
      hace: "Variante de spam de proximidad BLE contra dispositivos Apple.",
      audit: "Igual que Sour Apple (molestia/DoS de UX).", mitig: "Igual que Sour Apple.", artifact: "", req: "Ninguno."
    },
    {
      id: "samsungspam", cat: "bt-atk", nombre: "Samsung BLE Spam", path: "BT > Attacks > Samsung BLE Spam", cmd: "blespam -t samsung",
      tags: ["activo","ble"], riesgo: "activo-alto",
      hace: "Publicidad BLE que genera ventanas de emparejamiento falsas en dispositivos Samsung/Android.",
      audit: "Prueba de molestia/DoS de UX en flota Android.", mitig: "Android actualizado; desactivar BT.", artifact: "", req: "Ninguno."
    },
    {
      id: "googlespam", cat: "bt-atk", nombre: "Google BLE Spam", path: "BT > Attacks > Google BLE Spam", cmd: "blespam -t google",
      tags: ["activo","ble"], riesgo: "activo-alto",
      hace: "Dispara notificaciones de emparejamiento Fast Pair en dispositivos Android cercanos.",
      audit: "Igual que Samsung (Fast Pair).", mitig: "Android actualizado.", artifact: "", req: "Ninguno."
    },
    {
      id: "flipperspam", cat: "bt-atk", nombre: "Flipper BLE Spam", path: "BT > Attacks > Flipper BLE Spam", cmd: "blespam -t flipper",
      tags: ["activo","ble"], riesgo: "activo",
      hace: "Emite publicidad que imita la de un Flipper Zero.",
      audit: "Prueba de detectores que buscan Flipper (evasión/ruido).", mitig: "N/A.", artifact: "", req: "Ninguno."
    },
    {
      id: "blespamall", cat: "bt-atk", nombre: "BLE Spam All", path: "BT > Attacks > BLE Spam All", cmd: "blespam -t all",
      tags: ["activo","ble"], riesgo: "activo-alto",
      hace: "Rota entre todos los tipos de spam (Apple, Samsung, Google, Windows, Flipper), maximizando el impacto en dispositivos heterogéneos.",
      audit: "Prueba agregada de resistencia al spam de proximidad en un entorno mixto. Alto impacto a terceros: confínalo estrictamente.",
      mitig: "SO actualizados en todas las plataformas; apagar BT en zonas sensibles.",
      artifact: "", req: "Ninguno."
    },
    {
      id: "swiftpair", cat: "bt-atk", nombre: "Swiftpair Spam", path: "BT > Attacks > Swiftpair Spam", cmd: "blespam -t windows",
      tags: ["activo","ble"], riesgo: "activo-alto",
      hace: "Dispara ventanas de emparejamiento Swift Pair en equipos Windows cercanos.",
      audit: "Prueba de molestia/DoS de UX en flota Windows.", mitig: "Windows actualizado; desactivar Swift Pair.", artifact: "", req: "Ninguno."
    },
    {
      id: "spoofairtag", cat: "bt-atk", nombre: "Spoof AirTag / FindMy Sound", path: "BT > Attacks > Spoof Airtag / FindMy Sound", cmd: "spoofat -t <index> / findmy -t <index>",
      tags: ["activo","ble"], riesgo: "activo",
      hace: "Emite publicidad que suplanta un AirTag de la lista capturada; FindMy Sound intenta que un dispositivo Find My emita sonido.",
      audit: "Prueba de detección anti-stalking (¿el teléfono alerta del rastreador falso?) y de interacción con la red Find My.",
      mitig: "Algoritmos anti-stalking de iOS/Android que alertan de rastreadores ajenos persistentes.",
      artifact: "", req: "AirTag en lista (sniff previo)."
    },

    /* ===================== GPS ===================== */
    {
      id: "gpsdata", cat: "gps", nombre: "GPS Data", path: "GPS > GPS Data", cmd: "gpsdata  ·  gps [-t][-g] <fix/sat/lon/lat/alt/date/accuracy/text/nmea> [-n <constelación>]",
      tags: ["consulta","gps"], riesgo: "info",
      hace: "Muestra el estado del receptor GPS externo: fix, nº de satélites, lon/lat/alt, fecha, precisión. `-n` elige constelación (GPS/GLONASS/Galileo/NavIC/QZSS/BeiDou).",
      audit: "Confirma fix y precisión ANTES de wardrive/tracker; una posición de wardriving es la del receptor al observar la red, no la ubicación exacta del AP.",
      mitig: "N/A.", artifact: "", req: "GPS conectado con fix."
    },
    {
      id: "nmea", cat: "gps", nombre: "NMEA Stream", path: "GPS > NMEA Stream", cmd: "nmea",
      tags: ["consulta","gps"], riesgo: "info",
      hace: "Vuelca el flujo NMEA crudo del receptor (GGA, RMC, etc.) con sus checksums.",
      audit: "Diagnóstico del módulo GPS y verificación de integridad de las sentencias.",
      mitig: "N/A.", artifact: "", req: "GPS conectado."
    },
    {
      id: "wardrive", cat: "gps", nombre: "Wardrive", path: "WiFi > Sniffers > Wardrive", cmd: "wardrive  ·  wardrivepoi [label]",
      tags: ["pasivo","wifi","gps","sd"], riesgo: "captura",
      hace: "Recorre el entorno registrando APs observados junto a la posición GPS en un log compatible con WiGLE. `wardrivepoi` etiqueta un punto de interés durante el recorrido.",
      audit: "Levantamiento geográfico de cobertura inalámbrica del alcance físico autorizado. Solo guarda si hay fix y SD al iniciar.",
      mitig: "Reducir potencia de emisión y ocultar SSID solo retrasa el mapeo; no es defensa real. Considera implicaciones de privacidad al publicar.",
      artifact: "recon/wardrive_N.log", req: "GPS con fix + SD."
    },
    {
      id: "gpstracker", cat: "gps", nombre: "GPS Tracker", path: "GPS > GPS Tracker", cmd: "gpstracker -c <start/stop>",
      tags: ["gps","sd"], riesgo: "info",
      hace: "Registra la trayectoria del propio equipo en un archivo GPX mientras se mueve.",
      audit: "Documenta la ruta real seguida durante el wardrive para el anexo del reporte.",
      mitig: "N/A.", artifact: "tracker_N.gpx", req: "GPS con fix + SD."
    },
    {
      id: "gpspoi", cat: "gps", nombre: "GPS POI", path: "GPS > GPS POI", cmd: "gpspoi -s/-m/-e",
      tags: ["gps","sd"], riesgo: "info",
      hace: "Marca puntos de interés georreferenciados (start/mark/end) en un GPX.",
      audit: "Fija ubicaciones relevantes (hallazgos físicos, posición de un emisor) con coordenadas verificables.",
      mitig: "N/A.", artifact: "poi_N.gpx", req: "GPS con fix + SD."
    },
    {
      id: "geofence", cat: "gps", nombre: "Geofences", path: "Device > Geofences", cmd: "geofence list / set <1-5> <lat> <lon> <0.1-1.0 mi> \"<name>\" / clear <1-5>",
      tags: ["gps","config"], riesgo: "config",
      hace: "Define hasta 5 zonas circulares (centro + radio en millas). El firmware puede condicionar comportamiento a estar dentro/fuera de la zona.",
      audit: "Acota operaciones a la zona físicamente autorizada del encargo, evitando actuar fuera del perímetro contratado.",
      mitig: "N/A.", artifact: "Geofences en SPIFFS.", req: "GPS."
    },

    /* ===================== DEVICE ===================== */
    {
      id: "deviceinfo", cat: "device", nombre: "Device Info", path: "Device > Device Info", cmd: "info",
      tags: ["consulta","sistema"], riesgo: "info",
      hace: "Pantalla con la identidad del equipo (equivalente a `info`).",
      audit: "Confirmación visual de versión/hardware para capturas del reporte.", mitig: "N/A.", artifact: "", req: "Ninguno."
    },
    {
      id: "spiffs", cat: "device", nombre: "Backup / Restore SPIFFS", path: "Device > Backup SPIFFS / Restore SPIFFS", cmd: "backupspiffs / backupstatus / restorespiffs [--machine <id>]",
      tags: ["sistema","sd"], riesgo: "config",
      hace: "Copia la partición SPIFFS (ajustes, redes guardadas, tokens) a /spiffs en la SD y la restaura. `backupstatus` inspecciona la copia.",
      audit: "Respaldo de la configuración antes de cambios y traslado de perfil entre tarjetas. La copia contiene credenciales: trátala como sensible.",
      mitig: "Cifra/elimina la SD con el backup al terminar; no la compartas.", artifact: "/spiffs en SD.", req: "SD."
    },
    {
      id: "brightness", cat: "device", nombre: "Brightness", path: "Device > Brightness", cmd: "brightness [-c cycle] [-s <0-9>]",
      tags: ["config"], riesgo: "info",
      hace: "Ajusta el brillo de la pantalla (nivel 0–9 o ciclo).",
      audit: "OPSEC físico: baja el brillo en operaciones discretas.", mitig: "N/A.", artifact: "", req: "Ninguno."
    },
    {
      id: "led", cat: "device", nombre: "LED", path: "Device > Settings > EnableLED", cmd: "led -s <hex color> / -p <rainbow>",
      tags: ["config"], riesgo: "info",
      hace: "Controla el LED NeoPixel: color fijo por hex o patrón (rainbow). EnableLED en ajustes lo habilita globalmente.",
      audit: "Indicador de estado de operación; desactívalo para discreción física.", mitig: "N/A.", artifact: "", req: "Ninguno."
    },
    {
      id: "sdbrowser", cat: "device", nombre: "SD File Browser", path: "Device > SD File Browser", cmd: "ls <dir> / sdstream <file> / sdDelete (menú)",
      tags: ["sd","consulta"], riesgo: "config",
      hace: "Navega, selecciona y borra archivos de la SD desde la pantalla; `sdstream` exporta un archivo como base64 enmarcado por serie.",
      audit: "Gestión y exfiltración controlada de evidencias (PCAP/log/GPX) hacia el equipo de análisis; borrado seguro al cerrar el encargo.",
      mitig: "N/A.", artifact: "", req: "SD montada."
    },
    {
      id: "clearlist2", cat: "device", nombre: "Protocol Info", path: "— (CLI)", cmd: "protocolinfo [--machine <transaction-id>]",
      tags: ["consulta","cli"], riesgo: "info",
      hace: "Expone metadatos del protocolo serie enmarcado que usan las herramientas de PC (modo --machine) para integraciones automatizadas.",
      audit: "Base para scripts de orquestación que consumen la CLI de forma no interactiva.", mitig: "N/A.", artifact: "", req: "Serie."
    }
  ]
};
