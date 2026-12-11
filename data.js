/* Educational content recovered from Wardrive/Marauder/src/content.py. */
window.MARAUDER_DATA = {
  "topics": [
    {
      "id": "bienvenida",
      "title": "Conoce tu Marauder",
      "group": "inicio",
      "summary": "Qué tienes, qué hace y cómo practicar con este simulador.",
      "explain": "Tu equipo se identificó como Marauder v6.1 con firmware v1.19.1, SD conectada y soporte de batería. Marauder es un conjunto de herramientas de radio y de red: cada modo tiene objetivos y requisitos distintos. Este HTML reproduce flujos educativos de menús y CLI; no ejecuta el firmware del ESP32 ni reproduce exactamente sus tiempos, paquetes o dibujo de pantalla.",
      "commands": [
        "info",
        "help"
      ],
      "steps": [
        "Pulsa WiFi en la pantalla simulada.",
        "Abre una función y lee su ficha a la derecha.",
        "Prueba sus botones o su comando en la consola simulada.",
        "Detén el modo antes de pasar a otro."
      ],
      "expected": "Una acción cambia el estado del simulador y genera resultados ficticios etiquetados.",
      "limits": "Las etiquetas de menú siguen el código de v1.19.1; una pantalla de clon puede ordenarlas o mostrarlas de otra forma. El estado GPS inicial del simulador representa tu caso de aprendizaje, no una lectura en vivo.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "features",
        "menus",
        "cli"
      ],
      "menu": "Main Menu",
      "artifact": "",
      "related": [
        "hardware",
        "stop",
        "info"
      ]
    },
    {
      "id": "hardware",
      "title": "Hardware, antenas y límites",
      "group": "inicio",
      "summary": "Firmware disponible no significa hardware incorporado.",
      "explain": "El perfil v6.1 usa la familia ESP32 original: Wi-Fi de 2,4 GHz y Bluetooth/BLE. Instalar firmware con más opciones no añade una radio de 5 GHz, NFC, RFID, infrarrojo o Sub-GHz. La presencia física de GPS y el tipo de antena deben verificarse en la placa. CH340 es el puente USB-serie, no el modelo del GPS.",
      "commands": [
        "info"
      ],
      "steps": [
        "Comprueba Hardware en info.",
        "Distingue los conectores y módulos de radio.",
        "Comprueba GPS Data y, si hace falta, NMEA.",
        "Identifica por foto o referencia el receptor y su antena."
      ],
      "expected": "Una ficha de capacidades que distingue confirmado, condicionado y no disponible.",
      "limits": "ANTENNA OK no identifica una antena interna o externa, ni garantiza fix. Una antena Wi-Fi no sustituye una antena GPS. La sensibilidad y las bandas dependen del hardware.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "configs",
        "features",
        "gps"
      ],
      "menu": "Device > Info",
      "artifact": "",
      "related": [
        "gpsdata",
        "usb"
      ]
    },
    {
      "id": "usb",
      "title": "Conexión USB y terminal",
      "group": "inicio",
      "summary": "Cómo consultar el equipo desde Windows sin flashearlo.",
      "explain": "El puerto confirmado fue COM5, USB-SERIAL CH340. El CLI opera a 115200 baudios. Abrir un terminal no es instalar firmware. El puerto suele ser exclusivo: dos programas no pueden mantenerlo abierto simultáneamente. Acceso denegado puede deberse a ocupación o a restricciones del proceso; no demuestra avería.",
      "commands": [
        "info",
        "help"
      ],
      "steps": [
        "Conecta con cable USB de datos y enciende el equipo.",
        "Identifica el COM actual en Windows.",
        "Abre un solo terminal a 115200, 8N1.",
        "Envía info y después help; conserva las respuestas."
      ],
      "expected": "Un prompt > y la identificación Marauder. En este HTML la consola es ficticia y no abre COM5.",
      "limits": "El número COM puede cambiar. Cierra monitores serie antes de utilizar otro programa. No confundas modo de actualización con diagnóstico normal.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli"
      ],
      "menu": "USB > CLI",
      "artifact": "",
      "related": [
        "info",
        "help",
        "gpsdata"
      ]
    },
    {
      "id": "info",
      "title": "Info del dispositivo o AP",
      "group": "inicio",
      "summary": "Versión, hardware, SD y detalles de un punto de acceso.",
      "explain": "info sin argumentos informa del dispositivo. info -a usa el índice de la lista de AP actual para mostrar un punto de acceso. Índice no equivale a canal y puede cambiar tras otro escaneo.",
      "commands": [
        "info",
        "info -a 0"
      ],
      "steps": [
        "Ejecuta info.",
        "Escanea redes y detén el escaneo.",
        "Consulta list -a.",
        "Usa info -a 0 para el primer AP ficticio."
      ],
      "expected": "Identidad del equipo o SSID/BSSID/canal del AP solicitado.",
      "limits": "Una MAC identifica una interfaz, no necesariamente una persona ni un dispositivo físico permanente.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "Device > Info / WiFi > General > View AP Info",
      "artifact": "",
      "related": [
        "scanall",
        "list"
      ]
    },
    {
      "id": "help",
      "title": "Help y sintaxis",
      "group": "inicio",
      "summary": "La referencia de comandos compilados en tu firmware.",
      "explain": "help es la fuente más directa para saber qué reconoce tu unidad. Los corchetes indican opciones, los signos < > describen un valor a sustituir y las barras suelen separar alternativas. Las comillas permiten nombres con espacios. El simulador acepta un subconjunto de opciones con efectos educativos y ofrece fichas para el resto.",
      "commands": [
        "help"
      ],
      "steps": [
        "Escribe help en la consola.",
        "Busca un comando en la enciclopedia.",
        "Sustituye los parámetros por valores de tu laboratorio.",
        "Consulta la ficha cuando una opción no tenga efecto simulado."
      ],
      "expected": "Un listado de sintaxis verificado contra v1.19.1 y el help que proporcionaste.",
      "limits": "Muchos tutoriales antiguos usan scanap/scansta. Tu help anuncia scanall y sniffbeacon; aquí se utilizan esos comandos. join -s conecta perfiles guardados, no consulta estado.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "USB > help",
      "artifact": "",
      "related": [
        "scanall",
        "join"
      ]
    },
    {
      "id": "stop",
      "title": "Detener antes de cambiar de modo",
      "group": "inicio",
      "summary": "El hábito más importante: saber cuándo termina una operación.",
      "explain": "stopscan detiene la operación de radio, la visualización GPS o Recon según el modo. stopscan -f también solicita desconectar la interfaz Wi-Fi. Muchos modos ocupan la misma radio y no pueden coexistir. Ver una pantalla no significa que la operación haya terminado.",
      "commands": [
        "stopscan",
        "stopscan -f"
      ],
      "steps": [
        "Inicia un escaneo ficticio.",
        "Comprueba el indicador de operación activa.",
        "Pulsa DETENER o escribe stopscan.",
        "Verifica el estado IDLE antes de iniciar otra tarea."
      ],
      "expected": "El modo deja de actualizarse; los archivos simulados se cierran.",
      "limits": "Detener no equivale a borrar listas. -f puede interrumpir una conexión de red que sí necesitabas.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "Pantalla de operación > Back / CLI",
      "artifact": "",
      "related": [
        "scanall",
        "join",
        "wardrive"
      ]
    },
    {
      "id": "scanall",
      "title": "Scan All · AP y estaciones",
      "group": "wifi",
      "summary": "Descubre puntos de acceso y clientes que generan tráfico visible.",
      "explain": "scanall inicia la detección de AP y estaciones. Es distinto de conectarse: una lista de SSID no te autentica en ninguna red. El simulador genera redes LAB de 2,4 GHz con direcciones localmente administradas. Algunos clientes se descubren solo cuando emiten tráfico que puede atribuirse a una red.",
      "commands": [
        "scanall",
        "stopscan",
        "list -a",
        "list -c"
      ],
      "steps": [
        "Inicia Scan All.",
        "Deja aparecer las redes LAB.",
        "Detén el escaneo.",
        "Consulta APs y estaciones en sus listas."
      ],
      "expected": "SSID, BSSID, canal, RSSI e índices; clientes ficticios vinculados a un AP.",
      "limits": "No muestra una contraseña Wi-Fi. Redes ocultas, tráfico escaso, canal y alcance pueden limitar resultados. En este perfil no descubre redes exclusivas de 5 GHz.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > Sniffers > Scan All",
      "artifact": "",
      "related": [
        "list",
        "select",
        "join"
      ]
    },
    {
      "id": "list",
      "title": "Listas · AP, clientes, SSID y BLE",
      "group": "wifi",
      "summary": "Entiende los índices antes de seleccionar un objetivo.",
      "explain": "list -a muestra APs; -c estaciones; -s la lista de SSID del usuario; -i IP descubiertas; -p SSID observados en probes; -b dispositivos BLE; -t AirTags/Find My; -f Flippers; -x detecciones PineScan y -m agrupaciones MultiSSID. Son listas distintas y cada índice tiene significado dentro de su propia lista.",
      "commands": [
        "list -a",
        "list -c",
        "list -s",
        "list -i",
        "list -p",
        "list -b",
        "list -t",
        "list -f",
        "list -x",
        "list -m"
      ],
      "steps": [
        "Genera una lista con el escaneo adecuado.",
        "Detén la operación.",
        "Consulta la variante de list que corresponde.",
        "Comprueba el índice y el nombre antes de continuar."
      ],
      "expected": "Un inventario indexado. Un cliente puede estar asociado al AP 0 y tener un índice global diferente.",
      "limits": "Listar no hace un nuevo escaneo, no selecciona y no conecta. Listas vacías pueden significar que aún no has usado el detector necesario.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > General > Lists / Bluetooth",
      "artifact": "",
      "related": [
        "select",
        "scanall",
        "sniffbt"
      ]
    },
    {
      "id": "select",
      "title": "Seleccionar y deseleccionar",
      "group": "wifi",
      "summary": "Descubrir, seleccionar y conectarse son tres acciones diferentes.",
      "explain": "select -a actúa sobre AP; -c sobre estaciones y -s sobre los SSID del usuario. La selección de índices es un conmutador: repetirla puede desmarcar. El filtro de AP acepta equals o contains. Una selección indica qué utilizarán los modos que consultan esa lista; no concede acceso a la red.",
      "commands": [
        "select -a 0",
        "select -c 0",
        "select -s 0",
        "select -a -f \"contains LAB\""
      ],
      "steps": [
        "Consulta list -a.",
        "Marca el AP LAB deseado.",
        "Comprueba el indicador selected.",
        "Si cambias de escaneo, verifica de nuevo los índices."
      ],
      "expected": "El objetivo aparece marcado en la pantalla y en list.",
      "limits": "select -a all conmuta las selecciones; no debe asumirse que solo marca. Algunos modos usan estaciones o listas diferentes de la lista de AP.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > General > Select APs / Select Stations",
      "artifact": "",
      "related": [
        "list",
        "join",
        "deauth"
      ]
    },
    {
      "id": "join",
      "title": "Conectarte a tu Wi-Fi",
      "group": "wifi",
      "summary": "Join WiFi usa una contraseña que ya conoces.",
      "explain": "En pantalla: WiFi > General > Join WiFi. Primero necesitas AP descubiertos. Elige el AP e introduce su clave. Por CLI, join -a 0 -p usa el índice de AP y una contraseña. join -s intenta un perfil guardado; no es un comando de estado. Conectarse habilita herramientas de la LAN, pero no aumenta el alcance RF ni obtiene claves desconocidas.",
      "commands": [
        "join -a 0 -p \"MarauderLab2026!\"",
        "join -s"
      ],
      "steps": [
        "Escanea y detén con stopscan.",
        "Elige LAB-ROGER, índice 0.",
        "Escribe la clave ficticia MarauderLab2026!.",
        "Comprueba SSID e IP asignada antes de probar herramientas LAN."
      ],
      "expected": "Conexión simulada e IP ficticia 192.0.2.20. La clave del ejemplo es pública y solo pertenece al escenario.",
      "limits": "Elegir un AP no implica asociarse. Una contraseña incorrecta falla. En v6.1 la red debe ser compatible con 2,4 GHz. La configuración corporativa/802.1X no se reduce necesariamente a este flujo PSK.",
      "mode": "conexión",
      "requires": "Lista de AP y credenciales de tu red.",
      "sources": [
        "join",
        "implementation"
      ],
      "menu": "WiFi > General > Join WiFi",
      "artifact": "",
      "related": [
        "scanall",
        "savedwifi",
        "arpscan"
      ]
    },
    {
      "id": "savedwifi",
      "title": "Perfiles Wi-Fi guardados",
      "group": "wifi",
      "summary": "Reconectar y administrar credenciales persistentes.",
      "explain": "La versión consultada admite varios perfiles guardados. Join Saved WiFi y Manage Saved WiFi permiten reutilizarlos o administrarlos desde el menú. join -s intenta conectar usando perfiles guardados. Las credenciales forman parte de los datos sensibles del dispositivo y pueden aparecer en una copia de SPIFFS.",
      "commands": [
        "join -s",
        "settings"
      ],
      "steps": [
        "Conecta primero al AP LAB.",
        "Abre Join Saved WiFi.",
        "Compara el perfil guardado con la lista de AP visibles.",
        "Administra los perfiles desde el menú real cuando transfieras el equipo."
      ],
      "expected": "Un perfil simulado sin almacenar contraseñas reales en este HTML.",
      "limits": "Censor no cifra ni elimina los perfiles. En el simulador solo se conserva el progreso de aprendizaje; no se guardan claves introducidas.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "join",
        "backup"
      ],
      "menu": "WiFi > General > Join Saved WiFi / Manage Saved WiFi",
      "artifact": "",
      "related": [
        "join",
        "backup",
        "censor"
      ]
    },
    {
      "id": "channel",
      "title": "Canal y Channel Analyzer",
      "group": "wifi",
      "summary": "Escuchar en el canal correcto importa tanto como la señal.",
      "explain": "channel permite consultar o cambiar el canal. La radio no escucha todos los canales simultáneamente. El salto de canal amplía cobertura temporal, pero puede perder paquetes de una conversación. El analizador ayuda a observar actividad por canal; una barra alta no prueba por sí sola congestión, interferencia maliciosa o calidad de Internet.",
      "commands": [
        "channel",
        "channel -s 6"
      ],
      "steps": [
        "Consulta el canal actual.",
        "Elige canal 6 en el simulador.",
        "Observa qué AP LAB usa ese canal.",
        "Relaciona canal fijo con una captura enfocada."
      ],
      "expected": "Cambio del canal simulado y una distribución ficticia de actividad.",
      "limits": "Los canales admitidos dependen de radio, región y firmware. El simulador utiliza 1–11 para su escenario; no certifica tu dominio regulatorio.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > Channel / Channel Analyzer",
      "artifact": "",
      "related": [
        "sniffraw",
        "sniffpmkid"
      ]
    },
    {
      "id": "pingscan",
      "title": "Ping Scan",
      "group": "wifi",
      "summary": "Descubrir hosts que responden ICMP después de Join WiFi.",
      "explain": "Esta herramienta opera en la red IP a la que ya estás conectado. Envía sondeos y lista respuestas. Es distinta del escaneo radio de APs: una red Wi-Fi detectada todavía no es una LAN accesible.",
      "commands": [
        "pingscan",
        "stopscan",
        "list -i"
      ],
      "steps": [
        "Conéctate a LAB-ROGER.",
        "Inicia Ping Scan.",
        "Detén y consulta list -i.",
        "Compara los hosts ficticios con los del descubrimiento ARP."
      ],
      "expected": "IP simuladas del bloque de documentación 192.0.2.0/24.",
      "limits": "Un host puede ignorar ICMP y seguir activo. No responder no prueba que una IP esté libre.",
      "mode": "activo",
      "requires": "Join WiFi correcto.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > Scanners > Ping Scan",
      "artifact": "",
      "related": [
        "join",
        "arpscan",
        "portscan"
      ]
    },
    {
      "id": "arpscan",
      "title": "ARP Scan",
      "group": "wifi",
      "summary": "Descubrimiento de vecinos en el segmento local.",
      "explain": "ARP relaciona direcciones IPv4 con MAC dentro del enlace local. ARP Scan se apoya en la interfaz de estación conectada. Complementa a Ping Scan cuando ICMP no responde. No enumera automáticamente dispositivos detrás de routers o de otras VLAN.",
      "commands": [
        "arpscan",
        "stopscan",
        "list -i"
      ],
      "steps": [
        "Conecta al laboratorio.",
        "Ejecuta arpscan.",
        "Consulta las IP descubiertas.",
        "Usa un índice de esa lista para una inspección de puertos."
      ],
      "expected": "Tabla ficticia de vecinos locales.",
      "limits": "Aislamiento de clientes, segmentación, suspensión y filtros pueden limitar resultados. No confundas esta herramienta con ARP spoofing.",
      "mode": "activo",
      "requires": "Conexión a la LAN.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > Scanners > ARP Scan",
      "artifact": "",
      "related": [
        "pingscan",
        "portscan"
      ]
    },
    {
      "id": "portscan",
      "title": "Port Scan y servicios",
      "group": "wifi",
      "summary": "Ver puertos abiertos de un host de laboratorio.",
      "explain": "En v1.19.1 hay dos flujos: portscan -s <servicio> barre la subred local conectada buscando el puerto TCP habitual; portscan -a -t <indice> recorre puertos de una IP previamente descubierta en list -i. -t es un indice de lista, no una direccion IP literal. El handler no combina -t con -s para escanear un solo servicio de un host.",
      "commands": [
        "portscan -s http",
        "portscan -s ssh",
        "portscan -a -t 0"
      ],
      "steps": [
        "Conecta con Join WiFi y comprueba que hay una IP local valida.",
        "Para buscar un servicio en la LAN, usa portscan -s http o su opcion de menu.",
        "Para un host: ejecuta Ping Scan o ARP Scan, deten y consulta list -i.",
        "Usa portscan -a -t <indice> para ese host; no mezcles -t con -s."
      ],
      "expected": "Resultados sintéticos: un servidor de laboratorio con HTTP y SSH.",
      "limits": "Es un escáner embebido con recursos limitados, no reemplaza una validación del servicio con un equipo de análisis. TLS o un banner no garantizan seguridad.",
      "mode": "activo",
      "requires": "Join WiFi para ambos modos; lista de IP descubiertas solo para -a -t.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > Scanners > Port Scan",
      "artifact": "",
      "related": [
        "arpscan",
        "pingscan"
      ]
    },
    {
      "id": "startap",
      "title": "Crear un AP y apagar Wi-Fi",
      "group": "wifi",
      "summary": "Diferencia modo estación de modo punto de acceso.",
      "explain": "Join conecta el Marauder como cliente; Start AP crea una red servida por él usando la configuración seleccionada en el menú. Host AP Info muestra datos del AP hospedado. Shutdown WiFi apaga esa operación. Un AP creado no proporciona Internet automáticamente ni convierte cualquier modo en un router.",
      "commands": [
        "stopscan -f"
      ],
      "steps": [
        "Abre WiFi > General en la pantalla.",
        "Compara Join WiFi con Start AP.",
        "Observa la dirección IP ficticia del AP de prácticas.",
        "Usa Shutdown WiFi para cerrar la simulación."
      ],
      "expected": "Una red LAB-HOST simulada y su estado en la pantalla.",
      "limits": "Los nombres de menú no implican que exista un comando CLI homónimo. El simulador representa Start AP desde su menú, sin inventar un comando startap.",
      "mode": "activo",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "menus",
        "implementation"
      ],
      "menu": "WiFi > General > Start AP / Host AP Info / Shutdown WiFi",
      "artifact": "",
      "related": [
        "join",
        "portal"
      ]
    },
    {
      "id": "sniffbeacon",
      "title": "Beacon Sniff · ver AP",
      "group": "captura",
      "summary": "Escuchar anuncios de redes sin conectarte.",
      "explain": "Los beacons anuncian presencia, SSID, capacidades y canal de un AP. sniffbeacon llena la lista de puntos de acceso y permite partir de una observación de radio. No es lo mismo que Beacon Spam, que transmite anuncios ficticios.",
      "commands": [
        "sniffbeacon",
        "stopscan",
        "list -a"
      ],
      "steps": [
        "Inicia Beacon Sniff.",
        "Observa SSID, BSSID, canal y RSSI.",
        "Detén el modo.",
        "Abre info -a para interpretar un AP."
      ],
      "expected": "Lista de AP ficticios recibidos.",
      "limits": "Una red oculta puede anunciarse sin SSID legible. No capturas automáticamente el contenido descifrado de los usuarios.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > Sniffers > Beacon Sniff",
      "artifact": "",
      "related": [
        "scanall",
        "beacon"
      ]
    },
    {
      "id": "sniffprobe",
      "title": "Probe Sniff · nombres buscados",
      "group": "captura",
      "summary": "Observar solicitudes de descubrimiento emitidas por clientes.",
      "explain": "Un probe request ayuda a un cliente a descubrir redes. Algunos incluyen un SSID concreto y otros son genéricos. sniffprobe puede llenar la lista consultable con list -p. Un SSID observado no es una contraseña ni demuestra que el cliente se conectará a cualquier AP con ese nombre.",
      "commands": [
        "sniffprobe",
        "stopscan",
        "list -p"
      ],
      "steps": [
        "Escucha probes del escenario.",
        "Detén la operación.",
        "Consulta list -p.",
        "Distingue SSID buscado de AP realmente detectado."
      ],
      "expected": "Un nombre LAB-INVITADOS ficticio en la lista de probes.",
      "limits": "MAC aleatorias y estrategias modernas de privacidad reducen atribución. La observación puntual no identifica al propietario.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > Sniffers > Probe Sniff",
      "artifact": "",
      "related": [
        "karma",
        "list"
      ]
    },
    {
      "id": "sniffraw",
      "title": "Raw Sniff y archivos PCAP",
      "group": "captura",
      "summary": "Guardar tramas para analizarlas posteriormente.",
      "explain": "Raw Sniff captura tráfico 802.11 visible por la radio en los canales atendidos. Con almacenamiento habilitado y SD funcional puede generar PCAP para Wireshark u otro analizador local. El simulador permite inspeccionar un resumen ficticio y descargar un CSV de aprendizaje; no fabrica un PCAP forense.",
      "commands": [
        "sniffraw",
        "stopscan",
        "ls /"
      ],
      "steps": [
        "Comprueba SD y ajustes de captura.",
        "Decide canal fijo o cobertura de varios canales.",
        "Inicia y detén Raw Sniff.",
        "Revisa tamaño y contenido del archivo en un analizador local."
      ],
      "expected": "Un archivo PCAP representado en la SD virtual y metadatos de ejemplo.",
      "limits": "Capturar paquetes no equivale a descifrar WPA2/WPA3. La captura es parcial si hay saltos de canal, señal débil, pérdidas o límites de memoria.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > Sniffers > Raw Sniff",
      "artifact": "PCAP según ajustes y soporte de SD.",
      "related": [
        "channel",
        "settings",
        "sd"
      ]
    },
    {
      "id": "sniffdeauth",
      "title": "Deauth Sniff · detectar desconexiones",
      "group": "captura",
      "summary": "Escuchar eventos, sin emitir la desconexión.",
      "explain": "sniffdeauth detecta tramas de desautenticación o eventos relacionados que el receptor observa. Es útil para construir una cronología de desconexiones y comparar un cliente de prueba con los registros del AP.",
      "commands": [
        "sniffdeauth",
        "stopscan"
      ],
      "steps": [
        "Inicia el detector ficticio.",
        "Observa emisor, destino y canal del evento de ejemplo.",
        "Detén el modo.",
        "Distingue la observación de una trama de su atribución a una persona."
      ],
      "expected": "Una alerta de gestión 802.11 simulada.",
      "limits": "Hay desconexiones legítimas. Una dirección origen puede falsificarse y la ausencia de alertas no descarta un problema. No confundir con attack -t deauth.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > Sniffers > Deauth Sniff",
      "artifact": "",
      "related": [
        "deauth",
        "pmf"
      ]
    },
    {
      "id": "sniffpmkid",
      "title": "PMKID / EAPOL Sniff",
      "group": "captura",
      "summary": "Recoger material de autenticación, no contraseñas en texto.",
      "explain": "sniffpmkid utiliza modos de captura EAPOL/PMKID. Sin -d escucha; con -d pasa a un modo activo que intenta provocar reconexiones mediante deauth. -l restringe el modo activo a objetivos seleccionados y -c fija canal. EAPOL y PMKID son artefactos de autenticación que requieren análisis posterior; no siempre aparecen ni permiten recuperar una clave.",
      "commands": [
        "sniffpmkid -c 6",
        "sniffpmkid -c 6 -d -l",
        "stopscan"
      ],
      "steps": [
        "Descubre y selecciona un AP LAB.",
        "Elige su canal.",
        "Compara en la ficha el modo pasivo con la variante -d.",
        "Detén y comprueba si la captura contiene los artefactos esperados."
      ],
      "expected": "Contadores simulados de EAPOL y PMKID, sin secretos reales.",
      "limits": "PMF puede limitar deauth. Una PSK robusta no se vuelve débil por capturar un intercambio. Esta función no imprime la clave ni equivale a romper WPA3.",
      "mode": "mixto",
      "requires": "Canal correcto; selección si usas -l; SD para conservar evidencia.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > Sniffers > PMKID / EAPOL",
      "artifact": "",
      "related": [
        "channel",
        "pmf",
        "sniffsae"
      ]
    },
    {
      "id": "sniffsae",
      "title": "SAE Commit Sniff",
      "group": "captura",
      "summary": "Observar el intercambio SAE asociado a WPA3.",
      "explain": "sniffsae escucha tramas Commit de SAE. Estudiarlas permite conocer parte del proceso de autenticación y contrastar lo que anuncia un AP con el tráfico observado. Es una herramienta diferente de SAE Commit Flood, que transmite.",
      "commands": [
        "sniffsae",
        "stopscan"
      ],
      "steps": [
        "Colócate en el canal del AP LAB WPA3.",
        "Inicia Commit Sniff.",
        "Revisa el intercambio ficticio.",
        "Compara observar con transmitir en SAE Flood."
      ],
      "expected": "Una muestra explicativa de eventos SAE.",
      "limits": "No revela la contraseña de WPA3 ni demuestra un bypass. La visibilidad depende del canal y de que ocurra un intercambio.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > Sniffers > SAE Commit Sniff",
      "artifact": "",
      "related": [
        "saeflood",
        "pmf"
      ]
    },
    {
      "id": "packetcount",
      "title": "Packet Count",
      "group": "captura",
      "summary": "Contar tráfico observado para una selección.",
      "explain": "Packet Count usa WIFI_SCAN_PACKET_RATE y muestra contadores de los AP y estaciones marcados como seleccionados. Si no se seleccionan entradas, puede no aparecer ningún contador útil. Es distinto de Packet Monitor, que usa WIFI_PACKET_MONITOR. Ambos flujos pueden iniciar captura PCAP según ajustes y SD; la pantalla de conteo no demuestra que haya archivo conservado.",
      "commands": [
        "packetcount",
        "stopscan"
      ],
      "steps": [
        "Descubre AP y marca LAB-ROGER.",
        "Inicia Packet Count.",
        "Compara el contador durante varios intervalos ficticios.",
        "Detén el modo antes de otra captura."
      ],
      "expected": "Número de tramas observado en el escenario.",
      "limits": "Actividad no equivale a velocidad de Internet, consumo real de datos de cada cliente o presencia de una vulnerabilidad.",
      "mode": "observación",
      "requires": "AP o estación seleccionado para visualizar sus contadores; SD/SavePCAP si quieres conservar una captura.",
      "sources": [
        "menus",
        "implementation",
        "wifi_impl"
      ],
      "menu": "WiFi > Sniffers > Packet Count",
      "artifact": "Puede iniciar PCAP según ajustes y SD; verifica el archivo.",
      "related": [
        "select",
        "sniffraw"
      ]
    },
    {
      "id": "foxhunt",
      "title": "Fox Hunt · seguir intensidad",
      "group": "captura",
      "summary": "Aproximarte a un emisor observando RSSI.",
      "explain": "foxhunt ofrece seguimiento por intensidad para AP, estaciones, BLE, Find My, Flipper, Pineapple y MultiSSID, según lista y soporte. -w usa índice AP; -s requiere índice de AP y de estación. -b/-t/-f/-p/-m apuntan a sus respectivas listas. La visualización ayuda a comparar tendencias al moverte.",
      "commands": [
        "foxhunt -w 0",
        "foxhunt -s 0 0",
        "foxhunt -b 0",
        "foxhunt -t 0",
        "foxhunt -f 0",
        "foxhunt -p 0",
        "foxhunt -m 0",
        "stopscan"
      ],
      "steps": [
        "Genera la lista del tipo de emisor que buscas.",
        "Usa el índice de esa lista.",
        "Mueve el control de distancia ficticia.",
        "Interpreta una tendencia, no una distancia exacta."
      ],
      "expected": "Un medidor de RSSI simulado que varía con el escenario.",
      "limits": "RSSI depende de obstáculos, orientación, potencia, reflexiones y antena. No es GPS ni triangulación y no permite convertir dBm directamente en metros fiables.",
      "mode": "observación",
      "requires": "Objetivo presente en su lista correspondiente.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "Fox Hunt",
      "artifact": "",
      "related": [
        "mactrack",
        "sniffbt"
      ]
    },
    {
      "id": "mactrack",
      "title": "MAC Tracker",
      "group": "captura",
      "summary": "Comparar apariciones de direcciones observadas.",
      "explain": "mactrack inicia el modo de detección y seguimiento implementado por el firmware. Su utilidad es observar persistencia y cambios en identificadores de radio dentro de una sesión. No es una base de identidad de personas.",
      "commands": [
        "mactrack",
        "stopscan"
      ],
      "steps": [
        "Inicia el escenario ficticio.",
        "Observa una MAC que reaparece.",
        "Compara su continuidad con los cambios de RSSI.",
        "Detén y documenta solo lo observado."
      ],
      "expected": "Historial de identificadores ficticios y señal.",
      "limits": "Las MAC pueden ser aleatorias, duplicadas o falsificadas; no prueban quién porta un equipo ni que alguien te siga.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > Sniffers > MAC Tracker",
      "artifact": "",
      "related": [
        "foxhunt",
        "privacy"
      ]
    },
    {
      "id": "sniffpwn",
      "title": "Detectar Pwnagotchi",
      "group": "captura",
      "summary": "Reconocer anuncios o patrones compatibles.",
      "explain": "sniffpwn busca indicadores asociados a Pwnagotchi. Sirve para aprender cómo una herramienta puede anunciarse en el entorno de radio y qué evidencia conserva el detector.",
      "commands": [
        "sniffpwn",
        "stopscan"
      ],
      "steps": [
        "Inicia el detector en el simulador.",
        "Lee el indicador ficticio y su origen.",
        "Detén.",
        "Valora el resultado como una coincidencia de protocolo."
      ],
      "expected": "Una detección de ejemplo, separada de las redes normales.",
      "limits": "No demuestra un ataque en curso ni identifica inequívocamente el hardware; un emisor puede reproducir el patrón.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > Sniffers > Pwnagotchi",
      "artifact": "",
      "related": [
        "sniffpinescan",
        "sniffmultissid"
      ]
    },
    {
      "id": "sniffpinescan",
      "title": "PineScan",
      "group": "captura",
      "summary": "Detectar indicios asociados a WiFi Pineapple.",
      "explain": "sniffpinescan genera detecciones basadas en los patrones implementados por el firmware; list -x las enumera y foxhunt -p puede enfocarlas. Es útil para estudiar indicadores de herramientas inalámbricas dentro de un laboratorio.",
      "commands": [
        "sniffpinescan",
        "stopscan",
        "list -x"
      ],
      "steps": [
        "Ejecuta PineScan ficticio.",
        "Detén y consulta list -x.",
        "Lee el alcance de la coincidencia.",
        "Enfoca el indicador del escenario con Fox Hunt."
      ],
      "expected": "Un candidato etiquetado por heurística.",
      "limits": "Una coincidencia no prueba que el dispositivo sea una Pineapple ni que su uso sea hostil. Correlaciona con otras evidencias.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > Sniffers > PineScan",
      "artifact": "",
      "related": [
        "foxhunt",
        "sniffmultissid"
      ]
    },
    {
      "id": "sniffmultissid",
      "title": "MultiSSID",
      "group": "captura",
      "summary": "Agrupar indicadores de múltiples nombres de red.",
      "explain": "sniffmultissid detecta y agrupa el comportamiento MultiSSID contemplado por el firmware. list -m muestra sus resultados y foxhunt -m permite seguir un candidato. Es útil para estudiar anuncios y relacionar observaciones de radio.",
      "commands": [
        "sniffmultissid",
        "stopscan",
        "list -m"
      ],
      "steps": [
        "Inicia el detector.",
        "Consulta la agrupación de ejemplo.",
        "Compara SSID, identificadores y canal.",
        "Documenta la hipótesis y sus límites."
      ],
      "expected": "Un grupo ficticio de SSID relacionados.",
      "limits": "Un AP empresarial puede anunciar varios SSID de forma legítima. MultiSSID no significa automáticamente Evil Twin.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > Sniffers > MultiSSID",
      "artifact": "",
      "related": [
        "beacon",
        "foxhunt"
      ]
    },
    {
      "id": "gpsdata",
      "title": "GPS Data · entender tu caso",
      "group": "gps",
      "summary": "ANTENNA OK y Fix: No pueden aparecer al mismo tiempo.",
      "explain": "Tu consulta mostró Fix: No, Sats: 0, coordenadas en cero y Text: ANTENNA OK. El mensaje de texto no demuestra posición, salud RF completa ni tipo físico de antena. GPS Data presenta el estado que conoce el firmware y se actualiza periódicamente; el satélite verde requiere fix válido. El simulador permite cambiar entre interior sin fix y exterior con fix. En el código consultado, Acc se calcula como 2.5 × (getHDOP()/10): es una estimación derivada, no una medición independiente del error real. Sin fix no debe presentarse como precisión válida.",
      "commands": [
        "gpsdata",
        "gps -g fix",
        "gps -g sat",
        "gps -g text",
        "stopscan"
      ],
      "steps": [
        "Abre GPS Data con el entorno Interior.",
        "Interpreta los ceros como ausencia de posición.",
        "Cambia el entorno ficticio a Cielo abierto.",
        "Observa el cambio simulado a Fix: Yes y compara los campos."
      ],
      "expected": "Estado GPS simulado. El cambio de entorno no actúa sobre tu receptor físico.",
      "limits": "No conviertas Acc: 63.75 en una precisión demostrada sin fix ni asumas que Sats: 0 describe todos los satélites visibles. Para profundizar hacen falta las sentencias NMEA y la referencia del receptor.",
      "mode": "consulta",
      "requires": "GPS presente y comunicándose.",
      "sources": [
        "gps",
        "implementation",
        "gps_impl"
      ],
      "menu": "GPS > GPS Data",
      "artifact": "",
      "related": [
        "nmea",
        "wardrive",
        "antenna"
      ]
    },
    {
      "id": "gpsquery",
      "title": "Consultas GPS y salida NMEA",
      "group": "gps",
      "summary": "Leer un campo o cambiar la representación no es activar otra constelación.",
      "explain": "gps -g consulta fix, sat, lon, lat, alt, date, accuracy, text o nmea. gps -t inicia el modo de rastreo. gps -n selecciona el tipo de salida NMEA usado por la implementación: native/all/gps/glonass/galileo/navic/qzss/beidou; -b ajusta BD frente a GB para BeiDou. No debe interpretarse como que cualquier receptor gana soporte físico de esas constelaciones.",
      "commands": [
        "gps -g fix",
        "gps -g lat",
        "gps -g lon",
        "gps -g date",
        "gps -g accuracy",
        "gps -g nmea",
        "gps -n native",
        "gps -t"
      ],
      "steps": [
        "Consulta fix primero.",
        "Lee solo los campos relevantes.",
        "Compara gps -g nmea con nmea en flujo continuo.",
        "Deja native si no necesitas cambiar la representación."
      ],
      "expected": "Valores ficticios coherentes con el estado GPS del escenario.",
      "limits": "Las consultas no corrigen por sí solas falta de señal o antena. Algunos argumentos no están ampliados en el help; el código fijado es la referencia de esta ficha.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "implementation",
        "cli"
      ],
      "menu": "GPS / CLI",
      "artifact": "",
      "related": [
        "nmea",
        "gpstracker"
      ]
    },
    {
      "id": "nmea",
      "title": "NMEA Stream · diagnóstico",
      "group": "gps",
      "summary": "Separar comunicación, satélites y posición válida.",
      "explain": "NMEA es un conjunto de sentencias de texto del receptor. GGA informa de calidad de fix, satélites usados y otros campos; RMC incluye estado de validez; GSA aporta selección/modo de solución y DOP; GSV describe satélites en vista y datos de señal cuando se emite. TXT contiene mensajes como ANTENNA OK. El flujo puede existir aunque no haya fix.",
      "commands": [
        "nmea",
        "stopscan",
        "gps -g nmea"
      ],
      "steps": [
        "Inicia NMEA Stream.",
        "Observa el escenario sin fix.",
        "Cambia a Cielo abierto y compara GGA/RMC.",
        "Detén el flujo y distingue mensajes recibidos de una conclusión sobre la antena."
      ],
      "expected": "Sentencias sintéticas con checksum calculado para la demostración.",
      "limits": "La ausencia de un tipo de sentencia puede deberse a configuración del receptor. GSV no siempre se emite. El texto no identifica por sí solo modelo o fabricante y no prueba una antena interna/externa.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "nmea",
        "implementation"
      ],
      "menu": "GPS > NMEA Stream",
      "artifact": "",
      "related": [
        "gpsdata",
        "antenna"
      ]
    },
    {
      "id": "antenna",
      "title": "GPS · antena y prueba exterior",
      "group": "gps",
      "summary": "Qué puede comprobar el software y qué requiere inspección física.",
      "explain": "Un receptor puede comunicarse por UART y aún no resolver posición. Para una prueba de recepción, déjalo encendido con vista de cielo y revisa si aparecen datos útiles y un fix estable. Para determinar si usa un parche cerámico interno, un conector o una antena externa, identifica el módulo y su conexión física.",
      "commands": [
        "gpsdata",
        "nmea",
        "stopscan"
      ],
      "steps": [
        "Comprueba comunicación y salida NMEA.",
        "Prueba varios minutos con cielo abierto, sin exigir un plazo garantizado.",
        "Observa fix, uso/vista de satélites y coherencia de fecha.",
        "Identifica módulo y antena mediante foto o referencia."
      ],
      "expected": "Una separación entre receptor comunicando, recepción satelital y posición válida.",
      "limits": "Dos antenas visibles en la carcasa no demuestran que una sea GPS. No cambies conectores por su aspecto ni atribuyas una avería solo a 30 segundos sin fix.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "gps",
        "nmea",
        "configs"
      ],
      "menu": "GPS > GPS Data",
      "artifact": "",
      "related": [
        "hardware",
        "gpsdata"
      ]
    },
    {
      "id": "wardrive",
      "title": "Wardrive · registrar redes con GPS",
      "group": "gps",
      "summary": "Relacionar una detección de red con la posición del receptor.",
      "explain": "Wardrive recoge redes con las coordenadas del GPS y escribe registros de sesión en SD. En el modo documentado, solo se guardan detecciones mientras el GPS tiene fix válido. Un archivo puede crearse y permanecer con cabecera si no se registró ninguna detección válida. No necesitas conectarte a cada red para observarla.",
      "commands": [
        "wardrive",
        "wardrivepoi Entrada LAB",
        "stopscan",
        "ls /"
      ],
      "steps": [
        "Comprueba SD y fix antes de comenzar.",
        "Inicia con Interior para ver el caso sin registros.",
        "Detén, cambia a Cielo abierto y vuelve a iniciar.",
        "Detén antes de extraer la SD y consulta el archivo virtual."
      ],
      "expected": "Un log WiGLE de aprendizaje con detecciones únicamente cuando hay fix y el geofence permite la posición.",
      "limits": "El GPS suele registrar dónde estaba el receptor al oír el AP: no demuestra la coordenada física exacta del router. El log no contiene su contraseña y .log puede contener CSV válido.",
      "mode": "observación",
      "requires": "GPS con fix, SD escribible y geofence compatible si está activo.",
      "sources": [
        "wardrive",
        "implementation"
      ],
      "menu": "WiFi > Sniffers > Wardrive",
      "artifact": "Registro wardrive_ con filas de red y posición.",
      "related": [
        "gpsdata",
        "geofence",
        "offline"
      ]
    },
    {
      "id": "gpstracker",
      "title": "GPS Tracker · ruta GPX",
      "group": "gps",
      "summary": "Guardar un recorrido sin depender de encontrar redes.",
      "explain": "GPS Tracker registra una trayectoria en GPX como tarea de GPS. Es distinto de Wardrive: una ruta describe tus posiciones a lo largo del tiempo, no una lista de AP. gpstracker -c start y stop controlan la sesión en el help de tu equipo.",
      "commands": [
        "gpstracker -c start",
        "gpstracker -c stop"
      ],
      "steps": [
        "Comprueba fix y SD.",
        "Inicia el tracker.",
        "Observa los puntos ficticios de ruta.",
        "Finaliza y revisa el GPX virtual."
      ],
      "expected": "Un recorrido GPX de demostración, separado del CSV WiGLE.",
      "limits": "Un GPX sin fecha no permite correlación temporal fiable. Una ruta del celular puede servir después para capturas con timestamps compatibles, pero no crea redes ausentes de un log vacío.",
      "mode": "observación",
      "requires": "GPS y SD funcionales.",
      "sources": [
        "gps",
        "implementation"
      ],
      "menu": "GPS > GPS Tracker",
      "artifact": "GPX.",
      "related": [
        "wardrive",
        "offline"
      ]
    },
    {
      "id": "gpspoi",
      "title": "GPS POI y Wardrive POI",
      "group": "gps",
      "summary": "Marcar un punto de interés sin confundirlo con un AP.",
      "explain": "gpspoi ofrece inicio, marcado y fin del flujo POI mediante -s, -m y -e. wardrivepoi etiqueta un punto durante una sesión wardrive activa. Es útil para anotar un inicio, una entrada o un hito del recorrido. Los detalles del POI independiente y sus condiciones dependen de la implementación.",
      "commands": [
        "gpspoi -s",
        "gpspoi -m",
        "gpspoi -e",
        "wardrivepoi Entrada LAB"
      ],
      "steps": [
        "Inicia la sesión adecuada.",
        "Comprueba el fix.",
        "Añade una etiqueta descriptiva de laboratorio.",
        "Finaliza y revisa el registro."
      ],
      "expected": "Un punto ficticio con etiqueta, posición y fecha.",
      "limits": "En el código CLI de v1.19.1 el manejo de gpspoi está dentro del bloque de Wi-Fi conectado; si no responde desde CLI, comprueba esa condición. wardrivepoi requiere un wardrive activo.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "implementation",
        "cli"
      ],
      "menu": "GPS > GPS POI / Wardrive > POI",
      "artifact": "",
      "related": [
        "wardrive",
        "gpstracker"
      ]
    },
    {
      "id": "geofence",
      "title": "Geofences · límites de registro",
      "group": "gps",
      "summary": "Un fix puede ser válido y aun así quedar fuera del área permitida.",
      "explain": "El firmware permite configurar hasta cinco zonas circulares. La sintaxis de configuración usa radio en millas, entre 0,1 y 1,0. Las zonas actúan como filtros de registro en los flujos que las usan. Configurar una zona no debe confundirse con comprobar qué zona está activa en tu operación.",
      "commands": [
        "geofence list",
        "geofence set 1 14.6349 -90.5069 0.5 \"LAB\"",
        "geofence clear 1"
      ],
      "steps": [
        "Consulta geofence list.",
        "Lee coordenadas, radio y nombre.",
        "En el escenario, activa el filtro y cambia entre dentro/fuera.",
        "Compara por qué un punto con fix puede no producir filas."
      ],
      "expected": "Un filtro circular educativo que afecta los registros virtuales.",
      "limits": "No es una prueba de que el dispositivo nunca salió de un perímetro. El GPS tiene error. Revisa la selección/indicador de zona activa en el firmware real.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "implementation",
        "wardrive"
      ],
      "menu": "Device > Geofences",
      "artifact": "",
      "related": [
        "wardrive",
        "gpsdata"
      ]
    },
    {
      "id": "offline",
      "title": "De la SD al visor local",
      "group": "gps",
      "summary": "Conservar tus registros y revisarlos sin subirlos a WiGLE.",
      "explain": "WiGLE es también un formato de archivo: utilizar un CSV compatible no obliga a subirlo. Copia el registro original a tu equipo, conserva su hash y comprueba cabecera y filas. Wardrive Local permite inventario y mapas con cartografía local. Los PCAP sin GPS pueden asociarse a una ruta con fechas compatibles, indicando que la posición es derivada.",
      "commands": [
        "ls /"
      ],
      "steps": [
        "Detén y cierra la sesión en el Marauder.",
        "Copia los originales de la SD.",
        "Verifica si existen filas además de la cabecera.",
        "Importa en tu visor local y distingue GPS registrado de asociación GPX."
      ],
      "expected": "Un archivo WiGLE sintético descargable desde este HTML y apto para probar el visor.",
      "limits": "Un archivo de 282 bytes puede ser solo cabecera, pero el tamaño no basta para confirmarlo. Sin filas no hay redes que recuperar. El simulador no consulta mapas externos.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "wardrive",
        "implementation"
      ],
      "menu": "SD > archivos wardrive_",
      "artifact": "",
      "related": [
        "sd",
        "wardrive",
        "upload"
      ]
    },
    {
      "id": "deauth",
      "title": "Deauthentication",
      "group": "ataques",
      "summary": "Probar desconexiones mediante tramas de gestión falsificadas.",
      "explain": "Deauth intenta que estaciones o AP procesen una desautenticación aparente. La variante general usa los AP seleccionados; -c limita al conjunto de estaciones seleccionadas. Los argumentos -s/-d admiten direcciones manuales. Aquí el escenario permite comparar un cliente LAB con y sin protección, sin transmitir.",
      "commands": [
        "attack -t deauth -c",
        "stopscan"
      ],
      "steps": [
        "Descubre AP y estaciones LAB.",
        "Selecciona el AP y el cliente ficticio.",
        "Compara en el simulador PMF activado y desactivado.",
        "Ejecuta el escenario, detén y observa el resultado condicionado."
      ],
      "expected": "Un diagrama de desconexión o rechazo simulado, sin garantía de éxito.",
      "limits": "PMF y la implementación del cliente/AP pueden bloquear el mecanismo clásico. No revela la clave ni da acceso a la red. El resultado del simulador no predice la vulnerabilidad de un equipo real.",
      "mode": "activo",
      "requires": "Objetivos LAB seleccionados y canal coherente.",
      "sources": [
        "attacks",
        "implementation"
      ],
      "menu": "WiFi > Attacks > Deauth",
      "artifact": "",
      "related": [
        "sniffdeauth",
        "pmf"
      ]
    },
    {
      "id": "beacon",
      "title": "Beacon Spam · lista, aleatorio y AP",
      "group": "ataques",
      "summary": "Anunciar nombres de red ficticios; no crear Internet para cada nombre.",
      "explain": "Las variantes -l, -r y -a usan respectivamente una lista de SSID creada por el usuario, nombres aleatorios o anuncios que copian un AP descubierto. El efecto principal es alterar lo que otros dispositivos ven en su lista de redes. Un beacon que imita un SSID no reproduce su clave ni todos sus servicios.",
      "commands": [
        "ssid -a -n \"LAB-DEMO\"",
        "attack -t beacon -l",
        "attack -t beacon -r",
        "attack -t beacon -a",
        "stopscan"
      ],
      "steps": [
        "Crea un SSID ficticio.",
        "Compara las tres fuentes de nombres.",
        "Observa los anuncios en el diagrama.",
        "Detén el modo y comprueba qué persiste en la lista."
      ],
      "expected": "Anuncios visuales de redes ficticias.",
      "limits": "No todas las redes anunciadas aceptan conexiones. Un SSID duplicado no demuestra Evil Twin por sí solo; un entorno empresarial puede tener AP legítimos con el mismo nombre.",
      "mode": "activo",
      "requires": "Lista SSID para -l; AP marcado para -a.",
      "sources": [
        "attacks",
        "implementation"
      ],
      "menu": "WiFi > Attacks > Beacon Spam",
      "artifact": "",
      "related": [
        "ssid",
        "portal"
      ]
    },
    {
      "id": "probeattack",
      "title": "Probe Request Spam",
      "group": "ataques",
      "summary": "Generar solicitudes de descubrimiento en el escenario.",
      "explain": "El modo probe transmite solicitudes de descubrimiento en lugar de escuchar las solicitudes ajenas. Ayuda a entender la diferencia entre un cliente buscando una red y un AP anunciando presencia. No fuerza a una red a revelar una contraseña.",
      "commands": [
        "attack -t probe",
        "stopscan"
      ],
      "steps": [
        "Compara la ficha Probe Sniff.",
        "Inicia el modo activo ficticio.",
        "Identifica quién emite la solicitud y quién podría responder.",
        "Detén la actividad."
      ],
      "expected": "Tramas de descubrimiento representadas en el diagrama.",
      "limits": "Emitir probes no implica autenticar ni obtener acceso. Su volumen y efecto dependen de receptores y entorno.",
      "mode": "activo",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "attacks",
        "implementation"
      ],
      "menu": "WiFi > Attacks > Probe",
      "artifact": "",
      "related": [
        "sniffprobe",
        "beacon"
      ]
    },
    {
      "id": "rickroll",
      "title": "Rickroll · anuncios temáticos",
      "group": "ataques",
      "summary": "Una variante de anuncios Wi-Fi con nombres predefinidos.",
      "explain": "Rickroll utiliza el mecanismo de anuncios de red con una secuencia temática de SSID. La enseñanza útil es reconocer que ver un nombre en la lista Wi-Fi no demuestra que exista un servicio útil detrás.",
      "commands": [
        "attack -t rickroll",
        "stopscan"
      ],
      "steps": [
        "Abre la ficha Beacon Spam.",
        "Ejecuta la variante temática simulada.",
        "Observa la lista de nombres generados.",
        "Detén."
      ],
      "expected": "Nombres de demostración en pantalla.",
      "limits": "No es ejecución de código, reproducción de música en el cliente ni toma de control. El aspecto de una red puede ser engañoso.",
      "mode": "activo",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "attacks",
        "implementation"
      ],
      "menu": "WiFi > Attacks > Rickroll",
      "artifact": "",
      "related": [
        "beacon"
      ]
    },
    {
      "id": "csa",
      "title": "Channel Switch · CSA",
      "group": "ataques",
      "summary": "Intentar alterar el canal que un cliente espera utilizar.",
      "explain": "CSA significa Channel Switch Announcement. Esta función emite anuncios de cambio de canal falsificados hacia el entorno objetivo. El propósito de la prueba es observar si un cliente acepta un anuncio no legítimo y pierde continuidad. Compara resultado con registros del AP y del cliente.",
      "commands": [
        "attack -t csa",
        "stopscan"
      ],
      "steps": [
        "Selecciona el AP LAB.",
        "Identifica su canal original.",
        "Observa en el diagrama el anuncio ficticio de cambio.",
        "Compara el desenlace simulado y detén."
      ],
      "expected": "Un cliente de ejemplo que rechaza o sigue el cambio según el escenario.",
      "limits": "No todos los clientes aceptan el anuncio. PMF, políticas e implementación importan. No añade soporte de 5 GHz a tu radio.",
      "mode": "activo",
      "requires": "AP LAB seleccionado.",
      "sources": [
        "csa",
        "implementation"
      ],
      "menu": "WiFi > Attacks > Channel Switch",
      "artifact": "",
      "related": [
        "channel",
        "pmf"
      ]
    },
    {
      "id": "quiet",
      "title": "Quiet Time",
      "group": "ataques",
      "summary": "Probar el procesamiento de intervalos anunciados de silencio.",
      "explain": "Quiet utiliza información de gestión que solicita periodos sin transmisión. Un cliente que acepte información falsificada puede reducir o suspender su actividad durante esos intervalos. El objetivo es evaluar disponibilidad y coherencia del procesamiento de anuncios.",
      "commands": [
        "attack -t quiet",
        "stopscan"
      ],
      "steps": [
        "Selecciona un AP ficticio.",
        "Observa qué mensaje anuncia un intervalo silencioso.",
        "Compara tráfico normal con el intervalo simulado.",
        "Detén y revisa la diferencia."
      ],
      "expected": "Una pausa visual en la actividad del cliente de laboratorio.",
      "limits": "El efecto depende del receptor y del tratamiento de las tramas. No equivale a un inhibidor RF ni afecta por definición a todas las redes.",
      "mode": "activo",
      "requires": "AP LAB seleccionado.",
      "sources": [
        "quiet",
        "implementation"
      ],
      "menu": "WiFi > Attacks > Quiet",
      "artifact": "",
      "related": [
        "csa",
        "packetcount"
      ]
    },
    {
      "id": "saeflood",
      "title": "SAE Commit Flood",
      "group": "ataques",
      "summary": "Ejercitar recursos del intercambio de autenticación SAE.",
      "explain": "Esta función genera intentos Commit de SAE para estudiar la respuesta del AP y su capacidad de gestionar carga de autenticación. Se diferencia de sniffsae, que observa. La prueba mide comportamiento y disponibilidad; no demuestra recuperación de contraseña.",
      "commands": [
        "attack -t sae",
        "stopscan"
      ],
      "steps": [
        "Usa el AP WPA3 del escenario.",
        "Distingue intercambio normal de múltiples intentos.",
        "Observa el contador ficticio y la posible limitación de tasa.",
        "Detén y lee qué evidencias serían necesarias en un laboratorio físico."
      ],
      "expected": "Carga conceptual de autenticación, no paquetes reales.",
      "limits": "Anti-clogging, límites de tasa y la implementación cambian el resultado. No es una función universal para romper WPA3.",
      "mode": "activo",
      "requires": "AP LAB de prueba y conocimiento de sus capacidades.",
      "sources": [
        "sae",
        "implementation"
      ],
      "menu": "WiFi > Attacks > SAE Flood",
      "artifact": "",
      "related": [
        "sniffsae"
      ]
    },
    {
      "id": "badmsg",
      "title": "Bad Msg",
      "group": "ataques",
      "summary": "Estudiar abortos de conexión por mensajes de autenticación anómalos.",
      "explain": "Bad Msg construye un mensaje anómalo relacionado con el intercambio EAPOL de cuatro vías para estudiar cómo lo procesa un cliente. Su objetivo es provocar pérdida de disponibilidad en implementaciones susceptibles. La selección de estaciones importa: -c usa las marcadas; otras variantes consideran clientes asociados a AP seleccionados.",
      "commands": [
        "attack -t badmsg -c",
        "stopscan"
      ],
      "steps": [
        "Descubre AP y estación LAB.",
        "Selecciona la estación de prácticas.",
        "Observa un intercambio normal y el mensaje anómalo conceptual.",
        "Compara aborto o rechazo y detén."
      ],
      "expected": "Una secuencia didáctica de validación de un mensaje.",
      "limits": "PMF no protege de forma idéntica todos los mensajes del sistema. Eso no implica que cualquier dispositivo con WPA3 sea vulnerable. Se necesita verificación específica del cliente y su versión.",
      "mode": "activo",
      "requires": "Estación LAB seleccionada para la variante -c.",
      "sources": [
        "badmsg",
        "implementation"
      ],
      "menu": "WiFi > Attacks > Bad Msg",
      "artifact": "",
      "related": [
        "sleep",
        "pmf"
      ]
    },
    {
      "id": "sleep",
      "title": "Association Sleep",
      "group": "ataques",
      "summary": "Explorar incoherencias entre asociación, ahorro de energía y comprobación de sesión.",
      "explain": "La técnica estudiada por esta función combina mensajes de asociación y estados de ahorro de energía para intentar que un AP procese de forma incoherente la continuidad de un cliente. En sistemas susceptibles puede terminar la sesión. La ficha muestra el mecanismo a nivel conceptual y la diferencia entre selección general y -c.",
      "commands": [
        "attack -t sleep -c",
        "stopscan"
      ],
      "steps": [
        "Identifica AP y estación LAB.",
        "Observa la secuencia conceptual de asociación y estado de energía.",
        "Compara un AP susceptible y otro que rechaza la secuencia.",
        "Detén."
      ],
      "expected": "Pérdida o conservación de sesión representada en el diagrama.",
      "limits": "No es una orden universal para dormir un teléfono ni agotar su batería. El resultado depende de fallos concretos de implementación; no se deduce solo de que PMF esté activado.",
      "mode": "activo",
      "requires": "Objetivos LAB preparados.",
      "sources": [
        "sleep",
        "implementation"
      ],
      "menu": "WiFi > Attacks > Association Sleep",
      "artifact": "",
      "related": [
        "badmsg",
        "pmf"
      ]
    },
    {
      "id": "pmf",
      "title": "PMF, WPA2 y WPA3 · qué protegen",
      "group": "ataques",
      "summary": "Evitar conclusiones como «no desconecta, está roto» o «capturé, tengo la clave».",
      "explain": "PMF protege determinadas tramas de gestión y puede frustrar desautenticación falsificada clásica. WPA2/WPA3 son familias de seguridad con mecanismos y modos distintos. La resistencia también depende de clientes, AP, versión, modo de transición y configuración. Un resultado negativo puede ser una defensa funcionando.",
      "commands": [
        "info -a 0"
      ],
      "steps": [
        "Compara los AP LAB del escenario.",
        "Activa PMF en la simulación.",
        "Prueba la explicación de Deauth.",
        "Relaciona protección con el tipo de mensaje, no solo con una etiqueta de versión."
      ],
      "expected": "Una comparación conceptual, sin evaluar un equipo real.",
      "limits": "PMF no equivale a inmunidad absoluta ante todos los fallos de protocolo o implementación. Ni capturar EAPOL ni observar SAE demuestra conocer la clave.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "attacks",
        "badmsg",
        "sleep",
        "features"
      ],
      "menu": "Aprender > Seguridad de Wi-Fi",
      "artifact": "",
      "related": [
        "deauth",
        "sniffpmkid"
      ]
    },
    {
      "id": "portal",
      "title": "Evil Portal · portal de laboratorio",
      "group": "ataques",
      "summary": "Crear una red y servir una página cautiva son acciones distintas de descifrar Wi-Fi.",
      "explain": "Evil Portal combina un AP y una página HTML de laboratorio. Sus usos incluyen formación y evaluación de cómo un usuario reconoce portales engañosos. Puede seleccionar un HTML de SD con -w o sethtml. Este simulador enseña una página neutra de formación y no pide ni guarda contraseñas reales.",
      "commands": [
        "evilportal -c sethtml entrenamiento.html",
        "evilportal -c start -w entrenamiento.html",
        "stopscan"
      ],
      "steps": [
        "Distingue nombre del AP, contraseña de asociación y formulario web.",
        "Elige la plantilla neutra ficticia.",
        "Abre la vista de ejemplo.",
        "Comprueba que un portal web no valida por sí mismo la PSK del router original."
      ],
      "expected": "Una tarjeta de portal marcada como ENTRENAMIENTO, sin envío de formularios.",
      "limits": "No obtiene automáticamente la contraseña de una red existente ni obliga a clientes modernos a asociarse. Una clave escrita por una persona puede ser incorrecta. No hay plantillas de marcas ni captura de credenciales en este HTML.",
      "mode": "activo",
      "requires": "Configuración de AP y HTML en el equipo real.",
      "sources": [
        "portal",
        "implementation"
      ],
      "menu": "WiFi > Attacks > Evil Portal; WiFi > General > Select EP HTML File",
      "artifact": "",
      "related": [
        "karma",
        "startap"
      ]
    },
    {
      "id": "karma",
      "title": "Karma · usar un SSID observado",
      "group": "ataques",
      "summary": "Responder al contexto de un nombre de red buscado por un cliente.",
      "explain": "La implementación karma -p usa el índice de un SSID de la lista de probes para configurar el nombre del AP y entrar en el flujo Evil Portal. El comportamiento no implica que todos los clientes acepten una red con el mismo nombre: la seguridad esperada y las decisiones del cliente siguen importando.",
      "commands": [
        "karma -p 0",
        "stopscan"
      ],
      "steps": [
        "Escucha probes ficticios.",
        "Detén y consulta list -p.",
        "Elige el índice del SSID LAB.",
        "Observa la diferencia entre imitar un nombre y autenticar correctamente una red."
      ],
      "expected": "Un AP ficticio cuyo SSID procede de la lista de probes.",
      "limits": "No debe confundirse con una garantía de conexión automática ni con descifrado. Los clientes actuales pueden ignorar la imitación.",
      "mode": "activo",
      "requires": "Lista de SSID observados en probes.",
      "sources": [
        "implementation",
        "portal"
      ],
      "menu": "WiFi > General > User SSIDs / Karma",
      "artifact": "",
      "related": [
        "sniffprobe",
        "portal"
      ]
    },
    {
      "id": "sniffbt",
      "title": "Bluetooth Scan y filtros",
      "group": "bluetooth",
      "summary": "Descubrir anuncios sin emparejarte con los equipos.",
      "explain": "sniffbt inicia el descubrimiento implementado por el firmware. Con -t puedes enfocar airtag, ibeacon, flipper, flock o meta. El resultado se relaciona con patrones observados, identificadores y señal, no con contenido privado de conexiones Bluetooth cifradas.",
      "commands": [
        "sniffbt",
        "sniffbt -t airtag",
        "sniffbt -t ibeacon",
        "sniffbt -t flipper",
        "sniffbt -t flock",
        "sniffbt -t meta",
        "stopscan",
        "list -b"
      ],
      "steps": [
        "Detén el modo Wi-Fi activo.",
        "Inicia Bluetooth Scan.",
        "Compara nombres, direcciones y RSSI.",
        "Prueba un filtro y consulta la lista correspondiente."
      ],
      "expected": "Anuncios BLE ficticios con procedencia explicada.",
      "limits": "No es emparejamiento, acceso a archivos o lectura de mensajes del teléfono. Detecciones por patrón pueden tener falsos positivos. El ESP32 comparte recursos de radio entre funciones.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "Bluetooth > Sniffers",
      "artifact": "",
      "related": [
        "blefilters",
        "foxhunt"
      ]
    },
    {
      "id": "blefilters",
      "title": "AirTag, iBeacon, Flipper, Flock y Meta",
      "group": "bluetooth",
      "summary": "Qué significa reconocer una familia de anuncios.",
      "explain": "AirTag/Find My se refiere a anuncios compatibles con esa familia; iBeacon identifica un formato de baliza; Flipper, Flock y Meta usan los patrones que conoce el firmware. La compatibilidad y las heurísticas pueden cambiar. Un iBeacon no prueba que el emisor sea un iPhone y una detección Meta no identifica a una persona.",
      "commands": [
        "sniffbt -t airtag",
        "sniffbt -t ibeacon",
        "sniffbt -t flipper",
        "sniffbt -t flock",
        "sniffbt -t meta"
      ],
      "steps": [
        "Elige el filtro ficticio.",
        "Lee qué campo provoca la coincidencia.",
        "Compara identificador técnico con identidad física.",
        "Busca una segunda evidencia antes de concluir."
      ],
      "expected": "Balizas de ejemplo claramente etiquetadas como sintéticas.",
      "limits": "Un anuncio puede ser reproducido por otro emisor. La presencia de un tracker no prueba que siga a una persona; las MAC e identificadores pueden rotar.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "Bluetooth > Sniffers",
      "artifact": "",
      "related": [
        "sniffbt",
        "privacy"
      ]
    },
    {
      "id": "blespam",
      "title": "BLE Spam · todas las variantes",
      "group": "bluetooth",
      "summary": "Transmitir anuncios para observar cómo una interfaz los presenta.",
      "explain": "blespam genera anuncios con formatos de descubrimiento o proximidad que algunos sistemas reconocen. sourapple y applejuice corresponden a variantes Apple; google, samsung y windows a sus familias de interfaz; flipper a patrones Flipper; all combina variantes. La respuesta real depende del sistema, su versión y sus mitigaciones.",
      "commands": [
        "blespam -t sourapple",
        "blespam -t applejuice",
        "blespam -t google",
        "blespam -t samsung",
        "blespam -t windows",
        "blespam -t flipper",
        "blespam -t all",
        "stopscan"
      ],
      "steps": [
        "Compara cada familia en la lista de variantes.",
        "Inicia la representación del anuncio.",
        "Observa notificación ficticia, ignorado o limitación de tasa.",
        "Detén el modo."
      ],
      "expected": "Una animación de publicidad BLE, sin tocar teléfonos cercanos.",
      "limits": "No instala aplicaciones, no empareja automáticamente ni garantiza bloqueo o reinicio. Efectos publicados para versiones antiguas pueden estar corregidos.",
      "mode": "activo",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "Bluetooth > Attacks > BLE Spam",
      "artifact": "",
      "related": [
        "sniffbt",
        "blefilters"
      ],
      "variants": [
        {
          "name": "sourapple",
          "detail": "Variante orientada a comportamientos de interfaces Apple; efectos y estabilidad dependen de versión y correcciones."
        },
        {
          "name": "applejuice",
          "detail": "Anuncios de proximidad del ecosistema Apple; una ventana visual no significa emparejamiento ni control."
        },
        {
          "name": "google",
          "detail": "Patrones de descubrimiento/proximidad asociados a interfaces Google/Android; recepción condicionada por filtros del sistema."
        },
        {
          "name": "samsung",
          "detail": "Patrones reconocibles por determinadas interfaces Samsung; no equivalen a conectar el equipo anunciado."
        },
        {
          "name": "windows",
          "detail": "Anuncios asociados al descubrimiento de emparejamiento de Windows, conocido como Swift Pair."
        },
        {
          "name": "flipper",
          "detail": "Anuncios de demostración con patrones Flipper; ver el nombre no autentica un Flipper físico."
        },
        {
          "name": "all",
          "detail": "Alterna las variantes implementadas. Más formatos no significan más eficacia sobre un receptor concreto."
        }
      ]
    },
    {
      "id": "findmy",
      "title": "Find My · solicitud de sonido",
      "group": "bluetooth",
      "summary": "Una función de interacción, no un mapa de Apple.",
      "explain": "findmy -t usa el índice de la lista Find My/AirTag e intenta la operación de sonido implementada por la biblioteca y el dispositivo objetivo. Es diferente de capturar un anuncio pasivamente y diferente de conocer su localización remota.",
      "commands": [
        "findmy -t 0"
      ],
      "steps": [
        "Genera la lista Find My ficticia.",
        "Selecciona el índice.",
        "Ejecuta la solicitud de sonido simulada.",
        "Compara petición enviada con confirmación del resultado."
      ],
      "expected": "Un resultado educativo condicionado al escenario.",
      "limits": "El help puede anunciar el comando aunque su implementación esté condicionada por la biblioteca compilada. No implica acceso a cuentas, claves del propietario o red de localización.",
      "mode": "activo",
      "requires": "Dispositivo propio de laboratorio, compatible y presente en la lista.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "Bluetooth > Find My",
      "artifact": "",
      "related": [
        "blefilters",
        "spoofat"
      ]
    },
    {
      "id": "spoofat",
      "title": "Spoof AirTag",
      "group": "bluetooth",
      "summary": "Reproducir anuncios no es duplicar propiedad o claves.",
      "explain": "spoofat -t elige un índice de la lista AirTag para entrar en el modo de anuncios correspondiente. Sirve para estudiar qué rasgos de un anuncio reconoce un detector. El simulador usa identificadores ficticios que no proceden de un tracker real.",
      "commands": [
        "spoofat -t 0",
        "stopscan"
      ],
      "steps": [
        "Observa el anuncio LAB.",
        "Selecciona su índice.",
        "Compara el patrón original ficticio y su representación reproducida.",
        "Detén."
      ],
      "expected": "Un anuncio conceptual, sin identidad real ni emisión.",
      "limits": "Repetir un identificador o anuncio no demuestra clonación criptográfica, transferencia de propiedad ni acceso al seguimiento del propietario.",
      "mode": "activo",
      "requires": "Una entrada en la lista correspondiente.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "Bluetooth > Attacks > Spoof AirTag",
      "artifact": "",
      "related": [
        "blefilters",
        "findmy"
      ]
    },
    {
      "id": "sniffskim",
      "title": "Skimmer Scan",
      "group": "bluetooth",
      "summary": "Reconocer indicios que requieren comprobación adicional.",
      "explain": "sniffskim busca los indicadores de dispositivos tipo skimmer contemplados por el firmware. Se utiliza como una señal de inspección técnica, no como un detector infalible de fraude. Una alerta debe conservar nombre, identificador, señal y contexto.",
      "commands": [
        "sniffskim",
        "stopscan"
      ],
      "steps": [
        "Inicia el detector ficticio.",
        "Lee por qué coincide el candidato.",
        "Compara con un emisor benigno del escenario.",
        "Registra el resultado como indicio."
      ],
      "expected": "Una coincidencia de ejemplo, no una acusación.",
      "limits": "Puede haber falsos positivos y falsos negativos. No obtiene datos de tarjetas y la ausencia de coincidencias no certifica un terminal de pago.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "Bluetooth > Sniffers > Skimmer Scan",
      "artifact": "",
      "related": [
        "sniffbt",
        "privacy"
      ]
    },
    {
      "id": "sd",
      "title": "SD, archivos y formato",
      "group": "archivos",
      "summary": "Saber qué existe en la tarjeta antes de interpretarlo.",
      "explain": "Tu info confirmó una SD de aproximadamente 30 GB reconocida. Eso no certifica que cada sesión contenga datos útiles. PCAP, CSV/WiGLE, GPX, listas y copias de SPIFFS tienen funciones distintas. ls permite inspeccionar directorios; el menú SD File Browser ofrece navegación según compilación.",
      "commands": [
        "ls /",
        "ls /spiffs"
      ],
      "steps": [
        "Comprueba SD en info.",
        "Lista los archivos.",
        "Relaciona extensión con contenido, no solo con el nombre.",
        "Detén operaciones y conserva una copia fuera del Marauder."
      ],
      "expected": "Inventario de archivos virtuales y acceso a una vista previa.",
      "limits": "Una tarjeta reconocida puede tener errores de escritura. Un CSV sin filas no contiene detecciones; un .log no es necesariamente incompatible. Cerrar una captura antes de extraer evita archivos incompletos.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "Device > SD File Browser",
      "artifact": "",
      "related": [
        "sniffraw",
        "wardrive",
        "backup"
      ]
    },
    {
      "id": "ssid",
      "title": "Crear y borrar SSID de usuario",
      "group": "archivos",
      "summary": "Esta lista es material de trabajo, no tus redes detectadas.",
      "explain": "ssid -a -n añade un nombre; -a -g genera un número de nombres y -r elimina por índice. list -s consulta esa lista. La utilizan modos como Beacon List o la configuración de AP. No modifica el nombre de tu router real.",
      "commands": [
        "ssid -a -n \"LAB-DEMO\"",
        "ssid -a -g 3",
        "list -s",
        "ssid -r 0"
      ],
      "steps": [
        "Añade LAB-DEMO.",
        "Consulta list -s.",
        "Genera tres nombres ficticios.",
        "Borra uno y vuelve a consultar los índices."
      ],
      "expected": "Una lista de nombres separada de list -a.",
      "limits": "Borrar una entrada cambia los índices siguientes. Crear un SSID en la lista no transmite hasta iniciar un modo que lo utilice.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > General > Add / Generate SSIDs",
      "artifact": "",
      "related": [
        "beacon",
        "save",
        "load"
      ]
    },
    {
      "id": "clearlist",
      "title": "Vaciar listas de sesión",
      "group": "archivos",
      "summary": "Eliminar selecciones en memoria sin borrar toda la SD.",
      "explain": "clearlist -a vacía AP, -c estaciones y -s SSID del usuario. Son estructuras de trabajo. La utilidad es empezar de nuevo y evitar confundir resultados de sesiones diferentes.",
      "commands": [
        "clearlist -a",
        "clearlist -c",
        "clearlist -s"
      ],
      "steps": [
        "Identifica qué lista vas a limpiar.",
        "Detén la operación que la está llenando.",
        "Vacía solo esa lista.",
        "Comprueba con list que cambió lo previsto."
      ],
      "expected": "Lista correspondiente vacía y selecciones eliminadas.",
      "limits": "No equivale a borrar PCAP, logs GPS, perfiles Wi-Fi guardados o el firmware. Los vínculos entre AP y estaciones necesitan coherencia.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > General > Clear APs / SSIDs",
      "artifact": "",
      "related": [
        "list",
        "save"
      ]
    },
    {
      "id": "save",
      "title": "Guardar listas",
      "group": "archivos",
      "summary": "Persistir un inventario o los SSID de trabajo.",
      "explain": "save -a guarda la lista de AP y save -s la lista de SSID en los flujos de archivo implementados. No son intercambiables con una captura PCAP o un registro Wardrive.",
      "commands": [
        "save -a",
        "save -s"
      ],
      "steps": [
        "Construye una lista.",
        "Detén la operación.",
        "Guarda y observa el nombre de archivo que informa el equipo.",
        "Conserva una copia si necesitas reutilizarla."
      ],
      "expected": "Instantánea ficticia del inventario en la SD virtual.",
      "limits": "Guardar una lista no conserva necesariamente todos los paquetes ni todas las observaciones GPS que la originaron. Revisa el flujo de selección/nombre de archivo real.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "Device > Save/Load Files > Save APs / Save SSIDs",
      "artifact": "",
      "related": [
        "load",
        "sd"
      ]
    },
    {
      "id": "load",
      "title": "Cargar listas",
      "group": "archivos",
      "summary": "Recuperar listas guardadas para otra sesión.",
      "explain": "load -a y load -s entran en los flujos de carga de AP y SSID. Permiten reutilizar material de trabajo guardado. Una lista cargada puede estar desactualizada respecto al entorno actual.",
      "commands": [
        "load -a",
        "load -s"
      ],
      "steps": [
        "Guarda una lista ficticia.",
        "Limpia la lista en memoria.",
        "Carga la instantánea correspondiente.",
        "Vuelve a validar índices y alcance de cada entrada."
      ],
      "expected": "Una lista recuperada en el simulador.",
      "limits": "Una entrada cargada no demuestra que el AP siga presente o utilice el mismo canal. No carga un firmware ni importa automáticamente un PCAP.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "Device > Save/Load Files > Load APs / Load SSIDs",
      "artifact": "",
      "related": [
        "save",
        "clearlist"
      ]
    },
    {
      "id": "settings",
      "title": "Settings · leer antes de cambiar",
      "group": "archivos",
      "summary": "Ajustes persistentes y diferencias entre lectura y restauración.",
      "explain": "settings sin argumentos imprime la configuración. -s cambia un ajuste booleano por su nombre exacto con enable/disable. settings -r recrea los valores predeterminados. Los ajustes condicionan captura, pantalla y otros flujos; deben consultarse en tu versión antes de asumir que un tutorial usa los mismos nombres.",
      "commands": [
        "settings",
        "settings -s Censor enable",
        "settings -s Censor disable",
        "settings -r"
      ],
      "steps": [
        "Lee settings antes de tocar valores.",
        "Prueba Censor en la simulación.",
        "Compara pantalla y datos exportados ficticios.",
        "Distingue cambiar un ajuste de restaurar todos."
      ],
      "expected": "Una configuración virtual que cambia el comportamiento de la pantalla.",
      "limits": "No se enumeran como garantizados nombres que no se hayan comprobado. settings -r en el equipo real es un cambio persistente. Este HTML solo modifica su estado de ejemplo.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "settings",
        "implementation"
      ],
      "menu": "Device > Settings",
      "artifact": "",
      "related": [
        "censor",
        "backup"
      ]
    },
    {
      "id": "censor",
      "title": "Censor · ocultar no es borrar",
      "group": "archivos",
      "summary": "El enmascarado visual no protege el archivo original.",
      "explain": "Censor modifica campos de visualización compatibles, como nombres o identificadores, para reducir exposición en pantalla. No cifra registros ni borra coordenadas, salida serie, perfiles o copias. El simulador deja ver la diferencia entre el SSID enmascarado y el original ficticio del archivo.",
      "commands": [
        "settings -s Censor enable",
        "settings -s Censor disable"
      ],
      "steps": [
        "Activa Censor.",
        "Mira los nombres de red en la pantalla.",
        "Inspecciona la vista previa de un archivo ficticio.",
        "Desactiva y compara."
      ],
      "expected": "Campos de pantalla parcialmente ocultos; datos subyacentes sin modificación.",
      "limits": "Para compartir evidencia debes revisar y redactar los archivos por separado. El simulador usa datos inventados incluso cuando muestra originales.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "menus",
        "settings",
        "backup"
      ],
      "menu": "Device > Settings > Censor",
      "artifact": "",
      "related": [
        "privacy",
        "settings"
      ]
    },
    {
      "id": "backup",
      "title": "Backup SPIFFS y estado",
      "group": "archivos",
      "summary": "Una copia de datos internos no es una imagen completa del firmware.",
      "explain": "backupspiffs copia archivos persistentes de SPIFFS a /spiffs en SD y backupstatus consulta esa copia. Puede incluir ajustes, perfiles, identificadores y archivos de portal. La copia se prepara en una carpeta temporal para no sustituir una anterior por una operación incompleta.",
      "commands": [
        "backupspiffs",
        "backupstatus"
      ],
      "steps": [
        "Comprueba SD y espacio.",
        "Inicia la copia ficticia.",
        "Consulta backupstatus.",
        "Distingue los datos SPIFFS de una imagen completa de flash."
      ],
      "expected": "Una copia virtual /spiffs con resumen de archivos.",
      "limits": "La copia puede contener credenciales y coordenadas. No garantiza compatibilidad entre todas las versiones ni reemplaza una copia externa de la tarjeta.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "backup",
        "implementation"
      ],
      "menu": "Device > Backup SPIFFS",
      "artifact": "",
      "related": [
        "restore",
        "update",
        "privacy"
      ]
    },
    {
      "id": "restore",
      "title": "Restore SPIFFS",
      "group": "archivos",
      "summary": "Reemplazar datos persistentes desde una copia compatible.",
      "explain": "restorespiffs usa la copia de SD para recuperar SPIFFS y puede reiniciar el equipo. Conviene comprender qué datos reemplaza y para qué versión se creó el backup. El simulador solo restaura archivos ficticios.",
      "commands": [
        "backupstatus",
        "restorespiffs"
      ],
      "steps": [
        "Consulta primero el estado de la copia.",
        "Revisa origen y compatibilidad.",
        "Ejecuta la restauración ficticia.",
        "Comprueba configuración y perfiles tras la operación."
      ],
      "expected": "Restauración virtual que no toca la flash de tu Marauder.",
      "limits": "No es recuperar cualquier firmware averiado ni mezclar arbitrariamente esquemas de datos. Conserva los datos actuales antes de una restauración real.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "backup",
        "implementation"
      ],
      "menu": "Device > Restore SPIFFS",
      "artifact": "",
      "related": [
        "backup",
        "update"
      ]
    },
    {
      "id": "update",
      "title": "Actualizar firmware",
      "group": "archivos",
      "summary": "Elegir la variante correcta es parte de la instalación.",
      "explain": "Tu variante v6.1 usa el sufijo _v6_1.bin. El instalador oficial recomendado selecciona el conjunto de archivos y offsets del destino. El CLI update -s busca /update.bin por defecto; la pantalla Device > Update Firmware abre un selector de binarios de SD. La imagen de aplicación no equivale a una instalación completa de flash. Consulta el asistente de esta guía para distinguir ambos flujos.",
      "commands": [
        "info",
        "backupspiffs",
        "backupstatus",
        "update -s",
        "update -w"
      ],
      "steps": [
        "Identifica la placa.",
        "Revisa notas y artefacto de la versión adecuada.",
        "Conserva tus datos y verifica la copia.",
        "Estudia el flujo de actualización simulado, sin escribir el dispositivo."
      ],
      "expected": "Un esquema del proceso y sus comprobaciones.",
      "limits": "Este simulador no descarga binarios ni actualiza hardware. No se enseña a saltar verificaciones de integridad o a flashear variantes incompatibles.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "configs",
        "implementation",
        "sd_impl",
        "backup",
        "updater"
      ],
      "menu": "Device > Update Firmware",
      "artifact": "",
      "related": [
        "hardware",
        "backup",
        "restore"
      ]
    },
    {
      "id": "ls",
      "title": "Listar directorios",
      "group": "archivos",
      "summary": "Inspección básica de contenido en la SD.",
      "explain": "ls recibe una ruta del almacenamiento y permite comprobar archivos sin confundir su existencia con validez. En la SD virtual puedes abrir una vista previa de cada archivo, revisar cuántas filas tiene y descargar registros de aprendizaje.",
      "commands": [
        "ls /",
        "ls /spiffs"
      ],
      "steps": [
        "Ejecuta ls /.",
        "Abre un archivo en la pestaña SD virtual.",
        "Mira su cabecera y el número de registros.",
        "Consulta /spiffs para distinguir una copia interna."
      ],
      "expected": "Nombres, tamaños y contenido ficticio.",
      "limits": "La ruta y estructura de archivos pueden variar por operación. No existe garantía de que todos los modos generen un archivo si no se habilitó su guardado.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "Device > SD File Browser / CLI",
      "artifact": "",
      "related": [
        "sd",
        "save",
        "wardrive"
      ]
    },
    {
      "id": "randmac",
      "title": "MAC aleatoria de AP o estación",
      "group": "archivos",
      "summary": "Cambiar un identificador de interfaz no cambia toda tu identidad.",
      "explain": "randapmac y randstamac generan direcciones para los papeles de AP y estación del Marauder. Esos roles no son la lista de AP vecinos. Permite estudiar cómo un identificador se usa en mensajes y asociaciones.",
      "commands": [
        "randapmac",
        "randstamac",
        "info"
      ],
      "steps": [
        "Compara Station MAC y AP MAC.",
        "Genera una dirección ficticia.",
        "Observa qué rol cambió.",
        "Relaciona el cambio con una nueva conexión y sus efectos."
      ],
      "expected": "Direcciones localmente administradas de ejemplo.",
      "limits": "No añade cifrado, anonimato total ni permisos en una red. Puede interrumpir asociaciones o cambiar correlaciones de registros.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > General > Set MACs",
      "artifact": "",
      "related": [
        "clonemac",
        "privacy"
      ]
    },
    {
      "id": "clonemac",
      "title": "Clonar MAC de ejemplo",
      "group": "archivos",
      "summary": "Imitar una dirección no equivale a duplicar autenticación.",
      "explain": "cloneapmac -a toma una dirección de la lista de AP; clonestamac -s toma una estación, según sus índices. El propósito educativo es separar identificador de interfaz, identidad criptográfica y contexto de una sesión.",
      "commands": [
        "cloneapmac -a 0",
        "clonestamac -s 0"
      ],
      "steps": [
        "Genera una lista LAB.",
        "Consulta el índice y rol.",
        "Aplica la dirección ficticia al rol correspondiente.",
        "Compara qué información no se ha copiado."
      ],
      "expected": "Una dirección duplicada dentro del escenario, sin emisión.",
      "limits": "No copia claves, certificados ni autorización 802.1X. Direcciones duplicadas pueden provocar conflictos. Solo se emplean identificadores inventados aquí.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi > General > Set MACs",
      "artifact": "",
      "related": [
        "randmac",
        "select"
      ]
    },
    {
      "id": "add",
      "title": "Añadir AP o estación manualmente",
      "group": "archivos",
      "summary": "Crear una entrada de trabajo sin afirmar que se ha observado.",
      "explain": "add -a -b crea un AP con MAC, canal y SSID opcionales. add -c -b vincula una estación a un índice AP. Una entrada manual no es evidencia de detección ni prueba de que el equipo esté al alcance.",
      "commands": [
        "add -a -b 02:F5:00:00:00:09 -ch 6 -e LAB-MANUAL",
        "add -c -b 02:F5:00:00:01:09 -ap 0"
      ],
      "steps": [
        "Comprueba el formato de la MAC ficticia.",
        "Añade un AP LAB.",
        "Vincula una estación ficticia con -ap.",
        "Consulta list y distingue lo manual de lo recibido."
      ],
      "expected": "Entradas marcadas como manuales en el escenario.",
      "limits": "Revisa índices y duplicados. Un canal erróneo conduce a observar el lugar equivocado del espectro.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "CLI > add",
      "artifact": "",
      "related": [
        "list",
        "select"
      ]
    },
    {
      "id": "led",
      "title": "LED y brillo",
      "group": "archivos",
      "summary": "Ajustes visibles sin cambiar capacidades de radio.",
      "explain": "led permite un color hexadecimal o patrón rainbow cuando el hardware lo admite. brightness consulta/cambia el nivel 0–9 o cicla con -c en pantallas compatibles. La presencia del comando no demuestra que el clon tenga el mismo LED que la placa oficial.",
      "commands": [
        "led -s #39D9BA",
        "led -p rainbow",
        "brightness",
        "brightness -s 6",
        "brightness -c"
      ],
      "steps": [
        "Cambia el brillo del dispositivo ilustrado.",
        "Prueba un color LED.",
        "Observa que el estado de red no cambia.",
        "Comprueba soporte físico antes de esperar el mismo efecto en tu equipo."
      ],
      "expected": "Brillo y LED ficticios.",
      "limits": "No se interpreta brillo como potencia de transmisión ni estado GPS. Las pantallas y LED pueden variar entre clones.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "Device > Brightness / LED",
      "artifact": "",
      "related": [
        "hardware"
      ]
    },
    {
      "id": "reboot",
      "title": "Reiniciar",
      "group": "archivos",
      "summary": "Volver al inicio sin confundirlo con restablecer todos los datos.",
      "explain": "reboot reinicia el ESP32. Las listas en memoria pueden perderse; los datos guardados correctamente en SD o SPIFFS no se equivalen a esa memoria volátil. Detener operaciones antes ayuda a cerrar registros.",
      "commands": [
        "stopscan",
        "reboot"
      ],
      "steps": [
        "Detén la operación.",
        "Comprueba lo que se guardó.",
        "Reinicia la simulación.",
        "Compara listas en memoria y archivos persistentes virtuales."
      ],
      "expected": "Regreso al menú principal sin borrar la SD virtual.",
      "limits": "No es settings -r, formatear la SD ni reinstalar firmware. No soluciona necesariamente una falta de recepción GPS.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "Device > Reboot",
      "artifact": "",
      "related": [
        "save",
        "settings"
      ]
    },
    {
      "id": "upload",
      "title": "Upload Wardrive Logs",
      "group": "archivos",
      "summary": "Una función disponible que puedes decidir no utilizar.",
      "explain": "upload -d admite wdg, wigle o both para servicios compatibles. Requiere archivos, conectividad y configuración del servicio. Envía registros que pueden vincular identificadores con coordenadas.",
      "commands": [
        "upload -d wigle",
        "upload -d wdg",
        "upload -d both"
      ],
      "steps": [
        "Comprueba qué información contendría un log.",
        "Compara exportar localmente con enviar a un tercero.",
        "Consulta la alternativa del visor local.",
        "En el simulador observa la explicación, sin ninguna conexión externa."
      ],
      "expected": "Una explicación del flujo. Esta acción no realiza una subida ni muestra una confirmación ficticia de transmisión real.",
      "limits": "Para tu objetivo de privacidad, basta con conservar e importar archivos localmente. Censor no redacta el contenido subido.",
      "mode": "activo",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "wardrive",
        "implementation"
      ],
      "menu": "WiFi > General > Upload Wardrive Logs",
      "artifact": "",
      "related": [
        "offline",
        "privacy"
      ]
    },
    {
      "id": "recon",
      "title": "Recon · misiones Wi-Fi y BLE",
      "group": "avanzado",
      "summary": "Colección organizada en sesiones conservadas en SD.",
      "explain": "recon wifi y recon ble inician misiones de colección; recon status consulta y recon stop termina. Se diferencian de mirar una lista temporal: el flujo está orientado a resultados durables. GPS añade contexto cuando existe, según el modo y los datos.",
      "commands": [
        "recon wifi",
        "recon ble",
        "recon status",
        "recon stop"
      ],
      "steps": [
        "Comprueba SD y detén modos anteriores.",
        "Elige Wi-Fi o BLE.",
        "Observa los registros ficticios de la misión.",
        "Consulta estado y termina antes de analizar la salida."
      ],
      "expected": "Una misión de ejemplo con inventario y trazabilidad.",
      "limits": "No implica explotación de redes ni que Wi-Fi y BLE corran simultáneamente. El formato de misión es específico del firmware; no asumas que es WiGLE CSV.",
      "mode": "observación",
      "requires": "SD y radio compatibles.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "Recon",
      "artifact": "Registros de misión según implementación.",
      "related": [
        "scanall",
        "sniffbt",
        "sd"
      ]
    },
    {
      "id": "remoteid",
      "title": "Remote ID",
      "group": "avanzado",
      "summary": "Recibir identificadores y posiciones declaradas por aeronaves compatibles.",
      "explain": "remoteid scan/list/track/clear inicia, enumera, enfoca o limpia detecciones Remote ID. Los emisores pueden aportar coordenadas propias mediante mensajes de difusión. Debes distinguir esa posición declarada de la posición del GPS del Marauder.",
      "commands": [
        "remoteid scan",
        "stopscan",
        "remoteid list",
        "remoteid track 0",
        "remoteid clear"
      ],
      "steps": [
        "Inicia el escenario de aeronave ficticia.",
        "Consulta la lista.",
        "Enfoca el índice 0.",
        "Distingue posición declarada, distancia relativa y posición del receptor."
      ],
      "expected": "Una aeronave sintética, sin consulta ni seguimiento de equipos reales.",
      "limits": "La detección depende de protocolo, banda y hardware. Tu perfil no gana 5 GHz por tener el menú. El dato declarado no demuestra identidad ni posición verificada.",
      "mode": "observación",
      "requires": "Emisor y radio compatibles.",
      "sources": [
        "cli",
        "implementation"
      ],
      "menu": "WiFi / Bluetooth > Remote ID",
      "artifact": "",
      "related": [
        "gpsdata",
        "hardware"
      ]
    },
    {
      "id": "csimotion",
      "title": "CSI Motion Monitor",
      "group": "avanzado",
      "summary": "Cambios de canal inalámbrico como señal de actividad, no una cámara.",
      "explain": "CSI resume características del canal de propagación. El monitor usa una referencia y una fase de calibración para detectar variaciones compatibles con movimiento. csimotion start usa un índice AP; recalibrate repite la referencia y status consulta. El CLI advierte mantener inmóvil el entorno durante la calibración.",
      "commands": [
        "csimotion start 0",
        "csimotion status",
        "csimotion recalibrate",
        "stopscan"
      ],
      "steps": [
        "Descubre un AP LAB.",
        "Inicia y deja la calibración ficticia.",
        "Cambia el control de movimiento del escenario.",
        "Observa un indicador de variación."
      ],
      "expected": "Una curva sintética que cambia con el escenario.",
      "limits": "No identifica personas, no produce imágenes a través de paredes y no demuestra por sí sola un incidente. Cambios ambientales y de radio pueden provocar falsos positivos.",
      "mode": "observación",
      "requires": "Soporte compilado y AP de referencia.",
      "sources": [
        "csi",
        "implementation"
      ],
      "menu": "WiFi > CSI Motion Monitor",
      "artifact": "",
      "related": [
        "channel",
        "hardware"
      ]
    },
    {
      "id": "protocolinfo",
      "title": "Protocol Info y respuestas máquina",
      "group": "avanzado",
      "summary": "Automatizar consultas verificando capacidades y transacciones.",
      "explain": "protocolinfo anuncia capacidades del protocolo de automatización. Los flujos que aceptan --machine usan un identificador de transacción y respuestas enmarcadas @MARAUDER. Es útil para herramientas que deben correlacionar solicitud, estado y resultado sin depender solo del texto de una pantalla.",
      "commands": [
        "protocolinfo",
        "protocolinfo --machine prueba-01",
        "backupstatus --machine prueba-02"
      ],
      "steps": [
        "Consulta capacidades.",
        "Asigna un identificador a una transacción ficticia.",
        "Compara texto humano y resultado enmarcado.",
        "Evita interpretar ausencia de respuesta como éxito."
      ],
      "expected": "Un resultado JSON de aprendizaje, explícitamente simulado.",
      "limits": "No todos los comandos aceptan --machine. Un protocolo de control no es una autorización para usar cualquier opción ni una prueba del resultado físico.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "implementation",
        "cli"
      ],
      "menu": "USB > CLI",
      "artifact": "",
      "related": [
        "usb",
        "help",
        "backup"
      ]
    },
    {
      "id": "privacy",
      "title": "Evidencia y privacidad",
      "group": "avanzado",
      "summary": "Nombres, MAC y coordenadas también forman parte de una captura.",
      "explain": "La utilidad de una auditoría depende de separar observación, interpretación y conclusión. Conserva originales, fechas, versión y contexto; documenta si una posición es del receptor o una asociación temporal. Las salidas serie, capturas y backups pueden incluir datos que Censor no oculta.",
      "commands": [
        "info",
        "backupstatus"
      ],
      "steps": [
        "Conserva el archivo original.",
        "Registra versión y condiciones de la prueba.",
        "Distingue indicios, datos sintéticos y evidencia real.",
        "Redacta una copia antes de compartir, si corresponde."
      ],
      "expected": "Una nota de aprendizaje exportable sin contraseñas ni datos del dispositivo real.",
      "limits": "Este HTML no incluye tus MAC reales ni tus coordenadas actuales. No hay Web Serial, Web Bluetooth, Wi-Fi real, servidores, telemetría o APIs. Solo guarda progreso de lectura si el navegador lo permite.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "backup",
        "features",
        "wardrive"
      ],
      "menu": "Aprender > Evidencia",
      "artifact": "",
      "related": [
        "offline",
        "censor"
      ]
    },
    {
      "id": "packetmonitor",
      "title": "Packet Monitor · gráfica temporal",
      "group": "captura",
      "summary": "Una pantalla de actividad de paquetes diferente de Packet Count.",
      "explain": "El menú Packet Monitor inicia WIFI_PACKET_MONITOR. Dibuja una vista temporal de actividad recibida y facilita reconocer cambios de ritmo. Packet Count usa otro modo, WIFI_SCAN_PACKET_RATE. La utilidad es comparar intervalos y canales sin confundir número de paquetes con carga útil o velocidad de Internet.",
      "commands": [],
      "steps": [
        "Abre WiFi > Sniffers > Packet Monitor.",
        "Lee el canal y la escala temporal.",
        "Compara un intervalo de poco tráfico con otro de mayor actividad.",
        "Detén antes de cambiar de tarea."
      ],
      "expected": "Una gráfica ficticia de paquetes por intervalo.",
      "limits": "Este menú no tiene un comando packetmonitor anunciado en tu help; no se inventa uno aquí. El gráfico no prueba un ataque y por sí solo no implica que se esté guardando PCAP.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "menus",
        "wifi_impl"
      ],
      "menu": "WiFi > Sniffers > Packet Monitor",
      "artifact": "",
      "related": [
        "packetcount",
        "channel"
      ]
    },
    {
      "id": "channelanalyzer",
      "title": "Channel Analyzer",
      "group": "captura",
      "summary": "Actividad por canal para comprender dónde está mirando la radio.",
      "explain": "Channel Analyzer inicia WIFI_SCAN_CHAN_ANALYZER y utiliza una pantalla de gráfica. Ayuda a comparar actividad de radio por canal dentro del alcance observado. Esa actividad está condicionada por el tiempo que la radio dedica a cada canal y por los tipos de tramas procesados.",
      "commands": [],
      "steps": [
        "Abre Channel Analyzer.",
        "Revisa la escala y los canales del perfil.",
        "Compara las barras de actividad ficticias.",
        "Relaciona los resultados con una captura en canal fijo."
      ],
      "expected": "Un histograma de aprendizaje que cambia con el escenario.",
      "limits": "No es un analizador de espectro completo y no detecta toda la energía RF no Wi-Fi. Una barra alta no equivale automáticamente a peor conexión.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "menus",
        "wifi_impl"
      ],
      "menu": "WiFi > Sniffers > Channel Analyzer",
      "artifact": "",
      "related": [
        "channelsummary",
        "channel"
      ]
    },
    {
      "id": "channelsummary",
      "title": "Channel Summary",
      "group": "captura",
      "summary": "Otra vista de actividad del canal, con un modo propio.",
      "explain": "Channel Summary inicia WIFI_SCAN_CHAN_ACT. Es una vista diferenciada del analizador y sirve para resumir el contexto de canales con la información que proporciona ese modo. La guía separa su acción real de la similitud visual de las pantallas de gráficas.",
      "commands": [],
      "steps": [
        "Abre Channel Summary.",
        "Compara su resumen con Channel Analyzer.",
        "Identifica qué representan los indicadores de la versión real.",
        "Detén antes de iniciar otra operación de radio."
      ],
      "expected": "Un resumen didáctico de actividad de los canales del laboratorio.",
      "limits": "No mide alcance universal ni hace un escaneo IP. Las escalas y campos concretos dependen del modo y de la pantalla del firmware.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "menus",
        "wifi_impl"
      ],
      "menu": "WiFi > Sniffers > Channel Summary",
      "artifact": "",
      "related": [
        "channelanalyzer",
        "packetmonitor"
      ]
    },
    {
      "id": "forcepmkid",
      "title": "ForcePMKID · efecto de una opción",
      "group": "archivos",
      "summary": "Un ajuste puede cambiar la naturaleza de una prueba.",
      "explain": "ForcePMKID es una clave booleana del firmware. Se relaciona con intentos activos de obtener material PMKID/EAPOL en los modos que la consultan. Debes revisar ajustes y variante CLI antes de describir una captura como exclusivamente pasiva.",
      "commands": [
        "settings",
        "settings -s ForcePMKID enable",
        "settings -s ForcePMKID disable"
      ],
      "steps": [
        "Consulta el valor actual.",
        "Lee qué modo lo utiliza.",
        "Compara la captura de escucha con una modalidad activa en la simulación.",
        "Registra el valor usado en tus evidencias."
      ],
      "expected": "Un ajuste virtual que se muestra en la ficha de captura.",
      "limits": "No garantiza obtener PMKID ni recuperar una contraseña. No se asume que todos los sniffers utilicen el ajuste de la misma forma.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "settings",
        "wifi_impl",
        "implementation"
      ],
      "menu": "Device > Settings > ForcePMKID",
      "artifact": "",
      "related": [
        "sniffpmkid",
        "settings"
      ]
    },
    {
      "id": "forceprobe",
      "title": "ForceProbe",
      "group": "archivos",
      "summary": "Reconocer cuándo una función puede emitir probes.",
      "explain": "ForceProbe es una opción persistente que habilita comportamiento de sondeo en los flujos que la aplican. Es distinta de escuchar probes de otros clientes. Al documentar una prueba, incluye el ajuste para no describir como pasiva una operación que inició descubrimiento activo.",
      "commands": [
        "settings -s ForceProbe enable",
        "settings -s ForceProbe disable"
      ],
      "steps": [
        "Lee la configuración.",
        "Distingue Probe Sniff de sondeo activo.",
        "Cambia el ajuste ficticio.",
        "Vuelve a revisar la etiqueta de actividad."
      ],
      "expected": "Cambio de configuración, sin emisión real.",
      "limits": "El nombre del ajuste no prueba que toda operación vaya a transmitir. Su efecto depende del modo que consulta esa opción.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "settings",
        "wifi_impl"
      ],
      "menu": "Device > Settings > ForceProbe",
      "artifact": "",
      "related": [
        "sniffprobe",
        "probeattack"
      ]
    },
    {
      "id": "savepcap",
      "title": "SavePCAP",
      "group": "archivos",
      "summary": "Observar en pantalla y conservar paquetes son decisiones distintas.",
      "explain": "SavePCAP habilita el guardado de capturas en los flujos que lo soportan, si la SD está disponible. Una lista de redes o un contador pueden verse en pantalla aunque no exista una captura de paquetes conservada.",
      "commands": [
        "settings -s SavePCAP enable",
        "settings -s SavePCAP disable"
      ],
      "steps": [
        "Comprueba la tarjeta.",
        "Consulta SavePCAP.",
        "Activa el guardado en el escenario y realiza Raw Capture.",
        "Detén y revisa el archivo representado."
      ],
      "expected": "Un archivo virtual solo cuando se cumplen las condiciones del escenario.",
      "limits": "No todos los modos producen PCAP por tener este ajuste. Los registros Wardrive, GPX y Recon son flujos diferentes.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "settings",
        "wifi_impl"
      ],
      "menu": "Device > Settings > SavePCAP",
      "artifact": "",
      "related": [
        "sniffraw",
        "sd"
      ]
    },
    {
      "id": "epdeauth",
      "title": "EPDeauth",
      "group": "archivos",
      "summary": "Una opción de portal puede añadir actividad de desconexión.",
      "explain": "EPDeauth controla el comportamiento de desautenticación asociado al flujo de portal que lo aplica. Es una opción distinta de la página HTML: combinar portal y deauth no convierte en válida una contraseña desconocida ni obliga a todos los clientes a conectarse.",
      "commands": [
        "settings -s EPDeauth enable",
        "settings -s EPDeauth disable"
      ],
      "steps": [
        "Consulta su estado.",
        "Separa la página web, el AP y la actividad de radio.",
        "Compara el escenario de portal con y sin el ajuste.",
        "Detén la operación."
      ],
      "expected": "Una explicación visual de los componentes que cambiarían.",
      "limits": "Protecciones del cliente/AP y modo de asociación siguen importando. Una clave introducida en una página web no equivale a autenticar el router original.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "settings",
        "wifi_impl",
        "portal"
      ],
      "menu": "Device > Settings > EPDeauth",
      "artifact": "",
      "related": [
        "portal",
        "deauth"
      ]
    },
    {
      "id": "chanhop",
      "title": "ChanHop · salto de canal",
      "group": "archivos",
      "summary": "Cobertura de canales frente a continuidad de una conversación.",
      "explain": "ChanHop es un ajuste que controla salto de canal en los modos que lo utilizan. Es útil para descubrir tráfico en varios canales; puede perder partes de un intercambio que ocurre mientras la radio atiende otro canal.",
      "commands": [
        "settings -s ChanHop enable",
        "settings -s ChanHop disable",
        "channel -s 6"
      ],
      "steps": [
        "Compara el modo fijo y el salto en el escenario.",
        "Decide si necesitas amplitud o continuidad.",
        "Comprueba el canal objetivo.",
        "Conserva el ajuste en la nota de prueba."
      ],
      "expected": "Un indicador de canal variable o fijo.",
      "limits": "No equivale a múltiples radios simultáneas ni añade bandas que el hardware no admite.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "settings",
        "wifi_impl"
      ],
      "menu": "Device > Settings > ChanHop",
      "artifact": "",
      "related": [
        "channel",
        "sniffraw"
      ]
    },
    {
      "id": "navigation",
      "title": "Pantallas, navegación y teclados",
      "group": "inicio",
      "summary": "Cómo interpretar Back, selectores, entrada de texto y pantallas de operación.",
      "explain": "El código de menús separa raíces, listas dinámicas, formularios y vistas activas. Algunas listas se construyen solo al entrar para reducir memoria. Los teclados táctil o mini dependen del hardware. Back suele regresar; una pantalla de operación puede interceptar el toque para detener. El simulador ofrece botones accesibles y navegación con teclado como ayuda educativa.",
      "commands": [],
      "steps": [
        "Entra en WiFi y abre un submenú.",
        "Usa Back para ver la jerarquía.",
        "Abre Join WiFi para practicar un formulario.",
        "Observa el indicador de operación activa antes de cambiar de pantalla."
      ],
      "expected": "Navegación visual con una ficha asociada a cada elemento.",
      "limits": "La reproducción es pedagógica, no una emulación exacta del táctil o de la CPU. La etiqueta disponible depende de flags de compilación y datos existentes.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "menus"
      ],
      "menu": "Main Menu",
      "artifact": "",
      "related": [
        "bienvenida",
        "stop"
      ]
    },
    {
      "id": "savedairtags",
      "title": "Guardar/cargar listas AirTag",
      "group": "archivos",
      "summary": "El menú también contiene persistencia de listas Bluetooth.",
      "explain": "Save/Load Files ofrece Save Airtags y Load Airtags en los perfiles que los incorporan. Persistir una lista de observaciones permite recuperarla, pero no certifica continuidad de un identificador que rota ni conserva claves del propietario.",
      "commands": [],
      "steps": [
        "Genera una lista ficticia AirTag.",
        "Abre Save/Load Files.",
        "Compara guardar la lista con una captura completa de radio.",
        "Carga y vuelve a validar el contexto del identificador."
      ],
      "expected": "Una instantánea virtual de entradas, sin datos reales de trackers.",
      "limits": "No se inventa un flag save -t si el help no lo anuncia. Un dato guardado puede estar desactualizado.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "menus"
      ],
      "menu": "Device > Save/Load Files > Save/Load Airtags",
      "artifact": "",
      "related": [
        "blefilters",
        "save"
      ]
    },
    {
      "id": "sddelete",
      "title": "SD File Browser y borrado",
      "group": "archivos",
      "summary": "Navegar, seleccionar y borrar archivos no es detener un escaneo.",
      "explain": "El navegador de SD construye listados dinámicos de directorios y archivos y, según contexto, permite seleccionar elementos para borrado. Debes comprobar si eliges un fichero de captura, un HTML de portal, una copia /spiffs o un binario de actualización.",
      "commands": [],
      "steps": [
        "Abre la SD virtual.",
        "Mira la extensión y la vista previa.",
        "Selecciona un archivo sintético.",
        "Comprueba cómo difiere de clearlist."
      ],
      "expected": "Cambios en archivos ficticios dentro del escenario.",
      "limits": "El simulador no borra tu tarjeta real. En el dispositivo conserva una copia de los registros importantes antes de borrar.",
      "mode": "configuración",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "menus",
        "sd_impl"
      ],
      "menu": "Device > SD File Browser",
      "artifact": "",
      "related": [
        "sd",
        "clearlist"
      ]
    },
    {
      "id": "battery",
      "title": "Batería, indicadores y pantalla de inicio",
      "group": "inicio",
      "summary": "Qué confirma un indicador y qué no.",
      "explain": "info mostró Battery Monitor: supported y 100%. Es una lectura del monitor implementado, no una medición independiente de autonomía. La pantalla de arranque informa sobre inicialización de serial, RAM, SD, batería y LED según perfil. El estado de estos subsistemas no demuestra por sí solo un fix GPS.",
      "commands": [
        "info"
      ],
      "steps": [
        "Observa la secuencia de arranque ficticia.",
        "Lee SD y batería por separado.",
        "Identifica el indicador de GPS.",
        "Relaciona cada icono con su subsistema."
      ],
      "expected": "Estados de referencia y simulación claramente diferenciados.",
      "limits": "La estimación de batería puede depender del circuito y calibración del clon. No uses una pantalla congelada como confirmación de que una tarea sigue avanzando.",
      "mode": "consulta",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "menus",
        "configs"
      ],
      "menu": "Arranque / Device > Info",
      "artifact": "",
      "related": [
        "hardware",
        "gpsdata"
      ]
    },
    {
      "id": "ibeaconinfo",
      "title": "iBeacon Info · campos de una baliza",
      "group": "bluetooth",
      "summary": "UUID, Major, Minor, Tx Power y RSSI representan cosas distintas.",
      "explain": "La pantalla iBeacon Info muestra MAC, UUID, Major, Minor, Tx Power declarado/medido de referencia y RSSI recibido. UUID/Major/Minor organizan la identificación de una baliza. RSSI es la observación actual y no debe confundirse con el campo de potencia calibrada del anuncio.",
      "commands": [],
      "steps": [
        "Ejecuta iBeacon Sniff.",
        "Detén y abre iBeacon Info.",
        "Selecciona una entrada ficticia.",
        "Compara identificador, potencia de referencia y señal recibida."
      ],
      "expected": "Una ficha sintética de una baliza.",
      "limits": "No certifica fabricante, propietario ni distancia exacta. Un emisor puede reproducir el formato.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "menus",
        "wifi_impl"
      ],
      "menu": "Bluetooth > Sniffers > iBeacon Info",
      "artifact": "",
      "related": [
        "blefilters",
        "foxhunt"
      ]
    },
    {
      "id": "findmymonitor",
      "title": "FindMy Monitor",
      "group": "bluetooth",
      "summary": "Una pantalla de monitorización distinta del simple descubrimiento.",
      "explain": "El menú FindMy Monitor arranca BT_SCAN_AIRTAG_MON. Permite observar el flujo de anuncios de esta familia con la presentación de monitor implementada. Es distinto de FindMy Sound, que intenta una interacción con el dispositivo compatible.",
      "commands": [],
      "steps": [
        "Abre FindMy Monitor.",
        "Observa anuncios ficticios a lo largo de varios intervalos.",
        "Compara continuidad e identificadores.",
        "Detén antes de otro modo."
      ],
      "expected": "Una secuencia temporal de datos sintéticos.",
      "limits": "No consulta la cuenta Apple ni proporciona ubicación remota autenticada. La rotación de identificadores limita atribución.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "menus",
        "wifi_impl"
      ],
      "menu": "Bluetooth > Sniffers > FindMy Monitor",
      "artifact": "",
      "related": [
        "findmy",
        "blefilters"
      ]
    },
    {
      "id": "bluetoothanalyzer",
      "title": "Bluetooth Analyzer",
      "group": "bluetooth",
      "summary": "Visualizar actividad BLE en una pantalla de gráfica.",
      "explain": "Bluetooth Analyzer inicia BT_SCAN_ANALYZER y su interfaz de gráfica. Sirve para estudiar actividad de anuncios y variaciones dentro de lo que observa el modo; es una pantalla diferente del listado general de dispositivos.",
      "commands": [],
      "steps": [
        "Detén otros modos de radio.",
        "Abre Bluetooth Analyzer.",
        "Compara la gráfica ficticia con la lista BLE.",
        "Detén y explica qué mide cada vista."
      ],
      "expected": "Gráfica sintética de actividad Bluetooth.",
      "limits": "No es un analizador universal de espectro ni descifra conexiones Bluetooth ajenas. El detalle depende de lo que procesa el firmware.",
      "mode": "observación",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "menus",
        "wifi_impl"
      ],
      "menu": "Bluetooth > Sniffers > Bluetooth Analyzer",
      "artifact": "",
      "related": [
        "sniffbt",
        "channelanalyzer"
      ]
    },
    {
      "id": "funnybeacon",
      "title": "Funny SSID Beacon",
      "group": "ataques",
      "summary": "Un modo de anuncios con nombres temáticos, accesible por menú.",
      "explain": "Funny SSID Beacon arranca WIFI_ATTACK_FUNNY_BEACON desde el menú. Es otro conjunto de nombres de demostración dentro de la familia de anuncios beacon. Ver una red con nombre llamativo no demuestra que haya un servicio real detrás.",
      "commands": [],
      "steps": [
        "Compara Beacon Spam List y Random.",
        "Abre Funny SSID Beacon en la pantalla simulada.",
        "Observa los nombres ficticios.",
        "Detén la operación."
      ],
      "expected": "Anuncios visuales de demostración.",
      "limits": "No se inventa un comando CLI funny si el handler consultado no lo ofrece como opción funcional anunciada. No proporciona acceso a Internet.",
      "mode": "activo",
      "requires": "Ningún requisito adicional.",
      "sources": [
        "menus",
        "wifi_impl"
      ],
      "menu": "WiFi > Attacks > Funny SSID Beacon",
      "artifact": "",
      "related": [
        "beacon",
        "rickroll"
      ]
    }
  ],
  "groups": [
    {
      "id": "inicio",
      "title": "Primeros pasos",
      "icon": "◈",
      "color": "#7ba9ff"
    },
    {
      "id": "wifi",
      "title": "Wi-Fi · descubrir y conectar",
      "icon": "⌁",
      "color": "#53d5c2"
    },
    {
      "id": "captura",
      "title": "Capturas y análisis",
      "icon": "◉",
      "color": "#83b9f7"
    },
    {
      "id": "gps",
      "title": "GPS y wardrive",
      "icon": "⌖",
      "color": "#b4d77b"
    },
    {
      "id": "ataques",
      "title": "Ataques Wi-Fi",
      "icon": "ϟ",
      "color": "#ffac79"
    },
    {
      "id": "bluetooth",
      "title": "Bluetooth y BLE",
      "icon": "ᛒ",
      "color": "#c7a4fa"
    },
    {
      "id": "archivos",
      "title": "SD, SPIFFS y configuración",
      "icon": "▤",
      "color": "#e8c77d"
    },
    {
      "id": "avanzado",
      "title": "Funciones avanzadas",
      "icon": "⌘",
      "color": "#8db1d8"
    }
  ],
  "sources": {
    "cli": {
      "title": "CLI y comandos de v1.19.1",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/blob/v1.19.1/esp32_marauder/CommandLine.h",
      "type": "Código fijado a versión"
    },
    "implementation": {
      "title": "Implementación CLI v1.19.1",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/blob/v1.19.1/esp32_marauder/CommandLine.cpp",
      "type": "Código fijado a versión"
    },
    "menus": {
      "title": "Menús v1.19.1",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/blob/v1.19.1/esp32_marauder/MenuFunctions.cpp",
      "type": "Código fijado a versión"
    },
    "join": {
      "title": "Join WiFi y perfiles guardados",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/wiki/join",
      "type": "Wiki oficial"
    },
    "gps": {
      "title": "GPS y estado del receptor",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/wiki/GPS",
      "type": "Wiki oficial"
    },
    "nmea": {
      "title": "Flujo NMEA",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/wiki/NMEA-Stream",
      "type": "Wiki oficial"
    },
    "wardrive": {
      "title": "Wardrive",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/wiki/Wardrive",
      "type": "Wiki oficial"
    },
    "attacks": {
      "title": "Funciones attack",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/wiki/attack",
      "type": "Wiki oficial"
    },
    "badmsg": {
      "title": "Bad Msg",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/wiki/bad-msg",
      "type": "Wiki oficial"
    },
    "sleep": {
      "title": "Association Sleep",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/wiki/Association-Sleep-Attack",
      "type": "Wiki oficial"
    },
    "quiet": {
      "title": "Quiet Time",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/wiki/Quiet-Time",
      "type": "Wiki oficial"
    },
    "csa": {
      "title": "Channel Switch",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/wiki/channel-switch",
      "type": "Wiki oficial"
    },
    "sae": {
      "title": "SAE Commit Flood",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/wiki/sae-commit-flood",
      "type": "Wiki oficial"
    },
    "backup": {
      "title": "SPIFFS Backup y Restore",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/wiki/SPIFFS-Backup-and-Restore",
      "type": "Wiki oficial"
    },
    "settings": {
      "title": "Ajustes de Marauder",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/wiki/Marauder-Settings",
      "type": "Wiki oficial"
    },
    "portal": {
      "title": "Evil Portal",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/wiki/evilportal",
      "type": "Wiki oficial"
    },
    "features": {
      "title": "Funciones y límites por hardware",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/wiki/applications",
      "type": "Wiki oficial"
    },
    "csi": {
      "title": "CSI Motion Monitor",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/wiki/CSI-Motion-Monitor",
      "type": "Wiki oficial"
    },
    "configs": {
      "title": "Perfil de hardware v1.19.1",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/blob/v1.19.1/esp32_marauder/configs.h",
      "type": "Código fijado a versión"
    },
    "wifi_impl": {
      "title": "Motor Wi-Fi/BLE v1.19.1",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/blob/v1.19.1/esp32_marauder/WiFiScan.cpp",
      "type": "Código fijado a versión"
    },
    "gps_impl": {
      "title": "Interfaz GPS v1.19.1",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/blob/v1.19.1/esp32_marauder/GpsInterface.cpp",
      "type": "Código fijado a versión"
    },
    "sd_impl": {
      "title": "SD y validación de actualización",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/blob/v1.19.1/esp32_marauder/SDInterface.cpp",
      "type": "Código fijado a versión"
    },
    "recon_impl": {
      "title": "Misiones Recon",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/blob/v1.19.1/esp32_marauder/ReconMission.cpp",
      "type": "Código fijado a versión"
    },
    "csi_impl": {
      "title": "Control de CSI",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/blob/v1.19.1/esp32_marauder/CsiMotionMonitor.cpp",
      "type": "Código fijado a versión"
    },
    "updater": {
      "title": "Instalación y actualización oficial",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/wiki/update-firmware",
      "type": "Wiki oficial"
    },
    "installer": {
      "title": "JCMK Marauder Installer",
      "url": "https://justcallmekoko.github.io/MarauderInstaller/",
      "type": "Instalador oficial externo"
    }
  },
  "help": [
    "help",
    "============ Commands ============",
    "channel [-s <channel>]",
    "clearlist -a/-c/-s",
    "reboot",
    "update -s/-w",
    "settings [-s <setting> enable/disable>]/[-r]",
    "ls <directory>",
    "protocolinfo [--machine <transaction-id>]",
    "backupspiffs [--machine <transaction-id>] - copy SPIFFS to /spiffs on SD",
    "backupstatus [--machine <transaction-id>] - inspect /spiffs on SD",
    "restorespiffs [--machine <transaction-id>] - restore SPIFFS from /spiffs on SD",
    "led -s <hex color>/-p <rainbow>",
    "gpsdata",
    "gps [-t] [-g] <fix/sat/lon/lat/alt/date/accuracy/text/nmea>\r\n    [-n] <native/all/gps/glonass/galileo/navic/qzss/beidou>\r\n         [-b = use BD vs GB for beidou]",
    "gpspoi -s/-m/-e",
    "gpstracker -c <start/stop>",
    "recon wifi|ble|status|stop",
    "nmea",
    "evilportal [-c start [-w html.html]/sethtml <html.html>]",
    "karma -p <index>",
    "packetcount",
    "foxhunt -w <ap>/-s <ap> <station>/-b <ble>/-t <findmy>/-f <flipper>/-p <pineapple>/-m <multissid>",
    "scanall",
    "scansta",
    "sniffraw",
    "sniffbeacon",
    "sniffprobe",
    "sniffpwn",
    "sniffpinescan",
    "sniffmultissid",
    "sniffdeauth",
    "sniffpmkid [-c <channel>][-d][-l]",
    "stopscan [-f]",
    "wardrive",
    "geofence list/set <1-5> <lat> <lon> <0.1-1.0 mi> \"<name>\"/clear <1-5>",
    "pingscan",
    "portscan [-a -t <ip index>]/[-s <ssh/telnet/dns/http/smtp/https/rdp>]",
    "arpscan [-f]",
    "mactrack",
    "sniffsae",
    "remoteid <scan/list/track/clear> [index]",
    "csimotion start <AP index>/recalibrate/status (stop with stopscan)",
    "attack -t <quiet/csa/sae/beacon [-l/-r/-a]/deauth [-c]/[-s <src mac>] [-d <dst mac>]/probe/rickroll/badmsg [-c]/sleep [-c]>",
    "list -s",
    "list -a",
    "list -c",
    "list -t",
    "list -i",
    "list -p",
    "list -b",
    "list -f",
    "list -x",
    "list -m",
    "info [-a <index>]",
    "select -a/-s/-c <index (comma separated)>/-f \"equals <String> or contains <String>\"",
    "ssid -a [-g <count>/-n <name>]",
    "ssid -r <index>",
    "save -a/-s",
    "load -a/-s",
    "join -a <index> -p <password>/-s",
    "randapmac",
    "randstamac",
    "cloneapmac [-a <index>]",
    "clonestamac [-s <index>]",
    "add -a -b <mac> [-ch <channel>] [-e <ssid>]",
    "add -c -b <mac> -ap <ap_index>",
    "upload -d <wdg/wigle/both>",
    "sniffbt [-t] <airtag/ibeacon/flipper/flock/meta>",
    "findmy -t <index>",
    "blespam -t <sourapple/applejuice/google/samsung/windows/flipper/all>",
    "spoofat -t <index>",
    "sourapple",
    "swiftpair",
    "samsungblespam",
    "btwardrive",
    "sniffskim",
    "brightness [-c cycle] [-s <0-9>]",
    "wardrivepoi [label] - Tag a GPS POI during wardrive",
    "=================================="
  ],
  "release": {
    "tag": "v1.19.1",
    "published_at": "2026-10-21T23:16:17Z",
    "url": "https://github.com/justcallmekoko/ESP32Marauder/releases/tag/v1.19.1",
    "asset": {
      "name": "esp32_marauder_v1_19_1_20261021_v6_1.bin",
      "size": 1820800,
      "digest": "sha256:d0ccfc87923cbd9c17e948bbdbefca9080a76f947cb65ac65bd4551480d7934c",
      "url": "https://github.com/justcallmekoko/ESP32Marauder/releases/download/v1.19.1/esp32_marauder_v1_19_1_20261021_v6_1.bin"
    },
    "checked_at": "2026-10-26",
    "note": "Referencia de publicación fijada; no es una consulta automática de la versión más reciente."
  }
};
