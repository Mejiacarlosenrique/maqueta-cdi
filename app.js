/* ==========================================================================
   CDI · Plataforma v7 — rediseño UX/UI
   Navegación: Inicio · Mis cursos · Clases en vivo · Recursos · Comunidad · Soporte
   Recorrido principal: Inicio → Continuar → Lección (video, completar, siguiente).
   Cada pantalla tiene su dirección (#/...), así el botón Atrás del navegador funciona.
   Datos del estudiante: ninguno inventado. Sesiones, comunidad y videos: demostración.
   ========================================================================== */

const P = {
  home:'M3 10.2 12 3l9 7.2V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  route:'M5 19h8a4 4 0 0 0 0-8H9a4 4 0 0 1 0-8h6|M5 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0|M17 3m0 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
  book:'M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z|M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3',
  cal:'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z|M8 2v4|M16 2v4|M4 10h16',
  tools:'M14.5 5.5a3.5 3.5 0 0 0 4.6 4.6L21 12l-8 8-4-4 8-8z|M7 13 3.5 16.5a2.1 2.1 0 0 0 3 3L10 16',
  grid:'M4 4h7v7H4z|M13 4h7v7h-7z|M4 13h7v7H4z|M13 13h7v7h-7z',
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
  info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z|M12 11v5|M12 7.8h.01',
  arrowur:'M7 17 17 7|M8 7h9v9',
  lock:'M6 11h12v9H6z|M8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  chat:'M4 5h16v11H9.5L5 20v-4H4z',
  calc:'M6 3h12v18H6z|M9 7h6|M9 11.5h.01|M12 11.5h.01|M15 11.5h.01|M9 15h.01|M12 15h.01|M15 15h.01|M9 18h.01|M12 18h.01|M15 18h.01',
  file:'M7 3h7l5 5v13H7z|M14 3v5h5|M10 13h6|M10 17h4',
  globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z|M3 12h18|M12 3c2.5 2.6 3.6 5.6 3.6 9s-1.1 6.4-3.6 9c-2.5-2.6-3.6-5.6-3.6-9S9.5 5.6 12 3z',
  chart:'M4 20h16|M6 16l4-4.5 3 3L19 8',
  building:'M4 21V8l8-5 8 5v13|M9.5 21v-5h5v5|M9 10.5h.01|M15 10.5h.01|M12 10.5h.01'
};
const ic = (n,s=18) => P[n] ? `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n].split('|').map(d=>`<path d="${d}"/>`).join('')}</svg>` : '';

/* --------------------------------------------------------------------------
   MODELO
   Cada paso de la ruta tiene un tipo:
     k:'c' curso de contenido (lecciones) · k:'p' formación premium (módulos) · k:'t' herramienta IA
   -------------------------------------------------------------------------- */
const LEVELS = {
  blanco:{ num:1, n:'Blanco', verb:'Importa', color:'var(--dg-blanco)', plan:'go',
    short:'Producto, proveedor, costos y primera importación',
    obj:'Elegir un producto con criterio, encontrar proveedor, entender los costos reales y ejecutar tu primera importación.',
    mision:'Valida dos productos con el Termómetro del Importador.',
    misionNota:'El Termómetro puntúa cada idea antes de que comprometas capital.',
    steps:[
      { k:'c', i:'target', n:'Mentalidad', t:'Mentalidad del importador', l:5,
        d:'Cómo piensa y decide un importador antes de invertir.', res:['Guía de primeros pasos','GPS del Importador'] },
      { k:'c', i:'box', n:'Producto', t:'Producto redondo y validación', l:9,
        d:'Elige un producto con criterio y valídalo antes de comprar.', res:['Termómetro del Importador','Catálogo y tendencias'] },
      { k:'c', i:'users', n:'Proveedor', t:'Búsqueda y negociación con proveedores', l:8,
        d:'Encuentra proveedores confiables y negocia mejores condiciones.', res:['Lista de proveedores','Plantillas de proveedores'] },
      { k:'c', i:'calc', n:'Costos', t:'Costos reales de tu importación', l:7,
        d:'Calcula cuánto te cuesta de verdad traer tu mercancía.', res:['Calculadoras de importación','Calculadora aérea y marítima'] },
      { k:'c', i:'truck', n:'Logística', t:'Ruta logística y llegada de la mercancía', l:6,
        d:'Cómo viaja tu mercancía desde China hasta tu bodega.', res:['Calculadora aérea y marítima','Glosario'] }
    ] },
  rojo:{ num:2, n:'Rojo', verb:'Vende', color:'var(--dg-rojo)', plan:'go',
    short:'Activos digitales, campañas, WhatsApp y entregas',
    obj:'Convertir la mercancía en ventas: activos digitales, campañas, WhatsApp, pedidos y entregas.',
    mision:'Publica tu primer activo digital de venta.',
    misionNota:'Una página lista para recibir tráfico antes de encender la primera campaña.',
    steps:[
      { k:'c', i:'globe', n:'Activos digitales', t:'Tus activos digitales de venta', l:6,
        d:'Prepara las páginas y perfiles donde vas a vender.' },
      { k:'c', i:'mega', n:'Campañas', t:'Campañas que traen pedidos', l:8,
        d:'Lanza campañas que generen pedidos reales.' },
      { k:'c', i:'chat', n:'WhatsApp', t:'Venta y cierre por WhatsApp', l:5,
        d:'Atiende, responde objeciones y cierra ventas por WhatsApp.' },
      { k:'c', i:'box', n:'Pedidos', t:'Gestión de pedidos', l:6,
        d:'Organiza cada pedido para no perder ventas.', res:['Flujo de caja'] },
      { k:'c', i:'truck', n:'Entregas', t:'Entregas y devoluciones', l:5,
        d:'Despacha a tiempo y maneja devoluciones sin pérdidas.' }
    ] },
  verde:{ num:3, n:'Verde', verb:'Escala', color:'var(--dg-verde)', plan:'max',
    short:'Automatización, IA aplicada, Fluxi y control operativo',
    etapa:'Aquí empieza la segunda etapa del negocio',
    etapaSub:'Pasas de ejecutar manualmente a construir sistemas para crecer.',
    obj:'Sostener el volumen sin romper la operación: automatización, IA aplicada, infraestructura de ventas y control operativo.',
    mision:'Conecta el Agente de Ventas a tu seguimiento de WhatsApp.',
    misionNota:'Toma tus conversaciones reales y devuelve guiones de seguimiento y cierre.',
    steps:[
      { k:'c', i:'zap', n:'Automatización', t:'Automatización de la operación', l:6,
        d:'Automatiza las tareas repetitivas de tu operación.' },
      { k:'c', i:'spark', n:'IA aplicada', t:'IA aplicada al negocio', l:7,
        d:'Usa la inteligencia artificial en el día a día del negocio.' },
      { k:'p', n:'Fluxi', t:'Fluxi completo', sub:'Infraestructura de e-commerce',
        desc:'Páginas de venta, embudos, pedidos y operación. La formación práctica para poner el producto a vender.',
        mods:9, cover:'linear-gradient(140deg,#0B3143,#08151D)', coverT:'Fluxi', coverS:'Curso completo' },
      { k:'t', n:'Agente de Ventas', t:'Agente de Ventas', act:'Mejorar mi sistema comercial',
        desc:'Guiones, seguimiento, recuperación de prospectos y cierre.' },
      { k:'c', i:'chart', n:'Control operativo', t:'Control operativo de la operación', l:5,
        d:'Mide tu operación para crecer con orden.', res:['Flujo de caja'] }
    ] },
  dorado:{ num:4, n:'Dorado', verb:'Construye empresa', color:'var(--dg-dorado)', plan:'max',
    short:'Oferta, marca, contenido y estructura de empresa',
    etapa:'Aquí construyes empresa',
    etapaSub:'Oferta, marca, contenido y estructura para dejar de operar solo como importador.',
    obj:'Pasar de operar a construir: oferta, marca, contenido, estrategia y estructura de empresa.',
    mision:'Define el posicionamiento de tu marca con el Agente de Marca.',
    misionNota:'Cliente ideal, concepto y lineamientos de comunicación en un solo documento.',
    steps:[
      { k:'c', i:'target', n:'Oferta', t:'Oferta irresistible', l:6,
        d:'Construye una oferta difícil de rechazar.' },
      { k:'t', n:'Agente de Oferta', t:'Agente de Oferta', act:'Trabajar mi oferta',
        desc:'Promesa, beneficios, bonos, precio, garantía y objeciones.' },
      { k:'c', i:'award', n:'Marca', t:'Marca y posicionamiento', l:7,
        d:'Posiciona tu marca y diferénciate de la competencia.' },
      { k:'t', n:'Agente de Marca', t:'Agente de Marca', act:'Construir mi marca',
        desc:'Cliente ideal, concepto, diferenciación, mensaje y voz.' },
      { k:'p', n:'Marca & Contenido', t:'Marca & Contenido', by:'con Julián Otálora',
        desc:'Construye contenido que ayude a posicionar, comunicar y vender tu marca.',
        mods:14, cover:'linear-gradient(140deg,#4A3510,#1A1208)', coverT:'Marca &\nContenido', coverS:'Julián Otálora' },
      { k:'c', i:'building', n:'Estructura', t:'Estrategia y estructura empresarial', l:6,
        d:'Pasa de operar solo a dirigir una empresa.' }
    ] }
};
const ORDER = ['blanco','rojo','verde','dorado'];
const COURSES = {};
ORDER.forEach(k => LEVELS[k].steps.forEach((s,i) => { s.id = `${k}-${i}`; s.lv = k; s.ix = i; COURSES[s.id] = s; }));

