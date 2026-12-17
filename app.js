/* ==========================================================================
   CDI · Plataforma v6 — refinamiento de jerarquía, consistencia y diferencia GO/MAX
   Navegación (sin cambios): Inicio · Mi Ruta · Sesiones · Herramientas ·
   Comunidad · Soporte — idéntica en GO y en MAX.
   Novedad v4: tres tipos de activo dentro de la ruta (contenido · herramienta ·
   formación premium), aceleradores MAX en Inicio, calendario y comunidad.
   Datos del estudiante: ninguno inventado. Sesiones y comunidad: demostración.
   ========================================================================== */

const P = {
  home:'M3 10.2 12 3l9 7.2V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  route:'M5 19h8a4 4 0 0 0 0-8H9a4 4 0 0 1 0-8h6|M5 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0|M17 3m0 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
  cal:'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z|M8 2v4|M16 2v4|M4 10h16',
  tools:'M14.5 5.5a3.5 3.5 0 0 0 4.6 4.6L21 12l-8 8-4-4 8-8z|M7 13 3.5 16.5a2.1 2.1 0 0 0 3 3L10 16',
  users:'M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19|M10 10.5m-3.2 0a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0-6.4 0|M20 19v-1.5a3.5 3.5 0 0 0-2.6-3.4|M15.5 7.6a3.2 3.2 0 0 1 0 5.8',
  help:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z|M9.5 9.4a2.6 2.6 0 1 1 3.4 2.5c-.6.2-.9.8-.9 1.4v.4|M12 17h.01',
  zap:'M13 3 5 14h6l-1 7 8-11h-6z',
  layers:'M12 3 3 7.5 12 12l9-4.5z|M3 12.5 12 17l9-4.5|M3 17 12 21.5 21 17',
  box:'M3 8.5 12 4l9 4.5v7L12 20l-9-4.5z|M3 8.5 12 13l9-4.5|M12 13v7',
  play:'M8 5.5v13l11-6.5z',
  right:'M9 5l7 7-7 7',
  left:'M15 5l-7 7 7 7',
  check:'M4 12.5 9.5 18 20 6',
  checkc:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z|M8.2 12.2l2.6 2.6 5-5.2',
  circle:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
  playc:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z|M10.2 9.2v5.6l4.8-2.8z',
  bot:'M6 9h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z|M12 5.5V9|M12 3.2m-1.3 0a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0|M9 13.5v1.5|M15 13.5v1.5',
  spark:'M12 3l1.9 5.4L19 10l-5.1 1.6L12 17l-1.9-5.4L5 10l5.1-1.6z',
  target:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z|M12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z|M12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  mega:'M4 10v4a1 1 0 0 0 1 1h3l6 4V5L8 9H5a1 1 0 0 0-1 1z|M18 9a4 4 0 0 1 0 6',
  award:'M12 14.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11z|M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5',
  truck:'M3 6h11v10H3z|M14 9h4l3 3v4h-7z|M7 18m-1.6 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0|M17.5 18m-1.6 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0',
  flame:'M12 21c3.3 0 6-2.5 6-5.7 0-3.9-3.2-5.6-3.2-9.3-2.1.8-3.3 2.5-3.3 4.3 0 .9-.7 1.2-1.2.6-.6-.8-.9-1.7-.9-2.6C7.4 9.4 6 11.8 6 15.3 6 18.5 8.7 21 12 21z',
  wrench:'M14.5 5.5a3.5 3.5 0 0 0 4.6 4.6L21 12l-8 8-4-4 8-8z|M7 13 3.5 16.5a2.1 2.1 0 0 0 3 3L10 16',
  x:'M6 6l12 12|M18 6L6 18',
  panel:'M4 5h16v14H4z|M10 5v14',
  info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z|M12 11v5|M12 7.8h.01',
  arrowur:'M7 17 17 7|M8 7h9v9'
};
const ic = (n,s=18) => P[n] ? `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n].split('|').map(d=>`<path d="${d}"/>`).join('')}</svg>` : '';

/* --------------------------------------------------------------------------
   MODELO
   Cada paso de la ruta tiene un tipo:
     k:'c' contenido · k:'t' herramienta · k:'p' formación premium
   -------------------------------------------------------------------------- */
