/* ==========================================================================
   CDI · Plataforma v8 — tema claro, estructura tipo comunidad (pestañas arriba), marca CDI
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
  building:'M4 21V8l8-5 8 5v13|M9.5 21v-5h5v5|M9 10.5h.01|M15 10.5h.01|M12 10.5h.01',
  clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z|M12 7.5V12l3 2',
  user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z|M4.5 20.5a7.5 7.5 0 0 1 15 0',
  pin:'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z|M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  thermo:'M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z|M12 9v6.5',
  list:'M9 6h11|M9 12h11|M9 18h11|M4.5 6h.01|M4.5 12h.01|M4.5 18h.01',
  dollar:'M12 3v18|M16.5 7.5c0-1.7-2-3-4.5-3s-4.5 1.3-4.5 3 2 2.6 4.5 3 4.5 1.3 4.5 3-2 3-4.5 3-4.5-1.3-4.5-3',
  calplus:'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z|M8 2v4|M16 2v4|M4 10h16|M12 13v5|M9.5 15.5h5',
  trophy:'M7 4h10v5a5 5 0 0 1-10 0z|M7 6H4.5a2.5 2.5 0 0 0 3 3.2|M17 6h2.5a2.5 2.5 0 0 1-3 3.2|M12 14v3.5|M8.5 21h7|M9.5 17.5h5',
  headset:'M4 14v-2a8 8 0 0 1 16 0v2|M4 14h3v5H5a1 1 0 0 1-1-1z|M20 14h-3v5h2a1 1 0 0 0 1-1z',
  video:'M3 7a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z|M16 10l5-3v10l-5-3z',
  compass:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z|M15.5 8.5l-2 5-5 2 2-5z',
  cart:'M3 4h2l2.4 11h10.2L20 7H6|M9.5 20.2a1 1 0 1 0 0-2 1 1 0 0 0 0 2z|M17 20.2a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  crown:'M4 19h16|M4.5 16 3 7l5 4 4-6 4 6 5-4-1.5 9z',
  trend:'M3 17l6-6 4 4 8-8|M15 7h6v6',
  flag:'M5 21V4|M5 4h11l-2 4 2 4H5',
  thumb:'M7 10v10H4V10z|M7 10l4-7c1.5 0 2.5 1.2 2.2 2.7L12.6 9H19a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7',
  share:'M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7|M12 3v12|M8 7l4-4 4 4',
  image:'M4 5h16v14H4z|M4 16l5-5 4 4 3-3 4 4|M15.5 9.5h.01',
  send:'M4 12 20 4l-6 16-3-7z|M11 13l9-9',
  help2:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z|M9.5 9.4a2.6 2.6 0 1 1 3.4 2.5c-.6.2-.9.8-.9 1.4v.7|M12 17h.01',
  dots:'M5 12h.01|M12 12h.01|M19 12h.01',
  search:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z|M20 20l-4.2-4.2',
  camera:'M4 8h3.2l1.8-2.5h6L16.8 8H20v11H4z|M12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  sun:'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z|M12 2.5v2|M12 19.5v2|M5.3 5.3l1.4 1.4|M17.3 17.3l1.4 1.4|M2.5 12h2|M19.5 12h2|M5.3 18.7l1.4-1.4|M17.3 6.7l1.4-1.4',
  moon:'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z',
  logout:'M9.5 4H5v16h4.5|M15.5 8l4 4-4 4|M19.5 12H9',
  down:'M6 9.5l6 6 6-6',
  trash:'M4 7h16|M9 7V4.5h6V7|M6 7l1 13h10l1-13',
  clipboard:'M9 3.5h6v3H9z|M9 5H6.5A1.5 1.5 0 0 0 5 6.5v13A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-13A1.5 1.5 0 0 0 17.5 5H15|M9 12h6|M9 16h4'
};
const ic = (n,s=18) => P[n] ? `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n].split('|').map(d=>`<path d="${d}"/>`).join('')}</svg>` : '';

/* --------------------------------------------------------------------------
   MODELO
   Cada paso de la ruta tiene un tipo:
     k:'c' curso de contenido (lecciones) · k:'p' formación premium (módulos) · k:'t' herramienta IA
   -------------------------------------------------------------------------- */