/* Avance: cuántas lecciones lleva cada curso al empezar (mismo punto de partida que v6).
   Al cargar se convierte en el conjunto de lecciones completadas de cada curso. */
const STATE = {
  plan:'go', view:'home', level:null, course:null, lesson:0, filter:'todas', day:15,
  done:{
    go:{ 'blanco-0':5, 'blanco-1':9, 'blanco-2':8, 'blanco-3':3 },
    max:{ 'blanco-0':5, 'blanco-1':9, 'blanco-2':8, 'blanco-3':7, 'blanco-4':6,
          'rojo-0':6, 'rojo-1':8, 'rojo-2':5, 'rojo-3':6, 'rojo-4':5,
          'verde-0':6, 'verde-1':7, 'verde-2':3 }
  }
};
Object.values(STATE.done).forEach(m => Object.keys(m).forEach(id => { m[id] = new Set(Array.from({ length:m[id] }, (_, j) => j)); }));
const isMax = () => STATE.plan === 'max';
const unlocked = k => isMax() || LEVELS[k].plan === 'go';
const available = () => ORDER.filter(unlocked);

const total = s => s.k === 'p' ? s.mods : (s.l || 0);
const doneSet = s => STATE.done[STATE.plan][s.id] || (STATE.done[STATE.plan][s.id] = new Set());
const done = s => doneSet(s).size;
const pct = (a,b) => b ? Math.round(a / b * 100) : 0;
const coursePct = s => pct(done(s), total(s));
const Unit = s => s.k === 'p' ? 'Módulo' : 'Lección';
const units = (s,n) => s.k === 'p' ? (n === 1 ? 'módulo' : 'módulos') : (n === 1 ? 'lección' : 'lecciones');
const levelSum = k => LEVELS[k].steps.reduce((a,s) => [a[0] + done(s), a[1] + total(s)], [0,0]);
const levelPct = k => pct(...levelSum(k));
const overallPct = () => { const t = available().map(levelSum).reduce((a,b) => [a[0]+b[0], a[1]+b[1]], [0,0]); return pct(...t); };
const learnable = () => available().flatMap(k => LEVELS[k].steps).filter(s => total(s) > 0);
const currentCourse = () => { const all = learnable(); return all.find(s => done(s) < total(s)) || all[all.length - 1]; };
const currentLevel = () => currentCourse().lv;
/* Primera lección sin completar del curso (o la última, si ya terminó) */
const nextLesson = s => { for(let j = 0; j < total(s); j++) if(!doneSet(s).has(j)) return j; return total(s) - 1; };

function levelState(k){
  if(!unlocked(k)) return 'locked';
  if(levelPct(k) >= 100) return 'done';
  if(k === currentLevel()) return 'now';
  return 'next';
}
function courseState(s){
  if(s.k === 't') return 'tool';
  if(done(s) >= total(s)) return 'done';
  if(done(s) > 0 || s === currentCourse()) return 'now';
  return 'todo';
}
const lessonState = (s,j) => doneSet(s).has(j) ? 'done' : (j === nextLesson(s) ? 'now' : 'todo');
const STATE_LABEL = { done:'Completado', now:'En curso', todo:'Sin empezar', next:'Siguiente', locked:'Incluido en MAX' };