const LEVELS = {
  blanco:{ n:'Blanco', verb:'Importa', color:'var(--dg-blanco)', plan:'go',
    short:'Producto, proveedor, costos y primera importación',
    obj:'Elegir un producto con criterio, encontrar proveedor, entender los costos reales y ejecutar tu primera importación.',
    mision:'Valida dos productos con el Termómetro del Importador.',
    misionNota:'El Termómetro puntúa cada idea antes de que comprometas capital.',
    steps:[
      { k:'c', n:'Mentalidad', t:'Mentalidad del importador', l:5 },
      { k:'c', n:'Producto', t:'Producto redondo y validación', l:9 },
      { k:'c', n:'Proveedor', t:'Búsqueda y negociación con proveedores', l:8 },
      { k:'c', n:'Costos', t:'Costos reales de tu importación', l:7 },
      { k:'c', n:'Logística', t:'Ruta logística y llegada de la mercancía', l:6 }
    ] },
  rojo:{ n:'Rojo', verb:'Vende', color:'var(--dg-rojo)', plan:'go',
    short:'Activos digitales, campañas, WhatsApp y entregas',
    obj:'Convertir la mercancía en ventas: activos digitales, campañas, WhatsApp, pedidos y entregas.',
    mision:'Publica tu primer activo digital de venta.',
    misionNota:'Una página lista para recibir tráfico antes de encender la primera campaña.',
    steps:[
      { k:'c', n:'Activos digitales', t:'Tus activos digitales de venta', l:6 },
      { k:'c', n:'Campañas', t:'Campañas que traen pedidos', l:8 },
      { k:'c', n:'WhatsApp', t:'Venta y cierre por WhatsApp', l:5 },
      { k:'c', n:'Pedidos', t:'Gestión de pedidos', l:6 },
      { k:'c', n:'Entregas', t:'Entregas y devoluciones', l:5 }
    ] },
  verde:{ n:'Verde', verb:'Escala', color:'var(--dg-verde)', plan:'max',
    short:'Automatización, IA aplicada, Fluxi y control operativo',
    etapa:'Aquí empieza la segunda etapa del negocio',
    etapaSub:'Pasas de ejecutar manualmente a construir sistemas para crecer.',
    obj:'Sostener el volumen sin romper la operación: automatización, IA aplicada, infraestructura de ventas y control operativo.',
    mision:'Conecta el Agente de Ventas a tu seguimiento de WhatsApp.',
    misionNota:'Toma tus conversaciones reales y devuelve guiones de seguimiento y cierre.',
    steps:[
      { k:'c', n:'Automatización', t:'Automatización de la operación', l:6 },
      { k:'c', n:'IA aplicada', t:'IA aplicada al negocio', l:7 },
      { k:'p', n:'Fluxi', t:'Fluxi completo', sub:'Infraestructura de e-commerce',
        desc:'Páginas de venta, embudos, pedidos y operación. La formación práctica para poner el producto a vender.',
        mods:9, prog:42, cover:'linear-gradient(140deg,#0B3143,#08151D)', coverT:'Fluxi', coverS:'Curso completo' },
      { k:'t', n:'Agente de Ventas', t:'Agente de Ventas', act:'Mejorar mi sistema comercial',
        desc:'Guiones, seguimiento, recuperación de prospectos y cierre.' },
      { k:'c', n:'Control operativo', t:'Control operativo de la operación', l:5 }
    ] },
  dorado:{ n:'Dorado', verb:'Construye empresa', color:'var(--dg-dorado)', plan:'max',
    short:'Oferta, marca, contenido y estructura de empresa',
    etapa:'Aquí construyes empresa',
    etapaSub:'Oferta, marca, contenido y estructura para dejar de operar solo como importador.',
    obj:'Pasar de operar a construir: oferta, marca, contenido, estrategia y estructura de empresa.',
    mision:'Define el posicionamiento de tu marca con el Agente de Marca.',
    misionNota:'Cliente ideal, concepto y lineamientos de comunicación en un solo documento.',
    steps:[
      { k:'c', n:'Oferta', t:'Oferta irresistible', l:6 },
      { k:'t', n:'Agente de Oferta', t:'Agente de Oferta', act:'Trabajar mi oferta',
        desc:'Promesa, beneficios, bonos, precio, garantía y objeciones.' },
      { k:'c', n:'Marca', t:'Marca y posicionamiento', l:7 },
      { k:'t', n:'Agente de Marca', t:'Agente de Marca', act:'Construir mi marca',
        desc:'Cliente ideal, concepto, diferenciación, mensaje y voz.' },
      { k:'p', n:'Marca & Contenido', t:'Marca & Contenido', by:'con Julián Otálora',
        desc:'Construye contenido que ayude a posicionar, comunicar y vender tu marca.',
        mods:14, prog:0, cover:'linear-gradient(140deg,#4A3510,#1A1208)', coverT:'Marca &\nContenido', coverS:'Julián Otálora' },
      { k:'c', n:'Estructura', t:'Estrategia y estructura empresarial', l:6 }
    ] }
};
const ORDER = ['blanco','rojo','verde','dorado'];

const STATE = {
  plan:'go', view:'home', drawer:false, resOpen:false, filter:'todas', day:15,
  progress:{ go:{ blanco:62, rojo:0, verde:0, dorado:0 }, max:{ blanco:100, rojo:100, verde:48, dorado:0 } }
};
const isMax = () => STATE.plan === 'max';
const pg = k => STATE.progress[STATE.plan][k];
const unlocked = k => isMax() || LEVELS[k].plan === 'go';
const currentLevel = () => (isMax() ? ORDER : ['blanco','rojo']).find(k => pg(k) < 100) || (isMax() ? 'dorado' : 'rojo');
function levelState(k){
  if(!unlocked(k)) return 'locked';
  if(pg(k) >= 100) return 'done';
  if(k === currentLevel()) return 'now';
  return 'next';
}
const ROW_LABEL = { done:'Completado', now:'En curso', next:'Siguiente', locked:'Disponible en MAX' };
const stepIndex = k => Math.min(LEVELS[k].steps.length - 1, Math.floor(pg(k) / 100 * LEVELS[k].steps.length));
const stepState = (k,i) => { const c = stepIndex(k); return pg(k) >= 100 ? 'done' : (i < c ? 'done' : (i === c ? 'now' : 'todo')); };

/* Sesiones — datos ficticios de demostración */
const SESSIONS = [
  { d:8,  lv:'blanco', t:'Costeo real de tu primera importación', coach:'Coach de Importación', h:'7:00 p.m.', past:true },
  { d:15, lv:'blanco', t:'Cómo validar un producto antes de importar', coach:'Coach de Importación', h:'7:00 p.m.' },
  { d:18, lv:'rojo',   t:'Cómo convertir inventario en ventas por WhatsApp', coach:'Coach E-commerce', h:'7:00 p.m.' },
  { d:22, lv:'blanco', t:'Negociación con proveedores en 1688', coach:'Agente de compras en China', h:'7:00 p.m.' },
  { d:24, lv:'verde',  t:'Automatización de seguimiento con IA', coach:'Coach IA', h:'7:00 p.m.' },
  { d:29, lv:'rojo',   t:'Campañas con presupuesto corto', coach:'Coach E-commerce', h:'6:30 p.m.' },
  { d:30, lv:'dorado', t:'Negociación por volumen e importación directa', coach:'Especialista de comercio exterior', h:'7:00 p.m.' }
];
const TODAY = 11;
const MONTH_GRID = [[0,1,2,3,4,5,6],[7,8,9,10,11,12,13],[14,15,16,17,18,19,20],[21,22,23,24,25,26,27],[28,29,30,0,0,0,0]];
const visibleSessions = () => SESSIONS.filter(s => unlocked(s.lv) && (STATE.filter === 'todas' || STATE.filter === s.lv));

