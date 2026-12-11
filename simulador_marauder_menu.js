/* ============================================================================
 * Árbol de menús del ESP32 Marauder v1.21.1 (perfil hardware v6.1)
 * Reconstruido desde MenuFunctions.cpp / lang_var.h @ v1.21.1 y verificado
 * contra la salida real de `help`/`info` del dispositivo (COM5).
 *
 * Cada hoja enlaza (campo `t`) con una función de window.GUIA.herramientas
 * (guia_marauder_data.js). Lo consume index.html (pestaña "Navegar firmware")
 * vía gi.js: al seleccionar una hoja NO ejecuta nada, muestra su ficha educativa.
 *
 * Colores `c`: nombre de la paleta TFT del firmware (aproximada en gi.css).
 * ========================================================================== */
window.MARAUDER_MENU = {
  label: "Main Menu",
  children: [
    { label: "Recon", c: "magenta", children: [
      { label: "Start WiFi", c: "green", t: "recon" },
      { label: "Start BLE",  c: "cyan",  t: "recon" }
    ]},

    { label: "WiFi", c: "green", children: [
      { label: "Sniffers", c: "yellow", children: [
        { label: "Probe Request Sniff", c: "cyan",    t: "sniffprobe" },
        { label: "Beacon Sniff",        c: "magenta", t: "sniffbeacon" },
        { label: "Deauth Sniff",        c: "red",     t: "sniffdeauth" },
        { label: "Remote ID Scan",      c: "cyan",    t: "remoteid" },
        { label: "Remote ID Devices",   c: "magenta", t: "remoteid" },
        { label: "Packet Count",        c: "orange",  t: "packetcount" },
        { label: "EAPOL/PMKID Scan",    c: "violet",  t: "sniffpmkid" },
        { label: "Packet Monitor",      c: "blue",    t: "packetmonitor" },
        { label: "Channel Analyzer",    c: "cyan",    t: "chananalyzer" },
        { label: "Channel Summary",     c: "orange",  t: "chananalyzer" },
        { label: "Raw Capture",         c: "white",   t: "rawcapture" },
        { label: "Detect Pwnagotchi",   c: "red",     t: "sniffpwn" },
        { label: "Detect Pineapple",    c: "yellow",  t: "sniffpinescan" },
        { label: "Detect MultiSSID",    c: "orange",  t: "sniffmultissid" },
        { label: "Scan AP/STA",         c: "lime",    t: "scanall" },
        { label: "Fox Hunt",            c: "cyan",    t: "foxhunt" },
        { label: "MAC Monitor",         c: "magenta", t: "mactrack" },
        { label: "SAE Commit",          c: "lime",    t: "sniffsae" },
        { label: "CSI Motion Monitor",  c: "cyan",    t: "csimotion" },
        { label: "Wardrive",            c: "green",   t: "wardrive" }
      ]},
      { label: "Scanners", c: "orange", children: [
        { label: "Ping Scan",     c: "green",   t: "pingscan" },
        { label: "ARP Scan",      c: "cyan",    t: "arpscan" },
        { label: "Port Scan All", c: "magenta", t: "portscan" },
        { label: "SSH Scan",      c: "orange",  t: "svc-scans" },
        { label: "Telnet Scan",   c: "red",     t: "svc-scans" },
        { label: "SMTP Scan",     c: "white",   t: "svc-scans" },
        { label: "DNS Scan",      c: "lime",    t: "svc-scans" },
        { label: "HTTP Scan",     c: "skyblue", t: "svc-scans" },
        { label: "HTTPS Scan",    c: "yellow",  t: "svc-scans" },
        { label: "RDP Scan",      c: "purple",  t: "svc-scans" }
      ]},
      { label: "Attacks", c: "red", children: [
        { label: "Beacon Spam List",   c: "red",     t: "beacon-list" },
        { label: "Beacon Spam Random", c: "orange",  t: "beacon-random" },
        { label: "Funny SSID Beacon",  c: "cyan",    t: "funnybeacon" },
        { label: "Rick Roll Beacon",   c: "yellow",  t: "rickroll" },
        { label: "Probe Req Flood",    c: "red",     t: "probeflood" },
        { label: "Evil Portal",        c: "orange",  t: "evilportal" },
        { label: "Deauth Flood",       c: "red",     t: "deauth" },
        { label: "AP Clone Spam",      c: "magenta", t: "apclone" },
        { label: "Karma",              c: "orange",  t: "karma" },
        { label: "Bad Msg",            c: "red",     t: "badmsg" },
        { label: "Assoc Sleep",        c: "red",     t: "assocsleep" },
        { label: "SAE Commit Flood",   c: "lime",    t: "saeflood" },
        { label: "Channel Switch",     c: "orange",  t: "csa" },
        { label: "Quiet Time",         c: "red",     t: "quiet" }
      ]},
      { label: "General", c: "purple", children: [
        { label: "Generate SSIDs",       c: "skyblue",   t: "ssid" },
        { label: "Add SSIDs",            c: "navy",      t: "ssid" },
        { label: "Select probe SSIDs",   c: "cyan",      t: "listsel" },
        { label: "Clear SSIDs",          c: "lightgrey", t: "clearlist" },
        { label: "Clear APs",            c: "lightgrey", t: "clearlist" },
        { label: "Clear Stations",       c: "blue",      t: "clearlist" },
        { label: "Select APs",           c: "navy",      t: "listsel" },
        { label: "View AP Info",         c: "cyan",      t: "listsel" },
        { label: "Select Stations",      c: "cyan",      t: "listsel" },
        { label: "Join WiFi",            c: "white",     t: "join" },
        { label: "Join Saved WiFi",      c: "white",     t: "join" },
        { label: "Manage Saved WiFi",    c: "white",     t: "join" },
        { label: "Start AP",             c: "green",     t: "startap" },
        { label: "Host AP Info",         c: "green",     t: "startap" },
        { label: "Set MACs",             c: "lightgrey", t: "macs" },
        { label: "Upload Wardrive Logs", c: "green",     t: "upload" },
        { label: "Shutdown WiFi",        c: "red",       t: "shutdownwifi" }
      ]}
    ]},

    { label: "Bluetooth", c: "cyan", children: [
      { label: "Sniffers", c: "yellow", children: [
        { label: "Bluetooth Sniffer",    c: "green",   t: "btsniff" },
        { label: "Flipper Sniff",        c: "orange",  t: "flippersniff" },
        { label: "FindMy Sniff",         c: "white",   t: "sniffairtag" },
        { label: "iBeacon Sniff",        c: "cyan",    t: "ibeacon" },
        { label: "iBeacon Info",         c: "cyan",    t: "ibeacon" },
        { label: "FindMy Monitor",       c: "white",   t: "sniffairtag" },
        { label: "Detect Card Skimmers", c: "magenta", t: "skimmers" },
        { label: "Bluetooth Analyzer",   c: "cyan",    t: "btanalyzer" },
        { label: "Flock Sniff",          c: "orange",  t: "flocksniff" },
        { label: "Meta Detect",          c: "white",   t: "metadetect" },
        { label: "Fox Hunt",             c: "cyan",    t: "foxhunt" }
      ]},
      { label: "Bluetooth Attacks", c: "red", children: [
        { label: "Sour Apple",       c: "green",   t: "sourapple" },
        { label: "Apple Juice",      c: "yellow",  t: "applejuice" },
        { label: "Swiftpair Spam",   c: "cyan",    t: "swiftpair" },
        { label: "Samsung BLE Spam", c: "red",     t: "samsungspam" },
        { label: "Google BLE Spam",  c: "purple",  t: "googlespam" },
        { label: "Flipper BLE Spam", c: "orange",  t: "flipperspam" },
        { label: "BLE Spam All",     c: "magenta", t: "blespamall" },
        { label: "Spoof Airtag",     c: "white",   t: "spoofairtag" },
        { label: "FindMy Sound",     c: "cyan",    t: "spoofairtag" }
      ]}
    ]},

    { label: "GPS", c: "red", children: [
      { label: "GPS Data",    c: "red",    t: "gpsdata" },
      { label: "NMEA Stream", c: "orange", t: "nmea" },
      { label: "GPS Tracker", c: "green",  t: "gpstracker" },
      { label: "GPS POI",     c: "cyan",   t: "gpspoi" }
    ]},

    { label: "Device", c: "blue", children: [
      { label: "Update Firmware", c: "orange",    t: "update" },
      { label: "Backup SPIFFS",   c: "green",     t: "spiffs" },
      { label: "Restore SPIFFS",  c: "orange",    t: "spiffs" },
      { label: "Save/Load Files", c: "cyan",      t: "saveload" },
      { label: "Brightness",      c: "yellow",    t: "brightness" },
      { label: "Device Info",     c: "white",     t: "deviceinfo" },
      { label: "Settings",        c: "blue",      t: "settings" },
      { label: "Geofences",       c: "green",     t: "geofence" },
      { label: "SD File Browser", c: "cyan",      t: "sdbrowser" }
    ]},

    { label: "Reboot", c: "lightgrey", t: "reboot" }
  ]
};