/* Después de la lección j del curso s, ¿a dónde va el estudiante? */
function after(s, j){
  if(j + 1 < total(s)) return { s, j:j + 1 };
  const all = learnable(), i = all.indexOf(s);
  const n = all[i + 1];
  return n ? { s:n, j:0 } : null;
}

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

const RESOURCES = [
  { g:'Validar',  i:'target', d:'Antes de comprar', items:['Termómetro del Importador','Lista de proveedores','Catálogo y tendencias'] },
  { g:'Calcular', i:'calc',   d:'Antes de pagar',   items:['Calculadoras de importación','Calculadora aérea y marítima','Flujo de caja'] },
  { g:'Ejecutar', i:'file',   d:'Durante la operación', items:['GPS del Importador','Guía de primeros pasos','Plantillas de proveedores','Glosario'] }
];
const resIcon = name => (RESOURCES.find(r => r.items.includes(name)) || RESOURCES[2]).i;

/* --------------------------------------------------------------------------
   NAVEGACIÓN — rutas con #
   -------------------------------------------------------------------------- */
const NAV = [
  { v:'home', h:'inicio', n:'Inicio', m:'Inicio', i:'home' },
  { v:'cursos', h:'cursos', n:'Mis cursos', m:'Cursos', i:'book' },
  { v:'sesiones', h:'en-vivo', n:'Clases en vivo', m:'En vivo', i:'cal' },
  { v:'recursos', h:'recursos', n:'Recursos', m:'Recursos', i:'grid' },
  { v:'comunidad', h:'comunidad', n:'Comunidad', m:'Comunidad', i:'users' },
  { v:'soporte', h:'soporte', n:'Soporte', m:'Ayuda', i:'help' }
];
const SECTION = { curso:'cursos', leccion:'cursos' };
const href = {
  home:() => '#/inicio',
  cursos:k => k ? `#/cursos/${k}` : '#/cursos',
  curso:id => `#/curso/${id}`,
  leccion:(id,j) => `#/leccion/${id}/${j + 1}`
};
const navHref = v => '#/' + NAV.find(n => n.v === v).h;

function readRoute(){
  const p = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const byHash = NAV.find(n => n.h === p[0]);
  STATE.level = null;
  if(p[0] === 'cursos'){ STATE.view = 'cursos'; STATE.level = LEVELS[p[1]] ? p[1] : null; }
  else if(p[0] === 'curso' && COURSES[p[1]] && total(COURSES[p[1]])){ STATE.view = 'curso'; STATE.course = p[1]; }
  else if(p[0] === 'leccion' && COURSES[p[1]] && total(COURSES[p[1]])){
    STATE.view = 'leccion'; STATE.course = p[1];
    STATE.lesson = Math.max(0, Math.min(total(COURSES[p[1]]) - 1, (parseInt(p[2], 10) || 1) - 1));
  }
  else STATE.view = byHash ? byHash.v : 'home';

  /* Un curso de un nivel bloqueado lleva a ese nivel, donde se explica cómo desbloquearlo */
  if((STATE.view === 'curso' || STATE.view === 'leccion') && !unlocked(COURSES[STATE.course].lv)){
    STATE.level = COURSES[STATE.course].lv; STATE.view = 'cursos';
  }
}
const goTo = h => { if(location.hash === h) { readRoute(); render(true); } else location.hash = h; };

function sidebarHTML(){
  const sec = SECTION[STATE.view] || STATE.view;
  return `<aside class="sidebar">
    <a class="brand" href="#/inicio" aria-label="Inicio">${logoHTML()}</a>
    <nav class="nav" aria-label="Principal">
      ${NAV.map(it => `<a class="nav-item ${sec === it.v ? 'on' : ''}" href="${navHref(it.v)}" ${sec === it.v ? 'aria-current="page"' : ''}>${ic(it.i,19)}<span>${it.n}</span></a>`).join('')}
    </nav>
    <div class="proto">
      <div class="proto-lb">Vista de prototipo</div>
      ${segHTML()}
    </div>
  </aside>`;
}
const logoHTML = () => `<span class="logo-mark"><i></i></span><span class="logo-tx"><b>CÍRCULO</b><s>DE IMPORTADORES</s></span>`;
const segHTML = () => `<div class="seg" role="group" aria-label="Cambiar plan del prototipo">
  <button data-plan="go" class="${!isMax() ? 'on' : ''}">GO</button>
  <button data-plan="max" class="${isMax() ? 'on' : ''}">MAX</button></div>`;

function topbarHTML(){
  return `<header class="topbar">
    <a class="brand brand-m" href="#/inicio" aria-label="Inicio">${logoHTML()}</a>
    <div class="tb-right">
      <div class="proto-m">${segHTML()}</div>
      <span class="plan-badge ${isMax() ? 'max' : ''}">CDI ${isMax() ? 'MAX' : 'GO'}</span>
      <div class="who"><b>Carlos Mejía</b><span class="avatar">CM</span></div>
    </div>
  </header>`;
}
function tabbarHTML(){
  const sec = SECTION[STATE.view] || STATE.view;
  return `<nav class="tabbar" aria-label="Principal">
    ${NAV.map(it => `<a class="tab ${sec === it.v ? 'on' : ''}" href="${navHref(it.v)}" ${sec === it.v ? 'aria-current="page"' : ''}>${ic(it.i,21)}<span>${it.m}</span></a>`).join('')}
  </nav>`;
}

/* --------------------------------------------------------------------------
   PIEZAS COMPARTIDAS
   -------------------------------------------------------------------------- */
const bar = (v, c) => `<div class="bar" role="progressbar" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100" ${c ? `style="--c:${c}"` : ''}><i style="width:${v}%"></i></div>`;
const demoTag = txt => `<div class="demo-tag">${ic('info',13)} ${txt}</div>`;
const levelName = k => `Dragón ${LEVELS[k].n}`;
const levelLabel = k => `Nivel ${LEVELS[k].num} · ${LEVELS[k].verb}`;
const chip = st => `<span class="chip chip-${st}">${st === 'done' ? ic('check',12) : ''}${STATE_LABEL[st]}</span>`;