/* Comunidad — contenido ficticio de demostración */
const WEEK = [
  { d:12, i:'box',   t:'Nueva llegada del consolidado CDI', x:'Las nuevas cargas ya están en bodega. Revisa las novedades logísticas de esta semana.' },
  { d:10, i:'flame', t:'Nuevo taller disponible', x:'Validación de producto antes de negociar con proveedores.' },
  { d:9,  i:'award', t:'Nuevo Dragón Rojo', x:'Un miembro completó su primera importación y avanza a la etapa de ventas.' },
  { d:8,  i:'wrench',t:'Nuevo recurso', x:'Actualizamos la calculadora de costos de importación.' }
];
const WINS = [
  { lv:'blanco', t:'Primera importación completada', w:'Miembro CDI' },
  { lv:'rojo',   t:'Dragón Rojo desbloqueado', w:'Miembro CDI' },
  { lv:'rojo',   t:'Primeras 10 entregas realizadas', w:'Miembro CDI' },
  { lv:'dorado', t:'Nueva marca creada', w:'Miembro CDI' }
];
const NEWS = [
  { i:'box',   t:'Nuevo recurso disponible en la caja de herramientas', k:'Recurso' },
  { i:'cal',   t:'Nueva sesión agregada al calendario de Dragón Rojo', k:'Sesión' },
  { i:'zap',   t:'Actualización de ImportTools', k:'Plataforma' },
  { i:'spark', t:'Nuevo beneficio de aliado para miembros CDI', k:'Beneficio' },
  { i:'mega',  t:'Nueva masterclass disponible', k:'Formación' }
];

const AGENTS = [
  { i:'target', n:'Agente de Oferta', d:'Construye una propuesta comercial más potente.' },
  { i:'spark',  n:'Agente de Marca',  d:'Define posicionamiento, mensaje y diferenciación.' },
  { i:'bot',    n:'Agente de Ventas', d:'Mejora seguimiento, objeciones y cierre.' }
];

/* --------------------------------------------------------------------------
   NAVEGACIÓN
   -------------------------------------------------------------------------- */
const NAV = [
  { v:'home', n:'Inicio', i:'home' },
  { v:'ruta', n:'Mi Ruta', i:'route' },
  { v:'sesiones', n:'Sesiones', i:'cal' },
  { v:'herramientas', n:'Herramientas', i:'tools' },
  { v:'comunidad', n:'Comunidad', i:'users' },
  { v:'soporte', n:'Soporte', i:'help' }
];
const TITLES = { home:'Inicio', ruta:'Mi Ruta', sesiones:'Sesiones', herramientas:'Herramientas', comunidad:'Comunidad', soporte:'Soporte' };

function sidebarHTML(){
  return `<aside class="sidebar">
    <div class="sb-head"><div class="logo"><span class="logo-mark"><i></i></span>
      <span><b>CÍRCULO</b><s>DE IMPORTADORES</s></span></div></div>
    <nav class="sb-nav">
      ${NAV.map(it=>`<button class="sb-item ${STATE.view===it.v?'on':''}" data-nav="${it.v}">${ic(it.i,18)}<span>${it.n}</span></button>`).join('')}
    </nav>
    <div class="sb-foot">
      <div class="eyebrow">Vista de prototipo</div>
      <div class="seg">
        <button data-plan="go" class="${!isMax()?'on':''}">CDI GO</button>
        <button data-plan="max" class="${isMax()?'on':''}">CDI MAX</button>
      </div>
    </div>
  </aside>`;
}
function topbarHTML(){
  return `<header class="topbar">
    <button class="mobile-menu" data-drawer>${ic('panel',18)}</button>
    <div class="who">
      <div class="nm"><b>Carlos Mejía</b>
        <span class="plan"><b>CDI ${isMax()?'MAX':'GO'}</b><i></i><span>${isMax()?'Ecosistema completo':'Importar + vender'}</span></span>
      </div>
      <span class="avatar">CM</span>
    </div>
  </header>`;
}
const demoTag = txt => `<div class="demo-tag">${ic('info',12)} ${txt}</div>`;

/* --------------------------------------------------------------------------
   INICIO
   -------------------------------------------------------------------------- */
