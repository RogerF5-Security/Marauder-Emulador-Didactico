/* ============================================================================
 * gi.js — Integra en index.html dos vistas sobre el contenido ya validado:
 *   #gi-nav   : navegador tipo dispositivo (al entrar en una función la EXPLICA,
 *               no la ejecuta)
 *   #gi-guide : guía en tabla con buscador, categorías y filtros por riesgo
 * Sin estilos en línea ni handlers inline (CSP: script-src 'self'; style-src 'self').
 * Depende de window.GUIA (guia_marauder_data.js) y window.MARAUDER_MENU
 * (simulador_marauder_menu.js).
 * ========================================================================== */
(function(){
  "use strict";
  function boot(){
    var G=window.GUIA, MENU=window.MARAUDER_MENU;
    var tabs=document.querySelectorAll('.gi-tab');
    if(!tabs.length) return;

    // ---- tab controller ----
    var PANELS={lab:document.getElementById('tab-lab'),nav:document.getElementById('gi-nav'),guide:document.getElementById('gi-guide')};
    var built={nav:false,guide:false};
    function show(which){
      Object.keys(PANELS).forEach(function(k){if(PANELS[k])PANELS[k].classList.toggle('gi-hidden',k!==which);});
      [].forEach.call(tabs,function(t){t.classList.toggle('active',t.dataset.tab===which);});
      if(which==='nav'&&!built.nav){buildNav();built.nav=true;}
      if(which==='guide'&&!built.guide){buildGuide();built.guide=true;}
      if(which!=='lab'){var top=PANELS[which];if(top)top.scrollIntoView({block:'start',behavior:'smooth'});}
    }
    [].forEach.call(tabs,function(t){t.addEventListener('click',function(){show(t.dataset.tab);});});

    if(!G||!MENU){
      if(PANELS.nav)PANELS.nav.innerHTML='<p>Faltan los datos (guia_marauder_data.js / simulador_marauder_menu.js).</p>';
      return;
    }
    var BYID={}; G.herramientas.forEach(function(h){BYID[h.id]=h;});

    var RISK={
      "info":{t:"Consulta"},"config":{t:"Configuración"},"pasivo":{t:"Pasivo"},
      "captura":{t:"Captura"},"activo":{t:"Activo"},"activo-alto":{t:"Activo disruptivo"}
    };
    function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
    function cx(name){return 'gi-c-'+(name||'white');}

    /* ====================== NAV (dispositivo) ====================== */
    function buildNav(){
      var d=G.meta, root=PANELS.nav;
      root.innerHTML=
        '<span class="eduflag">MODO EDUCATIVO · no ejecuta ataques</span>'+
        '<div class="stage">'+
          '<section class="device">'+
            '<div class="devtop"><span><span class="dot"></span>MARAUDER v6.1</span><span>SIM</span></div>'+
            '<div class="screen">'+
              '<div class="status"><span>ESP32 Marauder</span><span class="r"><span>SD✓</span><span>GPS</span><span>100%</span></span></div>'+
              '<div class="mtitle" id="gi-mtitle">Main Menu</div>'+
              '<div class="rows" id="gi-rows"></div>'+
              '<div class="hint" id="gi-hint">▲▼ mover · OK entrar · BACK volver</div>'+
            '</div>'+
            '<div class="pad">'+
              '<div class="dpad"><span class="gap"></span><button id="gi-up">▲</button><span class="gap"></span>'+
              '<span class="gap"></span><button class="mid" id="gi-ok">OK</button><span class="gap"></span>'+
              '<span class="gap"></span><button id="gi-down">▼</button><span class="gap"></span></div>'+
              '<div class="sidekeys"><button class="key back" id="gi-back">◀ BACK</button><button class="key" id="gi-home">⌂ HOME</button></div>'+
            '</div>'+
            '<div class="brandtft">EDUCATIONAL TWIN · NO RF · NO SD · NO NET</div>'+
          '</section>'+
          '<section class="gi-panel"><div class="crumb" id="gi-crumb"></div><div id="gi-content"></div></section>'+
        '</div>';

      var stack=[{node:MENU,index:0}];
      var rowsEl=root.querySelector('#gi-rows'), titleEl=root.querySelector('#gi-mtitle'),
          hintEl=root.querySelector('#gi-hint'), crumbEl=root.querySelector('#gi-crumb'),
          contentEl=root.querySelector('#gi-content');
      function cur(){return stack[stack.length-1];}
      function eduOpen(){return !!root.querySelector('.eduscreen');}

      function renderMenu(){
        var fr=cur(), node=fr.node, kids=node.children||[], atRoot=(stack.length===1);
        titleEl.textContent=node.label;
        hintEl.textContent='▲▼ mover · OK entrar · BACK volver';
        removeEdu();
        var list=[]; if(!atRoot)list.push({back:true,label:'Back'});
        kids.forEach(function(k){list.push(k);}); fr._list=list;
        rowsEl.innerHTML='';
        list.forEach(function(item,i){
          var r=document.createElement('div');
          r.className='row '+(item.back?'back ':'')+(item.back?'':cx(item.c))+(i===fr.index?' sel':'');
          var isLeaf=!item.back&&!item.children;
          r.innerHTML='<span class="car"></span><span class="lab">'+esc(item.label)+'</span>'+
            (item.children?'<span class="arw">›</span>':(isLeaf?'<span class="arw">ⓘ</span>':(item.back?'<span class="arw">◀</span>':'')));
          r.addEventListener('click',function(){fr.index=i;select();});
          rowsEl.appendChild(r);
        });
        var s=rowsEl.querySelector('.row.sel'); if(s)s.scrollIntoView({block:'nearest'});
        renderCrumb(null);
        if(atRoot)renderIntro(); else renderSubmenu(node);
      }
      function move(delta){
        var fr=cur(), n=fr._list.length; if(!n)return;
        fr.index=(fr.index+delta+n)%n;
        [].forEach.call(rowsEl.querySelectorAll('.row'),function(r,i){r.classList.toggle('sel',i===fr.index);});
        var s=rowsEl.querySelector('.row.sel'); if(s)s.scrollIntoView({block:'nearest'});
      }
      function select(){
        var fr=cur(), item=fr._list[fr.index];
        [].forEach.call(rowsEl.querySelectorAll('.row'),function(r,i){r.classList.toggle('sel',i===fr.index);});
        if(!item)return;
        if(item.back){goBack();return;}
        if(item.children){stack.push({node:item,index:0});renderMenu();return;}
        showEdu(item);
      }
      function goBack(){
        if(eduOpen()){removeEdu();var fr=cur();if(stack.length===1)renderIntro();else renderSubmenu(fr.node);renderCrumb(null);return;}
        if(stack.length>1){stack.pop();renderMenu();}
      }
      function goHome(){stack=[{node:MENU,index:0}];renderMenu();}

      function renderCrumb(leaf){
        var parts=stack.map(function(fr,idx){return '<span class="cz" data-d="'+idx+'">'+esc(fr.node.label)+'</span>';});
        var html=parts.join(' <span class="sep">›</span> ');
        if(leaf)html+=' <span class="sep">›</span> <b>'+esc(leaf)+'</b>';
        crumbEl.innerHTML=html;
        [].forEach.call(crumbEl.querySelectorAll('.cz'),function(sp){sp.addEventListener('click',function(){stack=stack.slice(0,(+sp.dataset.d)+1);renderMenu();});});
      }
      function removeEdu(){var e=root.querySelector('.eduscreen');if(e)e.remove();}
      function firstSentence(s){var m=String(s).match(/^[^.]*\./);return m?m[0]:s;}

      function showEdu(item){
        var h=BYID[item.t]; removeEdu();
        var scr=root.querySelector('.screen'), ov=document.createElement('div'); ov.className='eduscreen';
        var short=h?firstSentence(h.hace):'Función del firmware.';
        ov.innerHTML='<div class="ehead"><span>ⓘ '+esc(item.label)+'</span><span>EDU</span></div>'+
          '<div class="ebody"><div class="ewarn">No se ejecuta. Esto explica qué haría en el equipo real.</div>'+
          '<div>'+esc(short)+'</div>'+(h&&h.cmd?'<div class="ecmd">'+esc(h.cmd)+'</div>':'')+
          '<div class="emore">▼ detalle completo en el panel →</div></div>';
        scr.appendChild(ov);
        hintEl.textContent='BACK cierra la ficha';
        renderCrumb(item.label); renderEduPanel(item,h);
      }
      function block(cls,ic,lbl,body,mono){
        return '<div class="block '+cls+'"><div class="bl"><span class="i">'+ic+'</span>'+esc(lbl)+'</div><div class="bd'+(mono?' mono':'')+'">'+esc(body)+'</div></div>';
      }
      function renderEduPanel(item,h){
        if(!h){contentEl.innerHTML='<div class="pcard">Sin ficha para "'+esc(item.label)+'".</div>';return;}
        var rk=RISK[h.riesgo]||RISK.info;
        contentEl.innerHTML='<div class="pcard">'+
          '<div class="ehdr"><span class="rb gi-rk-'+h.riesgo+'"></span><h2>'+esc(item.label)+'</h2>'+
          '<span class="badge riesgo gi-badge-'+h.riesgo+'">'+esc(rk.t)+'</span></div>'+
          '<div class="pathline">'+esc(h.path)+'</div>'+
          (h.cmd?'<div class="cmdbig">$ '+esc(h.cmd)+'</div>':'')+
          '<div class="eban"><span><b>Modo educativo.</b> Al pulsar OK en el equipo real, esta función se ejecutaría. Aquí solo se describe.</span></div>'+
          block('b-hace','▸','Qué hace',h.hace)+
          block('b-aud','◎','Uso en auditoría',h.audit)+
          block('b-mit','✓','Mitigación / defensa',h.mitig)+
          (h.artifact?block('b-art','▤','Artefacto en SD',h.artifact,true):'')+
          block('b-req','⚙','Requisitos',h.req||'Ninguno.',true)+
          '<div class="tagrow">'+(h.tags||[]).map(function(t){return '<span class="tag">'+esc(t)+'</span>';}).join('')+'</div>'+
        '</div>';
      }
      function renderSubmenu(node){
        var kids=node.children||[];
        contentEl.innerHTML='<div class="pcard"><div class="ehdr"><h2>'+esc(node.label)+'</h2><span class="badge">'+kids.length+' opciones</span></div>'+
          '<p class="submenu-hdr">Submenú del firmware. Elige una opción en la pantalla o aquí abajo: se abrirá su ficha educativa, sin ejecutar nada.</p>'+
          '<div class="sublist" id="gi-sublist"></div></div>';
        var sl=contentEl.querySelector('#gi-sublist');
        kids.forEach(function(k){
          var it=document.createElement('div'); it.className='subitem '+(k.children?'':cx(k.c));
          it.innerHTML='<span class="d"></span><span class="nm">'+esc(k.label)+'</span><span class="ar">'+(k.children?'›':'ⓘ')+'</span>';
          it.addEventListener('click',function(){
            var idx=(cur()._list||[]).indexOf(k); if(idx>=0)cur().index=idx;
            if(k.children){stack.push({node:k,index:0});renderMenu();}else showEdu(k);
          });
          sl.appendChild(it);
        });
      }
      function renderIntro(){
        var d=G.meta;
        contentEl.innerHTML='<div class="pcard intro"><h2>Navega el firmware como en el equipo</h2>'+
          '<p>Réplica educativa del menú del <b>'+esc(d.firmware)+'</b> ('+esc(d.hardware)+'). Recorre los menús igual que en la pantalla táctil del Marauder. Al entrar en cualquier función <b>no se lanza el ataque ni se toca ninguna radio</b>: se abre su ficha con qué hace, para qué sirve en auditoría y cómo mitigarlo.</p>'+
          '<ul><li>Toca una fila, o usa <kbd>▲</kbd> <kbd>▼</kbd> y <kbd>OK</kbd> / <kbd>Enter</kbd>.</li>'+
          '<li><kbd>BACK</kbd> / <kbd>Esc</kbd> vuelve atrás · <kbd>HOME</kbd> al menú principal.</li>'+
          '<li>Los colores de las filas replican los del firmware real.</li></ul>'+
          '<p class="submenu-hdr">Fuente del árbol de menús: '+esc(d.fuente)+'.</p></div>';
      }

      root.querySelector('#gi-up').addEventListener('click',function(){if(!eduOpen())move(-1);});
      root.querySelector('#gi-down').addEventListener('click',function(){if(!eduOpen())move(1);});
      root.querySelector('#gi-ok').addEventListener('click',function(){if(!eduOpen())select();});
      root.querySelector('#gi-back').addEventListener('click',goBack);
      root.querySelector('#gi-home').addEventListener('click',goHome);
      document.addEventListener('keydown',function(e){
        if(PANELS.nav.classList.contains('gi-hidden'))return;
        var tag=(e.target.tagName||'').toLowerCase(); if(tag==='input'||tag==='textarea')return;
        if(e.key==='ArrowUp'){e.preventDefault();if(!eduOpen())move(-1);}
        else if(e.key==='ArrowDown'){e.preventDefault();if(!eduOpen())move(1);}
        else if(e.key==='Enter'||e.key==='ArrowRight'){e.preventDefault();if(!eduOpen())select();}
        else if(e.key==='Escape'||e.key==='Backspace'||e.key==='ArrowLeft'){e.preventDefault();goBack();}
        else if(e.key==='Home'){e.preventDefault();goHome();}
      });
      renderMenu();
    }

    /* ====================== GUIDE (tabla) ====================== */
    function buildGuide(){
      var root=PANELS.guide, st={cat:"all",q:"",tags:{}};
      root.innerHTML='<div class="wrap"><aside class="side">'+
          '<div class="search"><span class="mg">⌕</span><input id="gi-q" type="search" placeholder="Buscar función, comando…" autocomplete="off"></div>'+
          '<div class="navlbl">Categorías</div><div id="gi-cats"></div></aside>'+
        '<section class="gi-main"><div class="phead"><h2 id="gi-pt">Todas las herramientas</h2><p id="gi-pd"></p></div>'+
          '<div class="legend" id="gi-legend"></div><div class="count" id="gi-count"></div><div class="grid" id="gi-grid"></div>'+
          '<div class="disc"><b>Uso responsable.</b> Todo el contenido es para pruebas autorizadas dentro de alcance. Observar una red o capturar un handshake no equivale a comprometerla; un puerto abierto no es una vulnerabilidad confirmada.</div>'+
        '</section></div>';
      var catsEl=root.querySelector('#gi-cats'), legend=root.querySelector('#gi-legend'),
          grid=root.querySelector('#gi-grid'), countEl=root.querySelector('#gi-count'),
          qEl=root.querySelector('#gi-q');
      var INTRO_DESC="Manual de referencia de cada función del firmware: qué hace, su uso en auditoría y su mitigación. Toca una tarjeta para desplegar el detalle.";
      root.querySelector('#gi-pd').textContent=INTRO_DESC;

      function catCount(id){return G.herramientas.filter(function(h){return id==="all"||h.cat===id;}).length;}
      function mkCat(c){
        var b=document.createElement('button'); b.className='cat'+(c.id===st.cat?' on':''); b.dataset.cat=c.id;
        b.innerHTML='<span class="ic">'+esc(c.icon||'•')+'</span><span class="n">'+esc(c.nombre)+'</span><span class="c">'+catCount(c.id)+'</span>';
        b.addEventListener('click',function(){setCat(c.id);});
        return b;
      }
      catsEl.appendChild(mkCat({id:"all",nombre:"Todas",icon:"✳"}));
      G.categorias.forEach(function(c){catsEl.appendChild(mkCat(c));});
      function setCat(id){
        st.cat=id;
        [].forEach.call(catsEl.children,function(b){b.classList.toggle('on',b.dataset.cat===id);});
        var meta=id==="all"?{nombre:"Todas las herramientas",desc:INTRO_DESC}:G.categorias.filter(function(c){return c.id===id;})[0];
        root.querySelector('#gi-pt').textContent=meta.nombre; root.querySelector('#gi-pd').textContent=meta.desc;
        render();
      }
      Object.keys(RISK).forEach(function(k){
        var chip=document.createElement('span'); chip.className='chip'; chip.dataset.risk=k;
        chip.innerHTML='<span class="dot gi-rk-'+k+'"></span>'+esc(RISK[k].t);
        chip.addEventListener('click',function(){st.tags[k]=!st.tags[k];chip.classList.toggle('on');render();});
        legend.appendChild(chip);
      });
      qEl.addEventListener('input',function(){st.q=qEl.value.trim().toLowerCase();render();});

      function activeRisks(){return Object.keys(st.tags).filter(function(k){return st.tags[k];});}
      function match(h){
        if(st.cat!=="all"&&h.cat!==st.cat)return false;
        var ar=activeRisks(); if(ar.length&&ar.indexOf(h.riesgo)<0)return false;
        if(st.q){var hay=(h.nombre+' '+h.path+' '+h.cmd+' '+h.hace+' '+h.audit+' '+(h.tags||[]).join(' ')).toLowerCase();if(hay.indexOf(st.q)<0)return false;}
        return true;
      }
      function hl(s){s=esc(s);if(!st.q)return s;try{var re=new RegExp('('+st.q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig');return s.replace(re,'<mark>$1</mark>');}catch(e){return s;}}
      function sec(cls,lbl,body,mono){return '<div class="sec"><div class="lbl '+cls+'">'+esc(lbl)+'</div><div class="bd'+(mono?' mono':'')+'">'+hl(body)+'</div></div>';}
      function card(h){
        var el=document.createElement('article'); el.className='card';
        var top=document.createElement('div'); top.className='top';
        top.innerHTML='<div class="ttl"><h3>'+hl(h.nombre)+'</h3><span class="rb gi-rk-'+h.riesgo+'"></span></div>'+
          '<div class="path">'+hl(h.path)+'</div><div class="cmd">'+hl(h.cmd)+'</div>'+
          '<div class="tagline">'+(h.tags||[]).map(function(t){return '<span class="tag">'+esc(t)+'</span>';}).join('')+'</div>'+
          '<p class="hace">'+hl(h.hace)+'</p>';
        var more=document.createElement('div'); more.className='more';
        more.innerHTML=sec('aud','Uso en auditoría',h.audit)+sec('mit','Mitigación / defensa',h.mitig)+
          (h.artifact?sec('art','Artefacto en SD',h.artifact,true):'')+sec('req','Requisitos',h.req||'Ninguno.',true);
        var exp=document.createElement('div'); exp.className='exp'; exp.textContent='▾ detalle';
        top.addEventListener('click',function(){var o=el.classList.toggle('open');exp.textContent=(o?'▴ ocultar':'▾ detalle');});
        el.appendChild(top);el.appendChild(more);el.appendChild(exp);
        return el;
      }
      function render(){
        var list=G.herramientas.filter(match);
        countEl.textContent=list.length+(list.length===1?' función':' funciones')+(st.q?' · "'+st.q+'"':'');
        grid.innerHTML='';
        if(!list.length){grid.innerHTML='<div class="empty">Sin coincidencias. Prueba otra palabra o quita filtros.</div>';return;}
        list.forEach(function(h){grid.appendChild(card(h));});
      }
      render();
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);
  else boot();
})();