/* Portada de curso: premium usa su propia portada; contenido usa el color del nivel */
function coverHTML(s, size){
  if(s.k === 'p'){
    return `<span class="cover cover-p ${size || ''}" style="background:${s.cover}">
      <span class="cv-badge">${ic('spark',11)} MAX</span>
      <span class="cv-t">${(s.coverT || s.t).replace('\n','<br>')}</span>
      <span class="cv-s">${s.coverS || s.by || ''}</span></span>`;
  }
  return `<span class="cover ${size || ''}" style="--c:${LEVELS[s.lv].color}">
    <span class="cv-ic">${ic(s.i,20)}</span>
    <span class="cv-n">${String(s.ix + 1).padStart(2,'0')}</span></span>`;
}
/* Ruta de ubicación; en el celular se reduce a un solo enlace para volver un nivel */
const crumbs = items => `<nav class="crumbs" aria-label="Ubicación">${items.map((x,i) =>
  i < items.length - 1
    ? `<a href="${x[1]}" class="${i === items.length - 2 ? 'up' : ''}"><span class="back-ic">${ic('left',15)}</span>${x[0]}</a>${ic('right',13)}`
    : `<span aria-current="page">${x[0]}</span>`).join('')}</nav>`;

/* --------------------------------------------------------------------------
   INICIO — en 5 segundos: dónde estoy, cuánto llevo, qué sigue
   -------------------------------------------------------------------------- */
function viewHome(){
  const c = currentCourse(), L = LEVELS[c.lv], j = nextLesson(c), T = total(c);
  const all = overallPct(), fresh = all === 0, finished = all >= 100;
  const up = visibleSessions().filter(x => !x.past);
  const ses = up.find(x => x.lv === c.lv) || up[0];

  const hello = `<header class="hello">
    <h1>Hola, Carlos</h1>
    <p>${fresh ? 'Bienvenido al Círculo. Tu primera lección te está esperando.'
      : `Vas en el <b>Nivel ${L.num} · ${levelName(c.lv)}</b> y llevas el <b>${all}%</b> de tu ruta.`}</p>
  </header>`;

  const resume = `<section class="resume" aria-label="Continuar aprendiendo">
    <a class="resume-media" href="${href.leccion(c.id, j)}" aria-label="Reproducir ${Unit(c).toLowerCase()} ${j + 1}">
      ${coverHTML(c, 'lg')}<span class="play-btn">${ic('play',24)}</span>
    </a>
    <div class="resume-body">
      <div class="kicker">${finished ? 'Completaste tu ruta' : (fresh ? 'Empieza aquí' : 'Continúa donde quedaste')}</div>
      <h2>${c.t}</h2>
      <div class="meta">${Unit(c)} ${j + 1} de ${T} <span class="dot-sep"></span> ${levelName(c.lv)}</div>
      ${fresh ? '' : `<div class="progress">${bar(coursePct(c))}<span>${coursePct(c)}% del curso</span></div>`}
      <a class="btn btn-primary btn-lg" href="${href.leccion(c.id, j)}">${ic('play',18)} ${finished ? 'Repasar' : (fresh ? 'Empezar' : 'Continuar')} ${Unit(c).toLowerCase()} ${j + 1}</a>
    </div>
  </section>`;

  const route = `<section class="block">
    <div class="block-head"><h3>Tu ruta de aprendizaje</h3><a class="link" href="${href.cursos()}">Ver todos los cursos ${ic('right',14)}</a></div>
    ${routeHTML()}
  </section>`;

  const max = isMax() ? `<section class="block">
    <div class="block-head"><h3>Incluido en tu plan MAX</h3></div>
    <div class="list-card">
      <a class="li" href="${href.curso('verde-2')}"><span class="li-ic gold">${ic('layers',18)}</span>
        <span class="li-tx"><b>Fluxi completo</b><span>Infraestructura e-commerce · ${coursePct(COURSES['verde-2'])}%</span></span>${ic('right',16)}</a>
      <a class="li" href="${href.curso('dorado-4')}"><span class="li-ic gold">${ic('mega',18)}</span>
        <span class="li-tx"><b>Marca &amp; Contenido</b><span>Formación con Julián Otálora</span></span>${ic('right',16)}</a>
      <button class="li" data-agents><span class="li-ic gold">${ic('bot',18)}</span>
        <span class="li-tx"><b>Equipo IA CDI</b><span>Agentes de Oferta, Marca y Ventas</span></span>${ic('right',16)}</button>
    </div>
  </section>` : '';

  const live = ses ? `<div class="col">
      <div class="block-head"><h3>Próxima clase en vivo</h3><a class="link" href="${navHref('sesiones')}">Ver calendario ${ic('right',14)}</a></div>
      <div class="card live">
        <div class="date-box"><b>${ses.d}</b><span>sep</span></div>
        <div class="live-tx">
          <span class="lv-tag" style="--c:${LEVELS[ses.lv].color}"><i></i>${levelName(ses.lv)}</span>
          <h4>${ses.t}</h4>
          <div class="meta">${ses.h} · ${ses.coach}</div>
        </div>
        <button class="btn btn-secondary" data-toast="Clase agendada — demostración">Agendar</button>
      </div>
    </div>` : '';

  const quick = `<div class="col">
      <div class="block-head"><h3>Herramientas a la mano</h3><a class="link" href="${navHref('recursos')}">Ver recursos ${ic('right',14)}</a></div>
      <div class="list-card">
        <button class="li" data-toast="ImportTools — demostración"><span class="li-ic">${ic('zap',18)}</span>
          <span class="li-tx"><b>ImportTools</b><span>Valida, calcula y sigue tu importación</span></span>${ic('arrowur',16)}</button>
        <button class="li" data-toast="Calculadoras de importación — recurso de demostración"><span class="li-ic">${ic('calc',18)}</span>
          <span class="li-tx"><b>Calculadoras de importación</b><span>Costo real antes de pagar</span></span>${ic('arrowur',16)}</button>
        <button class="li" data-toast="Termómetro del Importador — recurso de demostración"><span class="li-ic">${ic('target',18)}</span>
          <span class="li-tx"><b>Termómetro del Importador</b><span>Puntúa tu idea de producto</span></span>${ic('arrowur',16)}</button>
      </div>
    </div>`;

  return `<div class="view">${hello}${resume}${route}${max}<section class="block two">${live}${quick}</section></div>`;
}

/* Los 4 niveles en orden: se usa en Inicio y en Mis cursos */
function routeHTML(selected){
  return `<ol class="route">${ORDER.map(k => {
    const L = LEVELS[k], st = levelState(k), p = levelPct(k);
    const mark = st === 'done' ? ic('check',14) : (st === 'locked' ? ic('lock',13) : L.num);
    const status = st === 'now' ? (p ? `En curso · ${p}%` : 'Empieza aquí') : STATE_LABEL[st];
    return `<li><a class="rstep is-${st} ${selected === k ? 'sel' : ''}" style="--c:${L.color}" href="${href.cursos(k)}" ${selected === k ? 'aria-current="true"' : ''}>
      <span class="rs-mark">${mark}</span>
      <span class="rs-tx"><b>${levelName(k)}</b><span class="rs-verb">${L.verb}</span>
        <span class="rs-st">${status}</span></span>
    </a></li>`;
  }).join('')}</ol>`;
}