function viewHome(){
  const k = currentLevel(), L = LEVELS[k], v = pg(k), i = stepIndex(k), s = L.steps[i];
  const up = visibleSessions().filter(x=>!x.past);
  const ses = up.find(x=>x.lv === k) || up[0], SL = LEVELS[ses.lv];

  const where = s.k === 'p'
    ? `<b>Módulo ${Math.max(1,Math.round(s.mods*(s.prog/100)))} de ${s.mods}</b><span class="sep"></span><span class="badge badge-max">Exclusivo MAX</span>`
    : (s.k === 't'
        ? `<b>Herramienta activa</b><span class="sep"></span><span class="badge badge-max">Equipo IA</span>`
        : `<b>Lección ${Math.max(1,Math.round((s.l||0)*0.55))} de ${s.l}</b>`);

  const accel = isMax() ? `
    <section class="eco">
      <div class="eco-head">
        <div>
          <div class="eyebrow">Desbloqueado en tu plan</div>
          <h2>Ecosistema MAX</h2>
          <p>Todo lo que desbloqueas para construir, automatizar y escalar.</p>
        </div>
        <span class="seal">${ic('spark',12)} 4 activos desbloqueados</span>
      </div>
      <div class="eco-grid">
        <div class="eco-cell">
          <span class="ico">${ic('layers',18)}</span>
          <h3>Fluxi completo</h3>
          <div class="sub">Infraestructura e-commerce</div>
          <p>Páginas, embudos, pedidos y automatización de tu operación de ventas.</p>
          <div class="foot"><button class="go" data-nav="herramientas">Abrir Fluxi ${ic('right',14)}</button></div>
        </div>
        <div class="eco-cell">
          <span class="ico">${ic('mega',18)}</span>
          <h3>Julián Otálora</h3>
          <div class="sub">Marca &amp; Contenido</div>
          <p>Formación especializada para posicionar, comunicar y vender mejor tu marca.</p>
          <div class="foot"><button class="go" data-goto="dorado">Ver formación ${ic('right',14)}</button></div>
        </div>
        <div class="eco-cell">
          <span class="ico">${ic('bot',18)}</span>
          <h3>Equipo IA CDI</h3>
          <div class="sub">Oferta · Marca · Ventas</div>
          <div class="eco-agents">
            ${AGENTS.map(a=>`<div class="eco-agent"><span class="chip-ia">${ic(a.i,15)}</span>
              <div><b>${a.n}</b><span>${a.d}</span></div></div>`).join('')}
          </div>
          <div class="foot"><button class="go" data-agents>Abrir Equipo IA ${ic('right',14)}</button></div>
        </div>
        <div class="eco-cell">
          <span class="ico">${ic('route',18)}</span>
          <h3>Verde + Dorado</h3>
          <div class="sub">Escala + construye empresa</div>
          <p>IA, automatización, marca y estructura para crecer sin romper la operación.</p>
          <div class="foot"><button class="go" data-nav="ruta">Ver ruta avanzada ${ic('right',14)}</button></div>
        </div>
      </div>
    </section>` : '';

  return `<div class="view">
    <section class="resume" style="--c:${L.color}">
      <div class="eyebrow">Continúa donde quedaste</div>
      <div class="lvl" style="margin-top:14px"><i></i><span>Dragón ${L.n}</span></div>
      <h2>${s.t || s.n}</h2>
      <div class="where">${where}<span class="sep"></span><span>Paso ${i+1} de ${L.steps.length} del nivel</span></div>
      <div class="prog"><div class="bar"><i style="width:${v}%"></i></div><b class="num">${v}%</b></div>
      <div class="cta">
        <button class="btn btn-primary" data-toast="Continuar — demostración">${ic('play',19)} Continuar</button>
        <button class="btn btn-quiet" data-nav="ruta">Ver mi ruta ${ic('right',14)}</button>
      </div>
    </section>

    ${accel}

    <section class="sec">
      <div class="mission">
        <div class="tx">
          <div class="eyebrow">Siguiente misión</div>
          <h4>${L.mision}</h4>
          <p>${L.misionNota}</p>
        </div>
      </div>
    </section>

    <section class="sec">
      <div class="sec-title row">Próxima sesión
        <button class="more" data-nav="sesiones">Ver calendario ${ic('right',12)}</button></div>
      <div class="sess">
        <div class="date"><b>${ses.d}</b><span>sep</span></div>
        <div class="tx">
          <div class="top">
            <span class="tag" style="color:${SL.color};border-color:${SL.color}44">Dragón ${SL.n}</span>
            <span class="tag tag-live"><i></i>En vivo</span>
          </div>
          <h4>${ses.t}</h4>
          <div class="meta">${ses.h} · ${ses.coach}</div>
        </div>
        <button class="btn btn-ghost" data-toast="Sesión agendada">Agendar</button>
      </div>
    </section>

    <section class="sec">
      <div class="sec-title">Acceso rápido</div>
      <div class="quick">
        <button class="qitem" data-nav="herramientas">${ic('tools',20)}<b>Herramientas</b><span>ImportTools, Fluxi y recursos para ejecutar.</span></button>
        <button class="qitem" data-nav="comunidad">${ic('users',20)}<b>Comunidad</b><span>Lo que está pasando dentro del Círculo.</span></button>
        <button class="qitem" data-nav="soporte">${ic('help',20)}<b>Soporte</b><span>Ayuda del programa y de la plataforma.</span></button>
      </div>
    </section>
  </div>`;
}

/* --------------------------------------------------------------------------
   MI RUTA — tres tipos de activo
   -------------------------------------------------------------------------- */
function stepHTML(lk, s, i, st){
  if(s.k === 'p'){
    return `<div class="premium">
      <span class="cover" style="background:${s.cover}">
        <span class="t">${(s.coverT||s.t).replace('\n','<br>')}</span>
        <span class="s">${s.coverS || s.by || ''}</span>
      </span>
      <div class="tx">
        <span class="badge">${ic('spark',11)} Formación incluida en MAX</span>
        <h4>${s.t}</h4>
        ${s.by ? `<div class="by">${s.by}</div>` : ''}
        <p>${s.desc}</p>
        <div class="pr"><div class="bar" style="--c:var(--gold)"><i style="width:${s.prog}%"></i></div>
          <span>${s.prog}% · ${s.mods} módulos</span></div>
      </div>
      <div class="side">
        <button class="btn btn-gold" data-toast="${s.t} — demostración">${s.prog > 0 ? 'Continuar' : 'Empezar'}</button>
        <span class="kind">Paso ${i+1}</span>
      </div>
    </div>`;
  }
  if(s.k === 't'){
    return `<div class="step is-tool ${st}">
      <span class="ix"><span class="chip-ia">${ic('bot',16)}</span></span>
      <span class="no">Paso ${i+1}</span>
      <span class="nm">${s.t}<span style="display:block;font-size:12.5px;color:var(--muted);font-weight:400;margin-top:2px">${s.desc}</span></span>
      <span class="kind">Herramienta</span>
      <button class="act" data-toast="${s.n} — asistente de demostración">${s.act} ${ic('right',13)}</button>
    </div>`;
  }
  return `<div class="step ${st}">
    <span class="ix">${ic(st==='done'?'checkc':(st==='now'?'playc':'circle'),19)}</span>
    <span class="no">Paso ${i+1}</span>
    <span class="nm">${s.n}</span>
    <span class="kind c">Contenido</span>
    <span class="lessons">${s.l} lecciones</span>
  </div>`;
}

