/* UI for the recovered MarauderSim engine. All activity is synthetic and browser-local. */
(() => {
"use strict";
const $ = id => document.getElementById(id);
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const normalize = value => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const D = window.MARAUDER_DATA, topics = Object.fromEntries(D.topics.map(t => [t.id,t]));
const sim = new window.MarauderSim(D);
const FEATURES = [
 {id:"scanall",name:"Scan AP/STA",topic:"scanall",menu:"wifiSniffers",command:"scanall",audit:"Construir el inventario de AP y estaciones del entorno autorizado; contrastar BSSID, canal y cifrado anunciado con el inventario esperado."},
 {id:"beaconsniff",name:"Beacon Sniff",topic:"sniffbeacon",menu:"wifiSniffers",command:"sniffbeacon",audit:"Observar anuncios 802.11 para identificar SSID, BSSID, canal y parámetros de seguridad sin autenticarse en la red."},
 {id:"probesniff",name:"Probe Request Sniff",topic:"sniffprobe",menu:"wifiSniffers",command:"sniffprobe",audit:"Evaluar la exposición de nombres de redes en solicitudes de clientes de prueba. Las MAC aleatorias limitan la atribución."},
 {id:"deauthsniff",name:"Deauth Sniff",topic:"sniffdeauth",menu:"wifiSniffers",command:"sniffdeauth",audit:"Buscar ráfagas anómalas de tramas de desautenticación y correlacionarlas con desconexiones documentadas en la red de prueba."},
 {id:"eapol",name:"EAPOL/PMKID Scan",topic:"sniffpmkid",menu:"wifiSniffers",command:"sniffpmkid -c 6",audit:"Conservar material de autenticación de un cliente de laboratorio para verificar exposición y robustez de la política de claves. Capturar EAPOL no entrega la contraseña.",definition:"Observa tramas EAPOL del intercambio de cuatro mensajes WPA/WPA2 y, cuando está presente, un PMKID. Este ejercicio usa escucha pasiva en el canal 6. Los mensajes M1–M4 intercambian nonces, confirman claves y distribuyen material cifrado; la PSK no se transmite en texto.",steps:["En WiFi > Sniffers > Scan AP/STA identifica el AP autorizado y su canal.","Abre EAPOL/PMKID Scan y elige la variante de escucha, sin deauth automático.","Reconecta manualmente un cliente propio y observa los contadores.","Toca la pantalla para detener y revisa el PCAP de la SD con un analizador."]},
 {id:"packetmonitor",name:"Packet Monitor",topic:"packetmonitor",menu:"wifiSniffers",audit:"Comparar actividad temporal en un canal. Un aumento de paquetes no demuestra por sí solo un ataque ni interferencia."},
 {id:"wardrive",name:"Wardrive",topic:"wardrive",menu:"wifiSniffers",command:"wardrive",audit:"Relacionar observaciones WiFi con la posición del receptor durante un recorrido autorizado, para inventario y revisión posterior.",steps:["Confirma que el receptor GPS muestra fix válido y que la microSD está conectada.","Entra en WiFi > Sniffers > Wardrive.","Recorre el área autorizada; sin fix no se agregan registros geolocalizados.","Toca la pantalla para detener y revisa wardrive_*.log en la SD."]},
 {id:"ping",name:"Ping Scan",topic:"pingscan",menu:"wifiScanners",command:"pingscan",audit:"Descubrir hosts que responden ICMP dentro de la LAN autorizada tras conectarse con Join WiFi. No responder no demuestra ausencia."},
 {id:"arp",name:"ARP Scan",topic:"arpscan",menu:"wifiScanners",command:"arpscan",audit:"Inventariar vecinos IPv4 del mismo enlace y contrastarlos con el descubrimiento ICMP. ARP no cruza routers."},
 {id:"ports",name:"Port Scan All",topic:"portscan",menu:"wifiScanners",command:"portscan -a -t 0",audit:"Identificar servicios expuestos en un host ya descubierto de la LAN de prueba. Un puerto abierto requiere validación específica del servicio."},
 {id:"beaconrandom",name:"Beacon Spam Random",topic:"beacon",menu:"wifiAttacks",command:"attack -t beacon -r",active:true,audit:"Comprobar cómo el cliente de prueba y el sistema de detección reaccionan a anuncios de redes ficticias en un laboratorio RF aislado.",steps:["Reserva un entorno RF aislado y un receptor de prueba.","Entra en WiFi > Attacks > Beacon Spam Random.","Observa en tu receptor los nombres anunciados y la detección del WIDS.","Toca la pantalla para detener; comprueba que cesan los anuncios."]},
 {id:"beaconlist",name:"Beacon Spam List",topic:"beacon",menu:"wifiAttacks",command:"attack -t beacon -l",active:true,audit:"Validar reglas de detección y presentación de SSID de ensayo predefinidos en un laboratorio RF aislado.",steps:["En WiFi > General prepara una lista de SSID de ensayo.","En un laboratorio RF aislado abre WiFi > Attacks > Beacon Spam List.","Compara los anuncios con la lista creada y los eventos del WIDS.","Toca la pantalla para detener la emisión."]},
 {id:"deauth",name:"Deauth Flood",topic:"deauth",menu:"wifiAttacks",command:"attack -t deauth",active:true,audit:"Validar la resistencia de clientes y AP propios frente a tramas de gestión falsificadas, comparando sesiones con PMF negociado y sin él.",definition:"Representa la inyección de tramas de gestión 802.11 de desautenticación con identidad aparente del AP. En una sesión con PMF negociado, las tramas robustas falsificadas sin protección deben rechazarse. Sin PMF, pueden provocar pérdida de asociación; el efecto depende del receptor.",steps:["En un laboratorio RF aislado descubre el AP autorizado con Scan AP/STA.","Detén el escaneo y marca solo ese AP en WiFi > General > Select APs.","Abre WiFi > Attacks > Deauth Flood y observa el cliente de prueba.","Toca la pantalla para detener y compara PMF negociado frente a desactivado."]},
 {id:"selectap",name:"Select APs",topic:"select",menu:"wifiGeneral",audit:"Delimitar los objetivos del ensayo antes de iniciar modos activos. Una lista descubierta y una lista seleccionada son estados distintos."},
 {id:"join",name:"Join WiFi",topic:"join",menu:"wifiGeneral",command:'join -a 0 -p "MarauderLab2026!"',audit:"Dar al dispositivo acceso legítimo a la LAN de laboratorio para ejecutar los scanners IP. El simulador conecta únicamente al AP ficticio LAB-ROGER.",steps:["Descubre los AP y detén el escaneo.","En WiFi > General > Join WiFi selecciona tu AP autorizado.","Introduce la clave de esa red en el dispositivo real.","Comprueba la conexión antes de iniciar Ping Scan o ARP Scan."]},
 {id:"ssids",name:"Add SSID de ensayo",topic:"ssid",menu:"wifiGeneral",command:'ssid -a -n "LAB-DEMO"',audit:"Preparar nombres ficticios para un ensayo controlado de anuncios. Crear la lista no transmite paquetes."},
 {id:"blesniff",name:"Bluetooth Sniffer",topic:"sniffbt",menu:"bleSniffers",command:"sniffbt -t all",audit:"Inventariar anuncios BLE del laboratorio: nombres, direcciones y RSSI. La observación no descifra conexiones ni autentica la identidad del emisor."},
 {id:"skimmers",name:"Detect Card Skimmers",topic:"sniffskim",menu:"bleSniffers",command:"sniffskim",audit:"Priorizar una inspección física autorizada de terminales a partir de indicadores Bluetooth. Una coincidencia heurística debe validarse y documentarse como indicio."},
 {id:"ibeacon",name:"iBeacon Sniff",topic:"blefilters",menu:"bleSniffers",command:"sniffbt -t ibeacon",audit:"Verificar el inventario de balizas y su exposición de identificadores de publicidad. UUID, Major y Minor no prueban propiedad ni distancia."},
 {id:"blespam",name:"BLE Spam All",topic:"blespam",menu:"bleAttacks",command:"blespam -t all",active:true,audit:"Evaluar filtrado de anuncios y respuesta visual de receptores propios ante publicidad BLE de prueba, dentro de un laboratorio RF aislado."},
 {id:"swiftpair",name:"Swiftpair Spam",topic:"blespam",menu:"bleAttacks",command:"blespam -t windows",active:true,audit:"Observar si un receptor Windows de ensayo muestra o filtra publicidad de proximidad Swift Pair; no representa una asociación autenticada."},
 {id:"gpsdata",name:"GPS Data",topic:"gpsdata",menu:"gps",command:"gpsdata",audit:"Separar comunicación con el receptor, satélites observados y posición válida antes de aceptar coordenadas como evidencia.",definition:"Consulta el estado del receptor GNSS: fix, satélites, coordenadas y datos de calidad. Recibir texto ANTENNA OK solo confirma un mensaje del receptor; no demuestra una solución de posición. El escenario inicial tiene cero satélites y ningún fix.",steps:["En un v6.1 con receptor GPS compatible, verifica su alimentación y conexión.","Abre GPS > GPS Data (algunas compilaciones lo muestran en Device).","Espera en un sitio con cielo abierto y observa Fix y Sats.","Acepta coordenadas solo con una solución válida; ANTENNA OK no sustituye esa comprobación."]},
 {id:"nmea",name:"NMEA Stream",topic:"nmea",menu:"gps",command:"nmea",audit:"Diagnosticar la salida UART del receptor. Compara calidad de fix en GGA y estado A/V en RMC; que exista un flujo de texto no garantiza posición."},
 {id:"tracker",name:"GPS Tracker",topic:"gpstracker",menu:"gps",command:"gpstracker -c start",audit:"Registrar una trayectoria de referencia del receptor de ensayo para correlacionar tiempos y observaciones de una auditoría autorizada."},
 {id:"info",name:"Device Info",topic:"info",menu:"device",command:"info",audit:"Documentar versión de firmware, revisión de placa y disponibilidad de almacenamiento como parte de la trazabilidad de evidencias."}
];
const features = Object.fromEntries(FEATURES.map(f => [f.id,f]));
const MENUS = {
 main:{title:"Main Menu",symbol:"⌂",items:[["wifi","WiFi","⌁"],["ble","Bluetooth","ᛒ"],["gps","GPS","◎"],["device","Device","▣"]]},
 wifi:{title:"WiFi",parent:"main",items:[["wifiSniffers","Sniffers","⌁"],["wifiScanners","Scanners","⌕"],["wifiAttacks","Attacks","ϟ"],["wifiGeneral","General","⚙"]]},
 wifiSniffers:{title:"WiFi / Sniffers",parent:"wifi"},wifiScanners:{title:"WiFi / Scanners",parent:"wifi"},wifiAttacks:{title:"WiFi / Attacks",parent:"wifi"},wifiGeneral:{title:"WiFi / General",parent:"wifi"},
 ble:{title:"Bluetooth",parent:"main",items:[["bleSniffers","Sniffers / Skimmers","⌁"],["bleAttacks","Bluetooth Attacks","ϟ"]]},
 bleSniffers:{title:"BLE / Sniffers",parent:"ble"},bleAttacks:{title:"BLE / Attacks",parent:"ble"},
 gps:{title:"GPS",parent:"main"},device:{title:"Device",parent:"main"}
};
let menu = "main", selected = null, focusIndex = 0, runningFeature = null, timer = null, auto = true, step = 0, records = [], toastTimer;
function getEntries(){
 const m = MENUS[menu];
 const entries = m.items ? m.items.map(([id,name,symbol])=>({id,name,symbol,isMenu:true})) :
 FEATURES.filter(f=>f.menu===menu).map(f=>({...f,symbol:f.active?"ϟ":"›"}));
 if(menu==="gps") entries.push({id:"wardrive",name:"Wardrive ↗ WiFi",symbol:"↗"});
 return entries;
}
function log(message,tag="SIM",kind=""){
 const time = new Date(sim.s.clock*1000).toISOString().slice(11,19);
 records.push({time,tag,message});if(records.length>250)records.shift();
 const row=document.createElement("div");row.className="log-row "+kind;
 for(const [cls,value] of [["log-time",time],["log-tag","["+tag+"]"],["log-message",message]]){const span=document.createElement("span");span.className=cls;span.textContent=value;row.appendChild(span);}
 const box=$("terminalLog"),nearBottom=box.scrollHeight-box.scrollTop-box.clientHeight<45;
 box.appendChild(row);while(box.children.length>250)box.firstChild.remove();
 if(nearBottom)box.scrollTop=box.scrollHeight;
}
function toast(message){$("toast").textContent=message;$("toast").hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").hidden=true,3200);}
function renderTree(){
 const term=normalize($("featureSearch").value),open=new Set(Array.from(document.querySelectorAll("#featureTree details[open]")).map(d=>d.dataset.family));
 const families=[["wifi","WiFi","⌁",["wifiSniffers","wifiScanners","wifiAttacks","wifiGeneral"]],["ble","Bluetooth","ᛒ",["bleSniffers","bleAttacks"]],["gps","GPS","◎",["gps"]],["device","Device","▣",["device"]]];
 let count=0;
 $("featureTree").innerHTML=families.map(([id,label,symbol,groups])=>{
  let familyCount=0;const html=groups.map(g=>{
   const found=FEATURES.filter(f=>f.menu===g&&(!term||normalize(f.name+" "+f.audit+" "+topics[f.topic].explain+" "+(f.id==="nmea"?"NMEA sniffing":"")).includes(term)));
   count+=found.length;familyCount+=found.length;
   return found.length?'<div class="tree-group-name">'+esc(g===id?"FUNCIONES":MENUS[g].title.split("/")[1].trim().toUpperCase())+'</div>'+found.map(f=>'<button class="tree-feature '+(selected===f.id?"selected ":"")+(f.active?"attack":"")+'" data-feature="'+f.id+'" aria-pressed="'+(selected===f.id)+'">'+esc(f.name)+'</button>').join(""):"";
  }).join("");
  return familyCount?'<details data-family="'+id+'" '+(term||open.has(id)||(!open.size&&id==="wifi")?'open':'')+'><summary><span class="tree-symbol" aria-hidden="true">'+symbol+'</span>'+label+'</summary>'+html+'</details>':"";
 }).join("");
 if(!count)$("featureTree").innerHTML='<p class="tree-empty">Sin coincidencias. Prueba «NMEA», «BLE» o «Deauth».</p>';
}
function setLesson(t,feature){
 $("lessonTitle").textContent=feature?.name||t.title;
 $("lessonPath").textContent=(feature?MENUS[feature.menu].title:"MARAUDER / INTRODUCCIÓN").toUpperCase();
 $("lessonMode").textContent=feature?.active?"ACTIVO":feature?.command||feature?.id==="packetmonitor"?"OBSERVACIÓN":feature?"CONFIG":"GUÍA";
 if(feature&&["ping","arp","ports","join"].includes(feature.id))$("lessonMode").textContent="ACTIVO";
 $("lessonMode").classList.toggle("active",!!feature?.active);
 $("lessonSummary").textContent=t.summary;
 $("lessonDefinition").textContent=feature?.definition||t.explain;
 $("lessonAudit").textContent=feature?.audit||"Preparar una auditoría autorizada: identifica las capacidades del equipo, define el alcance y diferencia observaciones, hipótesis y resultados validados.";
 $("lessonSteps").innerHTML=(feature?.steps||t.steps).map(s=>"<li>"+esc(s)+"</li>").join("");
 $("lessonLimit").textContent=t.limits;
 $("lessonSources").innerHTML=t.sources.slice(0,2).filter(id=>D.sources[id]).map(id=>'<a href="'+esc(D.sources[id].url)+'" target="_blank" rel="noopener noreferrer">'+esc(id==="menus"?"Menús oficiales":D.sources[id].title)+' ↗</a>').join("");
 $("runButton").disabled=!feature||!!sim.s.active;
 $("actionHint").textContent=feature?(feature.id==="selectap"?"Marca un AP en la pantalla.":feature.active?"Ensayo activo · escenario RF aislado":"Datos ficticios · ejecución local"):"Elige una función en la pantalla.";
 document.querySelector(".lesson-content").scrollTop=0;
}
function menuLesson(id){
 const menuDescriptions={
  wifi:["WiFi · 2,4 GHz","Explora tramas 802.11 y los servicios de una LAN de prueba.","Sniffers observa tráfico de radio; Scanners requiere conexión a la LAN. Attacks representa emisiones activas y General administra listas y conexión."],
  ble:["Bluetooth · anuncios BLE","Descubre emisores y estudia publicidad de proximidad.","Los modos BLE observan o representan anuncios en 2,4 GHz. Detect Card Skimmers es una heurística de Sniffers; las funciones Spam pertenecen a Bluetooth Attacks."],
  gps:["GPS · posición y tiempo","Una antena operativa y un fix válido son estados distintos.","El receptor GNSS entrega sentencias NMEA por UART. GPS Data muestra la solución; NMEA Stream ayuda a diagnosticarla. Wardrive combina esa posición con observaciones WiFi y está en WiFi > Sniffers."],
  device:["Hardware y configuración","Documenta qué placa y firmware estás utilizando.","El perfil v6.1 pertenece a la familia ESP32 original. Tiene WiFi de 2,4 GHz y Bluetooth; GPS depende del receptor instalado y de su configuración."]
 };
 const root=id.startsWith("wifi")?"wifi":id.startsWith("ble")?"ble":id;
 const v=menuDescriptions[root];
 if(!v){setLesson(topics.bienvenida);return;}
 setLesson({...topics.bienvenida,title:MENUS[id].title,summary:v[1],explain:v[2],steps:["Toca una función de la pantalla TFT.","Lee su definición, uso y requisitos.","Inicia la simulación y observa la consola.","Detén el modo antes de cambiar de operación."],limits:"Se reproduce una selección de funciones de v1.19.1. El dibujo de la placa es ilustrativo y no es un esquema de conexiones. Las etiquetas pueden variar en clones."});
 $("lessonPath").textContent=MENUS[id].title.toUpperCase();$("lessonTitle").textContent=v[0];
}
function chooseFeature(id){
 if(!features[id])return;
 if(sim.s.active)stop("Cambio de función");
 selected=id;menu=features[id].menu;focusIndex=0;
 setLesson(topics[features[id].topic],features[id]);renderTree();renderScreen();
}
function showMenu(id){
 if(!MENUS[id])return;
 if(sim.s.active)stop("Regreso al menú");
 selected=null;menu=id;focusIndex=0;menuLesson(id);renderTree();renderScreen();
}
function renderScreen(){
 const f=features[selected],s=sim.s;
 $("screenTitle").textContent=f?f.name:MENUS[menu].title;
 $("screenBack").disabled=menu==="main"&&!selected;
 if(!f){
  $("screenBody").innerHTML=getEntries().map((e,i)=>'<button class="screen-menu-item '+(i===focusIndex?"highlight ":"")+(e.active?"danger":"")+'" data-entry="'+i+'"><span aria-hidden="true">'+esc(e.symbol||"›")+'</span>'+esc(e.name)+'<span aria-hidden="true">›</span></button>').join("");
  return;
 }
 let detail="";
 if(f.id==="selectap"){
  detail=s.aps.length?s.aps.map(a=>'<button class="screen-menu-item" data-ap="'+a.index+'" aria-pressed="'+a.selected+'"><span>'+(a.selected?"✓":"○")+'</span>'+esc(a.ssid)+'<span>CH '+a.channel+'</span></button>').join(""):'<p>Primero ejecuta Scan AP/STA.</p>';
 } else if(["scanall","beaconsniff"].includes(f.id)){
  detail=s.aps.length?s.aps.map(a=>'<div class="lcd-row"><em>'+esc(a.ssid)+'</em> CH '+a.channel+' / '+a.rssi+' dBm</div>').join(""):'<p>Inicia para descubrir AP ficticios.</p>';
 } else if(["gpsdata","nmea","tracker","wardrive"].includes(f.id)){
  const g=sim.gps();detail=['FIX: '+(g.fix?"YES":"NO"),'SATS: '+g.sats,'LAT: '+g.lat.toFixed(5),'LON: '+g.lon.toFixed(5)].map(v=>'<div class="lcd-row">'+v+'</div>').join("");
  if(f.id==="wardrive")detail+='<p>Ruta real: WiFi / Sniffers</p>';
 } else if(["ping","arp","ports"].includes(f.id)){
  detail='<p>LAN: '+(s.connected?esc(s.connectedSSID):'SIN CONEXIÓN')+'</p><p>Hosts: '+(s.ips.join(", ")||"sin descubrir")+'</p>';
 } else if(f.id==="eapol"){
  detail='<p>AP LAB · canal 6</p><div class="lcd-row">EAPOL <em>'+Math.min(step,4)+'/4 mensajes DEMO</em></div><p>PSK no transmitida en texto.</p>';
 } else if(f.id==="deauth"){
  detail='<p>Objetivos: '+s.aps.filter(a=>a.selected).length+' AP</p><div class="lcd-row">PMF: <em>'+(s.pmf?"NEGOCIADO":"DESACTIVADO")+'</em></div><p>'+(s.pmf?"Deauth falsificada rechazada.":"Posible pérdida de sesión.")+'</p>';
 } else if(f.id==="packetmonitor"){
  detail='<div class="mini-bars" aria-hidden="true">'+Array.from({length:9},()=>'<i></i>').join("")+'</div><p>ACTIVIDAD SINTÉTICA / NO ESPECTRO</p>';
 } else detail='<p>'+esc(topics[f.topic].summary)+'</p><p>'+(f.active?"TX SIMULADA":"LABORATORIO LOCAL")+'</p>';
 const action=f.id==="selectap"?"":'<button class="tft-run" data-start="1" '+(s.active?"disabled":"")+'>'+(s.active?"EN EJECUCIÓN":"▶ SIMULAR")+'</button>';
 $("screenBody").innerHTML='<div class="screen-detail">'+detail+action+'</div>';
}
function updateStatus(){
 const s=sim.s,active=!!s.active;
 $("rxCount").textContent=String(s.rx).padStart(4,"0");$("txCount").textContent=String(s.tx).padStart(4,"0");
 $("sdCount").textContent=s.files.reduce((n,f)=>n+f.rows,0);
 $("operationState").textContent=active?(auto?"Ejecutando":"En pausa"):"En espera";
 $("effectText").textContent=s.lastEffect;
 $("deviceStatus").textContent=active?"● "+(auto?"EJECUTANDO":"EN PAUSA"):"● LISTO";
 $("consoleStatus").textContent=active?(auto?"EJECUTANDO":"EN PAUSA"):"LISTO";
 $("tftMode").textContent=active?s.active.mode.toUpperCase():"SELECT AN OPTION";
 $("tftGps").textContent=sim.gps().fix?"GPS FIX":"GPS —";$("tftSd").textContent=s.sd?"SD ✓":"SD —";
 $("tftRadio").textContent=features[runningFeature]?.menu.startsWith("ble")?"BLE":"WiFi";
 $("stopButton").disabled=!active;$("runButton").disabled=!selected||active||selected==="selectap";
 if(active)$("actionHint").textContent="Consola activa · pulsa Detener";
}
function exec(command){
 const result=sim.exec(command);
 result.lines.forEach(line=>log(line,result.ok?"SIM":"ERR",result.ok?"":"error"));
 return result.ok;
}
function start(){
 const f=features[selected];if(!f||sim.s.active)return;
 step=0;runningFeature=f.id;
 if(f.id==="selectap"){toast("Selecciona el AP ficticio en la pantalla.");return;}
 if(f.id==="beaconlist"&&!sim.s.ssids.length)exec('ssid -a -n "LAB-DEMO"');
 const ok=f.id==="packetmonitor"?sim.screen("packetmonitor"):null;
 const success=ok?ok.ok:exec(f.command);
 if(ok)ok.lines.forEach(l=>log(l));
 if(!success){toast("Revisa los requisitos en la consola.");runningFeature=null;updateStatus();return;}
 if(sim.s.active){
  log("INICIO · "+f.name+" · todos los paquetes son ficticios.","LAB","success");
  if(f.id==="eapol"&&sim.s.sd)sim.s.active.file=sim.file("pcap-demo","eapol_demo.pcap.txt");
  advance();schedule();
 }else{
  if(f.id==="join")sim.s.lastEffect="Conectado al AP ficticio LAB-ROGER. Ya puedes practicar descubrimiento LAN.";
  if(f.id==="ssids")sim.s.lastEffect="SSID LAB-DEMO añadido a la lista virtual.";
  runningFeature=null;
 }
 renderScreen();updateStatus();
}
function schedule(){clearInterval(timer);timer=null;if(auto&&sim.s.active)timer=setInterval(advance,1400);}
function advance(){
 if(!sim.s.active){toast("Inicia una función para avanzar un intervalo.");return;}
 sim.tick();step++;
 const s=sim.s,f=features[runningFeature],n=(step-1)%4;
 switch(f?.id){
  case "scanall":case "beaconsniff":{const ap=s.aps[n];log(ap.ssid+" · "+ap.bssid+" · CH "+ap.channel+" · RSSI "+ap.rssi+" dBm · "+ap.security,"RX");break;}
  case "probesniff":log("Probe Request · STA 02:F5:00:00:01:10 → SSID LAB-INVITADOS · canal 6","RX");break;
  case "deauthsniff":log("Deauth observada · origen 02:F5:00:00:00:01 · reason 7 · es una observación, no atribución.","RX","warn");break;
  case "eapol":{
   if(step<=4){log("EAPOL M"+step+"/4 · AP 02:F5:00:00:00:01 ↔ STA 02:F5:00:00:01:10 · "+["ANonce del AP","SNonce y MIC del cliente","Material de clave cifrado","Confirmación del cliente"][step-1],"RX",step===4?"success":"");
    if(s.active.file){s.active.file.rows++;sim.buildFile(s.active.file);}
    if(step===4)log("Intercambio de cuatro mensajes representado. No contiene una PSK en texto ni valida una captura real.","LAB","success");
   }else log("Escucha en canal 6 · esperando otro intercambio sintético…","RX");break;
  }
  case "deauth":log(s.pmf?"PMF negociado · cliente LAB rechaza desautenticación falsificada.":"Cliente LAB sin PMF · pérdida temporal de sesión representada.","TX",s.pmf?"success":"warn");break;
  case "beaconrandom":case "beaconlist":log("Beacon · "+(f.id==="beaconlist"?"LAB-DEMO":"LAB-SIM-"+String(step).padStart(3,"0"))+" · BSSID 02:F5:00:10:00:"+String(step%100).padStart(2,"0")+" · anuncio ficticio","TX");break;
  case "blesniff":case "ibeacon":log("ADV_IND · "+(f.id==="ibeacon"?"LAB-iBeacon UUID 00000000-0000-4000-8000-000000000001":"LAB-BLE")+" · 02:F5:00:03:00:01 · RSSI -48 dBm","BLE");break;
  case "skimmers":log(step%3===1?"Candidato LAB-HC05 · coincidencia de nombre · indicio heurístico; requiere inspección.":"LAB-BLE-SENSOR · control benigno · sin coincidencia en la heurística.","BT",step%3===1?"warn":"");break;
  case "blespam":case "swiftpair":log("ADV ficticio · "+(f.id==="swiftpair"?"Swift Pair":"familia "+["proximidad Apple","Google","Samsung","Swift Pair"][n])+" · respuesta del receptor no garantizada.","TX");break;
  case "nmea":sim.nmea().forEach(l=>log(l,"NMEA"));break;
  case "gpsdata":log(sim.gps().fix?"Fix DEMO: Sí · 8 satélites · 14.63490, -90.50690":"ANTENNA OK · Fix: No · Sats: 0 · coordenadas sin validez","GPS",sim.gps().fix?"success":"warn");break;
  case "wardrive":case "tracker":{
   const file=s.active.file;
   log(!sim.gps().fix?"Sin fix: no se registra posición.":!s.sd||!file?"Sin SD disponible al iniciar: no se conserva archivo.":(f.id==="wardrive"?"Red LAB observada · posición del receptor":"Punto GPX ficticio")+" · registros "+file.rows,"GPS",sim.gps().fix&&file&&s.sd?"success":"warn");break;
  }
  case "ping":case "arp":log("Host DEMO "+s.ips[n%2]+" · respuesta "+(f.id==="ping"?"ICMP":"ARP")+" · bloque de documentación","LAN");break;
  case "ports":log("192.0.2.1 · "+(n%2?"80/tcp HTTP":"22/tcp SSH")+" abierto · resultado ficticio","LAN");break;
  case "packetmonitor":log("Intervalo DEMO "+step+" · "+(7+step%4)+" tramas representadas · canal "+s.channel,"RX");break;
  default:log("Intervalo "+step+" · "+s.active.mode+" · datos ficticios.","SIM");
 }
 if(step>=120){stop("Fin del ejercicio de 120 intervalos");toast("Ejercicio finalizado. Puedes iniciarlo otra vez.");}
 renderScreen();updateStatus();
}
function stop(reason="Detención manual"){
 if(sim.s.active){const file=sim.s.active.file;sim.close();log(reason+". Operación cerrada; no hubo radio real.","STOP");if(file)log("SD virtual · "+file.name+" · "+file.rows+" registros. "+(file.type==="pcap-demo"?"Representación de texto, no PCAP binario.":""),"SD");}
 clearInterval(timer);timer=null;runningFeature=null;updateStatus();renderScreen();
 const f=features[selected];if(f)setLesson(topics[f.topic],f);
}
function back(){if(selected)showMenu(menu);else showMenu(MENUS[menu].parent||"main");}
function reset(){
 if(sim.s.active)stop("Reinicio");
 sim.reset();selected=null;runningFeature=null;menu="main";step=0;focusIndex=0;
 $("pmfToggle").checked=true;$("gpsToggle").checked=false;$("sdToggle").checked=true;
 records=[];$("terminalLog").replaceChildren();log("Marauder Lab · ESP32 v6.1 · referencia v1.19.1","BOOT","success");log("Laboratorio reiniciado. Todas las redes, MAC y posiciones son sintéticas.","SIM");
 setLesson(topics.bienvenida);renderTree();renderScreen();updateStatus();
}
function openDialog(title,html){$("dialogTitle").textContent=title;$("dialogBody").innerHTML=html;$("infoDialog").showModal();}
function hardware(){openDialog("Conoce la placa v6.1",'<p>Representación educativa de la familia Marauder v6.1; la disposición dibujada no es un plano de cableado ni una réplica física exacta de un clon.</p><table><tbody><tr><td>ESP32</td><td>Procesamiento y radio WiFi 2,4 GHz / Bluetooth.</td></tr><tr><td>TFT táctil</td><td>Referencia de 320 × 240 en orientación horizontal; relación 4:3.</td></tr><tr><td>microSD</td><td>Capturas y registros. Un archivo abierto debe cerrarse deteniendo la operación.</td></tr><tr><td>GPS</td><td>Receptor compatible opcional en v6.1. NMEA por UART; requiere fix para registrar posiciones válidas.</td></tr><tr><td>USB</td><td>Alimentación y puerto serie del dispositivo. Este simulador funciona completamente en el navegador.</td></tr></tbody></table><p>El ESP32 original de v6.1 no incorpora WiFi de 5 GHz, NFC ni radio Sub-GHz. El firmware no añade esas radios.</p>');}
function references(){openDialog("Alcance y referencias",'<p>Se recuperó el motor y el contenido de <strong>Wardrive/Marauder/src</strong>. Esta interfaz completa un subconjunto educativo de sus 93 temas; no emula la CPU ni la pila de radio.</p><p>Los menús se basan en la referencia <strong>v1.19.1</strong> del proyecto de justcallmekoko. Skimmers pertenece a Bluetooth &gt; Sniffers; Spam a Bluetooth Attacks. El acceso Wardrive desde GPS es un atajo docente a WiFi &gt; Sniffers.</p><ul><li><a href="https://github.com/justcallmekoko/ESP32Marauder" target="_blank" rel="noopener noreferrer">Repositorio oficial</a></li><li><a href="'+esc(D.sources.menus.url)+'" target="_blank" rel="noopener noreferrer">Menús de la referencia v1.19.1</a></li><li><a href="https://github.com/justcallmekoko/ESP32Marauder/wiki/Supported-Hardware" target="_blank" rel="noopener noreferrer">Hardware y destinos de firmware</a></li><li><a href="'+esc(D.sources.wardrive.url)+'" target="_blank" rel="noopener noreferrer">Wardrive y requisitos de GPS</a></li><li><a href="'+esc(D.sources.nmea.url)+'" target="_blank" rel="noopener noreferrer">NMEA Stream</a></li><li><a href="https://github.com/justcallmekoko/ESP32Marauder/wiki/Detect-Card-Skimmers" target="_blank" rel="noopener noreferrer">Detección de skimmers</a></li></ul><p>Las simulaciones de PMF son escenarios conceptuales. Una alerta BLE, una captura EAPOL o un puerto abierto no prueban por sí solos una vulnerabilidad.</p><p>No hay solicitudes de red, telemetría ni acceso a hardware. Solo los enlaces que abras salen de la página. Exportar guarda los últimos 250 registros sintéticos como texto.</p>');}
$("featureSearch").addEventListener("input",renderTree);
$("featureTree").addEventListener("click",e=>{const b=e.target.closest("[data-feature]");if(b)chooseFeature(b.dataset.feature);});
$("screenBody").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.entry!==undefined){const entry=getEntries()[Number(b.dataset.entry)];entry.isMenu?showMenu(entry.id):chooseFeature(entry.id);}
 else if(b.dataset.start)start();
 else if(b.dataset.ap!==undefined){exec("select -a "+b.dataset.ap);renderScreen();updateStatus();}
});
$("tft").addEventListener("keydown",e=>{
 if(!["ArrowUp","ArrowDown","Enter","Escape"].includes(e.key))return;
 // Native controls keep their own Enter activation; the screen root owns arrow navigation.
 if(e.key==="Enter"&&e.target.tagName==="BUTTON")return;
 e.preventDefault();
 if(e.key==="Escape"){back();return;}
 if(e.key==="Enter"){if(selected)start();else{const entry=getEntries()[focusIndex];entry.isMenu?showMenu(entry.id):chooseFeature(entry.id);}return;}
 if(!selected){focusIndex=(focusIndex+(e.key==="ArrowUp"?-1:1)+getEntries().length)%getEntries().length;renderScreen();$("screenBody").querySelector(".highlight")?.scrollIntoView({block:"nearest"});$("tft").focus({preventScroll:true});}
});
$("homeButton").addEventListener("click",()=>showMenu("main"));
$("backButton").addEventListener("click",back);$("screenBack").addEventListener("click",back);
$("runButton").addEventListener("click",start);$("stopButton").addEventListener("click",()=>stop());
$("resetButton").addEventListener("click",()=>{reset();toast("Simulador reiniciado.");});
$("autoButton").addEventListener("click",()=>{
 auto=!auto;$("autoButton").textContent=auto?"Ⅱ Pausar":"▶ Continuar";$("autoButton").setAttribute("aria-pressed",String(auto));$("autoButton").setAttribute("aria-label",auto?"Pausar avance automático":"Continuar avance automático");schedule();updateStatus();
});
$("stepButton").addEventListener("click",advance);
$("clearButton").addEventListener("click",()=>{records=[];$("terminalLog").replaceChildren();toast("Consola vaciada.");});
$("exportButton").addEventListener("click",()=>{
 const text="MARAUDER LAB — SIMULACIÓN EDUCATIVA\nHardware de referencia: v6.1 | Firmware: v1.19.1\nDatos completamente sintéticos. No constituye evidencia de una auditoría real.\nÚltimos 250 registros como máximo.\n\n"+records.map(r=>r.time+" ["+r.tag+"] "+r.message).join("\n");
 const url=URL.createObjectURL(new Blob([text],{type:"text/plain;charset=utf-8"})),a=document.createElement("a");a.href=url;a.download="marauder_simulacion.log";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast("Bitácora sintética exportada.");
});
$("pmfToggle").addEventListener("change",()=>{
 sim.s.pmf=$("pmfToggle").checked;log("Escenario PMF del cliente LAB: "+(sim.s.pmf?"negociado":"desactivado"),"LAB");
 if(sim.s.active?.mode==="Deauthentication")sim.tick();
 renderScreen();updateStatus();
});
$("gpsToggle").addEventListener("change",()=>{
 sim.environment($("gpsToggle").checked?"outdoor":"indoor");log(sim.gps().fix?"Escenario cielo abierto: fix ficticio disponible.":"Escenario interior: sin fix GPS.","LAB");renderScreen();updateStatus();
});
$("sdToggle").addEventListener("change",()=>{
 if(sim.s.active)stop("Cambio de SD: cierre previo del archivo virtual");
 sim.s.sd=$("sdToggle").checked;sim.s.lastEffect=sim.s.sd?"SD virtual insertada; inicia una nueva captura.":"Sin SD: las funciones pueden mostrar datos sin conservar archivos.";
 log(sim.s.lastEffect,"SD","warn");renderScreen();updateStatus();
});
$("hardwareOpen").addEventListener("click",hardware);$("chipInfo").addEventListener("click",hardware);
$("sdInfo").addEventListener("click",()=>{openDialog("microSD · almacenamiento virtual","<p>La SD conserva registros de captura y posición. En esta sesión hay "+sim.s.files.filter(f=>f.type!=="html").length+" archivos virtuales de ejercicio.</p><ul>"+sim.s.files.filter(f=>f.type!=="html").map(f=>"<li>"+esc(f.name)+" · "+f.rows+" registros · "+(f.closed?"cerrado":"abierto")+"</li>").join("")+"</ul><p>Un archivo .pcap.txt de este simulador es texto didáctico, no un PCAP binario. No se accede a la tarjeta física.</p>");});
for(const id of ["referenceOpen","referenceBottom"])$(id).addEventListener("click",references);
$("dialogClose").addEventListener("click",()=>$("infoDialog").close());
$("infoDialog").addEventListener("click",e=>{if(e.target===$("infoDialog")){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();}});
document.addEventListener("visibilitychange",()=>{
 if(document.hidden){clearInterval(timer);timer=null;}
 else schedule();
});
window.addEventListener("pagehide",()=>{clearInterval(timer);clearTimeout(toastTimer);});

// Educational shortcuts select a virtual feature; they never connect to hardware.
$("configuration").addEventListener("click",e=>{
 const button=e.target.closest("[data-guide-feature]");
 if(!button)return;
 const id=button.dataset.guideFeature;
 if(!features[id])return;
 chooseFeature(id);
 $("workspace").scrollIntoView({block:"start"});
 $("tft").focus({preventScroll:true});
 toast("Práctica simulada. La conexión real se configura en la placa.");
});

reset();
})();