/* --------------------------------------------------------------------------
   MIS CURSOS — la ruta completa: niveles en orden y sus cursos
   -------------------------------------------------------------------------- */
function viewCursos(){
  const k = STATE.level || currentLevel(), L = LEVELS[k], st = levelState(k), locked = st === 'locked';
  const [d, t] = levelSum(k);
  /* El nivel en curso siempre ofrece seguir desde aquí */
  const c = currentCourse(), j = nextLesson(c);
  const cta = !locked && c.lv === k && st !== 'done'
    ? `<a class="btn btn-primary" href="${href.leccion(c.id, j)}">${ic('play',17)} Continuar: ${c.n} · ${Unit(c).toLowerCase()} ${j + 1}</a>` : '';

  const head = `<section class="level-head" style="--c:${L.color}">
    <div class="lh-main">
      <div class="kicker">${levelLabel(k)}</div>
      <h2>${levelName(k)}</h2>
      <p>${L.obj}</p>
      ${L.etapa ? `<p class="stage"><b>${L.etapa}.</b> ${L.etapaSub}</p>` : ''}
    </div>
    ${locked ? `<div class="lh-side locked">
        <span class="lock-ic">${ic('lock',18)}</span>
        <b>Este nivel está incluido en CDI MAX</b>
        <span>Cuando completes Blanco y Rojo, el camino continúa aquí.</span>
        <button class="btn btn-gold" data-modal>Conocer CDI MAX</button>
      </div>`
      : `<div class="lh-side">
        <div class="lh-pct"><b>${pct(d,t)}%</b><span>${d} de ${t} lecciones</span></div>
        ${bar(pct(d,t), L.color)}
        ${cta}
      </div>`}
    ${locked ? '' : `<div class="mission"><span>Misión del nivel</span><b>${L.mision}</b><small>${L.misionNota}</small></div>`}
  </section>`;

  return `<div class="view">
    <div class="page-head">
      <h1>Mis cursos</h1>
      <p>Tu ruta tiene 4 niveles. Avanza en orden: cada nivel te prepara para el siguiente.</p>
    </div>
    ${routeHTML(k)}
    ${head}
    <div class="course-grid ${locked ? 'is-locked' : ''}">${L.steps.map(s => courseCard(s, locked)).join('')}</div>
  </div>`;
}

function courseCard(s, locked){
  const n = s.ix + 1;
  if(s.k === 't'){
    return `<div class="ccard ccard-tool">
      <span class="tool-ic">${ic('bot',22)}</span>
      <div class="cc-body">
        <div class="cc-kick">Paso ${n} · Herramienta IA</div>
        <h4>${s.t}</h4>
        <p>${s.desc}</p>
        ${locked ? '' : `<button class="link gold" data-toast="${s.n} — asistente de demostración">${s.act} ${ic('right',14)}</button>`}
      </div>
    </div>`;
  }
  const st = courseState(s), T = total(s), p = coursePct(s);
  const tag = locked ? `<span class="chip chip-locked">${ic('lock',11)} MAX</span>` : chip(st);
  const attrs = locked ? 'data-modal' : `data-href="${href.curso(s.id)}"`;
  return `<button class="ccard ${'is-' + st}" ${attrs}>
    ${coverHTML(s)}
    <div class="cc-body">
      <div class="cc-kick">Paso ${n}${s.k === 'p' ? ' · <span class="gold">Formación premium</span>' : ''}</div>
      <h4>${s.t}</h4>
      ${s.by ? `<div class="by">${s.by}</div>` : ''}
      <p>${s.d || s.desc}</p>
      <div class="cc-foot">
        <span class="cc-meta">${T} ${units(s,T)}</span>${tag}
      </div>
      ${!locked && st !== 'todo' ? `<div class="cc-bar">${bar(p, st === 'done' ? 'var(--green)' : '')}</div>` : ''}
    </div>
  </button>`;
}

/* --------------------------------------------------------------------------
   CURSO — portada, avance y lista de lecciones
   -------------------------------------------------------------------------- */
function viewCurso(){
  const s = COURSES[STATE.course], L = LEVELS[s.lv], T = total(s), d = done(s), j = nextLesson(s), st = courseState(s);
  const cta = st === 'done' ? `Repasar desde el inicio` : (d === 0 ? `Empezar ${Unit(s).toLowerCase()} 1` : `Continuar ${Unit(s).toLowerCase()} ${j + 1}`);
  const target = st === 'done' ? 0 : j;

  return `<div class="view">
    ${crumbs([['Mis cursos', href.cursos()], [levelName(s.lv), href.cursos(s.lv)], [s.t]])}
    <section class="course-head">
      ${coverHTML(s, 'lg')}
      <div class="ch-body">
        <div class="kicker">${levelLabel(s.lv)} · Paso ${s.ix + 1}</div>
        <h1>${s.t}</h1>
        ${s.by ? `<div class="by">${s.by}</div>` : ''}
        <p>${s.d || s.desc}</p>
        <div class="progress">${bar(pct(d,T), st === 'done' ? 'var(--green)' : '')}<span>${d} de ${T} ${units(s,T)} completad${s.k === 'p' ? 'os' : 'as'}</span></div>
        <a class="btn btn-primary btn-lg" href="${href.leccion(s.id, target)}">${ic('play',18)} ${cta}</a>
      </div>
    </section>

    <section class="block">
      <div class="block-head"><h3>Contenido del curso</h3><span class="muted">${T} ${units(s,T)}</span></div>
      <ol class="lessons card">${lessonsHTML(s, -1)}</ol>
    </section>
    ${materialsHTML(s)}
  </div>`;
}

function lessonsHTML(s, current){
  return Array.from({ length: total(s) }, (_, j) => {
    const st = lessonState(s, j), on = j === current;
    const icon = st === 'done' ? 'checkc' : (st === 'now' ? 'playc' : 'circle');
    const note = on ? 'Viendo ahora' : (st === 'done' ? 'Completada' : (st === 'now' ? 'Siguiente' : ''));
    return `<li><a class="lesson is-${st} ${on ? 'on' : ''}" href="${href.leccion(s.id, j)}" ${on ? 'aria-current="true"' : ''}>
      <span class="ls-ic">${ic(icon,20)}</span>
      <span class="ls-nm">${Unit(s)} ${j + 1}</span>
      <span class="ls-st">${note}</span>
    </a></li>`;
  }).join('');
}