function viewRuta(){
  const cur = currentLevel(), L = LEVELS[cur], v = pg(cur), ci = stepIndex(cur);

  const map = `<div class="map">${ORDER.map((k,i)=>{
    const l = LEVELS[k], st = levelState(k);
    const link = i ? `<span class="maplink ${st==='locked'?'off':''}"></span>` : '';
    return `${link}<button class="mapnode ${st==='locked'||st==='next'?'off':''} ${st==='now'?'now':''}"
      style="--c:${l.color}" data-goto="${k}">
      <span class="dot"></span>
      <span class="lb"><b>${l.n}</b><span>${ROW_LABEL[st]}</span></span></button>`;
  }).join('')}</div>`;

  const steps = L.steps.map((s,i)=> stepHTML(cur, s, i, stepState(cur,i))).join('');

  const others = ORDER.filter(k=>k!==cur).map(k=>{
    const l = LEVELS[k], st = levelState(k);
    const extra = l.steps.filter(s=>s.k!=='c').length;
    return `<button class="row ${st==='locked'||st==='next'?'off':''}" style="--c:${l.color}" data-goto="${k}">
      <span class="dot"></span><span class="nm">${l.n}</span>
      <span class="ob">${l.short}${extra ? ` · <b style="color:var(--gold);font-weight:600">${extra} activos premium</b>` : ''}</span>
      <span class="st">${ROW_LABEL[st]}</span></button>`;
  }).join('');

  const evo = !isMax() ? `
    <section class="evo">
      <div class="eyebrow">Tu siguiente evolución</div>
      <h3>Escalar + construir empresa</h3>
      <p>Cuando completes Blanco y Rojo, el camino continúa hacia Verde y Dorado.</p>
      <div class="items">
        <span>${ic('check',14)}Dragón Verde</span>
        <span>${ic('check',14)}Dragón Dorado</span>
        <span>${ic('check',14)}Fluxi completo</span>
        <span>${ic('check',14)}Julián Otálora</span>
        <span>${ic('check',14)}Equipo IA</span>
      </div>
      <button class="btn btn-gold" data-modal>Conocer MAX</button>
    </section>` : '';

  const cta = L.steps[ci].k === 'p' ? `Continuar con ${L.steps[ci].n}`
           : (L.steps[ci].k === 't' ? `Abrir ${L.steps[ci].n}` : `Continuar con ${L.steps[ci].n}`);

  return `<div class="view view-wide">
    <div class="page-head">
      <h1>Tu camino</h1>
      <p>Cuatro niveles, una secuencia. Los cursos, las herramientas y las formaciones viven dentro del nivel al que pertenecen.</p>
    </div>
    <section class="sec" style="border-top:none;padding-top:26px">${map}</section>

    <section class="level" style="--c:${L.color}">
      <div class="top">
        <div><h2>Dragón ${L.n}</h2><div class="verb">${L.verb}</div></div>
        <div class="pct"><b class="num">${v}%</b><div class="bar"><i style="width:${v}%"></i></div></div>
      </div>
      <p class="obj">${L.obj}</p>
      ${L.etapa ? `<div class="stage-note"><h5>${L.etapa}</h5><p>${L.etapaSub}</p></div>` : ''}
      ${mixHTML(cur)}
      <div class="steps" style="margin-top:22px">${steps}</div>
      <div class="cta"><button class="btn btn-primary" data-toast="Continuar — demostración">${ic('play',19)} ${cta}</button></div>
    </section>

    <section class="sec">
      <div class="sec-title">Los demás niveles</div>
      <div class="rows">${others}</div>
    </section>
    ${evo}
  </div>`;
}

/* --------------------------------------------------------------------------
   HERRAMIENTAS
   -------------------------------------------------------------------------- */