const LEVELS = {
  blanco:{ num:1, i:'box', n:'Blanco', verb:'Importa', color:'var(--dg-blanco)', plan:'go',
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
  rojo:{ num:2, i:'cart', n:'Rojo', verb:'Vende', color:'var(--dg-rojo)', plan:'go',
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
  verde:{ num:3, i:'trend', n:'Verde', verb:'Escala', color:'var(--dg-verde)', plan:'max',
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
  dorado:{ num:4, i:'crown', n:'Dorado', verb:'Construye empresa', color:'var(--dg-dorado)', plan:'max',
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
  feed:'todo', liked:new Set(), mine:[], extra:{}, postCat:null, draft:'',
  onb:{ video:false, cls:false, hidden:false }, survey:{},
  theme:'light', photo:null, chat:[], aiOpen:false,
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
  { d:9,  lv:'blanco', t:'Sesión de preguntas: costeo de importación', coach:'Coach de Importación', h:'12:00 m.', past:true, q:true },
  { d:15, lv:'blanco', t:'Cómo validar un producto antes de importar', coach:'Coach de Importación', h:'7:00 p.m.' },
  { d:16, lv:'blanco', t:'Sesión de preguntas: validación de producto', coach:'Coach de Importación', h:'12:00 m.', q:true },
  { d:18, lv:'rojo',   t:'Cómo convertir inventario en ventas por WhatsApp', coach:'Coach E-commerce', h:'7:00 p.m.' },
  { d:19, lv:'rojo',   t:'Sesión de preguntas: ventas por WhatsApp', coach:'Coach E-commerce', h:'12:00 m.', q:true },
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
  { lv:'blanco', i:'box',    t:'Primera importación completada', w:'Miembro CDI' },
  { lv:'rojo',   i:'trophy', t:'Dragón Rojo desbloqueado', w:'Miembro CDI' },
  { lv:'rojo',   i:'truck',  t:'Primeras 10 entregas realizadas', w:'Miembro CDI' },
  { lv:'dorado', i:'crown',  t:'Nueva marca creada', w:'Miembro CDI' }
];
const NEWS = [
  { i:'box',   t:'Nuevo recurso disponible en la caja de herramientas', k:'Recurso' },
  { i:'cal',   t:'Nueva sesión agregada al calendario de Dragón Rojo', k:'Sesión' },
  { i:'zap',   t:'Actualización de ImportTools', k:'Plataforma' },
  { i:'spark', t:'Nuevo beneficio de aliado para miembros CDI', k:'Beneficio' },
  { i:'mega',  t:'Nueva masterclass disponible', k:'Formación' }
];

/* Muro de la comunidad — publicaciones ficticias de demostración */
const FEED_CATS = [
  { k:'todo',           n:'Todo',           i:'grid' },
  { k:'anuncios',       n:'Anuncios',       i:'mega' },
  { k:'presentaciones', n:'Presentaciones', i:'user' },
  { k:'preguntas',      n:'Preguntas',      i:'help2' },
  { k:'logros',         n:'Logros',         i:'trophy' },
  { k:'networking',     n:'Networking',     i:'users' },
  { k:'clases',         n:'Clases en vivo', i:'cal' },
  { k:'logistica',      n:'Logística',      i:'truck' }
];
const CAT_NAME = { anuncios:'Anuncios', presentaciones:'Presentaciones', preguntas:'Preguntas', logros:'Logros', networking:'Networking',
  clases:'Clases en vivo', logistica:'Logística', general:'Publicación' };
/* Al publicar, el miembro elige una categoría (así el muro se puede filtrar) */
const POST_CATS = [
  { k:'presentaciones', n:'Presentación', i:'user',   c:'#E8541E' },
  { k:'preguntas',      n:'Pregunta',     i:'help2',  c:'#2563EB' },
  { k:'logros',         n:'Logro',        i:'trophy', c:'#C08A1E' },
  { k:'networking',     n:'Networking',   i:'users',  c:'#16A34A' }
];
const NEXT_CLASS = SESSIONS.find(x => x.d >= TODAY && !x.q);
const TEAM = { n:'Equipo CDI', team:true };
const POSTS = [
  { id:'p1', a:TEAM, cat:'anuncios', pin:true, t:'Fijado · 3 días',
    x:'¡Bienvenido al Círculo! 👋 En este video te mostramos cómo funciona la plataforma y cómo sacarle el máximo provecho. Tu primera tarea: preséntate con una publicación en la categoría Presentaciones y cuéntanos quién eres y qué quieres importar.',
    card:{ k:'video' }, r:148, rx:['👍','❤️','🔥'], c:36,
    cm:[{ a:{n:'Sofía Ramírez', lv:'blanco'}, x:'¡Hola a todos! Quiero importar accesorios para mascotas 🐶', t:'2 d' },
        { a:{n:'Julián Torres', lv:'blanco'}, x:'Hola, empiezo hoy. Me interesa la línea de hogar.', t:'1 d' }] },
  { id:'pq', a:TEAM, cat:'clases', pin:true, open:true, t:'Fijado · hoy',
    x:`📝 Preguntas para la próxima clase en vivo: «${NEXT_CLASS.t}» (${NEXT_CLASS.d} sep, ${NEXT_CLASS.h}). Déjanos tu pregunta en los comentarios. Las respondemos en vivo y, si no alcanzamos, las respondemos aquí mismo.`,
    card:{ k:'live' }, r:23, rx:['👍'], c:14,
    cm:[{ a:{n:'Andrés Pineda', lv:'blanco'}, x:'¿Qué es lo primero que miran para saber si un producto sí se vende?', t:'3 h' },
        { a:{n:'Sofía Ramírez', lv:'blanco'}, x:'¿Cuántas unidades recomiendan para una primera prueba?', t:'1 h' }] },
  { id:'p8', a:{n:'Camila Ortiz', lv:'blanco'}, cat:'presentaciones', t:'hace 40 min',
    x:'¡Hola, Círculo! 👋 Soy Camila, tengo una tienda online de accesorios y quiero empezar a importar directamente para mejorar mis márgenes. ¡Feliz de estar aquí y de aprender con ustedes!',
    r:31, rx:['👋','❤️'], c:12,
    cm:[{ a:TEAM, x:'¡Bienvenida, Camila! Empieza por Mentalidad del importador y nos vemos en la clase en vivo. 🐉', t:'20 min' }] },
  { id:'p2', a:{n:'Laura Méndez', lv:'rojo'}, cat:'logros', t:'hace 2 h',
    x:'¡Llegó mi primera importación! 🎉 Hace 3 meses no sabía ni qué era un proveedor. Gracias al Termómetro elegí bien el producto y esta semana ya vendí las primeras unidades. ¡Vamos por Dragón Rojo!',
    card:{ k:'photo', i:'box', c:'rojo', cap:'Primera importación completada' }, r:86, rx:['🎉','❤️','👍'], c:24,
    cm:[{ a:TEAM, x:'¡Felicitaciones, Laura! Este es exactamente el camino. 🐉', t:'1 h' },
        { a:{n:'Andrés Pineda', lv:'blanco'}, x:'¡Qué crack! ¿Por qué canal estás vendiendo?', t:'45 min' }] },
  { id:'p3', a:{n:'Andrés Pineda', lv:'blanco'}, cat:'preguntas', t:'hace 5 h',
    x:'Pregunta: estoy en la lección de costos reales y la calculadora me da un costo por unidad muy alto para una carga pequeña. ¿A alguien más le pasó? ¿Qué revisaron primero?',
    r:12, rx:['👍'], c:9,
    cm:[{ a:{n:'Coach de Importación', coach:true}, x:'Buena pregunta, Andrés. Revisa la lección 4 de Costos reales: ahí comparamos los costos según el volumen. Lo vemos también en la clase en vivo del 15.', t:'4 h' }] },
  { id:'p9', a:{n:'Mateo Gómez', lv:'rojo'}, cat:'networking', t:'hace 6 h',
    x:'¿Alguien en Bogotá que quiera compartir el envío de una carga pequeña? Busco con quién consolidar para bajar el costo del flete. Escríbanme por aquí 🙌',
    r:9, rx:['👍'], c:5, cm:[] },
  { id:'p4', a:TEAM, cat:'logistica', t:'12 sep',
    x:'📦 Nueva llegada del consolidado CDI. Las nuevas cargas ya están en bodega. Revisa las novedades logísticas de esta semana y, si tu carga venía en este consolidado, espera el mensaje del equipo de logística.',
    card:{ k:'photo', i:'truck', c:'blanco', cap:'Consolidado CDI · Llegada a bodega' }, r:64, rx:['👍','🔥'], c:15, cm:[] },
  { id:'p5', a:TEAM, cat:'anuncios', t:'10 sep',
    x:'🔥 Nuevo taller disponible: validación de producto antes de negociar con proveedores. Agéndate a la próxima clase en vivo, es para todos los niveles.',
    card:{ k:'link', href:'#/en-vivo', i:'cal', t:'Ver el calendario de clases', s:'Clases en vivo' }, r:41, rx:['👍','❤️'], c:7, cm:[] },
  { id:'p6', a:{n:'Valentina Ruiz', lv:'dorado'}, cat:'logros', t:'9 sep',
    x:'Hoy registramos nuestra propia marca 👑 Pasamos de importar productos genéricos a tener nuestra línea. Lo que más me ayudó fue la formación de Marca & Contenido.',
    card:{ k:'photo', i:'crown', c:'dorado', cap:'Nueva marca creada' }, r:112, rx:['❤️','🎉','👍'], c:31, cm:[] },
  { id:'p7', a:TEAM, cat:'anuncios', t:'8 sep',
    x:'🛠️ Nuevo recurso: actualizamos la calculadora de costos de importación. Ya la tienes en Recursos.',
    card:{ k:'link', href:'#/recursos', i:'calc', t:'Calculadoras de importación', s:'Recursos · Calcular' }, r:38, rx:['👍'], c:4, cm:[] }
];
/* Clasificación por participación (30 días) — puntos de demostración */
const BOARD = [
  { n:'Laura Méndez', lv:'rojo', p:312 }, { n:'Valentina Ruiz', lv:'dorado', p:287 }, { n:'Andrés Pineda', lv:'blanco', p:198 },
  { n:'Sofía Ramírez', lv:'blanco', p:143 }, { n:'Mateo Gómez', lv:'rojo', p:96 }, { n:'Julián Torres', lv:'blanco', p:61 }
];
const PTS = { post:10, comment:3, step:5 };
/* Avatares: iniciales con un color por persona */
const AV_COLORS = ['#E8541E','#2563EB','#16A34A','#C08A1E','#9333EA','#DB2777','#0891B2'];
const initials = n => n.split(' ').map(w => w[0]).slice(0,2).join('').toUpperCase();
const avColor = n => AV_COLORS[[...n].reduce((a,c) => a + c.charCodeAt(0), 0) % AV_COLORS.length];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));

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
const RES_IC = {
  'Termómetro del Importador':'thermo', 'Lista de proveedores':'list', 'Catálogo y tendencias':'trend',
  'Calculadoras de importación':'calc', 'Calculadora aérea y marítima':'globe', 'Flujo de caja':'dollar',
  'GPS del Importador':'pin', 'Guía de primeros pasos':'compass', 'Plantillas de proveedores':'clipboard', 'Glosario':'book'
};
const resIcon = name => RES_IC[name] || 'file';
const resGroup = name => { const g = RESOURCES.find(r => r.items.includes(name)); return g ? `${g.g} · ${g.d.toLowerCase()}` : 'Recurso'; };

/* --------------------------------------------------------------------------
   NAVEGACIÓN — rutas con #
   -------------------------------------------------------------------------- */
const NAV = [
  { v:'comunidad', h:'comunidad', n:'Comunidad', m:'Comunidad', i:'users' },
  { v:'home', h:'inicio', n:'Inicio', m:'Inicio', i:'home' },
  { v:'cursos', h:'cursos', n:'Mis cursos', m:'Cursos', i:'book' },
  { v:'sesiones', h:'en-vivo', n:'Clases en vivo', m:'En vivo', i:'cal' },
  { v:'recursos', h:'recursos', n:'Recursos', m:'Recursos', i:'grid' },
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

/* Encabezado tipo Skool: marca y usuario arriba, secciones en pestañas debajo */
const LOGO = 'marca/cdi-logo-claro.png';
const ICON = 'marca/cdi-icono.png';
const LOGO_DARK = 'marca/cdi-logo.png';
const logoHTML = () => `<img class="logo-img logo-light" src="${LOGO}" alt="Círculo de Importadores" width="489" height="108"><img class="logo-img logo-dark" src="${LOGO_DARK}" alt="Círculo de Importadores" width="489" height="108">`;
const meAv = (size=36) => STATE.photo
  ? `<span class="av me" style="width:${size}px;height:${size}px"><img src="${STATE.photo}" alt=""></span>`
  : `<span class="av me" style="width:${size}px;height:${size}px;--av:#E8541E;font-size:${Math.round(size * .36)}px">CM</span>`;
const segHTML = () => `<div class="seg" role="group" aria-label="Cambiar plan del prototipo">
  <button data-plan="go" class="${!isMax() ? 'on' : ''}">GO</button>
  <button data-plan="max" class="${isMax() ? 'on' : ''}">MAX</button></div>`;

function headerHTML(){
  const sec = SECTION[STATE.view] || STATE.view;
  return `<header class="topbar">
    <div class="tb-in">
      <a class="brand" href="#/inicio" aria-label="Inicio">${logoHTML()}</a>
      <div class="search" id="search">
        <span class="s-ic">${ic('search',18)}</span>
        <input id="q" type="search" placeholder="Buscar cursos, recursos, clases…" autocomplete="off" spellcheck="false"
          role="combobox" aria-label="Buscar en la plataforma" aria-controls="search-res" aria-expanded="false" aria-autocomplete="list">
        <kbd>/</kbd>
        <div class="search-res" id="search-res" role="listbox" aria-label="Resultados" hidden></div>
      </div>
      <div class="tb-right">
        <button class="icon-btn search-m" data-search-open aria-label="Buscar">${ic('search',20)}</button>
        <div class="proto" title="Solo para el prototipo: ver la plataforma como GO o MAX"><span class="proto-lb">Prototipo</span>${segHTML()}</div>
        <span class="plan-badge ${isMax() ? 'max' : ''}">CDI ${isMax() ? 'MAX' : 'GO'}</span>
        <div class="me">
          <button class="me-btn" data-menu aria-haspopup="menu" aria-expanded="false" aria-controls="menu" aria-label="Mi cuenta">${meAv(36)}<span class="who-name">Carlos Mejía</span>${ic('down',16)}</button>
          <div class="menu card" id="menu" role="menu" hidden>
            <div class="menu-me">${meAv(48)}<div><b>Carlos Mejía</b><span>CDI ${isMax() ? 'MAX' : 'GO'} · ${levelName(currentCourse().lv)}</span></div></div>
            <button class="menu-it" role="menuitem" data-photo>${ic('camera',18)} ${STATE.photo ? 'Cambiar foto de perfil' : 'Subir foto de perfil'}</button>
            ${STATE.photo ? `<button class="menu-it" role="menuitem" data-photo-del>${ic('trash',18)} Quitar foto</button>` : ''}
            <button class="menu-it" role="menuitem" data-password>${ic('lock',18)} Cambiar contraseña</button>
            <div class="menu-theme"><span>Apariencia</span>
              <div class="seg" role="group" aria-label="Apariencia">
                <button data-theme-set="light" class="${STATE.theme === 'light' ? 'on' : ''}" aria-pressed="${STATE.theme === 'light'}">${ic('sun',14)} Claro</button>
                <button data-theme-set="dark" class="${STATE.theme === 'dark' ? 'on' : ''}" aria-pressed="${STATE.theme === 'dark'}">${ic('moon',14)} Oscuro</button>
              </div></div>
            <hr>
            <a class="menu-it" role="menuitem" href="${navHref('soporte')}">${ic('help',18)} Ayuda y soporte</a>
            <button class="menu-it" role="menuitem" data-toast="Cerrar sesión — demostración">${ic('logout',18)} Cerrar sesión</button>
          </div>
        </div>
      </div>
    </div>
    <nav class="tabs" aria-label="Principal"><div class="tabs-in">
      ${NAV.map(it => `<a class="tab-link ${sec === it.v ? 'on' : ''}" href="${navHref(it.v)}" ${sec === it.v ? 'aria-current="page"' : ''}>${ic(it.i,16)}<span>${it.n}</span></a>`).join('')}
    </div></nav>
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
const chip = st => `<span class="chip chip-${st}">${ic(st === 'done' ? 'check' : (st === 'now' ? 'playc' : 'circle'),12)}${STATE_LABEL[st]}</span>`;
const lvIc = (k, s=16) => `<span class="lv-ic" style="--c:${LEVELS[k].color}">${ic(LEVELS[k].i, s)}</span>`;
/* Encabezado de sección con ícono */
const bh = (icon, title, right='') => `<div class="block-head"><span class="bh-ic">${ic(icon,16)}</span><h3>${title}</h3>${right}</div>`;
/* Encabezado de página con ícono */
const ph = (icon, title, desc, extra='') => `<div class="page-head">
  <span class="ph-ic">${ic(icon,24)}</span>
  <div><h1>${title}</h1><p>${desc}</p>${extra}</div></div>`;
/* Dato corto con ícono: "7 lecciones", "7:00 p.m." */
const fact = (icon, txt, cls='') => `<span class="fact ${cls}">${ic(icon,15)}<span>${txt}</span></span>`;

/* Portada de curso: premium usa su propia portada; contenido usa el color del nivel */
function coverHTML(s, size){
  if(s.k === 'p'){
    return `<span class="cover cover-p ${size || ''}" style="background:${s.cover}">
      <span class="cv-badge">${ic('spark',11)} MAX</span>
      <span class="cv-t">${(s.coverT || s.t).replace('\n','<br>')}</span>
      <span class="cv-s">${s.coverS || s.by || ''}</span></span>`;
  }
  return `<span class="cover ${size || ''}" style="--c:${LEVELS[s.lv].color}">
    <span class="cv-tag">${ic(LEVELS[s.lv].i,12)} Paso ${s.ix + 1}</span>
    <span class="cv-ic">${ic(s.i, size === 'lg' ? 34 : 26)}</span></span>`;
}
/* Ruta de ubicación; en el celular se reduce a un solo enlace para volver un nivel */
const crumbs = items => `<nav class="crumbs" aria-label="Ubicación">${items.map((x,i) =>
  i < items.length - 1
    ? `<a href="${x[1]}" class="${i === items.length - 2 ? 'up' : ''}"><span class="back-ic">${ic('left',15)}</span>${i === 0 ? ic('book',14) : ''}${x[0]}</a>${ic('right',13)}`
    : `<span aria-current="page">${x[0]}</span>`).join('')}</nav>`;

/* --------------------------------------------------------------------------
   INICIO — en 5 segundos: dónde estoy, cuánto llevo, qué sigue
   -------------------------------------------------------------------------- */
function viewHome(){
  const c = currentCourse(), L = LEVELS[c.lv], j = nextLesson(c), T = total(c);
  const all = overallPct(), fresh = all === 0, finished = all >= 100;
  const lessonsDone = available().map(k => levelSum(k)[0]).reduce((a,b) => a + b, 0);
  const up = visibleSessions().filter(x => !x.past);
  const ses = up.find(x => x.lv === c.lv) || up[0];

  const hello = `<header class="hello">
    <h1>Hola, Carlos</h1>
    <p>${fresh ? 'Bienvenido al Círculo. Tu primera lección te está esperando.' : `Vas en el Nivel ${L.num} · ${levelName(c.lv)}. Sigue donde quedaste.`}</p>
  </header>`;



  const resume = `<section class="resume" aria-label="Continuar aprendiendo">
    <a class="resume-media" href="${href.leccion(c.id, j)}" aria-label="Reproducir ${Unit(c).toLowerCase()} ${j + 1}">
      ${coverHTML(c, 'lg')}<span class="play-btn">${ic('play',24)}</span>
    </a>
    <div class="resume-body">
      <div class="kicker">${ic(finished ? 'award' : (fresh ? 'flag' : 'playc'),15)} ${finished ? 'Completaste tu ruta' : (fresh ? 'Empieza aquí' : 'Continúa donde quedaste')}</div>
      <h2>${c.t}</h2>
      <div class="facts">${fact('video', `${Unit(c)} ${j + 1} de ${T}`)}${fact(L.i, levelName(c.lv))}</div>
      ${fresh ? '' : `<div class="progress">${bar(coursePct(c))}<span>${coursePct(c)}% del curso</span></div>`}
      <a class="btn btn-primary btn-lg" href="${href.leccion(c.id, j)}">${ic('play',18)} ${finished ? 'Repasar' : (fresh ? 'Empezar' : 'Continuar')} ${Unit(c).toLowerCase()} ${j + 1}</a>
    </div>
  </section>`;

  const route = `<section class="block">
    ${bh('route', 'Tu ruta de aprendizaje', `<a class="link" href="${href.cursos()}">Ver todos los cursos ${ic('right',14)}</a>`)}
    ${routeHTML()}
  </section>`;

  const max = isMax() ? `<section class="block">
    ${bh('spark', 'Incluido en tu plan MAX')}
    <div class="list-card">
      <a class="li" href="${href.curso('verde-2')}"><span class="li-ic gold">${ic('layers',18)}</span>
        <span class="li-tx"><b>Fluxi completo</b><span>Infraestructura e-commerce · ${coursePct(COURSES['verde-2'])}%</span></span>${ic('right',16)}</a>
      <a class="li" href="${href.curso('dorado-4')}"><span class="li-ic gold">${ic('mega',18)}</span>
        <span class="li-tx"><b>Marca &amp; Contenido</b><span>Formación con Julián Otálora</span></span>${ic('right',16)}</a>
      <button class="li" data-agents><span class="li-ic gold">${ic('bot',18)}</span>
        <span class="li-tx"><b>Equipo IA CDI</b><span>Agentes de Oferta, Marca y Ventas</span></span>${ic('right',16)}</button>
    </div>
  </section>` : '';

  const live = ses ? `<div class="side-live">
      ${bh('cal', 'Próxima clase en vivo', `<a class="link" href="${navHref('sesiones')}">Ver todas ${ic('right',14)}</a>`)}
      <div class="card live">
        <div class="date-box"><b>${ses.d}</b><span>sep</span></div>
        <div class="live-tx">
          <span class="lv-tag" style="--c:${LEVELS[ses.lv].color}">${ic(LEVELS[ses.lv].i,13)}${levelName(ses.lv)}</span>
          <h4>${ses.t}</h4>
          <div class="facts sm">${fact('clock', ses.h)}${fact('user', ses.coach)}</div>
        </div>
        <button class="btn btn-secondary btn-block" data-toast="Clase agendada — demostración">${ic('calplus',16)} Agendar</button>
      </div>
    </div>` : '';

  const quick = `<section class="block">
      ${bh('tools', 'Herramientas a la mano', `<a class="link" href="${navHref('recursos')}">Ver recursos ${ic('right',14)}</a>`)}
      <div class="list-card">
        <button class="li" data-toast="ImportTools — demostración"><span class="li-ic">${ic('zap',18)}</span>
          <span class="li-tx"><b>ImportTools</b><span>Valida, calcula y sigue tu importación</span></span>${ic('arrowur',16)}</button>
        <button class="li" data-toast="Calculadoras de importación — recurso de demostración"><span class="li-ic">${ic('calc',18)}</span>
          <span class="li-tx"><b>Calculadoras de importación</b><span>Costo real antes de pagar</span></span>${ic('arrowur',16)}</button>
        <button class="li" data-toast="Termómetro del Importador — recurso de demostración"><span class="li-ic">${ic('thermo',18)}</span>
          <span class="li-tx"><b>Termómetro del Importador</b><span>Puntúa tu idea de producto</span></span>${ic('arrowur',16)}</button>
      </div>
    </section>`;

  const side = `<aside class="home-side">
    <div class="card side-card">
      <div class="sc-cover"><img src="${ICON}" alt="" width="56" height="56"><span class="plan-badge ${isMax() ? 'max' : ''}">CDI ${isMax() ? 'MAX' : 'GO'}</span></div>
      <div class="sc-body">
        <b>Círculo de Importadores</b>
        <span class="sc-sub">${isMax() ? 'Ecosistema completo' : 'Importar + vender'}</span>
        <div class="sc-stats">
          <div><b>${L.num}</b><span>Nivel</span></div>
          <div><b>${all}%</b><span>Tu ruta</span></div>
          <div><b>${lessonsDone}</b><span>Lecciones</span></div>
        </div>
        <div class="sc-level">${lvIc(c.lv,16)}<span><b>${levelName(c.lv)}</b>${L.short}</span></div>
        <a class="btn btn-secondary btn-block" href="${href.cursos()}">${ic('book',16)} Ver mi ruta</a>
      </div>
    </div>
    ${live}
  </aside>`;

  return `<div class="view home">
    <div class="home-main">${hello}${onbHTML(true)}${resume}${route}${max}${quick}</div>
    ${side}
  </div>`;
}

/* Los 4 niveles en orden: se usa en Inicio y en Mis cursos */
function routeHTML(selected){
  return `<ol class="route">${ORDER.map(k => {
    const L = LEVELS[k], st = levelState(k), p = levelPct(k);
    const mark = st === 'done' ? ic('check',14) : (st === 'locked' ? ic('lock',13) : L.num);
    const status = st === 'now' ? (p ? `En curso · ${p}%` : 'Empieza aquí') : STATE_LABEL[st];
    const stIc = { done:'checkc', now:'playc', next:'circle', locked:'lock' }[st];
    return `<li><a class="rstep is-${st} ${selected === k ? 'sel' : ''}" style="--c:${L.color}" href="${href.cursos(k)}" ${selected === k ? 'aria-current="true"' : ''}>
      <span class="rs-top"><span class="rs-mark">${mark}</span><span class="rs-ic">${ic(L.i,20)}</span></span>
      <span class="rs-tx"><b>${levelName(k)}</b><span class="rs-verb">${L.verb}</span></span>
      <span class="rs-st">${ic(stIc,13)}${status}</span>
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
  const courses = L.steps.filter(s => s.k !== 't').length, tools = L.steps.length - courses;

  const head = `<section class="level-head" style="--c:${L.color}">
    <div class="lh-main">
      <div class="lh-title">${lvIc(k,24)}<div>
        <div class="kicker">${levelLabel(k)}</div>
        <h2>${levelName(k)}</h2></div></div>
      <p>${L.obj}</p>
      ${L.etapa ? `<p class="stage">${ic('flag',15)}<span><b>${L.etapa}.</b> ${L.etapaSub}</span></p>` : ''}
      <div class="facts">${fact('book', `${courses} cursos`)}${tools ? fact('bot', `${tools} herramienta${tools === 1 ? '' : 's'} IA`, 'gold') : ''}${fact('video', `${t} ${L.steps.some(x => x.k === 'p') ? 'lecciones y módulos' : 'lecciones'}`)}</div>
    </div>
    ${locked ? `<div class="lh-side locked">
        <span class="lock-ic">${ic('lock',20)}</span>
        <b>Este nivel está incluido en CDI MAX</b>
        <span>Cuando completes Blanco y Rojo, el camino continúa aquí.</span>
        <button class="btn btn-gold" data-modal>${ic('spark',15)} Conocer CDI MAX</button>
      </div>`
      : `<div class="lh-side">
        <div class="lh-pct"><b>${pct(d,t)}%</b><span>${d} de ${t} completadas</span></div>
        ${bar(pct(d,t), L.color)}
        ${cta}
      </div>`}
    ${locked ? '' : `<div class="mission"><span class="ms-ic">${ic('target',18)}</span><div><span>Misión del nivel</span><b>${L.mision}</b><small>${L.misionNota}</small></div></div>`}
  </section>`;

  return `<div class="view">
    ${ph('book', 'Mis cursos', 'Tu ruta tiene 4 niveles. Avanza en orden: cada nivel te prepara para el siguiente.')}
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
        <div class="cc-kick">${ic('spark',12)} Paso ${n} · Herramienta IA</div>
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
      ${s.k === 'p' ? `<div class="cc-kick gold">${ic('spark',12)} Paso ${n} · Formación premium</div>` : ''}
      <h4>${s.t}</h4>
      ${s.by ? `<div class="by">${ic('user',13)} ${s.by}</div>` : ''}
      <p>${s.d || s.desc}</p>
      <div class="cc-foot">
        ${fact(s.k === 'p' ? 'layers' : 'video', `${T} ${units(s,T)}`)}${s.res ? fact('file', `${s.res.length} recursos`) : ''}${tag}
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
        <div class="kicker">${ic(L.i,15)} ${levelLabel(s.lv)} · Paso ${s.ix + 1}</div>
        <h1>${s.t}</h1>
        ${s.by ? `<div class="by">${ic('user',14)} ${s.by}</div>` : ''}
        <p>${s.d || s.desc}</p>
        <div class="facts">${fact(s.k === 'p' ? 'layers' : 'video', `${T} ${units(s,T)}`)}${fact('checkc', `${d} completad${s.k === 'p' ? 'os' : 'as'}`, d ? 'green' : '')}${s.res ? fact('file', `${s.res.length} materiales`) : ''}</div>
        <div class="progress">${bar(pct(d,T), st === 'done' ? 'var(--green)' : '')}<span>${pct(d,T)}%</span></div>
        <a class="btn btn-primary btn-lg" href="${href.leccion(s.id, target)}">${ic('play',18)} ${cta}</a>
      </div>
    </section>

    <section class="block">
      ${bh('list', 'Contenido del curso', `<span class="muted">${T} ${units(s,T)}</span>`)}
      <ol class="lessons card">${lessonsHTML(s, -1)}</ol>
    </section>
    ${materialsHTML(s)}
  </div>`;
}

function lessonsHTML(s, current){
  return Array.from({ length: total(s) }, (_, j) => {
    const st = lessonState(s, j), on = j === current;
    const icon = st === 'done' ? 'check' : (st === 'now' || on ? 'play' : 'video');
    const note = on ? 'Viendo ahora' : (st === 'done' ? 'Completada' : (st === 'now' ? 'Siguiente' : ''));
    return `<li><a class="lesson is-${st} ${on ? 'on' : ''}" href="${href.leccion(s.id, j)}" ${on ? 'aria-current="true"' : ''}>
      <span class="ls-ic">${ic(icon,14)}</span>
      <span class="ls-nm">${Unit(s)} ${j + 1}</span>
      <span class="ls-st">${note}</span>
    </a></li>`;
  }).join('');
}

function materialsHTML(s){
  if(!s.res || !s.res.length) return '';
  return `<section class="block">
    ${bh('file', 'Material complementario')}
    <div class="list-card">
      ${s.res.map(r => `<button class="li" data-toast="${r} — recurso de demostración"><span class="li-ic">${ic(resIcon(r),18)}</span>
        <span class="li-tx"><b>${r}</b><span>${resGroup(r)}</span></span>${ic('arrowur',16)}</button>`).join('')}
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
    ? `<button class="btn btn-done" data-complete="${j}" aria-pressed="true" title="Toca para desmarcar">${ic('checkc',17)} Completada</button>
       <a class="btn btn-primary" href="${nextHref}">${nextLabel} ${ic('right',17)}</a>`
    : `<button class="btn btn-primary" data-complete="${j}" aria-pressed="false">${ic('checkc',17)} Marcar como completada</button>
       <a class="btn btn-secondary" href="${nextHref}">${nextLabel} ${ic('right',17)}</a>`;

  return `<div class="view view-lesson">
    ${crumbs([['Mis cursos', href.cursos()], [levelName(s.lv), href.cursos(s.lv)], [s.t, href.curso(s.id)], [`${U} ${j + 1}`]])}
    <div class="lesson-layout">
      <div class="lesson-main">
        <div class="player" style="${s.k === 'p' ? `background:${s.cover}` : `--c:${LEVELS[s.lv].color}`}">
          <span class="player-tag">${ic('video',13)} Video de demostración</span>
          <button class="play-big" data-toast="Aquí se reproduce el video de la ${U.toLowerCase()}" aria-label="Reproducir video">${ic('play',30)}</button>
        </div>

        <div class="lesson-head">
          <div class="facts">${fact('video', `${U} ${j + 1} de ${T}`)}${fact(LEVELS[s.lv].i, levelName(s.lv))}${isDone ? fact('checkc', 'Completada', 'green') : ''}</div>
          <h1>${s.t}</h1>
        </div>
        <div class="lesson-actions">
          ${actions}
          ${prev ? `<a class="link prev" href="${prev}">${ic('left',14)} ${U} anterior</a>` : ''}
        </div>

        <section class="lesson-about">
          ${bh('info', 'Sobre este curso')}
          <p>${s.d || s.desc}</p>
        </section>
        ${materialsHTML(s)}
        ${j === T - 1 ? surveyHTML(s) : ''}
      </div>

      <aside class="lesson-side card">
        <div class="side-head">
          <b>${ic('list',16)} Contenido del curso</b>
          <div class="progress sm">${bar(coursePct(s), coursePct(s) >= 100 ? 'var(--green)' : '')}<span>${done(s)}/${T}</span></div>
        </div>
        <ol class="lessons">${lessonsHTML(s, j)}</ol>
      </aside>
    </div>
  </div>`;
}

/* Formulario al terminar cada curso: ayuda a mejorar el contenido */
function surveyHTML(s){
  const sv = STATE.survey[s.id];
  if(sv) return `<section class="block"><div class="card survey done">${ic('checkc',22)}<div><b>¡Gracias por tu respuesta!</b>
    <span>Calificaste este curso con ${sv.r} de 5. Tu opinión nos ayuda a mejorar el contenido.</span></div></div></section>`;
  return `<section class="block">
    ${bh('clipboard', 'Formulario del curso')}
    <form class="card survey" data-survey="${s.id}">
      <p>Terminaste ${esc(s.t)}. Cuéntanos cómo te fue: tus respuestas nos ayudan a mejorar el contenido.</p>
      <fieldset class="stars"><legend>¿Qué tan útil fue este curso?</legend>
        ${[5,4,3,2,1].map(n => `<input type="radio" name="r" id="r-${n}" value="${n}"><label for="r-${n}" title="${n} de 5">★</label>`).join('')}
      </fieldset>
      <label class="sv-lb">¿Qué te faltó o qué mejorarías? <span>(opcional)</span>
        <textarea name="t" rows="3" placeholder="Escribe aquí…"></textarea></label>
      <div class="sv-foot"><button class="btn btn-primary btn-sm">Enviar respuesta</button><span class="note">Prototipo: no se envía</span></div>
    </form>
  </section>`;
}

/* --------------------------------------------------------------------------
   CLASES EN VIVO — próximas primero, calendario al lado
   -------------------------------------------------------------------------- */
function viewSesiones(){
  const list = visibleSessions();
  const levels = available();
  const filters = `<div class="filters" role="group" aria-label="Filtrar por nivel">
    <button class="filter ${STATE.filter === 'todas' ? 'on' : ''}" data-filter="todas">${ic('grid',14)} Todas</button>
    ${levels.map(k => `<button class="filter ${STATE.filter === k ? 'on' : ''}" data-filter="${k}" style="--c:${LEVELS[k].color}">${ic(LEVELS[k].i,14)}${LEVELS[k].n}</button>`).join('')}
  </div>`;

  const cal = `<div class="calendar card">
    <div class="cal-head"><h3>${ic('cal',16)} Septiembre 2026</h3>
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
      <div class="day-title">${ic('clock',14)} ${STATE.day} de septiembre</div>
      ${(() => { const dl = list.filter(s => s.d === STATE.day);
        return dl.length ? dl.map(s => sessRow(s, true)).join('') : `<p class="empty-day">${ic('cal',16)} No hay clases este día.</p>`; })()}
    </div>
  </div>`;

  const next = list.filter(s => !s.past);
  return `<div class="view">
    ${ph('cal', 'Clases en vivo', 'Sesiones de acompañamiento con los coaches. Cada clase pertenece a un nivel de tu ruta.',
      demoTag('Calendario de demostración · no es la programación real de CDI'))}
    <ol class="how card" aria-label="Cómo funcionan las clases">
      <li><span class="how-ic">${ic('video',18)}</span><div><b>1. Clase en vivo</b><span>Un coach enseña un tema de tu nivel.</span></div></li>
      <li><span class="how-ic">${ic('zap',18)}</span><div><b>2. Implementa</b><span>Aplica lo visto en tu negocio.</span></div></li>
      <li><span class="how-ic">${ic('help2',18)}</span><div><b>3. Sesión de preguntas</b><span>Al día siguiente resolvemos tus dudas. También puedes dejarlas en la comunidad.</span></div></li>
    </ol>
    ${filters}
    <div class="live-layout">
      <section>
        ${bh('mega', 'Próximas clases', `<span class="muted">${next.length}</span>`)}
        <div class="card sess-list">${next.length ? next.map((s,i) => sessRow(s, false, i === 0)).join('') : `<p class="empty-day">${ic('cal',16)} No hay clases próximas para este nivel.</p>`}</div>
      </section>
      <section>
        ${bh('grid', 'Calendario')}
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
      <span class="lv-tag" style="--c:${L.color}">${ic(L.i,13)}${levelName(s.lv)}</span>${s.q ? `<span class="q-tag">${ic('help2',12)} Preguntas</span>` : ''}
      <h4>${s.t}</h4>
      <div class="facts sm">${fact('clock', s.h)}${fact('user', s.coach)}</div>
    </div>
    ${s.past
      ? `<button class="btn btn-secondary btn-sm" data-toast="Repetición de la clase — demostración">${ic('video',15)} Ver repetición</button>`
      : `<button class="btn ${primary ? 'btn-primary' : 'btn-secondary'} btn-sm" data-toast="Clase agendada — demostración">${ic('calplus',15)} Agendar</button>`}
  </div>`;
}

/* --------------------------------------------------------------------------
   RECURSOS — plataformas y recursos, todo visible
   -------------------------------------------------------------------------- */
function viewRecursos(){
  const max = isMax(), fx = COURSES['verde-2'];
  const feat = items => `<div class="feat">${items.map(x => `<span>${ic('check',12)}${x}</span>`).join('')}</div>`;
  return `<div class="view">
    ${ph('grid', 'Recursos y herramientas', 'Todo lo que necesitas para ejecutar cada paso de tu importación.')}

    <section class="block first">
      ${bh('zap', 'Plataformas')}
      <div class="platforms">
        <div class="card platform">
          <span class="pf-ic">${ic('zap',24)}</span>
          <div class="pf-kick">${ic('box',13)} Importación</div>
          <h3>ImportTools</h3>
          <p>Tecnología para validar, calcular y acompañar tu importación.</p>
          ${feat(['Validación','Costos','Trazabilidad','Información de la operación'])}
          <div class="pf-foot">
            <button class="btn btn-primary" data-toast="ImportTools — demostración">${ic('arrowur',16)} Abrir ImportTools</button>
            <span class="note">${ic('clock',13)} Incluido en tu plan · ${max ? '9' : '6'} meses</span>
          </div>
        </div>
        <div class="card platform ${max ? 'is-max' : ''}">
          <span class="pf-ic ${max ? 'gold' : 'blue'}">${ic('layers',24)}</span>
          <div class="pf-kick">${ic('cart',13)} Ventas <span class="badge ${max ? 'badge-max' : 'badge-go'}">${ic(max ? 'spark' : 'award',11)} ${max ? 'Exclusivo MAX' : 'Beneficio CDI'}</span></div>
          <h3>${max ? 'Fluxi completo' : 'Fluxi'}</h3>
          ${max
            ? `<p>Infraestructura para poner el producto a vender, con la formación práctica completa dentro de CDI.</p>
               ${feat(['Curso completo','Páginas y embudos','Automatización comercial'])}
               <div class="progress sm">${bar(coursePct(fx), 'var(--gold)')}<span>${coursePct(fx)}% · ${fx.mods} módulos</span></div>
               <div class="pf-foot"><a class="btn btn-gold" href="${href.curso(fx.id)}">${ic('play',15)} Continuar Fluxi</a>
                 <span class="note">${ic('spark',13)} Curso completo incluido en CDI MAX</span></div>`
            : `<p>Infraestructura para poner el producto a vender.</p>
               ${feat(['Beneficio CDI','Introducción incluida','Condición especial para miembros'])}
               <div class="pf-foot"><button class="btn btn-secondary" data-toast="Beneficio Fluxi — demostración">${ic('award',15)} Ver beneficio Fluxi</button>
                 <span class="note">${ic('cart',13)} Se integra a tu etapa de ventas</span></div>`}
        </div>
      </div>
    </section>

    <section class="block">
      ${bh('file', 'Recursos', `<span class="muted">10 recursos · incluidos en GO y en MAX</span>`)}
      <div class="res-groups">
        ${RESOURCES.map(r => `<div class="card res-group">
          <div class="rg-head"><span class="li-ic">${ic(r.i,18)}</span><div><b>${r.g}</b><span>${r.d}</span></div></div>
          <ul>${r.items.map(x => `<li><button data-toast="${x} — recurso de demostración"><span class="ri-ic">${ic(resIcon(x),16)}</span><span>${x}</span>${ic('arrowur',15)}</button></li>`).join('')}</ul>
        </div>`).join('')}
      </div>
    </section>
  </div>`;
}

/* --------------------------------------------------------------------------
   COMUNIDAD
   -------------------------------------------------------------------------- */
/* --------------------------------------------------------------------------
   PRIMEROS PASOS — el onboarding dentro de la plataforma
   -------------------------------------------------------------------------- */
function onbSteps(){
  const c = currentCourse(), j = nextLesson(c);
  return [
    { k:'video', i:'play',    t:'Mira el video de bienvenida', d:'Cómo funciona la plataforma y cómo empezar.', done:STATE.onb.video, btn:`<button class="btn btn-secondary btn-sm" data-onb-video>${ic('play',14)} Ver video</button>` },
    { k:'intro', i:'user',    t:'Preséntate en la comunidad', d:'Publica en Presentaciones: quién eres y qué quieres importar.', done:STATE.mine.some(p => p.cat === 'presentaciones'), btn:`<button class="btn btn-primary btn-sm" data-onb-intro>${ic('user',14)} Presentarme</button>` },
    { k:'photo', i:'camera',  t:'Sube tu foto de perfil', d:'Así la comunidad te reconoce.', done:!!STATE.photo, btn:`<button class="btn btn-secondary btn-sm" data-photo>${ic('camera',14)} Subir foto</button>` },
    { k:'class', i:'calplus', t:'Agenda tu próxima clase en vivo', d:`${NEXT_CLASS.t} · ${NEXT_CLASS.d} sep, ${NEXT_CLASS.h}`, done:STATE.onb.cls, btn:`<button class="btn btn-secondary btn-sm" data-onb-class>${ic('calplus',14)} Agendar</button>` },
    { k:'lesson', i:'book',   t:'Empieza tu ruta de aprendizaje', d:`${c.t} · ${Unit(c)} ${j + 1}`, done:learnable().some(s => done(s) > 0), btn:`<a class="btn btn-secondary btn-sm" href="${href.leccion(c.id, j)}">${ic('play',14)} Ir a la lección</a>` }
  ];
}
function onbHTML(compact){
  if(STATE.onb.hidden) return '';
  const st = onbSteps(), n = st.filter(x => x.done).length, all = n === st.length;
  if(compact && all) return '';
  const next = st.find(x => !x.done);
  if(compact) return `<a class="card onb-mini" href="#/comunidad">
      <span class="onb-ring" style="--p:${n / st.length * 100}">${n}/${st.length}</span>
      <span class="li-tx"><b>Primeros pasos en el Círculo</b><span>Siguiente: ${next.t}</span></span>${ic('right',16)}</a>`;
  return `<section class="card onb" aria-label="Primeros pasos">
    <div class="onb-head">
      <span class="onb-ring" style="--p:${n / st.length * 100}">${n}/${st.length}</span>
      <div><b>${all ? '¡Listo! Ya conoces el Círculo 🎉' : 'Primeros pasos en el Círculo'}</b>
        <span>${all ? 'Completaste tu bienvenida. Nos vemos en la comunidad y en las clases.' : `Completa estos pasos para empezar con todo · +${PTS.step} puntos cada uno`}</span></div>
      <button class="link-q" data-onb-hide>${all ? 'Cerrar' : 'Ocultar'}</button>
    </div>
    ${all ? '' : `<ol class="onb-list">${st.map(x => `<li class="onb-it ${x.done ? 'done' : ''} ${x === next ? 'next' : ''}">
        <span class="onb-check">${x.done ? ic('check',14) : ic(x.i,15)}</span>
        <span class="li-tx"><b>${x.t}</b><span>${esc(x.d)}</span></span>
        ${x.done ? `<span class="chip chip-done">${ic('check',12)} Hecho</span>` : x.btn}
      </li>`).join('')}</ol>`}
  </section>`;
}
const myPoints = () => 40 + STATE.mine.length * PTS.post + Object.values(STATE.extra).flat().length * PTS.comment
  + onbSteps().filter(x => x.done).length * PTS.step;
function boardHTML(){
  const me = { n:'Carlos Mejía', me:true, lv:currentCourse().lv, p:myPoints() };
  const rows = [...BOARD, me].sort((a, b) => b.p - a.p);
  const pos = rows.indexOf(me) + 1;
  const top = rows.slice(0, 5);
  return `<section>
    ${bh('trophy', 'Clasificación · 30 días')}
    <div class="card board">
      <ol>${top.map((r, i) => `<li class="${r.me ? 'me' : ''}"><span class="rk rk-${i + 1}">${i + 1}</span>${avatar(r.me ? { me:true } : { n:r.n }, 30)}
        <span class="li-tx"><b>${r.me ? 'Tú' : esc(r.n)}</b><span>${levelName(r.lv)}</span></span><span class="pts">${r.p}</span></li>`).join('')}</ol>
      ${pos > 5 ? `<div class="board-me"><span class="rk">${pos}</span>${avatar({ me:true }, 30)}<span class="li-tx"><b>Tú</b><span>Puesto ${pos}</span></span><span class="pts">${me.p}</span></div>` : ''}
      <p class="board-note">Suma puntos participando: publica (+${PTS.post}), comenta (+${PTS.comment}) y completa tus primeros pasos (+${PTS.step}). Puntos de demostración.</p>
    </div>
  </section>`;
}
const untilTxt = d => d - TODAY === 0 ? 'Hoy' : d - TODAY === 1 ? 'Mañana' : `En ${d - TODAY} días`;

function avatar(a, size=40){
  if(a.team) return `<span class="av av-team" style="width:${size}px;height:${size}px"><img src="${ICON}" alt=""></span>`;
  if(a.me) return meAv(size);
  return `<span class="av" style="width:${size}px;height:${size}px;--av:${a.coach ? '#1F1712' : avColor(a.n)}">${initials(a.n)}</span>`;
}
function authorTag(a){
  if(a.team) return `<span class="who-tag admin">${ic('checkc',12)} Admin</span>`;
  if(a.coach) return `<span class="who-tag coach">${ic('award',12)} Coach</span>`;
  if(a.lv) return `<span class="who-tag" style="--c:${LEVELS[a.lv].color}">${ic(LEVELS[a.lv].i,12)} ${levelName(a.lv)}</span>`;
  return '';
}
function postCard(p){
  const c = p.card; if(!c) return '';
  if(c.k === 'video') return `<button class="post-video" data-onb-video aria-label="Reproducir video de bienvenida">
      <span class="pv-tag">${ic('video',13)} Video de demostración</span>
      <span class="play-big" aria-hidden="true">${ic('play',28)}</span>
      <span class="pv-cap"><b>Bienvenida al Círculo</b><span>Cómo funciona la plataforma y cómo empezar</span></span></button>`;
  if(c.k === 'photo') return `<div class="post-photo" style="--c:${LEVELS[c.c].color}">
      <span class="pp-ic">${ic(c.i,44)}</span><span class="pp-cap">${ic(LEVELS[c.c].i,13)} ${c.cap}</span></div>`;
  if(c.k === 'lesson'){ const s = COURSES[c.course];
    return `<a class="post-link" href="${href.leccion(s.id, c.n - 1)}"><span class="pl-media" style="--c:${LEVELS[s.lv].color}">${ic('play',22)}</span>
      <span class="pl-tx"><small>${levelName(s.lv)} · Lección ${c.n}</small><b>${s.t}</b><span>Ver la lección</span></span>${ic('right',16)}</a>`; }
  if(c.k === 'link') return `<a class="post-link" href="${c.href}"><span class="pl-media">${ic(c.i,22)}</span>
      <span class="pl-tx"><small>${c.s}</small><b>${c.t}</b><span>Abrir</span></span>${ic('right',16)}</a>`;
  if(c.k === 'live'){ const ses = SESSIONS.find(x => x.d >= TODAY && unlocked(x.lv)) || SESSIONS[0];
    return `<div class="post-link"><div class="date-box"><b>${ses.d}</b><span>sep</span></div>
      <span class="pl-tx"><small>Clase en vivo · ${ses.h}</small><b>${ses.t}</b><span>${ses.coach}</span></span>
      <button class="btn btn-secondary btn-sm" data-toast="Clase agendada — demostración">${ic('calplus',15)} Agendar</button></div>`; }
  return '';
}
function postHTML(p){
  const liked = STATE.liked.has(p.id);
  const added = STATE.extra[p.id] || [];
  const comments = [...p.cm, ...added];
  const nC = p.c + added.length;
  const nR = p.r + (liked ? 1 : 0);
  return `<article class="card post" id="post-${p.id}">
    <header class="post-head">
      ${avatar(p.a)}
      <div class="ph-tx"><b>${esc(p.a.n)}</b>${authorTag(p.a)}
        <span class="ph-meta">${p.pin ? ic('pin',12) : ''}${p.t} · ${CAT_NAME[p.cat]}</span></div>
      ${p.open ? `<span class="chip chip-done">${ic('chat',12)} Preguntas abiertas</span>` : ''}
      <button class="icon-btn" data-toast="Opciones de la publicación — demostración" aria-label="Opciones">${ic('dots',20)}</button>
    </header>
    <p class="post-tx">${esc(p.x)}</p>
    ${postCard(p)}
    ${(nR || nC) ? `<div class="post-stats">
      ${nR ? `<span class="rx"><span class="rx-e">${(liked && !p.rx.includes('👍') ? ['👍', ...p.rx] : p.rx).slice(0,3).map(e => `<i>${e}</i>`).join('')}</span>${liked ? (nR > 1 ? `Tú y ${nR - 1} más` : 'Tú') : nR}</span>` : '<span></span>'}
      ${nC ? `<button class="link-q" data-focus-comment="${p.id}">${nC} ${nC === 1 ? 'comentario' : 'comentarios'}</button>` : ''}
    </div>` : ''}
    <div class="post-actions">
      <button class="pa ${liked ? 'on' : ''}" data-like="${p.id}" aria-pressed="${liked}">${ic('thumb',18)} Me gusta</button>
      <button class="pa" data-focus-comment="${p.id}">${ic('chat',18)} Comentar</button>
      <button class="pa" data-toast="Enlace de la publicación copiado — demostración">${ic('share',18)} Compartir</button>
    </div>
    <div class="comments">
      ${comments.length < nC ? `<button class="link-q more" data-toast="Más comentarios — demostración">Ver comentarios anteriores</button>` : ''}
      ${comments.map(m => `<div class="cmt">${avatar(m.a,32)}<div><div class="cmt-bubble"><b>${esc(m.a.n)}</b>${m.a.team || m.a.coach ? authorTag(m.a) : ''}<p>${esc(m.x)}</p></div>
        <span class="cmt-meta">${m.t} · <button data-toast="Te gusta este comentario — demostración">Me gusta</button> · <button data-focus-comment="${p.id}">Responder</button></span></div></div>`).join('')}
      <form class="cmt-new" data-comment="${p.id}">${avatar({me:true},32)}
        <input name="c" placeholder="Escribe un comentario…" aria-label="Escribe un comentario" autocomplete="off">
        <button class="send" aria-label="Enviar comentario">${ic('send',17)}</button></form>
    </div>
  </article>`;
}
function viewComunidad(){
  const all = [...STATE.mine, ...POSTS];
  const posts = STATE.feed === 'todo' ? all : all.filter(p => p.cat === STATE.feed);
  const ses = NEXT_CLASS;
  const people = ['Laura Méndez','Andrés Pineda','Valentina Ruiz','Sofía Ramírez','Julián Torres','Camila Ortiz','Mateo Gómez'];
  return `<div class="view wall">
    <div class="wall-main">
      <div class="wall-title"><h1 tabindex="-1">Comunidad CDI</h1>${demoTag('Publicaciones de demostración')}</div>

      ${onbHTML(false)}

      <form class="card composer" data-compose>
        <div class="cp-row">${avatar({me:true},42)}
          <textarea name="t" rows="${STATE.draft ? 3 : 1}" placeholder="¿Qué quieres compartir, Carlos?" aria-label="Escribe una publicación">${esc(STATE.draft)}</textarea></div>
        <div class="cp-foot">
          <span class="cp-lb">Categoría</span>
          ${POST_CATS.map(x => `<button type="button" class="cp-type ${STATE.postCat === x.k ? 'on' : ''}" data-post-cat="${x.k}" style="--cc:${x.c}" aria-pressed="${STATE.postCat === x.k}">${ic(x.i,16)} ${x.n}</button>`).join('')}
          <button class="btn btn-primary btn-sm cp-send">Publicar</button>
        </div>
      </form>

      <div class="feed-filters" role="tablist" aria-label="Filtrar publicaciones">
        ${FEED_CATS.map(f => `<button class="filter ${STATE.feed === f.k ? 'on' : ''}" data-feed="${f.k}" role="tab" aria-selected="${STATE.feed === f.k}">${ic(f.i,15)} ${f.n}</button>`).join('')}
      </div>

      <div class="posts">${posts.length ? posts.map(postHTML).join('') : `<div class="card empty-feed">${ic('chat',22)}<b>Aún no hay publicaciones aquí</b><span>Sé el primero en publicar.</span></div>`}</div>
    </div>

    <aside class="wall-side">
      <div class="card side-card">
        <div class="sc-cover"><img src="${ICON}" alt="" width="56" height="56"></div>
        <div class="sc-body">
          <b>Comunidad CDI</b>
          <span class="sc-sub">El espacio para preguntar, compartir avances y celebrar logros con otros importadores.</span>
          <div class="sc-stats">
            <div><b>1.240</b><span>Miembros</span></div>
            <div><b>38</b><span>En línea</span></div>
            <div><b>12</b><span>Coaches</span></div>
          </div>
          <div class="faces">${people.map(n => avatar({n},30)).join('')}</div>
          <span class="muted">Cifras de demostración</span>
        </div>
      </div>

      <section>
        ${bh('cal', 'Próxima clase en vivo', `<a class="link" href="${navHref('sesiones')}">Ver todas ${ic('right',14)}</a>`)}
        <div class="card live">
          <span class="when">${ic('clock',13)} ${untilTxt(ses.d)}</span>
          <div class="date-box"><b>${ses.d}</b><span>sep</span></div>
          <div class="live-tx"><span class="lv-tag" style="--c:${LEVELS[ses.lv].color}">${ic(LEVELS[ses.lv].i,13)} ${levelName(ses.lv)}</span><h4>${ses.t}</h4></div>
          <div class="facts sm">${fact('clock', ses.h)}${fact('user', ses.coach)}</div>
          <div class="live-btns">
            ${STATE.onb.cls ? `<span class="chip chip-done">${ic('check',12)} Agendada</span>` : `<button class="btn btn-secondary btn-sm" data-onb-class>${ic('calplus',14)} Agendar</button>`}
            <button class="btn btn-secondary btn-sm" data-focus-comment="pq">${ic('chat',14)} Dejar mi pregunta</button>
          </div>
        </div>
      </section>

      ${boardHTML()}

      <section>
        ${bh('trophy', 'Logros de la semana')}
        <div class="list-card">
          ${WINS.map(w => `<div class="li" style="--c:${LEVELS[w.lv].color}"><span class="win-ic sm">${ic(w.i,16)}</span>
            <span class="li-tx"><b>${w.t}</b><span>${w.w} · ${levelName(w.lv)}</span></span></div>`).join('')}
        </div>
      </section>

      <section>
        ${bh('spark', 'Novedades del ecosistema')}
        <div class="list-card">
          ${NEWS.map(n => `<button class="li" data-toast="Novedad de demostración"><span class="li-ic">${ic(n.i,16)}</span>
            <span class="li-tx"><b>${n.t}</b><span>${n.k}</span></span></button>`).join('')}
        </div>
      </section>
    </aside>
  </div>`;
}

/* --------------------------------------------------------------------------
   SOPORTE — cuatro canales, sin formularios
   -------------------------------------------------------------------------- */
const SUPPORT = [
  { i:'headset', n:'Soporte CDI', for:'Para temas de',
    items:['Acceso al programa','Contenido','Sesiones','Comunidad','Experiencia CDI'],
    cta:'Contactar Soporte CDI', primary:true },
  { i:'zap', n:'Soporte ImportTools', for:'Para temas de', blue:true,
    items:['Acceso a ImportTools','Plataforma','Herramientas','Operación','Incidencias técnicas'],
    cta:'Contactar Soporte ImportTools' },
  { i:'pin', n:'ImportTools Colombia', desc:'Canal operativo para usuarios en Colombia.', cta:'Abrir canal Colombia' },
  { i:'pin', n:'ImportTools México', desc:'Canal operativo para usuarios en México.', cta:'Abrir canal México' }
];
function viewSoporte(){
  return `<div class="view">
    ${ph('help', 'Soporte', '¿Dónde necesitas ayuda? Elige el canal según tu tema.')}
    <div class="sup">
      ${SUPPORT.map(s => `<div class="card sup-cell">
        <span class="li-ic ${s.blue ? 'blue' : ''}">${ic(s.i,19)}</span>
        <h3>${s.n}</h3>
        ${s.items ? `<div class="for">${s.for}</div><ul>${s.items.map(x => `<li>${ic('check',12)}${x}</li>`).join('')}</ul>` : `<p>${s.desc}</p>`}
        <div class="foot"><button class="btn ${s.primary ? 'btn-primary' : 'btn-secondary'}" data-toast="${s.n} — canal de demostración">${ic('chat',16)} ${s.cta}</button></div>
      </div>`).join('')}
    </div>
  </div>`;
}

/* --------------------------------------------------------------------------
   Modales
   -------------------------------------------------------------------------- */
function modalHTML(){
  const items = [['trend','Dragón Verde — escala'],['crown','Dragón Dorado — construye empresa'],['layers','Fluxi completo'],
    ['mega','Marca &amp; Contenido con Julián Otálora'],['bot','Equipo IA: oferta, marca y ventas']];
  return `<div class="ovl" id="ovl"><div class="modal" role="dialog" aria-modal="true" aria-label="Conocer CDI MAX">
    <button class="modal-x" data-close aria-label="Cerrar">${ic('x',16)}</button>
    <span class="modal-ic">${ic('spark',24)}</span>
    <div class="kicker gold">Tu siguiente evolución</div>
    <h2>CDI MAX</h2>
    <p>La misma plataforma, dos niveles más de camino. Verde y Dorado agregan escalamiento, marca y los activos que trabajan sobre tu operación.</p>
    <ul class="m-list">${items.map(x => `<li><span class="m-ic">${ic(x[0],16)}</span><span>${x[1]}</span></li>`).join('')}</ul>
    <div class="modal-foot">
      <button class="btn btn-gold" data-toast="Abre la conversación con tu asesor">${ic('chat',15)} Hablar con mi asesor</button>
      <button class="link" data-demo="max">Ver como MAX ${ic('right',14)}</button>
      <span class="note">Prototipo</span>
    </div>
  </div></div>`;
}
function agentsHTML(){
  return `<div class="ovl" id="ovl-ia"><div class="modal" role="dialog" aria-modal="true" aria-label="Equipo IA CDI">
    <button class="modal-x" data-close-ia aria-label="Cerrar">${ic('x',16)}</button>
    <span class="modal-ic">${ic('bot',24)}</span>
    <div class="kicker gold">Incluido en CDI MAX</div>
    <h2>Equipo IA CDI</h2>
    <p>Tres asistentes que trabajan sobre tu negocio real. Viven dentro de Dragón Verde y Dragón Dorado, y se abren desde aquí cuando los necesitas.</p>
    <div class="agents">
      ${AGENTS.map(a => `<div class="agent">
        <span class="li-ic gold">${ic(a.i,18)}</span>
        <div class="tx"><b>${a.n}</b><span>${a.d}</span></div>
        <button class="btn btn-secondary btn-sm" data-toast="${a.n} — asistente de demostración">${ic('arrowur',14)} Abrir</button>
      </div>`).join('')}
    </div>
    <div class="modal-foot">
      <button class="link" data-close-ia data-href="${href.cursos('verde')}">${ic('route',14)} Ver dentro de mi ruta ${ic('right',14)}</button>
      <span class="note">Prototipo</span>
    </div>
  </div></div>`;
}

/* --------------------------------------------------------------------------
   BUSCADOR — busca en cursos, recursos, clases, comunidad y secciones
   -------------------------------------------------------------------------- */
const norm = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function searchIndex(){
  const out = [];
  NAV.forEach(n => out.push({ g:'Secciones', i:n.i, t:n.n, s:'Ir a la sección', h:navHref(n.v), q:n.n + ' ' + n.m }));
  ORDER.forEach(k => LEVELS[k].steps.forEach(st => {
    const locked = !unlocked(k);
    out.push({ g:'Cursos', i:st.i || LEVELS[k].i, t:st.t, s:`${levelName(k)}${locked ? ' · Incluido en MAX' : ''}`, lock:locked,
      h:locked || st.k === 't' ? href.cursos(k) : href.curso(st.id), q:[st.t, st.n, st.d, st.sub, st.desc, st.act, levelName(k), LEVELS[k].verb].join(' ') });
  }));
  RESOURCES.forEach(r => r.items.forEach(x => out.push({ g:'Recursos', i:resIcon(x), t:x, s:`Recursos · ${r.g}`, h:'#/recursos', q:x + ' ' + r.g + ' ' + r.d })));
  SESSIONS.filter(x => unlocked(x.lv)).forEach(x => out.push({ g:'Clases en vivo', i:'cal', t:x.t, s:`${x.d} sep · ${x.h} · ${levelName(x.lv)}`, h:navHref('sesiones'), day:x.d, q:x.t + ' ' + x.coach + ' clase vivo' }));
  [...STATE.mine, ...POSTS].forEach(x => out.push({ g:'Comunidad', i:'chat', t:x.x.length > 64 ? x.x.slice(0,64) + '…' : x.x, s:`${x.a.n} · ${CAT_NAME[x.cat]}`, h:'#/comunidad', q:x.x + ' ' + x.a.n }));
  return out;
}
function searchFind(q, perGroup=4){
  const words = norm(q).split(/\s+/).filter(Boolean);
  if(!words.length) return [];
  const groups = {};
  searchIndex().forEach(r => {
    const hay = norm(r.t + ' ' + r.q);
    if(words.every(w => hay.includes(w))){ (groups[r.g] = groups[r.g] || []).push(r); }
  });
  return Object.entries(groups).map(([g, items]) => [g, items.slice(0, perGroup)]);
}
const hl = (t, q) => {
  let out = esc(t);
  norm(q).split(/\s+/).filter(w => w.length > 1).forEach(w => {
    const i = norm(t).indexOf(w);
    if(i > -1){ const raw = t.slice(i, i + w.length); out = out.replace(esc(raw), `<mark>${esc(raw)}</mark>`); }
  });
  return out;
};
function searchRender(q){
  const box = document.getElementById('search-res'); if(!box) return;
  const c = currentCourse(), j = nextLesson(c);
  const row = (r, k) => `<a class="sr" role="option" id="sr-${k}" href="${r.h}" data-sr ${r.day ? `data-sday="${r.day}"` : ''}>
      <span class="sr-ic ${r.lock ? 'lock' : ''}">${ic(r.lock ? 'lock' : r.i, 16)}</span>
      <span class="sr-tx"><b>${hl(r.t, q)}</b><small>${esc(r.s)}</small></span>${ic('right',14)}</a>`;
  let k = 0, html;
  if(!q.trim()){
    html = `<div class="sr-g">Sugerencias</div>` + [
      { i:'play', t:`Continuar: ${c.t}`, s:`${Unit(c)} ${j + 1} · ${levelName(c.lv)}`, h:href.leccion(c.id, j) },
      { i:'calc', t:'Calculadoras de importación', s:'Recursos · Calcular', h:'#/recursos' },
      { i:'thermo', t:'Termómetro del Importador', s:'Recursos · Validar', h:'#/recursos' },
      { i:'cal', t:'Próximas clases en vivo', s:'Clases en vivo', h:navHref('sesiones') }
    ].map(r => row(r, k++)).join('');
  } else {
    const res = searchFind(q);
    html = res.length ? res.map(([g, items]) => `<div class="sr-g">${g}</div>${items.map(r => row(r, k++)).join('')}`).join('')
      : `<div class="sr-empty">${ic('search',20)}<b>Sin resultados para “${esc(q)}”</b><span>Prueba con otra palabra, o pregúntale al asistente IA.</span>
          <button class="btn btn-secondary btn-sm" data-ai-ask="${esc(q)}">${ic('spark',15)} Preguntar a la IA</button></div>`;
  }
  box.innerHTML = html; box.hidden = false;
  document.getElementById('q').setAttribute('aria-expanded', 'true');
  STATE.srActive = -1;
}
function searchClose(){
  const box = document.getElementById('search-res'); if(box) box.hidden = true;
  const q = document.getElementById('q'); if(q) q.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('m-search');
}
function searchMove(d){
  const items = [...document.querySelectorAll('#search-res .sr')]; if(!items.length) return;
  STATE.srActive = (STATE.srActive + d + items.length) % items.length;
  items.forEach((el, i) => el.classList.toggle('act', i === STATE.srActive));
  items[STATE.srActive].scrollIntoView({ block:'nearest' });
  document.getElementById('q').setAttribute('aria-activedescendant', items[STATE.srActive].id);
}

/* --------------------------------------------------------------------------
   ASISTENTE IA — prototipo: respuestas de demostración armadas con el
   contenido real de la plataforma (cursos, recursos y clases)
   -------------------------------------------------------------------------- */
const AI_SUGGEST = ['¿Qué hago ahora?', '¿Cómo calculo mis costos?', '¿Dónde encuentro proveedores?', '¿Cuándo es la próxima clase?'];
function aiReply(q){
  const n = norm(q);
  const c = currentCourse(), j = nextLesson(c);
  const ses = SESSIONS.find(x => x.d >= TODAY && unlocked(x.lv)) || SESSIONS[0];
  const course = id => ({ t:COURSES[id].t, h:href.curso(id), i:'book' });
  const has = re => re.test(n);
  if(has(/^(hola|buenas|hey|que tal)/)) return { x:'¡Hola, Carlos! 👋 Pregúntame lo que necesites sobre tu ruta, tus cursos o tu importación.' };
  if(has(/(como funciona|primeros pasos|presentar|presento|puntos|clasificacion|categoria|publicar)/))
    return { x:'Así funciona el Círculo: 1) mira el video de bienvenida, 2) preséntate en la comunidad con la categoría Presentaciones, 3) agenda tu clase en vivo y deja tus preguntas en la publicación fijada, 4) avanza en tu ruta. Al publicar elige siempre una categoría (Presentación, Pregunta, Logro o Networking). Participar te suma puntos en la clasificación.',
      links:[{ t:'Ver mis primeros pasos', h:'#/comunidad', i:'flag' }, { t:'Ver clases en vivo', h:navHref('sesiones'), i:'cal' }] };
  if(has(/(que hago|que sigo|siguiente|continuar|donde quede|por donde|empiezo|empezar)/))
    return { x:`Vas en <b>${esc(c.t)}</b> (${levelName(c.lv)}). Tu siguiente paso es la ${Unit(c).toLowerCase()} ${j + 1}: termínala y sigue en orden, cada curso prepara el siguiente.`,
      links:[{ t:`Ir a la ${Unit(c).toLowerCase()} ${j + 1}`, h:href.leccion(c.id, j), i:'play' }, { t:'Ver mi ruta', h:href.cursos(), i:'route' }] };
  if(has(/(costo|calcul|precio|arancel|impuesto|flete|cuanto (cuesta|me sale))/))
    return { x:'El costo real incluye el producto, el flete, los impuestos y los gastos de llegada. Lo explicamos paso a paso en el curso de costos, y la calculadora te da el costo por unidad antes de pagar.',
      links:[course('blanco-3'), { t:'Calculadoras de importación', h:'#/recursos', i:'calc' }] };
  if(has(/(proveedor|fabric|negoci|1688|alibaba|china)/))
    return { x:'Para encontrar proveedores confiables y negociar mejores condiciones, sigue el curso de proveedores y apóyate en la lista y las plantillas de mensajes.',
      links:[course('blanco-2'), { t:'Lista de proveedores', h:'#/recursos', i:'list' }] };
  if(has(/(producto|validar|termometro|que importar|nicho|idea)/))
    return { x:'Antes de comprar, valida tu idea: el Termómetro del Importador puntúa cada producto para que no comprometas capital a ciegas.',
      links:[course('blanco-1'), { t:'Termómetro del Importador', h:'#/recursos', i:'thermo' }] };
  if(has(/(logist|envio|carga|consolidado|aduana|llega|bodega|maritim|aere)/))
    return { x:'La ruta logística te explica cómo viaja tu mercancía desde China hasta tu bodega. El GPS del Importador te ayuda a seguir cada etapa.',
      links:[course('blanco-4'), { t:'GPS del Importador', h:'#/recursos', i:'compass' }] };
  if(has(/(vend|venta|whatsapp|cliente|marketplace|inventario)/))
    return { x:'Vender lo que importas es el foco de Dragón Rojo: canales, WhatsApp y cómo convertir inventario en ventas.',
      links:[{ t:'Ver Dragón Rojo', h:href.cursos('rojo'), i:'cart' }] };
  if(has(/(clase|vivo|sesion|coach|horario|taller)/))
    return { x:`La próxima clase en vivo es <b>${esc(ses.t)}</b>, el ${ses.d} de septiembre a las ${ses.h}, con ${esc(ses.coach)}.`,
      links:[{ t:'Ver calendario', h:navHref('sesiones'), i:'cal' }] };
  if(has(/(max|verde|dorado|fluxi|marca|agente|escalar)/))
    return isMax()
      ? { x:'Con CDI MAX tienes Dragón Verde y Dorado, Fluxi completo, Marca & Contenido y el Equipo IA (oferta, marca y ventas).', links:[{ t:'Abrir Equipo IA', agents:true, i:'bot' }, { t:'Ver Dragón Verde', h:href.cursos('verde'), i:'trend' }] }
      : { x:'Dragón Verde y Dorado, Fluxi completo y el Equipo IA hacen parte de CDI MAX. Te muestro qué incluye:', links:[{ t:'Conocer CDI MAX', modal:true, i:'crown' }] };
  if(has(/(contrasena|clave|foto|perfil|tema|oscuro|claro)/))
    return { x:'Eso lo cambias desde tu foto de perfil, arriba a la derecha: ahí puedes subir tu foto, cambiar la contraseña y elegir tema claro u oscuro.' };
  const found = searchFind(q, 2).flatMap(([, items]) => items).slice(0, 3);
  if(found.length) return { x:'Esto es lo que encontré en la plataforma sobre eso:', links:found.map(r => ({ t:r.t, h:r.h, i:r.lock ? 'lock' : r.i })) };
  return { x:'No encontré eso dentro de la plataforma. Puedes preguntarlo en la comunidad o escribirle a soporte.',
    links:[{ t:'Preguntar en la comunidad', h:'#/comunidad', i:'users' }, { t:'Ir a soporte', h:navHref('soporte'), i:'headset' }] };
}
function aiHTML(){
  return `<button class="ai-fab" data-ai aria-label="Abrir asistente IA" aria-controls="ai" aria-expanded="false">${ic('spark',20)}<span>Asistente IA</span></button>
  <aside class="ai-panel" id="ai" role="dialog" aria-modal="false" aria-label="Asistente IA del CDI" hidden>
    <header class="ai-head">
      <span class="ai-logo">${ic('spark',20)}</span>
      <div><b>Asistente CDI</b><span>Te ayuda a avanzar en tu ruta</span></div>
      <button class="icon-btn" data-ai-close aria-label="Cerrar asistente">${ic('x',18)}</button>
    </header>
    <div class="ai-body" id="ai-body" aria-live="polite"></div>
    <div class="ai-chips" id="ai-chips">${AI_SUGGEST.map(t => `<button data-ai-ask="${t}">${t}</button>`).join('')}</div>
    <form class="ai-form" data-ai-form>
      <input name="m" placeholder="Pregunta lo que necesites…" autocomplete="off" aria-label="Escribe tu pregunta">
      <button class="send" aria-label="Enviar">${ic('send',18)}</button>
    </form>
    <div class="ai-note">${ic('info',12)} Prototipo: respuestas de demostración con el contenido de la plataforma.</div>
  </aside>`;
}
function aiRender(){
  const body = document.getElementById('ai-body'); if(!body) return;
  body.innerHTML = STATE.chat.map(m => m.typing
    ? `<div class="msg bot"><span class="ai-logo sm">${ic('spark',14)}</span><div class="bubble typing"><i></i><i></i><i></i></div></div>`
    : m.me ? `<div class="msg me"><div class="bubble">${esc(m.x)}</div></div>`
    : `<div class="msg bot"><span class="ai-logo sm">${ic('spark',14)}</span><div><div class="bubble">${m.x}</div>
        ${m.links ? `<div class="ai-links">${m.links.map(l => l.agents ? `<button class="ai-link" data-agents>${ic(l.i,15)} ${esc(l.t)}</button>`
          : l.modal ? `<button class="ai-link" data-modal>${ic(l.i,15)} ${esc(l.t)}</button>`
          : `<a class="ai-link" href="${l.h}" data-ai-go>${ic(l.i,15)} ${esc(l.t)}${ic('right',13)}</a>`).join('')}</div>` : ''}</div></div>`).join('');
  body.scrollTop = body.scrollHeight;
  document.getElementById('ai-chips').hidden = STATE.chat.some(m => m.me);
}
function aiOpen(){
  if(!STATE.chat.length) STATE.chat.push({ x:'¡Hola, Carlos! 👋 Soy el asistente del CDI. Te ayudo a encontrar lecciones, recursos y clases, y a resolver dudas de tu importación. ¿En qué te ayudo?' });
  const p = document.getElementById('ai'); p.hidden = false; requestAnimationFrame(() => p.classList.add('open'));
  document.querySelector('.ai-fab').setAttribute('aria-expanded', 'true');
  document.body.classList.add('ai-on');
  aiRender(); setTimeout(() => p.querySelector('input').focus(), 60);
}
function aiClose(){
  const p = document.getElementById('ai'); p.classList.remove('open'); setTimeout(() => { if(!p.classList.contains('open')) p.hidden = true; }, 220);
  document.querySelector('.ai-fab').setAttribute('aria-expanded', 'false');
  document.body.classList.remove('ai-on');
}
function aiAsk(q){
  q = q.trim(); if(!q) return;
  if(document.getElementById('ai').hidden) aiOpen();
  STATE.chat.push({ me:true, x:q }, { typing:true }); aiRender();
  setTimeout(() => { STATE.chat = STATE.chat.filter(m => !m.typing); STATE.chat.push(aiReply(q)); aiRender(); }, 650);
}

/* --------------------------------------------------------------------------
   CUENTA — contraseña, foto de perfil y tema
   -------------------------------------------------------------------------- */
function passwordHTML(){
  return `<div class="ovl" id="ovl-pw"><form class="modal" data-pw role="dialog" aria-modal="true" aria-label="Cambiar contraseña" novalidate>
    <button type="button" class="modal-x" data-close-pw aria-label="Cerrar">${ic('x',16)}</button>
    <span class="modal-ic">${ic('lock',24)}</span>
    <h2>Cambiar contraseña</h2>
    <p>Usa al menos 8 caracteres. Te recomendamos combinar letras, números y un símbolo.</p>
    <div class="fields">
      <label>Contraseña actual<input type="password" name="a" autocomplete="current-password"></label>
      <label>Nueva contraseña<input type="password" name="b" autocomplete="new-password"></label>
      <label>Confirma la nueva contraseña<input type="password" name="c" autocomplete="new-password"></label>
    </div>
    <p class="form-err" role="alert" hidden></p>
    <div class="modal-foot">
      <button class="btn btn-primary">Guardar contraseña</button>
      <button type="button" class="link" data-close-pw>Cancelar</button>
      <span class="note">Prototipo: no se guarda</span>
    </div>
  </form></div>`;
}
const store = (k, v) => { try{ v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); }catch(e){} };
const stored = k => { try{ return localStorage.getItem(k); }catch(e){ return null; } };
function setTheme(t){
  STATE.theme = t; document.documentElement.dataset.theme = t; store('cdi-theme', t);
  const m = document.querySelector('meta[name="theme-color"]'); if(m) m.content = t === 'dark' ? '#0b0806' : '#ffffff';
}
function setPhoto(file){
  if(!file || !/^image\//.test(file.type)){ toast('Elige una imagen (JPG o PNG)'); return; }
  const rd = new FileReader();
  rd.onload = () => { const img = new Image(); img.onload = () => {
      const S = 192, cv = document.createElement('canvas'); cv.width = cv.height = S;
      const k = Math.max(S / img.width, S / img.height), w = img.width * k, h = img.height * k;
      cv.getContext('2d').drawImage(img, (S - w) / 2, (S - h) / 2, w, h);
      STATE.photo = cv.toDataURL('image/jpeg', .86); store('cdi-photo', STATE.photo); render(); toast('Foto de perfil actualizada');
    }; img.src = rd.result; };
  rd.readAsDataURL(file);
}
const menuToggle = open => {
  const m = document.getElementById('menu'), b = document.querySelector('[data-menu]'); if(!m) return;
  m.hidden = !open; b.setAttribute('aria-expanded', String(open));
  if(open) m.querySelector('.menu-it').focus();
};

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
    `<div class="app">${headerHTML()}<main id="main">${fn()}</main></div>${tabbarHTML()}`;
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
  if(!h('.me')) menuToggle(false);
  if(!h('.search') && !h('[data-search-open]')) searchClose();
  const mb = h('[data-menu]');
  if(mb){ menuToggle(document.getElementById('menu').hidden); return; }
  if(h('[data-photo]')){ menuToggle(false); document.getElementById('photo-in').click(); return; }
  if(h('[data-photo-del]')){ STATE.photo = null; store('cdi-photo', null); render(); toast('Foto de perfil eliminada'); return; }
  if(h('[data-password]')){ menuToggle(false); show('ovl-pw'); return; }
  if(h('[data-close-pw]') || e.target.id === 'ovl-pw'){ hide('ovl-pw'); return; }
  const th = h('[data-theme-set]');
  if(th){ setTheme(th.dataset.themeSet); render(); menuToggle(true); return; }
  if(h('[data-search-open]')){ document.body.classList.add('m-search'); const q = document.getElementById('q'); q.focus(); searchRender(q.value); return; }
  const sr = h('[data-sr]');
  if(sr){ if(sr.dataset.sday) STATE.day = +sr.dataset.sday; searchClose(); const q = document.getElementById('q'); if(q) q.value = ''; if(location.hash === sr.getAttribute('href')){ e.preventDefault(); readRoute(); render(true); } return; }
  const ask = h('[data-ai-ask]');
  if(ask){ searchClose(); aiAsk(ask.dataset.aiAsk); return; }
  if(h('[data-ai]')){ document.getElementById('ai').hidden ? aiOpen() : aiClose(); return; }
  if(h('[data-ai-close]')){ aiClose(); return; }
  if(h('[data-ai-go]')){ if(window.innerWidth < 760) aiClose(); return; }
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
  const lkb = h('[data-like]');
  if(lkb){ const id = lkb.dataset.like; STATE.liked.has(id) ? STATE.liked.delete(id) : STATE.liked.add(id); render(); return; }
  const fc = h('[data-focus-comment]');
  if(fc){ const i = document.querySelector(`[data-comment="${fc.dataset.focusComment}"] input`); if(i){ i.focus(); i.scrollIntoView({ block:'center', behavior:'smooth' }); } return; }
  const fd = h('[data-feed]');
  if(fd){ STATE.feed = fd.dataset.feed; render(); return; }
  const pc = h('[data-post-cat]');
  if(pc){ STATE.postCat = pc.dataset.postCat; STATE.draft = document.querySelector('[data-compose] textarea').value; render(); document.querySelector('[data-compose] textarea').focus(); return; }
  if(h('[data-onb-video]')){ STATE.onb.video = true; render(); toast('Aquí se reproduce el video de bienvenida'); return; }
  if(h('[data-onb-class]')){ STATE.onb.cls = true; render(); toast('Clase agendada · te recordaremos antes de empezar'); return; }
  if(h('[data-onb-hide]')){ STATE.onb.hidden = true; render(); return; }
  if(h('[data-onb-intro]')){
    STATE.postCat = 'presentaciones';
    STATE.draft = STATE.draft || '¡Hola, Círculo! 👋 Soy Carlos. Me dedico a … y quiero importar … Mi meta con el CDI es …';
    const go = () => { const ta = document.querySelector('[data-compose] textarea'); if(!ta) return; ta.scrollIntoView({ block:'center', behavior:'smooth' }); ta.focus(); ta.setSelectionRange(ta.value.indexOf('…'), ta.value.indexOf('…') + 1); };
    if(STATE.view === 'comunidad'){ render(); go(); } else { goTo('#/comunidad'); setTimeout(go, 60); }
    return;
  }
  const f = h('[data-filter]');
  if(f){ STATE.filter = f.dataset.filter; render(); return; }
  const dy = h('[data-day]');
  if(dy){ STATE.day = +dy.dataset.day; render(); return; }
  const lk = h('[data-href]');
  if(lk){ goTo(lk.dataset.href); return; }
  const ts = h('[data-toast]');
  if(ts){ if(/^Clase agendada/.test(ts.dataset.toast) && !STATE.onb.cls){ STATE.onb.cls = true; render(); } toast(ts.dataset.toast); return; }
});
/* Publicar y comentar en el muro (solo en este navegador: es un prototipo) */
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  if(f.matches('[data-ai-form]')){ const m = f.m.value; f.m.value = ''; aiAsk(m); return; }
  if(f.matches('[data-pw]')){
    const err = f.querySelector('.form-err'), a = f.a.value, b = f.b.value, c = f.c.value;
    const msg = !a ? 'Escribe tu contraseña actual.' : b.length < 8 ? 'La nueva contraseña debe tener al menos 8 caracteres.'
      : b === a ? 'La nueva contraseña debe ser distinta a la actual.' : b !== c ? 'Las contraseñas nuevas no coinciden.' : '';
    if(msg){ err.textContent = msg; err.hidden = false; return; }
    err.hidden = true; f.reset(); hide('ovl-pw'); toast('Contraseña actualizada (demostración)');
    return;
  }
  if(f.matches('[data-compose]')){
    const t = f.t.value.trim();
    if(!t){ f.t.focus(); toast('Escribe algo para publicar'); return; }
    if(!STATE.postCat){ STATE.draft = t; toast('Elige una categoría para tu publicación'); document.querySelector('.cp-foot').classList.add('need'); return; }
    const intro = STATE.postCat === 'presentaciones';
    STATE.mine.unshift({ id:'m' + Date.now(), a:{ n:'Carlos Mejía', me:true, lv:currentCourse().lv }, cat:STATE.postCat, t:'Ahora', x:t, r:0, rx:['👍'], c:0, cm:[] });
    STATE.feed = 'todo'; STATE.postCat = null; STATE.draft = ''; render();
    toast(intro ? `¡Bienvenido! Tu presentación ya está en el muro · +${PTS.post} puntos` : `Publicación compartida · +${PTS.post} puntos`);
    return;
  }
  if(f.matches('[data-survey]')){
    const r = f.querySelector('input[name="r"]:checked');
    if(!r){ toast('Elige de 1 a 5 estrellas'); return; }
    STATE.survey[f.dataset.survey] = { r:+r.value, t:f.t.value.trim() }; render(); toast('¡Gracias! Tu respuesta nos ayuda a mejorar');
    return;
  }
  if(f.matches('[data-comment]')){
    const x = f.c.value.trim(); if(!x){ f.c.focus(); return; }
    const id = f.dataset.comment;
    (STATE.extra[id] = STATE.extra[id] || []).push({ a:{ n:'Carlos Mejía', me:true }, x, t:'Ahora' });
    render();
    const i = document.querySelector(`[data-comment="${id}"] input`); if(i) i.focus({ preventScroll:true });
  }
});
document.addEventListener('input', e => {
  if(e.target.id === 'q') searchRender(e.target.value);
  if(e.target.matches('[data-compose] textarea')){ e.target.style.height = 'auto'; e.target.style.height = e.target.scrollHeight + 'px'; }
});
document.addEventListener('keydown', e => {
  if(e.target.id === 'q'){
    if(e.key === 'ArrowDown'){ e.preventDefault(); searchMove(1); return; }
    if(e.key === 'ArrowUp'){ e.preventDefault(); searchMove(-1); return; }
    if(e.key === 'Enter'){ e.preventDefault(); const items = document.querySelectorAll('#search-res .sr'); const t = items[Math.max(STATE.srActive, 0)]; if(t) t.click(); return; }
    if(e.key === 'Escape'){ searchClose(); e.target.blur(); return; }
  }
  if(e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)){ e.preventDefault(); const q = document.getElementById('q');
    if(getComputedStyle(q.closest('.search')).display === 'none') document.body.classList.add('m-search'); q.focus(); searchRender(q.value); return; }
  if(e.key === 'Escape'){ hide('ovl'); hide('ovl-ia'); hide('ovl-pw'); menuToggle(false); searchClose(); if(!document.getElementById('ai').hidden) aiClose(); }
  if(e.key === 'g' && !e.metaKey && !e.ctrlKey && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) setPlan(isMax() ? 'go' : 'max');
});
window.addEventListener('hashchange', () => { readRoute(); render(true); });

document.body.insertAdjacentHTML('beforeend', modalHTML());
document.body.insertAdjacentHTML('beforeend', agentsHTML());
document.body.insertAdjacentHTML('beforeend', passwordHTML());
document.body.insertAdjacentHTML('beforeend', aiHTML());
document.body.insertAdjacentHTML('beforeend', '<input type="file" id="photo-in" accept="image/*" hidden>');
document.body.insertAdjacentHTML('beforeend', '<div class="toast" id="toast" role="status" aria-live="polite"></div>');
document.getElementById('photo-in').addEventListener('change', e => { setPhoto(e.target.files[0]); e.target.value = ''; });
document.addEventListener('focusin', e => { if(e.target.id === 'q') searchRender(e.target.value); });
setTheme(stored('cdi-theme') || 'light');
STATE.photo = stored('cdi-photo');
readRoute();
render();