function materialsHTML(s){
  if(!s.res || !s.res.length) return '';
  return `<section class="block">
    <div class="block-head"><h3>Material complementario</h3></div>
    <div class="list-card">
      ${s.res.map(r => `<button class="li" data-toast="${r} — recurso de demostración"><span class="li-ic">${ic(resIcon(r),18)}</span>
        <span class="li-tx"><b>${r}</b><span>Recurso del curso</span></span>${ic('arrowur',16)}</button>`).join('')}
    </div>
  </section>`;
}

/* --------------------------------------------------------------------------
   LECCIÓN — el video manda; debajo, la siguiente acción; al lado, el temario
   -------------------------------------------------------------------------- */
function viewLeccion(){
  const s = COURSES[STATE.course], j = STATE.lesson, T = total(s), U = Unit(s);
  const isDone = doneSet(s).has(j), nx = after(s, j);
  const prev = j > 0 ? href.leccion(s.id, j - 1) : null;
  const nextLabel = !nx ? 'Volver a Mis cursos' : (nx.s === s ? `Siguiente ${U.toLowerCase()}` : `Siguiente curso: ${nx.s.n}`);
  const nextHref = nx ? href.leccion(nx.s.id, nx.j) : href.cursos();

  const actions = isDone
    ? `<button class="btn btn-done" data-complete="${j}" aria-pressed="true" title="Toca para desmarcar">${ic('check',17)} Completada</button>
       <a class="btn btn-primary" href="${nextHref}">${nextLabel} ${ic('right',17)}</a>`
    : `<button class="btn btn-primary" data-complete="${j}" aria-pressed="false">${ic('check',17)} Marcar como completada</button>
       <a class="btn btn-secondary" href="${nextHref}">${nextLabel} ${ic('right',17)}</a>`;

  return `<div class="view view-lesson">
    ${crumbs([['Mis cursos', href.cursos()], [levelName(s.lv), href.cursos(s.lv)], [s.t, href.curso(s.id)], [`${U} ${j + 1}`]])}
    <div class="lesson-layout">
      <div class="lesson-main">
        <div class="player" style="${s.k === 'p' ? `background:${s.cover}` : `--c:${LEVELS[s.lv].color}`}">
          <span class="player-tag">${ic('info',12)} Video de demostración</span>
          <button class="play-big" data-toast="Aquí se reproduce el video de la ${U.toLowerCase()}" aria-label="Reproducir video">${ic('play',30)}</button>
        </div>

        <div class="lesson-head">
          <div class="kicker">${U} ${j + 1} de ${T} · ${levelName(s.lv)}</div>
          <h1>${s.t}</h1>
        </div>
        <div class="lesson-actions">
          ${actions}
          ${prev ? `<a class="link prev" href="${prev}">${ic('left',14)} ${U} anterior</a>` : ''}
        </div>

        <section class="lesson-about">
          <h3>Sobre este curso</h3>
          <p>${s.d || s.desc}</p>
        </section>
        ${materialsHTML(s)}
      </div>

      <aside class="lesson-side card">
        <div class="side-head">
          <b>Contenido del curso</b>
          <div class="progress sm">${bar(coursePct(s), coursePct(s) >= 100 ? 'var(--green)' : '')}<span>${done(s)}/${T}</span></div>
        </div>
        <ol class="lessons">${lessonsHTML(s, j)}</ol>
      </aside>
    </div>
  </div>`;
}

/* --------------------------------------------------------------------------
   CLASES EN VIVO — próximas primero, calendario al lado
   -------------------------------------------------------------------------- */
function viewSesiones(){
  const list = visibleSessions();
  const levels = available();
  const filters = `<div class="filters" role="group" aria-label="Filtrar por nivel">
    <button class="filter ${STATE.filter === 'todas' ? 'on' : ''}" data-filter="todas">Todas</button>
    ${levels.map(k => `<button class="filter ${STATE.filter === k ? 'on' : ''}" data-filter="${k}" style="--c:${LEVELS[k].color}"><i></i>${LEVELS[k].n}</button>`).join('')}
  </div>`;

  const cal = `<div class="calendar card">
    <div class="cal-head"><h3>Septiembre 2026</h3>
      <div class="cal-nav"><button data-toast="Mes anterior — demostración" aria-label="Mes anterior">${ic('left',15)}</button>
        <button data-toast="Mes siguiente — demostración" aria-label="Mes siguiente">${ic('right',15)}</button></div></div>
    <div class="cal-grid">
      ${['L','M','X','J','V','S','D'].map(d => `<div class="cal-dow">${d}</div>`).join('')}
      ${MONTH_GRID.flat().map(d => {
        if(!d) return `<div class="cal-day empty"></div>`;
        const on = list.filter(s => s.d === d);
        return `<button class="cal-day ${on.length ? 'has' : ''} ${d === TODAY ? 'today' : ''} ${STATE.day === d ? 'sel' : ''} ${d < TODAY ? 'past' : ''}" data-day="${d}" aria-label="${d} de septiembre${on.length ? `, ${on.length} clase` : ''}">
          <span>${d}</span>
          <span class="cal-dots">${on.map(s => `<i style="--c:${LEVELS[s.lv].color}"></i>`).join('')}</span>
        </button>`;
      }).join('')}
    </div>
    <div class="day-panel">
      <div class="day-title">${STATE.day} de septiembre</div>
      ${(() => { const dl = list.filter(s => s.d === STATE.day);
        return dl.length ? dl.map(s => sessRow(s, true)).join('') : '<p class="empty-day">No hay clases este día.</p>'; })()}
    </div>
  </div>`;

  const next = list.filter(s => !s.past);
  return `<div class="view">
    <div class="page-head">
      <h1>Clases en vivo</h1>
      <p>Sesiones de acompañamiento con los coaches. Cada clase pertenece a un nivel de tu ruta.</p>
      ${demoTag('Calendario de demostración · no es la programación real de CDI')}
    </div>
    ${filters}
    <div class="live-layout">
      <section>
        <div class="block-head"><h3>Próximas clases</h3><span class="muted">${next.length}</span></div>
        <div class="card sess-list">${next.length ? next.map((s,i) => sessRow(s, false, i === 0)).join('') : '<p class="empty-day">No hay clases próximas para este nivel.</p>'}</div>
      </section>
      <section>
        <div class="block-head"><h3>Calendario</h3></div>
        ${cal}
      </section>
    </div>
  </div>`;
}
function sessRow(s, compact, primary){
  const L = LEVELS[s.lv];
  return `<div class="sess-row ${s.past ? 'past' : ''} ${compact ? 'compact' : ''}">
    ${compact ? '' : `<div class="date-box"><b>${s.d}</b><span>sep</span></div>`}
    <div class="tx">
      <span class="lv-tag" style="--c:${L.color}"><i></i>${levelName(s.lv)}</span>
      <h4>${s.t}</h4>
      <div class="meta">${s.h} · ${s.coach}</div>
    </div>
    ${s.past
      ? `<button class="btn btn-secondary btn-sm" data-toast="Repetición de la clase — demostración">Ver repetición</button>`
      : `<button class="btn ${primary ? 'btn-primary' : 'btn-secondary'} btn-sm" data-toast="Clase agendada — demostración">Agendar</button>`}
  </div>`;
}