const RESOURCES = [
  { g:'Validar', items:['Termómetro del Importador','Lista de proveedores','Catálogo y tendencias'] },
  { g:'Calcular', items:['Calculadoras de importación','Calculadora aérea y marítima','Flujo de caja'] },
  { g:'Ejecutar', items:['GPS del Importador','Guía de primeros pasos','Plantillas de proveedores','Glosario'] }
];
function viewHerramientas(){
  const max = isMax();
  return `<div class="view">
    <div class="page-head">
      <h1>Herramientas</h1>
      <p>Todo lo que necesitas para ejecutar.</p>
    </div>

    <section class="tool" style="border-top:none;padding-top:30px">
      <span class="mark">${ic('zap',26)}</span>
      <div class="tx">
        <div class="kind">Importación</div>
        <h3>ImportTools</h3>
        <p>Tecnología para validar, calcular y acompañar tu importación.</p>
        <div class="feat"><span>Validación</span><span>Costos</span><span>Trazabilidad</span><span>Información de la operación</span></div>
      </div>
      <div class="side">
        <button class="btn btn-primary btn-md" data-toast="ImportTools — demostración">Abrir ImportTools</button>
        <span class="note">Incluido en tu plan · ${max?'9':'6'} meses</span>
      </div>
    </section>

    <section class="tool ${max?'is-max':''}">
      <span class="mark ${max?'gold':'blue'}">${ic('layers',26)}</span>
      <div class="tx">
        <div class="kindrow">
          <span class="kind" style="margin:0">Ventas</span>
          <span class="badge ${max?'badge-max':'badge-go'}">${max?'Exclusivo MAX':'Beneficio CDI'}</span>
        </div>
        <h3>${max?'Fluxi completo':'Fluxi'}</h3>
        ${max
          ? `<p>Infraestructura para poner el producto a vender, con la formación práctica completa dentro de CDI.</p>
             <div class="feat"><span>Curso completo</span><span>Formación práctica</span><span>Infraestructura e-commerce</span><span>Páginas y embudos</span><span>Automatización comercial</span></div>
             <div class="pr"><div class="bar" style="--c:var(--gold)"><i style="width:42%"></i></div><span>42% · 9 módulos</span></div>`
          : `<p>Infraestructura para poner el producto a vender.</p>
             <div class="feat"><span>Beneficio CDI</span><span>Introducción incluida</span><span>Condición especial para miembros</span></div>`}
      </div>
      <div class="side">
        ${max
          ? `<button class="btn btn-gold" data-toast="Fluxi — demostración">Continuar Fluxi</button>
             <span class="note">Curso completo incluido en CDI MAX</span>`
          : `<button class="btn btn-ghost" data-toast="Beneficio Fluxi — demostración">Ver beneficio Fluxi</button>
             <span class="note">Accede al beneficio especial CDI y conoce cómo Fluxi se integra a tu etapa de ventas.</span>`}
      </div>
    </section>

    <section class="tool">
      <span class="mark">${ic('box',26)}</span>
      <div class="tx">
        <div class="kind">Apoyo operativo</div>
        <h3>Recursos</h3>
        <p>Guías, calculadoras y plantillas para resolver cada paso del proceso.</p>
        ${STATE.resOpen ? `<div class="res-groups">${RESOURCES.map(r=>`
          <div class="res-col"><h5>${r.g}</h5><ul>
            ${r.items.map(x=>`<li><button data-toast="${x} — recurso de demostración">${ic('arrowur',14)}${x}</button></li>`).join('')}
          </ul></div>`).join('')}</div>` : ''}
      </div>
      <div class="side">
        <button class="btn btn-ghost" data-res>${STATE.resOpen?'Ocultar recursos':'Ver recursos'}</button>
        <span class="note">10 recursos · incluidos en GO y en MAX</span>
      </div>
    </section>
  </div>`;
}

/* --------------------------------------------------------------------------
   SESIONES — calendario + próximas
   -------------------------------------------------------------------------- */
function viewSesiones(){
  const list = visibleSessions();
  const levels = isMax() ? ORDER : ['blanco','rojo'];
  const filters = `<div class="filters">
    <button class="filter ${STATE.filter==='todas'?'on':''}" data-filter="todas" ${STATE.filter==='todas'?'style="color:var(--text)"':''}>Todas</button>
    ${levels.map(k=>`<button class="filter ${STATE.filter===k?'on':''}" data-filter="${k}" style="color:${STATE.filter===k?LEVELS[k].color:''}">
      <i style="color:${LEVELS[k].color}"></i>${LEVELS[k].n}</button>`).join('')}
  </div>`;

  const cal = `<div class="calendar">
    <div class="cal-head"><h3>Septiembre 2026</h3>
      <div class="nav"><button data-toast="Mes anterior — demostración">${ic('left',15)}</button>
        <button data-toast="Mes siguiente — demostración">${ic('right',15)}</button></div></div>
    <div class="cal-grid">
      ${['L','M','X','J','V','S','D'].map(d=>`<div class="cal-dow">${d}</div>`).join('')}
      ${MONTH_GRID.flat().map(d=>{
        if(!d) return `<div class="cal-day empty"></div>`;
        const on = list.filter(s=>s.d===d);
        return `<button class="cal-day ${on.length?'has':''} ${d===TODAY?'today':''} ${STATE.day===d?'sel':''} ${d<TODAY?'past':''}" data-day="${d}">
          <span>${d}</span>
          <span class="cal-dots">${on.map(s=>`<i style="--c:${LEVELS[s.lv].color}"></i>`).join('')}</span>
        </button>`;
      }).join('')}
    </div>
  </div>`;

  const dayList = list.filter(s=>s.d===STATE.day);
  const day = `<div class="day-panel">
    <div class="eyebrow">${STATE.day} de septiembre</div>
    ${dayList.length ? dayList.map(s=>sessRow(s,true)).join('') : '<p class="empty-day">No hay sesiones programadas este día.</p>'}
  </div>`;

  const next = list.filter(s=>!s.past);
  return `<div class="view view-wide">
    <div class="page-head">
      <h1>Sesiones</h1>
      <p>Cuándo tienes acompañamiento en vivo. Cada sesión pertenece a un nivel del Camino del Dragón.</p>
      ${demoTag('Calendario de demostración · no es la programación real de CDI')}
    </div>
    <section class="sec" style="border-top:none;padding-top:28px">
      ${filters}
      <div class="cal-layout">${cal}${day}</div>
    </section>
    <section class="sec">
      <div class="sec-title">Próximas sesiones</div>
      ${next.map((s,i)=>sessRow(s,false,i===0)).join('')}
    </section>
  </div>`;
}
function sessRow(s, compact, primary){
  const L = LEVELS[s.lv];
  return `<div class="sess-row ${s.past?'locked':''}">
    <div class="when"><b>${s.d}</b><span>sep</span></div>
    <div class="tx">
      <span class="tag" style="color:${L.color};border-color:${L.color}44">Dragón ${L.n}</span>
      <h4>${s.t}</h4>
      <div class="meta">${s.coach} · ${s.h}</div>
    </div>
    ${s.past
      ? `<span class="act kind" style="color:var(--dim)">Re-play</span>`
      : `<button class="btn ${primary?'btn-primary btn-md':'btn-ghost'} act" data-toast="Sesión agendada">Agendar</button>`}
  </div>`;
}

