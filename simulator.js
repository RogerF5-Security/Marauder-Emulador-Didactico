/* Educational state machine. No device, radio, network or persistence APIs. */
(function(global){
"use strict";
const AP_SEED=[
 {ssid:"LAB-ROGER",bssid:"02:F5:00:00:00:01",channel:6,rssi:-43,security:"WPA2",key:"MarauderLab2026!"},
 {ssid:"LAB-INVITADOS",bssid:"02:F5:00:00:00:02",channel:1,rssi:-61,security:"OPEN",key:""},
 {ssid:"LAB-WPA3",bssid:"02:F5:00:00:00:03",channel:11,rssi:-54,security:"WPA3",key:"MarauderLab2026!"},
 {ssid:"LAB-IOT",bssid:"02:F5:00:00:00:04",channel:6,rssi:-72,security:"WPA2",key:"MarauderLab2026!"}
];
const ROOT_TOPIC={help:"help",info:"info",channel:"channel",settings:"settings",geofence:"geofence",clearlist:"clearlist",reboot:"reboot",update:"update",ls:"ls",protocolinfo:"protocolinfo",backupspiffs:"backup",backupstatus:"backup",restorespiffs:"restore",led:"led",gpsdata:"gpsdata",gps:"gpsquery",nmea:"nmea",gpspoi:"gpspoi",gpstracker:"gpstracker",recon:"recon",evilportal:"portal",karma:"karma",packetcount:"packetcount",pingscan:"pingscan",arpscan:"arpscan",portscan:"portscan",foxhunt:"foxhunt",scanall:"scanall",sniffraw:"sniffraw",sniffbeacon:"sniffbeacon",sniffprobe:"sniffprobe",sniffpwn:"sniffpwn",sniffpinescan:"sniffpinescan",sniffmultissid:"sniffmultissid",sniffdeauth:"sniffdeauth",sniffpmkid:"sniffpmkid",sniffsae:"sniffsae",remoteid:"remoteid",csimotion:"csimotion",stopscan:"stop",wardrive:"wardrive",wardrivepoi:"gpspoi",mactrack:"mactrack",attack:"deauth",list:"list",select:"select",ssid:"ssid",save:"save",load:"load",join:"join",randapmac:"randmac",randstamac:"randmac",cloneapmac:"clonemac",clonestamac:"clonemac",add:"add",upload:"upload",sniffbt:"sniffbt",blespam:"blespam",findmy:"findmy",spoofat:"spoofat",sniffskim:"sniffskim",brightness:"led"};
function tokenize(text){
 const out=[];let token="",quote=null,started=false;
 for(const c of text.trim()){
  if(quote){if(c===quote)quote=null;else token+=c;started=true;}
  else if(c==='"'||c==="'"){quote=c;started=true;}
  else if(/\s/.test(c)){if(started){out.push(token);token="";started=false;}}
  else {token+=c;started=true;}
 }
 if(quote)throw new Error("Falta cerrar una comilla.");
 if(started)out.push(token);
 return out;
}
function checksum(body){let n=0;for(const c of body)n^=c.charCodeAt(0);return "$"+body+"*"+n.toString(16).toUpperCase().padStart(2,"0");}
class MarauderSim{
 constructor(data){this.data=data;this.marks=new Set();this.serial=1;this.reset();}
 reset(){
  this.s={aps:[],stations:[],ble:[],ssids:[],probes:[],ips:[],trackers:[],flippers:[],pines:[],multis:[],
   connected:false,connectedSSID:"",saved:[],env:"indoor",sd:true,pmf:true,zone:false,inside:true,
   channel:6,rx:0,tx:0,clock:0,brightness:7,led:"#42dcc1",active:null,files:[],
   config:{Censor:false,SavePCAP:true,ForcePMKID:false,ForceProbe:false,EPDeauth:false,ChanHop:true},
   snapshot:null,backup:false,lastAction:"Laboratorio preparado",lastEffect:"Sin actividad de radio real."};
  this.s.files.push({name:"entrenamiento.html",type:"html",content:"<h1>ENTRENAMIENTO</h1><p>Plantilla neutra: no solicita credenciales.</p>",rows:0,closed:true});
  return this.s;
 }
 mark(key){this.marks.add(key);}
 gps(){return {fix:this.s.env==="outdoor",sats:this.s.env==="outdoor"?8:0,lat:this.s.env==="outdoor"?14.6349:0,lon:this.s.env==="outdoor"?-90.5069:0};}
 environment(value){if(!["indoor","outdoor"].includes(value))throw new Error("Entorno desconocido.");this.s.env=value;this.mark(value);this.s.lastAction=value==="outdoor"?"Cielo abierto SIMULADO":"Interior SIMULADO";}
 discover(){if(!this.s.aps.length)this.s.aps=AP_SEED.map((p,i)=>({...p,selected:false,index:i,origin:"demo"}));}
 start(mode,kind="observación",options={}){
  if(this.s.active)throw new Error("Hay una operación activa: "+this.s.active.mode+". Usa stopscan primero.");
  this.s.active={mode,kind,started:this.s.clock,file:null,...options};
  this.s.lastAction="Iniciado: "+mode;this.s.lastEffect="Resultado ficticio; no se envían tramas.";
  return this.s.active;
 }
 file(type,name){
  if(!this.s.sd)return null;
  const f={name:name||type+"_"+this.serial+++(type==="wardrive"?".log":type==="gpx"?".gpx":".txt"),type,rows:0,records:[],closed:false,content:""};
  this.buildFile(f);this.s.files.push(f);return f;
 }
 close(){
  const job=this.s.active;
  if(job&&job.file){job.file.closed=true;this.mark(job.file.type+"_closed");this.buildFile(job.file);}
  if(job?.mode==="GPS Data")this.mark("gps_stop");
  this.s.active=null;this.s.lastAction="Operación detenida";this.mark("stop");
 }
 buildFile(f){
  if(f.type==="wardrive"){
   f.content="WigleWifi-1.4,appRelease=MarauderAcademy-DEMO\nMAC,SSID,AuthMode,FirstSeen,Channel,RSSI,CurrentLatitude,CurrentLongitude,AltitudeMeters,AccuracyMeters,Type\n"+
    f.records.map(r=>[r.bssid,r.ssid,r.security,r.time,r.channel,r.rssi,r.lat,r.lon,1500,5,"WIFI"].join(",")).join("\n")+(f.records.length?"\n":"");
  }else if(f.type==="gpx"){
   f.content='<?xml version="1.0"?><gpx version="1.1" creator="Marauder Academy DEMO" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>Ruta sintetica</name><trkseg>'+
    f.records.map(r=>'<trkpt lat="'+r.lat+'" lon="'+r.lon+'"><time>'+r.time+'</time></trkpt>').join("")+"</trkseg></trk></gpx>";
  }else if(f.type==="pcap-demo"){f.content="REPRESENTACIÓN DIDÁCTICA. Este texto no es un PCAP real.\nTramas ficticias: "+f.rows+"\nLa captura del hardware debe verificarse con un analizador.";}
  else f.content=JSON.stringify({simulated:true,kind:f.type,rows:f.rows,records:f.records},null,2);
 }
 tick(){
  this.s.clock++;const j=this.s.active;if(!j)return;
  this.s.rx+=7; if(["activo","mixto"].includes(j.kind))this.s.tx+=5;
  if(["Scan AP/STA","Beacon Sniff"].includes(j.mode))this.discover();
  if(j.mode==="Wardrive"||j.mode==="GPS Tracker"){
   const g=this.gps();
   if(j.file&&this.s.sd&&g.fix&&(!this.s.zone||this.s.inside)){
    const ap=AP_SEED[j.file.rows%AP_SEED.length],lat=g.lat+j.file.rows*.00005,lon=g.lon+j.file.rows*.00003;
    j.file.records.push({...ap,lat,lon,time:new Date(Date.UTC(2026,0,1,12,0,this.s.clock)).toISOString()});
    j.file.rows++;this.buildFile(j.file);if(j.mode==="Wardrive")this.mark("wardrive_rows");
   }
   this.s.lastEffect=!g.fix?"Sin fix: no se agregan posiciones.":this.s.zone&&!this.s.inside?"Fuera de la zona: registro filtrado.":!this.s.sd?"Sin SD: no hay escritura.":"Se conserva una observación ficticia.";
  }else if(j.mode==="Raw Capture"&&j.file&&this.s.sd){j.file.rows+=7;this.buildFile(j.file);}
  else if(j.mode==="Deauthentication")this.s.lastEffect=this.s.pmf?"Escenario PMF: el cliente LAB rechaza deauth clásico falsificado.":"Escenario sin PMF: el cliente LAB pierde temporalmente la sesión.";
  else if(j.kind==="activo")this.s.lastEffect="Tramas representadas; el efecto real dependería del receptor.";
 }
 nmea(){
  const g=this.gps(),lat=g.fix?"1438.0940":"",lon=g.fix?"09030.4140":"";
  return [
   checksum("GPTXT,01,01,02,ANTENNA OK"),
   checksum("GPGGA,120000,"+lat+","+(g.fix?"N":"")+","+lon+","+(g.fix?"W":"")+","+(g.fix?"1,08,0.9,1500.0,M,0.0,M,,":"0,00,99.9,,M,,M,,")),
   checksum("GPRMC,120000,"+(g.fix?"A":"V")+","+lat+","+(g.fix?"N":"")+","+lon+","+(g.fix?"W":"")+",0.0,0.0,010126,,,"),
   checksum("GPGSV,1,1,"+(g.fix?"04,01,45,120,38,02,35,220,31,03,50,020,40,04,20,310,28":"00"))
  ];
 }
 gpsLines(){
  const g=this.gps();this.mark(g.fix?"gps_fix":"gps_no_fix");
  return ["==== GPS Data · DEMO ====","Fix: "+(g.fix?"Yes":"No"),"Text: ANTENNA OK","Sats: "+g.sats,
   "Acc: "+(g.fix?"0.90 (valor de ejemplo, no precisión certificada)":"63.75 (sin fix: no interpretar como precisión real)"),
   "Lat: "+g.lat.toFixed(7),"Lon: "+g.lon.toFixed(7),"D/T: "+(g.fix?"2026-01-01 12:00:00 UTC (DEMO)":"sin solución válida")];
 }
 requireConnected(){if(!this.s.connected)throw new Error("Primero conecta con Join WiFi. Ver un SSID no crea una conexión IP.");}
 requireSelection(station=false){
  if(!this.s.aps.some(a=>a.selected))throw new Error("Selecciona un AP de laboratorio: list -a y select -a 0.");
  if(station&&!this.s.stations.some(a=>a.selected))throw new Error("Selecciona una estación LAB con select -c 0.");
 }
 exec(input){
  let topic="help";
  try{
   if(input.length>1024)throw new Error("Comando demasiado largo.");
   const args=tokenize(input);if(!args.length)return {ok:true,lines:[],topic:null};
   const c=args[0];topic=ROOT_TOPIC[c];
   if(!topic)throw new Error("Comando no anunciado en este perfil. Consulta help; scanall y sniffbeacon sustituyen ejemplos antiguos de scanap.");
   const has=x=>args.includes(x),val=(x,fallback)=>{const i=args.indexOf(x);return i>=0?args[i+1]:fallback;};
   const integer=(x,fallback)=>{const raw=val(x,fallback);if(raw===undefined||!/^\d+$/.test(String(raw)))throw new Error("Índice o número inválido en "+x);return Number(raw);};
   let lines=[];
   if(c==="help"){this.mark("help");lines=this.data.help;}
   else if(c==="info"){
    this.mark("info");
    if(has("-a")){
     const ap=this.s.aps[integer("-a")];if(!ap)throw new Error("AP no disponible. Escanea y revisa list -a.");
     lines=["AP "+ap.index+": "+ap.ssid,ap.bssid,"Canal: "+ap.channel,"Seguridad anunciada: "+ap.security,"RSSI: "+ap.rssi+" dBm"];
    }else lines=["Firmware: Marauder · SIMULACIÓN","Version: v1.19.1","Hardware: Marauder v6.1","App partition: app0 (referencia)","Station MAC: 02:F5:00:00:01:01 (DEMO)","AP MAC: 02:F5:00:00:02:01 (DEMO)","SD Card: "+(this.s.sd?"Connected":"Not Connected"),"GPS: "+(this.gps().fix?"fix DEMO":"sin fix DEMO"),"Wi-Fi: "+(this.s.connected?this.s.connectedSSID+" / 192.0.2.20 (DEMO)":"desconectado")];
   }else if(c==="stopscan"){this.close();if(has("-f")){this.s.connected=false;this.s.connectedSSID="";}lines=["Operación detenida"+(has("-f")?"; Wi-Fi desconectado.":".")];}
   else if(c==="reboot"){const files=this.s.files,backup=this.s.backup,snapshot=this.s.snapshot,saved=this.s.saved;this.reset();Object.assign(this.s,{files,backup,snapshot,saved});lines=["Reinicio virtual: listas volátiles vacías; archivos conservados."];}
   else if(c==="scanall"||c==="sniffbeacon"){
    this.start(c==="scanall"?"Scan AP/STA":"Beacon Sniff");this.discover();
    if(c==="scanall"&&!this.s.stations.length)this.s.stations=[{index:0,ap:0,mac:"02:F5:00:00:01:10",selected:false}];
    this.mark("scan");this.tick();lines=["Detectados "+this.s.aps.length+" AP ficticios. Detén antes de iniciar otra operación."];
   }else if(c==="list"){
    const flag=args[1];let list=[];
    if(flag==="-a"){this.mark("list_ap");list=this.s.aps.map(a=>"["+a.index+"] "+a.ssid+" CH:"+a.channel+" "+a.rssi+" dBm"+(a.selected?" (selected)":""));}
    else if(flag==="-c")list=this.s.stations.map(a=>"["+a.index+"] "+a.mac+" -> AP "+a.ap+(a.selected?" (selected)":""));
    else if(flag==="-s")list=this.s.ssids.map((a,i)=>"["+i+"] "+a.name+(a.selected?" (selected)":""));
    else if(flag==="-p")list=this.s.probes.map((a,i)=>"["+i+"] "+a);
    else if(flag==="-i")list=this.s.ips.map((a,i)=>"["+i+"] "+a);
    else if(flag==="-b"){this.mark("list_ble");list=this.s.ble.map((a,i)=>"["+i+"] "+a.name+" "+a.rssi+" dBm");}
    else if(flag==="-t")list=this.s.trackers.map((a,i)=>"["+i+"] "+a.name+" "+a.mac);
    else if(flag==="-f")list=this.s.flippers;
    else if(flag==="-x")list=this.s.pines;
    else if(flag==="-m")list=this.s.multis;
    else throw new Error("Usa list -a/-c/-s/-p/-i/-b/-t/-f/-x/-m.");
    lines=list.length?list:["Lista vacía. Usa primero el detector correspondiente."];
   }else if(c==="select"){
    const flag=has("-a")?"-a":has("-c")?"-c":has("-s")?"-s":null;if(!flag)throw new Error("Indica el tipo de lista.");
    const list=flag==="-a"?this.s.aps:flag==="-c"?this.s.stations:this.s.ssids;
    if(has("-f")&&flag==="-a"){
     const filter=val("-f","").toLowerCase(),parts=filter.match(/^(contains|equals)\s+(.+)$/);if(!parts)throw new Error('Usa select -a -f "contains LAB".');
     for(const ap of list)ap.selected=parts[1]==="contains"?ap.ssid.toLowerCase().includes(parts[2]):ap.ssid.toLowerCase()===parts[2];
    }else{
     const raw=val(flag);if(raw===undefined)throw new Error("Falta el índice.");
     const indexes=raw==="all"?list.map((a,i)=>i):raw.split(",").map(v=>/^\d+$/.test(v)?Number(v):NaN);
     if(indexes.some(i=>!Number.isInteger(i)||!list[i]))throw new Error("Índice fuera de la lista actual.");
     for(const i of indexes)list[i].selected=!list[i].selected;
    }
    if(flag==="-a")this.mark("select_ap");if(flag==="-c")this.mark("select_sta");
    lines=[list.filter(a=>a.selected).length+" seleccionados. Repetir un índice conmuta su selección."];
   }else if(c==="join"){
    if(this.s.active)throw new Error("Detén el modo activo antes de Join WiFi.");
    let ap;
    if(has("-s")){if(!this.s.saved.length)throw new Error("No hay perfiles guardados. Conecta primero al LAB.");ap=AP_SEED.find(a=>a.ssid===this.s.saved[0]);}
    else {ap=this.s.aps[integer("-a")];if(!ap)throw new Error("AP no disponible; ejecuta scanall, stopscan y list -a.");
     if(!has("-p"))throw new Error("Falta -p. La clave ficticia del LAB es MarauderLab2026!.");
     if(val("-p")!==ap.key)throw new Error("Autenticación simulada rechazada. Solo se usa la clave ficticia del escenario; no escribas claves reales.");
    }
    this.s.connected=true;this.s.connectedSSID=ap.ssid;if(!this.s.saved.includes(ap.ssid))this.s.saved.push(ap.ssid);
    this.mark("join");lines=["Connected · SIMULACIÓN",ap.ssid,"IP: 192.0.2.20 (bloque de documentación)","No se abrió una conexión Wi-Fi real ni se guardó una contraseña."];
   }else if(c==="channel"){
    if(has("-s")){const n=integer("-s");if(n<1||n>11)throw new Error("El escenario usa canales 1–11 de 2,4 GHz.");this.s.channel=n;this.mark("channel");}
    lines=["Canal DEMO: "+this.s.channel];
   }else if(c==="gpsdata"){this.start("GPS Data");lines=this.gpsLines();}
   else if(c==="gps"){
    const field=val("-g");
    if(field){
     if(field==="nmea")lines=this.nmea();else{
      const g=this.gps(),values={fix:g.fix?"Yes":"No",sat:g.sats,lat:g.lat,lon:g.lon,alt:g.fix?1500:0,date:g.fix?"2026-01-01 UTC (DEMO)":"",accuracy:g.fix?"0.90 (DEMO)":"63.75 (sin fix)",text:"ANTENNA OK"};
      if(!(field in values))throw new Error("Campo GPS desconocido.");lines=[field+": "+values[field]];
      if(field==="fix")this.mark(g.fix?"gps_fix":"gps_no_fix");
     }
    }else if(has("-n")){const type=val("-n");if(!["native","all","gps","glonass","galileo","navic","qzss","beidou"].includes(type))throw new Error("Tipo NMEA no reconocido.");lines=["Representación de salida: "+type+". No añade soporte físico de constelaciones."];}
    else if(has("-t")){this.start("GPS Tracker");this.s.active.file=this.file("gpx");this.tick();lines=["Rastreo GPS virtual iniciado."];}
    else throw new Error("Usa gps -g fix/sat/lat/lon/date/accuracy/text/nmea, gps -t o consulta la ficha.");
   }else if(c==="nmea"){this.start("NMEA Stream");this.mark("nmea");lines=["Flujo NMEA SINTÉTICO: no procede de tu hardware.",...this.nmea()];}
   else if(c==="wardrive"){
    this.start("Wardrive");this.s.active.file=this.file("wardrive");this.mark("wardrive");this.tick();
    lines=["Wardrive virtual iniciado.",this.s.lastEffect,"Detén para cerrar el log; puede contener solo cabecera si no hay fix."];
   }else if(c==="gpstracker"){
    if(val("-c")==="stop"){this.close();lines=["Tracker detenido."];}
    else if(val("-c")==="start"){this.start("GPS Tracker");this.s.active.file=this.file("gpx");this.tick();lines=["Tracker GPX virtual iniciado."];}
    else throw new Error("Usa gpstracker -c start o stop.");
   }else if(c==="gpspoi"||c==="wardrivepoi"){
    if(!this.gps().fix)throw new Error("No hay fix DEMO para marcar un punto.");
    if(c==="wardrivepoi"&&this.s.active?.mode!=="Wardrive")throw new Error("Necesitas un wardrive activo.");
    lines=["POI ficticio marcado. No es la ubicación verificada de un AP."];
   }else if(c==="geofence"){
    const sub=args[1]||"list";
    if(sub==="list")lines=["Filtro del escenario: "+(this.s.zone?"activo":"inactivo"),"Posición: "+(this.s.inside?"dentro":"fuera"),"La configuración de slots no demuestra qué zona real está activa."];
    else if(sub==="set"){
     const lat=Number(args[3]),lon=Number(args[4]),radius=Number(args[5]);
     if(!/^[1-5]$/.test(args[2]||"")||!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180||!Number.isFinite(radius)||radius<.1||radius>1)throw new Error("Slot 1–5, coordenadas válidas y radio 0.1–1.0 millas.");
     lines=["Zona virtual configurada. Activa el filtro en los controles del escenario para practicar."];
    }else if(sub==="clear"){this.s.zone=false;lines=["Zona virtual desactivada."];}
    else throw new Error("Usa geofence list, set o clear.");
   }else if(c==="pingscan"||c==="arpscan"||c==="portscan"){
    this.requireConnected();
    if(c==="portscan"){
     if(has("-t")){
      if(has("-s"))throw new Error("v1.19.1 no combina -t con -s: usa -a -t <indice> para un host, o -s <servicio> para la subred.");
      if(!has("-a"))throw new Error("El destino por indice requiere portscan -a -t <indice>.");
      const target=this.s.ips[integer("-t")];
      if(!target)throw new Error("Descubre hosts y revisa list -i antes del Port Scan.");
      this.start("Port Scan","activo");lines=["Host LAB: "+target,"22/tcp abierto (SSH DEMO)","80/tcp abierto (HTTP DEMO)","Puerto abierto no demuestra vulnerabilidad."];
     }else if(has("-s")){
      const service=val("-s","").toLowerCase(),ports={ssh:22,telnet:23,smtp:25,dns:53,http:80,https:443,rdp:3389};
      if(!(service in ports))throw new Error("Servicio no anunciado: ssh/telnet/smtp/dns/http/https/rdp.");
      this.start(service.toUpperCase()+" Scan","activo");
      lines=["Barrido de servicio en la subred local ficticia 192.0.2.0/24.","Puerto TCP de referencia: "+ports[service],"No es un destino IP manual ni una validacion de vulnerabilidad."];
     }else throw new Error("Usa portscan -a -t <indice> o portscan -s <servicio>.");
    }else {this.start(c==="pingscan"?"Ping Scan":"ARP Scan","activo");this.s.ips=["192.0.2.1","192.0.2.10"];lines=["Hosts ficticios descubiertos: "+this.s.ips.join(", "),"Usa stopscan y list -i."];}
   }else if(c==="sniffraw"){
    this.start("Raw Capture");if(this.s.config.SavePCAP)this.s.active.file=this.file("pcap-demo","raw_capture_"+this.serial+++".pcap.txt");
    this.mark("raw");this.tick();lines=["Raw Capture virtual iniciado.","El archivo representado es texto didáctico, no un PCAP forense."]; 
   }else if(["sniffprobe","sniffpwn","sniffpinescan","sniffmultissid","sniffdeauth","sniffpmkid","sniffsae","mactrack","packetcount"].includes(c)){
    if(c==="sniffpmkid"&&has("-l"))this.requireSelection();
    const names={sniffprobe:"Probe Sniff",sniffpwn:"Pwnagotchi",sniffpinescan:"PineScan",sniffmultissid:"MultiSSID",sniffdeauth:"Deauth Sniff",sniffpmkid:"EAPOL / PMKID",sniffsae:"SAE Commit Sniff",mactrack:"MAC Monitor",packetcount:"Packet Count"};
    this.start(names[c],c==="sniffpmkid"&&has("-d")?"mixto":"observación");
    if(c==="sniffprobe")this.s.probes=["LAB-INVITADOS"];
    if(c==="sniffpinescan")this.s.pines=["[0] Candidato Pineapple LAB (heurística)"];
    if(c==="sniffmultissid")this.s.multis=["[0] Grupo MultiSSID LAB (heurística)"];
    if(c==="sniffdeauth")this.mark("deauth_rx");
    this.tick();lines=[names[c]+" iniciado · DEMO",c==="sniffpmkid"&&has("-d")?"Variante -d: modalidad activa, no captura puramente pasiva.":"Solo se muestran resultados sintéticos."];
   }else if(c==="attack"){
    const type=val("-t"),mapping={deauth:["Deauthentication","deauth"],beacon:["Beacon Spam","beacon"],probe:["Probe Request Spam","probeattack"],rickroll:["Rickroll","rickroll"],csa:["Channel Switch","csa"],quiet:["Quiet Time","quiet"],sae:["SAE Commit Flood","saeflood"],badmsg:["Bad Msg","badmsg"],sleep:["Association Sleep","sleep"]};
    if(!mapping[type])throw new Error("Tipo de ataque no reconocido en el help.");
    topic=mapping[type][1];
    if(["deauth","csa","quiet","sae","badmsg","sleep"].includes(type))this.requireSelection(has("-c"));
    if(type==="beacon"){
     if(!["-l","-r","-a"].some(has))throw new Error("Beacon requiere -l, -r o -a.");
     if(has("-l")&&!this.s.ssids.length)throw new Error('Crea un SSID: ssid -a -n "LAB-DEMO".');
     if(has("-a"))this.requireSelection();
    }
    this.start(mapping[type][0],"activo");if(type==="deauth")this.mark("deauth_tx");this.tick();
    lines=["SIMULACIÓN: "+mapping[type][0],this.s.lastEffect,"Ninguna trama ha salido del navegador. El resultado no evalúa tu dispositivo real."];
   }else if(c==="sniffbt"||c==="sniffskim"){
    const type=val("-t","all");if(!["all","airtag","ibeacon","flipper","flock","meta"].includes(type))throw new Error("Filtro BLE no anunciado.");
    this.start(c==="sniffskim"?"Skimmer Scan":"Bluetooth "+type);
    this.s.ble=[{name:"LAB-iBeacon",rssi:-48},{name:"LAB-BLE",rssi:-68}];
    this.s.trackers=[{name:"LAB-FindMy",mac:"02:F5:00:03:00:01"}];this.s.flippers=["[0] LAB-Flipper (patrón ficticio)"];
    this.mark("ble");this.tick();lines=["Resultados BLE ficticios. No hay emparejamiento ni identidad personal confirmada."];
   }else if(c==="blespam"){
    const type=val("-t");if(!["sourapple","applejuice","google","samsung","windows","flipper","all"].includes(type))throw new Error("Familia BLE no reconocida.");
    this.start("BLE Spam "+type,"activo");this.tick();lines=["Anuncios "+type+" representados, sin transmisión.","El efecto depende de la versión y filtros del receptor real."];
   }else if(c==="findmy"||c==="spoofat"){
    if(!this.s.trackers[integer("-t")])throw new Error("Primero genera la lista Find My: sniffbt -t airtag y stopscan.");
    if(c==="spoofat")this.start("Spoof AirTag","activo");
    lines=[c==="findmy"?"Solicitud de sonido representada; el soporte efectivo no queda demostrado.":"Anuncio ficticio representado; no se clonan claves ni propiedad."];
   }else if(c==="foxhunt"){
    const ap=has("-w")?this.s.aps[integer("-w")]:null;
    if(has("-w")&&!ap)throw new Error("Ese AP no está en la lista.");
    if(has("-b")&&!this.s.ble[integer("-b")])throw new Error("Genera primero la lista BLE.");
    if(!["-w","-s","-b","-t","-f","-p","-m"].some(has))throw new Error("Indica la lista y el índice a seguir.");
    this.start("Fox Hunt");lines=["RSSI de referencia: -43 dBm (DEMO).","Usa el control de señal para comparar. No es una distancia en metros."];
   }else if(c==="ssid"){
    if(has("-a")){
     if(has("-n")){const name=val("-n");if(!name||name.length>32)throw new Error("SSID de 1–32 caracteres para esta práctica.");this.s.ssids.push({name,selected:false});}
     else if(has("-g")){const count=integer("-g");if(count<1||count>20)throw new Error("La práctica limita la generación a 1–20.");for(let i=0;i<count;i++)this.s.ssids.push({name:"LAB-DEMO-"+(this.s.ssids.length+1),selected:false});}
     else throw new Error("Especifica -n o -g.");
    }else if(has("-r")){const n=integer("-r");if(!this.s.ssids[n])throw new Error("Índice SSID inexistente.");this.s.ssids.splice(n,1);}
    else throw new Error("Usa ssid -a -n, -a -g o -r.");
    lines=[this.s.ssids.length+" SSID en la lista de usuario. Crear la lista no transmite."];
   }else if(c==="clearlist"){
    if(has("-a")){this.s.aps=[];this.s.stations=[];}else if(has("-c"))this.s.stations=[];else if(has("-s"))this.s.ssids=[];else throw new Error("Indica -a, -c o -s.");
    lines=["Lista de memoria vaciada; los archivos de SD virtual permanecen."];
   }else if(c==="settings"){
    if(has("-r")){this.s.config={Censor:false,SavePCAP:true,ForcePMKID:false,ForceProbe:false,EPDeauth:false,ChanHop:true};lines=["Ajustes virtuales restablecidos."];}
    else if(has("-s")){const name=val("-s");if(!(name in this.s.config))throw new Error("Ajuste no implementado en la práctica. Consulta settings y la ficha.");
     const setting=has("enable")?true:has("disable")?false:null;if(setting===null)throw new Error("Indica enable o disable.");this.s.config[name]=setting;lines=[name+": "+setting];}
    else lines=[JSON.stringify(this.s.config,null,2),"Los ajustes reales pueden incluir campos adicionales; consulta tu unidad."];
   }else if(c==="save"||c==="load"){
    const kind=has("-a")?"aps":has("-s")?"ssids":null;if(!kind)throw new Error("Indica -a o -s.");
    if(c==="save"){
     if(!this.s.sd)throw new Error("Sin SD virtual.");
     this.s.snapshot={...(this.s.snapshot||{}),[kind]:JSON.parse(JSON.stringify(this.s[kind]))};
     const f=this.file("list",kind+"_lista_demo.json");f.records=this.s[kind].map(({key,...a})=>a);f.rows=f.records.length;f.closed=true;this.buildFile(f);lines=["Lista guardada virtualmente."];
    }else{if(!this.s.snapshot?.[kind])throw new Error("No hay una lista virtual guardada.");this.s[kind]=JSON.parse(JSON.stringify(this.s.snapshot[kind]));lines=["Lista recuperada. Revalida presencia e índices."];}
   }else if(c==="ls"){this.mark("ls");const subset=args[1]==="/spiffs"?this.s.files.filter(f=>f.type==="backup"):this.s.files;lines=subset.map(f=>f.name+" · "+f.rows+" registros · "+(f.closed?"cerrado":"abierto"));if(!lines.length)lines=["Directorio virtual vacío."];}
   else if(c==="backupspiffs"){
    if(!this.s.sd)throw new Error("Sin SD virtual.");this.s.backup=true;this.mark("backup");const f=this.file("backup","/spiffs/settings_demo.json");f.closed=true;f.content=JSON.stringify({demo:true,settings:this.s.config},null,2);f.rows=1;lines=["Copia SPIFFS virtual lista. No es una imagen de firmware."];
   }else if(c==="backupstatus"){this.mark("backupstatus");lines=[this.s.backup?"Backup virtual disponible en /spiffs.":"No hay copia virtual."];}
   else if(c==="restorespiffs"){if(!this.s.backup)throw new Error("No hay copia compatible en el escenario.");lines=["Restauración representada. No se escribió flash ni se leyó tu SD real."];}
   else if(c==="protocolinfo"){lines=['@MARAUDER:'+JSON.stringify({protocol:1,tx:val("--machine","demo"),command:"protocolinfo",status:"simulated",hardware:"Marauder v6.1"})];}
   else if(c==="led"){const hex=val("-s");if(hex&&!/^#[0-9a-f]{6}$/i.test(hex))throw new Error("Color esperado: #RRGGBB.");this.s.led=hex||"#b3a0ff";lines=["LED de ilustración cambiado. Soporte físico depende de la placa."];}
   else if(c==="brightness"){if(has("-s")){const n=integer("-s");if(n>9)throw new Error("Brillo 0–9.");this.s.brightness=n;}else if(has("-c"))this.s.brightness=(this.s.brightness+1)%10;lines=["Brillo virtual: "+this.s.brightness];}
   else if(c==="update"){lines=["Asistente de actualización disponible en la pestaña Actualizar.","No se flashea desde este HTML. SD: imagen de aplicación compatible; USB: procedimiento del artefacto concreto.","-w está anunciado por help, pero el handler CLI consultado no ofrece el mismo flujo SD para esa opción."];}
   else if(c==="upload"){const d=val("-d");if(!["wdg","wigle","both"].includes(d))throw new Error("Destino de referencia: wdg, wigle o both.");lines=["El equipo real transmitiría datos a "+d+" si estuviera configurado.","Aquí NO se realiza una subida. Tu alternativa es exportar y revisar localmente."];}
   else if(c==="evilportal"||c==="karma"){
    if(c==="karma"&&!this.s.probes[integer("-p")])throw new Error("Primero genera probes y consulta list -p.");
    if(c==="evilportal"&&val("-c")==="sethtml")lines=["Plantilla seleccionada virtualmente: entrenamiento.html."];
    else if(c==="karma"||val("-c")==="start"){this.start(c==="karma"?"Karma":"Evil Portal","activo");this.tick();lines=["Portal ficticio de entrenamiento. No solicita ni guarda credenciales."];}
    else throw new Error("Consulta evilportal -c start / sethtml en la ficha.");
   }else if(c==="recon"){
    const sub=args[1]||"status";
    if(sub==="status")lines=[this.s.active?.mode.startsWith("Recon")?"active (DEMO)":"stopped"];
    else if(sub==="stop"){this.close();lines=["Recon virtual detenido."];}
    else if(["wifi","ble"].includes(sub)){if(!this.s.sd)throw new Error("Recon requiere SD en este escenario.");this.start("Recon "+sub);if(sub==="wifi")this.discover();lines=["Misión Recon ficticia iniciada; su formato no se confunde con WiGLE CSV."];}
    else throw new Error("Usa recon wifi/ble/status/stop.");
   }else if(c==="remoteid"){
    const sub=args[1];if(sub==="scan"||sub==="track")this.start("Remote ID "+sub);
    if(!["scan","list","track","clear"].includes(sub))throw new Error("Usa remoteid scan/list/track/clear.");
    lines=["DEMO: LAB-DRONE-01. Posición declarada por el emisor ficticio, distinta del GPS del receptor."];
   }else if(c==="csimotion"){
    const sub=args[1];
    if(sub==="start"){if(!this.s.aps[Number(args[2])])throw new Error("Primero descubre AP y elige su índice.");this.start("CSI Motion Monitor");lines=["Calibración simulada; después compara movimiento y entorno."];}
    else if(sub==="status"||sub==="recalibrate"){if(this.s.active?.mode!=="CSI Motion Monitor")throw new Error("CSI no está activo.");lines=[sub==="status"?"Variación ficticia de CSI, no identificación de personas.":"Referencia virtual recalibrada."];}
    else throw new Error("Usa csimotion start <AP>/status/recalibrate.");
   }else if(c==="randapmac"||c==="randstamac"){lines=["Dirección de ejemplo generada: 02:F5:00:09:00:"+String(this.serial++%99).padStart(2,"0"),"Cambiar una MAC no duplica credenciales ni aporta anonimato total."];}
   else if(c==="cloneapmac"||c==="clonestamac"){const list=c==="cloneapmac"?this.s.aps:this.s.stations;const idx=integer(c==="cloneapmac"?"-a":"-s",0);if(!list[idx])throw new Error("Índice no disponible.");lines=["Identificador ficticio copiado al rol de ejemplo. No se copian claves ni autorización."];}
   else if(c==="add"){
    const mac=val("-b");if(!/^([0-9a-f]{2}:){5}[0-9a-f]{2}$/i.test(mac||""))throw new Error("Formato MAC inválido.");
    if(has("-a")){const channel=integer("-ch",6);if(channel<1||channel>11)throw new Error("Canal fuera del escenario 1–11.");this.s.aps.push({ssid:val("-e","LAB-MANUAL"),bssid:mac,channel,rssi:null,security:"UNKNOWN",selected:true,index:this.s.aps.length,origin:"manual"});}
    else if(has("-c")){const ap=integer("-ap");if(!this.s.aps[ap])throw new Error("AP no disponible.");this.s.stations.push({mac,ap,selected:true,index:this.s.stations.length});}
    else throw new Error("Indica add -a o add -c.");
    lines=["Entrada manual de práctica añadida; no constituye una detección de radio."];
   }
   this.s.lastAction="Comando: "+c;return {ok:true,lines,topic};
  }catch(e){return {ok:false,lines:[e.message],topic:topic||"help"};}
 }
 screen(topic){
  if(["packetmonitor","channelanalyzer","channelsummary"].includes(topic)){
   try{this.start({packetmonitor:"Packet Monitor",channelanalyzer:"Channel Analyzer",channelsummary:"Channel Summary"}[topic]);this.tick();return {ok:true,lines:["Modo de pantalla representado. No se inventa un comando CLI equivalente."],topic};}
   catch(e){return {ok:false,lines:[e.message],topic};}
  }
  if(topic==="startap"){try{this.start("LAB-HOST AP","activo");return {ok:true,lines:["AP ficticio LAB-HOST. No proporciona Internet automáticamente."],topic};}catch(e){return {ok:false,lines:[e.message],topic};}}
  const t=this.data.topics.find(t=>t.id===topic);
  if(t?.commands.length)return this.exec(t.commands[0]);
  return {ok:true,lines:["Pantalla de consulta. Abre la ficha y la referencia para entender su flujo."],topic};
 }
}
MarauderSim.ROOT_TOPIC=ROOT_TOPIC;MarauderSim.tokenize=tokenize;MarauderSim.checksum=checksum;
global.MarauderSim=MarauderSim;
})(globalThis);