/* --------------------------------------------------------------------------
   RECURSOS — plataformas y recursos, todo visible
   -------------------------------------------------------------------------- */
function viewRecursos(){
  const max = isMax(), fx = COURSES['verde-2'];
  return `<div class="view">
    <div class="page-head">
      <h1>Recursos y herramientas</h1>
      <p>Todo lo que necesitas para ejecutar cada paso de tu importación.</p>
    </div>

    <section class="block first">
      <div class="block-head"><h3>Plataformas</h3></div>
      <div class="platforms">
        <div class="card platform">
          <span class="pf-ic">${ic('zap',24)}</span>
          <div class="pf-kick">Importación</div>
          <h3>ImportTools</h3>
          <p>Tecnología para validar, calcular y acompañar tu importación.</p>
          <div class="feat"><span>Validación</span><span>Costos</span><span>Trazabilidad</span></div>
          <div class="pf-foot">
            <button class="btn btn-primary" data-toast="ImportTools — demostración">Abrir ImportTools</button>
            <span class="note">Incluido en tu plan · ${max ? '9' : '6'} meses</span>
          </div>
        </div>
        <div class="card platform ${max ? 'is-max' : ''}">
          <span class="pf-ic ${max ? 'gold' : 'blue'}">${ic('layers',24)}</span>
          <div class="pf-kick">Ventas <span class="badge ${max ? 'badge-max' : 'badge-go'}">${max ? 'Exclusivo MAX' : 'Beneficio CDI'}</span></div>
          <h3>${max ? 'Fluxi completo' : 'Fluxi'}</h3>
          ${max
            ? `<p>Infraestructura para poner el producto a vender, con la formación práctica completa dentro de CDI.</p>
               <div class="progress sm">${bar(coursePct(fx), 'var(--gold)')}<span>${coursePct(fx)}% · ${fx.mods} módulos</span></div>
               <div class="pf-foot"><a class="btn btn-gold" href="${href.curso(fx.id)}">Continuar Fluxi</a>
                 <span class="note">Curso completo incluido en CDI MAX</span></div>`
            : `<p>Infraestructura para poner el producto a vender. Introducción incluida y condición especial para miembros.</p>
               <div class="pf-foot"><button class="btn btn-secondary" data-toast="Beneficio Fluxi — demostración">Ver beneficio Fluxi</button>
                 <span class="note">Se integra a tu etapa de ventas</span></div>`}
        </div>
      </div>
    </section>

    <section class="block">
      <div class="block-head"><h3>Recursos</h3><span class="muted">10 recursos · incluidos en GO y en MAX</span></div>
      <div class="res-groups">
        ${RESOURCES.map(r => `<div class="card res-group">
          <div class="rg-head"><span class="li-ic">${ic(r.i,18)}</span><div><b>${r.g}</b><span>${r.d}</span></div></div>
          <ul>${r.items.map(x => `<li><button data-toast="${x} — recurso de demostración"><span>${x}</span>${ic('arrowur',15)}</button></li>`).join('')}</ul>
        </div>`).join('')}
      </div>
    </section>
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

    <section class="block first">
      <div class="block-head"><h3>Esta semana en CDI</h3></div>
      <div class="card feed">
        ${WEEK.map(w => `<article class="feed-item">
          <span class="li-ic">${ic(w.i,18)}</span>
          <div class="feed-tx"><h4>${w.t}</h4><p>${w.x}</p></div>
          <span class="feed-date">${w.d} sep</span>
        </article>`).join('')}
      </div>
    </section>

    <section class="block">
      <div class="block-head"><h3>Logros de la comunidad</h3></div>
      <div class="wins">
        ${WINS.map(w => `<div class="card win" style="--c:${LEVELS[w.lv].color}">
          <span class="win-mark"></span>
          <div><b>${w.t}</b><span>${w.w} · ${levelName(w.lv)}</span></div>
        </div>`).join('')}
      </div>
    </section>

    <section class="block">
      <div class="block-head"><h3>Novedades del ecosistema</h3></div>
      <div class="list-card">
        ${NEWS.map(n => `<button class="li" data-toast="Novedad de demostración"><span class="li-ic">${ic(n.i,17)}</span>
          <span class="li-tx"><b>${n.t}</b><span>${n.k}</span></span>${ic('right',16)}</button>`).join('')}
      </div>
    </section>
  </div>`;
}

/* --------------------------------------------------------------------------
   SOPORTE — cuatro canales, sin formularios
   -------------------------------------------------------------------------- */
const SUPPORT = [
  { i:'help', n:'Soporte CDI', for:'Escríbenos por',
    items:['Acceso al programa','Contenido','Sesiones','Comunidad','Experiencia CDI'],
    cta:'Contactar Soporte CDI', primary:true },
  { i:'zap', n:'Soporte ImportTools', for:'Escríbenos por', blue:true,
    items:['Acceso a ImportTools','Plataforma','Herramientas','Operación','Incidencias técnicas'],
    cta:'Contactar Soporte ImportTools' },
  { i:'users', n:'ImportTools Colombia', desc:'Canal operativo para usuarios en Colombia.', cta:'Abrir canal Colombia' },
  { i:'users', n:'ImportTools México', desc:'Canal operativo para usuarios en México.', cta:'Abrir canal México' }
];
function viewSoporte(){
  return `<div class="view">
    <div class="page-head">
      <h1>Soporte</h1>
      <p>¿Dónde necesitas ayuda? Elige el canal según tu tema.</p>
    </div>
    <div class="sup">
      ${SUPPORT.map(s => `<div class="card sup-cell">
        <span class="li-ic ${s.blue ? 'blue' : ''}">${ic(s.i,19)}</span>
        <h3>${s.n}</h3>
        ${s.items ? `<div class="for">${s.for}</div><ul>${s.items.map(x => `<li>${x}</li>`).join('')}</ul>` : `<p>${s.desc}</p>`}
        <div class="foot"><button class="btn ${s.primary ? 'btn-primary' : 'btn-secondary'}" data-toast="${s.n} — canal de demostración">${s.cta}</button></div>
      </div>`).join('')}
    </div>
  </div>`;
}