/* --------------------------------------------------------------------------
   COMUNIDAD
   -------------------------------------------------------------------------- */
function viewComunidad(){
  return `<div class="view">
    <div class="page-head">
      <h1>Comunidad CDI</h1>
      <p>Lo que está pasando dentro del Círculo.</p>
      ${demoTag('Contenido de demostración')}
    </div>

    <section class="sec" style="border-top:none;padding-top:28px">
      <div class="sec-title">Esta semana en CDI</div>
      <div class="feed">
        ${WEEK.map(w=>`<article class="feed-item">
          <div class="feed-date"><b>${w.d}</b><span>sep</span></div>
          <span class="feed-ic">${ic(w.i,18)}</span>
          <div class="feed-tx"><h4>${w.t}</h4><p>${w.x}</p></div>
        </article>`).join('')}
      </div>
    </section>

    <section class="sec">
      <div class="sec-title">Logros de la comunidad</div>
      <div class="wins">
        ${WINS.map(w=>`<div class="win" style="--c:${LEVELS[w.lv].color}">
          <span class="dot"></span>
          <div class="tx"><b>${w.t}</b><span>${w.w} · Dragón ${LEVELS[w.lv].n}</span></div>
        </div>`).join('')}
      </div>
    </section>

    <section class="sec">
      <div class="sec-title row">Novedades del ecosistema<span class="more" style="pointer-events:none">Actualizaciones del programa y de la plataforma</span></div>
      <div class="news">
        ${NEWS.map(n=>`<button class="news-row" data-toast="Novedad de demostración">
          ${ic(n.i,17)}<b>${n.t}</b><span class="k">${n.k}</span>${ic('right',15)}
        </button>`).join('')}
      </div>
    </section>
  </div>`;
}

/* Composición del nivel: cuántos activos de cada tipo contiene */
function mixHTML(k){
  const s = LEVELS[k].steps;
  const c = s.filter(x=>x.k==='c').length, t = s.filter(x=>x.k==='t').length, p = s.filter(x=>x.k==='p').length;
  const parts = [`<span class="m"><i></i>${c} contenido${c===1?'':'s'}</span>`];
  if(p) parts.push(`<span class="m gold"><i></i>${p} formación${p===1?'':'es'} premium</span>`);
  if(t) parts.push(`<span class="m gold"><i></i>${t} herramienta${t===1?'':'s'} IA</span>`);
  return `<div class="mix">${parts.join('<span class="dv"></span>')}</div>`;
}

/* --------------------------------------------------------------------------
   SOPORTE — cuatro canales, sin formularios
   -------------------------------------------------------------------------- */
const SUPPORT = [
  { i:'help', n:'Soporte CDI', for:'Para temas de',
    items:['Acceso al programa','Contenido','Sesiones','Comunidad','Experiencia CDI'],
    cta:'Contactar Soporte CDI', primary:true },
  { i:'zap', n:'Soporte ImportTools', for:'Para temas de', blue:true,
    items:['Acceso a ImportTools','Plataforma','Herramientas','Operación','Incidencias técnicas'],
    cta:'Contactar Soporte ImportTools' },
  { i:'users', n:'ImportTools Colombia', desc:'Canal operativo para usuarios en Colombia.', cta:'Abrir canal Colombia' },
  { i:'users', n:'ImportTools México', desc:'Canal operativo para usuarios en México.', cta:'Abrir canal México' }
];
function viewSoporte(){
  return `<div class="view">
    <div class="page-head">
      <h1>Soporte</h1>
      <p>¿Dónde necesitas ayuda?</p>
    </div>
    <section class="sec" style="border-top:none;padding-top:28px">
      <div class="sup">
        ${SUPPORT.map(s=>`<div class="sup-cell">
          <span class="ico ${s.blue?'b':''}">${ic(s.i,19)}</span>
          <h3>${s.n}</h3>
          ${s.items ? `<div class="for">${s.for}</div><ul>${s.items.map(x=>`<li>${x}</li>`).join('')}</ul>`
                    : `<p>${s.desc}</p>`}
          <div class="foot"><button class="btn ${s.primary?'btn-primary btn-md':'btn-ghost'}"
            data-toast="${s.n} — canal de demostración">${s.cta}</button></div>
        </div>`).join('')}
      </div>
    </section>
  </div>`;
}

/* --------------------------------------------------------------------------
   Pendiente
   -------------------------------------------------------------------------- */
function viewSoon(){
  return `<div class="view"><div class="soon">
    <div class="eyebrow">Soporte</div>
    <h2>¿Dónde pido ayuda?</h2>
    <p>Esta pantalla se diseña en la siguiente entrega. En esta versión están listas Inicio, Mi Ruta, Sesiones, Herramientas y Comunidad, en GO y en MAX.</p>
    <button class="btn btn-ghost" data-nav="home">Volver a Inicio</button>
  </div></div>`;
}

/* --------------------------------------------------------------------------
   Modales
   -------------------------------------------------------------------------- */
function modalHTML(){
  return `<div class="ovl" id="ovl"><div class="modal" role="dialog" aria-modal="true" aria-label="Conocer CDI MAX">
    <div class="modal-in">
      <button class="modal-x" data-close>${ic('x',16)}</button>
      <div class="eyebrow">Tu siguiente evolución</div>
      <h2>CDI MAX</h2>
      <p>La misma plataforma, dos niveles más de camino. Verde y Dorado agregan escalamiento, marca y los activos que trabajan sobre tu operación.</p>
      <ul class="m-list">
        <li>${ic('check',15)}<span>Dragón Verde — escala</span></li>
        <li>${ic('check',15)}<span>Dragón Dorado — construye empresa</span></li>
        <li>${ic('check',15)}<span>Fluxi completo</span></li>
        <li>${ic('check',15)}<span>Marca &amp; Contenido con Julián Otálora</span></li>
        <li>${ic('check',15)}<span>Equipo IA: oferta, marca y ventas</span></li>
      </ul>
      <div class="modal-foot">
        <button class="btn btn-gold" data-toast="Abre la conversación con tu asesor">Hablar con mi asesor</button>
        <button class="btn btn-quiet" data-demo="max">Ver como MAX ${ic('right',14)}</button>
        <span class="note">Prototipo</span>
      </div>
    </div>
  </div></div>`;
}
function agentsHTML(){
  return `<div class="ovl" id="ovl-ia"><div class="modal" role="dialog" aria-modal="true" aria-label="Equipo IA CDI">
    <div class="modal-in">
      <button class="modal-x" data-close-ia>${ic('x',16)}</button>
      <div class="eyebrow">Incluido en CDI MAX</div>
      <h2>Equipo IA CDI</h2>
      <p>Tres asistentes que trabajan sobre tu negocio real. Viven dentro de Dragón Verde y Dragón Dorado, y se abren desde aquí cuando los necesitas.</p>
      <div class="agents">
        ${AGENTS.map(a=>`<div class="agent">
          <span class="chip-ia">${ic(a.i,18)}</span>
          <div class="tx"><b>${a.n}</b><span>${a.d}</span></div>
          <button class="btn btn-ghost" data-toast="${a.n} — asistente de demostración">Abrir</button>
        </div>`).join('')}
      </div>
      <div class="modal-foot">
        <button class="btn btn-quiet" data-close-ia data-nav="ruta">Ver dentro de mi ruta ${ic('right',14)}</button>
        <span class="note">Prototipo</span>
      </div>
    </div>
  </div></div>`;
}

/* --------------------------------------------------------------------------
   Render y eventos
   -------------------------------------------------------------------------- */
const VIEWS = { home:viewHome, ruta:viewRuta, herramientas:viewHerramientas, sesiones:viewSesiones, comunidad:viewComunidad, soporte:viewSoporte };
function render(){
  document.body.dataset.plan = STATE.plan;
  document.body.classList.toggle('drawer', STATE.drawer);
  const fn = VIEWS[STATE.view] || viewSoon;
  document.getElementById('app').innerHTML =
    `<div class="app">${sidebarHTML()}<div class="main"><div class="ember"></div>${topbarHTML()}${fn()}</div></div>`;
}
function go(v){ STATE.view = v; STATE.drawer = false; window.scrollTo({top:0}); render(); }
function setPlan(p){
  if(STATE.plan === p) return;
  STATE.plan = p;
  if(!isMax() && (STATE.filter === 'verde' || STATE.filter === 'dorado')) STATE.filter = 'todas';
  render();
  toast(p==='max' ? 'Viendo la plataforma como CDI MAX' : 'Viendo la plataforma como CDI GO');
}
const show = id => { document.getElementById(id).classList.add('open'); document.body.style.overflow='hidden'; };
const hide = id => { document.getElementById(id).classList.remove('open'); document.body.style.overflow=''; };
let tt;
function toast(m){
  const t = document.getElementById('toast');
  t.innerHTML = `${ic('info',15)}<span>${m}</span>`;
  t.classList.add('show'); clearTimeout(tt); tt = setTimeout(()=>t.classList.remove('show'), 2400);
}

document.addEventListener('click', e => {
  const h = s => e.target.closest(s);
  const plan = h('.seg [data-plan]');
  if(plan){ setPlan(plan.dataset.plan); return; }
  const demo = h('[data-demo]');
  if(demo){ hide('ovl'); setPlan(demo.dataset.demo); return; }
  if(h('[data-close-ia]')){ hide('ovl-ia'); const n = h('[data-nav]'); if(n) go(n.dataset.nav); return; }
  if(h('[data-close]') || e.target.id === 'ovl'){ hide('ovl'); return; }
  if(e.target.id === 'ovl-ia'){ hide('ovl-ia'); return; }
  if(h('[data-agents]')){ show('ovl-ia'); return; }
  if(h('[data-modal]')){ show('ovl'); return; }
  if(h('[data-drawer]')){ STATE.drawer = !STATE.drawer; render(); return; }
  if(h('[data-res]')){ STATE.resOpen = !STATE.resOpen; render(); return; }
  const f = h('[data-filter]');
  if(f){ STATE.filter = f.dataset.filter; render(); return; }
  const dy = h('[data-day]');
  if(dy){ STATE.day = +dy.dataset.day; render(); return; }
  const gt = h('[data-goto]');
  if(gt){
    const k = gt.dataset.goto;
    if(!unlocked(k)){ show('ovl'); return; }
    if(STATE.view !== 'ruta') go('ruta');
    else toast(`Dragón ${LEVELS[k].n} · ${ROW_LABEL[levelState(k)]}`);
    return;
  }
  const nav = h('[data-nav]');
  if(nav){ go(nav.dataset.nav); return; }
  const ts = h('[data-toast]');
  if(ts){ toast(ts.dataset.toast); return; }
  if(document.body.classList.contains('drawer') && !h('.sidebar')){ STATE.drawer = false; render(); }
});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape'){ hide('ovl'); hide('ovl-ia'); }
  if(e.key === 'g' && document.activeElement === document.body) setPlan(isMax() ? 'go' : 'max');
});

document.body.insertAdjacentHTML('beforeend', modalHTML());
document.body.insertAdjacentHTML('beforeend', agentsHTML());
document.body.insertAdjacentHTML('beforeend', '<div class="toast" id="toast"></div>');
render();