/* --------------------------------------------------------------------------
   Modales
   -------------------------------------------------------------------------- */
function modalHTML(){
  return `<div class="ovl" id="ovl"><div class="modal" role="dialog" aria-modal="true" aria-label="Conocer CDI MAX">
    <button class="modal-x" data-close aria-label="Cerrar">${ic('x',16)}</button>
    <div class="kicker gold">Tu siguiente evolución</div>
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
      <button class="link" data-demo="max">Ver como MAX ${ic('right',14)}</button>
      <span class="note">Prototipo</span>
    </div>
  </div></div>`;
}
function agentsHTML(){
  return `<div class="ovl" id="ovl-ia"><div class="modal" role="dialog" aria-modal="true" aria-label="Equipo IA CDI">
    <button class="modal-x" data-close-ia aria-label="Cerrar">${ic('x',16)}</button>
    <div class="kicker gold">Incluido en CDI MAX</div>
    <h2>Equipo IA CDI</h2>
    <p>Tres asistentes que trabajan sobre tu negocio real. Viven dentro de Dragón Verde y Dragón Dorado, y se abren desde aquí cuando los necesitas.</p>
    <div class="agents">
      ${AGENTS.map(a => `<div class="agent">
        <span class="li-ic gold">${ic(a.i,18)}</span>
        <div class="tx"><b>${a.n}</b><span>${a.d}</span></div>
        <button class="btn btn-secondary btn-sm" data-toast="${a.n} — asistente de demostración">Abrir</button>
      </div>`).join('')}
    </div>
    <div class="modal-foot">
      <button class="link" data-close-ia data-href="${href.cursos('verde')}">Ver dentro de mi ruta ${ic('right',14)}</button>
      <span class="note">Prototipo</span>
    </div>
  </div></div>`;
}

/* --------------------------------------------------------------------------
   Render y eventos
   -------------------------------------------------------------------------- */
const VIEWS = { home:viewHome, cursos:viewCursos, curso:viewCurso, leccion:viewLeccion,
  sesiones:viewSesiones, recursos:viewRecursos, comunidad:viewComunidad, soporte:viewSoporte };
const TITLES = { home:'Inicio', cursos:'Mis cursos', curso:'Curso', leccion:'Lección', sesiones:'Clases en vivo',
  recursos:'Recursos', comunidad:'Comunidad', soporte:'Soporte' };

function render(newPage){
  document.body.dataset.plan = STATE.plan;
  const fn = VIEWS[STATE.view] || viewHome;
  document.getElementById('app').innerHTML =
    `<div class="app">${sidebarHTML()}<div class="main">${topbarHTML()}<main id="main">${fn()}</main></div></div>${tabbarHTML()}`;
  const name = STATE.view === 'curso' || STATE.view === 'leccion' ? COURSES[STATE.course].t : TITLES[STATE.view];
  document.title = `${name} · Círculo de Importadores`;
  if(newPage){
    document.querySelector('#main > .view').classList.add('enter');
    window.scrollTo({ top:0 });
    const h = document.querySelector('#main h1');
    if(h){ h.setAttribute('tabindex','-1'); h.focus({ preventScroll:true }); }
  }
}
function setPlan(p){
  if(STATE.plan === p) return;
  STATE.plan = p;
  if(!isMax() && (STATE.filter === 'verde' || STATE.filter === 'dorado')) STATE.filter = 'todas';
  readRoute();
  render();
  toast(p === 'max' ? 'Viendo la plataforma como CDI MAX' : 'Viendo la plataforma como CDI GO');
}
function toggleComplete(j){
  const s = COURSES[STATE.course], set = doneSet(s);
  if(set.has(j)){ set.delete(j); toast(`${Unit(s)} ${j + 1} marcada como pendiente`); }
  else { set.add(j); toast(done(s) >= total(s) ? `¡Curso completado! ${s.t}` : `${Unit(s)} ${j + 1} completada`); }
  render();
}
const show = id => { document.getElementById(id).classList.add('open'); document.body.style.overflow = 'hidden'; document.querySelector(`#${id} .modal-x`).focus(); };
const hide = id => { document.getElementById(id).classList.remove('open'); document.body.style.overflow = ''; };
let tt;
function toast(m){
  const t = document.getElementById('toast');
  t.innerHTML = `${ic('info',15)}<span>${m}</span>`;
  t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2400);
}

document.addEventListener('click', e => {
  const h = s => e.target.closest(s);
  const plan = h('.seg [data-plan]');
  if(plan){ setPlan(plan.dataset.plan); return; }
  const demo = h('[data-demo]');
  if(demo){ hide('ovl'); setPlan(demo.dataset.demo); return; }
  if(h('[data-close-ia]')){ hide('ovl-ia'); const n = h('[data-href]'); if(n) goTo(n.dataset.href); return; }
  if(h('[data-close]') || e.target.id === 'ovl'){ hide('ovl'); return; }
  if(e.target.id === 'ovl-ia'){ hide('ovl-ia'); return; }
  if(h('[data-agents]')){ show('ovl-ia'); return; }
  if(h('[data-modal]')){ show('ovl'); return; }
  const cm = h('[data-complete]');
  if(cm){ toggleComplete(+cm.dataset.complete); return; }
  const f = h('[data-filter]');
  if(f){ STATE.filter = f.dataset.filter; render(); return; }
  const dy = h('[data-day]');
  if(dy){ STATE.day = +dy.dataset.day; render(); return; }
  const lk = h('[data-href]');
  if(lk){ goTo(lk.dataset.href); return; }
  const ts = h('[data-toast]');
  if(ts){ toast(ts.dataset.toast); return; }
});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape'){ hide('ovl'); hide('ovl-ia'); }
  if(e.key === 'g' && !e.metaKey && !e.ctrlKey && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) setPlan(isMax() ? 'go' : 'max');
});
window.addEventListener('hashchange', () => { readRoute(); render(true); });

document.body.insertAdjacentHTML('beforeend', modalHTML());
document.body.insertAdjacentHTML('beforeend', agentsHTML());
document.body.insertAdjacentHTML('beforeend', '<div class="toast" id="toast" role="status" aria-live="polite"></div>');
readRoute();
render();
