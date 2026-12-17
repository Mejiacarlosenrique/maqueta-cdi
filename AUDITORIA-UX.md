# Auditoría UX/UI — Plataforma CDI (v6 → v7)

Revisión del prototipo `maqueta-cdi.html` (v6) antes del rediseño, desde la mirada de un estudiante que entra por primera vez.

## Qué existe hoy (y se conserva)

| Área | Qué hace en v6 |
|---|---|
| Planes | Interruptor de prototipo **CDI GO / CDI MAX** (también con la tecla `g`). MAX desbloquea Verde y Dorado. |
| Ruta | 4 niveles (Dragón Blanco, Rojo, Verde, Dorado) con 22 pasos de 3 tipos: contenido, herramienta IA y formación premium (Fluxi, Marca & Contenido). |
| Inicio | "Continúa donde quedaste", misión del nivel, próxima sesión, accesos rápidos y, en MAX, el bloque Ecosistema MAX. |
| Sesiones | Calendario de septiembre con filtros por nivel, panel del día y lista de próximas sesiones con "Agendar". |
| Herramientas | ImportTools, Fluxi (versión GO y MAX) y 10 recursos en 3 grupos. |
| Comunidad | Esta semana, logros y novedades. |
| Soporte | 4 canales (CDI, ImportTools, Colombia, México). |
| Modales | "Conocer CDI MAX" y "Equipo IA CDI" (3 agentes). |

## Problemas encontrados

### 1. Navegación
- **El botón principal no lleva a ninguna parte.** "Continuar" solo muestra un aviso: no existe una pantalla de clase. Es el problema más grave: el estudiante no puede ver su clase.
- **Los cursos no se pueden abrir.** En Mi Ruta los pasos son filas de texto; tocarlos no hace nada. Tocar otro nivel tampoco lo muestra.
- **No hay "atrás".** Todo pasa en una sola dirección; el botón Atrás del navegador saca al estudiante de la plataforma.
- **En el celular el menú está escondido** detrás de un ícono sin texto.

### 2. Jerarquía visual
- **Tres medidas de avance en la misma línea** ("Lección 4 de 7 · Paso 4 de 5 del nivel · 62%") sin decir a qué corresponde cada una.
- **Títulos en mayúsculas condensadas (Anton) en todas partes**: impactan, pero cuestan leer en frases largas y todo parece igual de importante.
- **Textos de apoyo muy pequeños y de bajo contraste** (10 px con mucho espaciado en gris oscuro).
- **En MAX, el bloque Ecosistema** (4 celdas, 4 botones) compite con "Continuar".

### 3. Elementos que confunden
- **Jerga sin explicar**: "Dragón Blanco", "misión", "activos premium", "Ecosistema", "Verde + Dorado". Un estudiante nuevo no sabe que Dragón Blanco = nivel 1, importar.
- **"Sesiones"** no dice qué son: son clases en vivo.
- **Los recursos están ocultos** detrás del botón "Ver recursos".
- **El interruptor del prototipo** (GO/MAX) aparece como si fuera parte del producto.

### 4. Información que sobra en Inicio
- Misión, sesión, accesos rápidos y ecosistema tienen el mismo peso que la acción principal.
- La pantalla no responde "¿cuánto llevo en total?": solo muestra el avance del nivel.

## Decisiones del rediseño (v7)

1. **Recorrido principal en un toque.** Inicio → **Continuar lección** → pantalla de clase con video, "Marcar como completada" y "Siguiente lección".
2. **Navegación con nombres claros:** Inicio · **Mis cursos** · **Clases en vivo** · **Recursos** · Comunidad · Soporte.
   - No se crea una sección "Mi ruta" aparte de "Mis cursos": serían el mismo contenido en dos lugares. La ruta (4 niveles en orden) vive dentro de Mis cursos y en Inicio.
3. **Cada nivel explica qué es:** "Nivel 1 · Dragón Blanco — Importa".
4. **Un solo número de avance por contexto:** ruta total en el saludo, avance del curso en la tarjeta y avance del nivel en Mis cursos, cada uno con su etiqueta.
5. **Cursos con portada,** descripción corta, número de lecciones, estado y progreso. Al abrirlos se ven sus lecciones y su material.
6. **Pantalla de clase:** el video manda; debajo, la acción siguiente; al lado (o abajo en el celular), el temario del curso.
7. **Recursos visibles de entrada,** agrupados (Validar · Calcular · Ejecutar). Cada curso enlaza el material que usa.
8. **Celular:** barra inferior fija con las secciones y acceso a Ayuda arriba.
9. **El botón Atrás funciona** (rutas con `#`), así cada pantalla tiene su dirección.
10. **Tipografía Inter** para leer; Anton queda solo en el logo. El naranja se reserva para la acción principal y el progreso; el dorado identifica MAX.

## Qué cambió de lugar (no se eliminó)

- **Misión del nivel:** de Inicio pasa a la cabecera del nivel en Mis cursos.
- **Ecosistema MAX:** de 4 celdas pasa a una lista compacta "Incluido en tu plan MAX" (Fluxi, Marca & Contenido, Equipo IA). "Ver ruta avanzada" ya está en la ruta de Inicio.
- **"Conocer MAX" (GO):** aparece al abrir un nivel bloqueado (Verde o Dorado).
- **Menú lateral del celular:** se reemplaza por la barra inferior.
- **"Ver recursos" (mostrar/ocultar):** se quita el botón; los recursos se ven siempre.

## Segunda revisión: recorrido de un estudiante nuevo

Recorrí la plataforma en el navegador con el avance en cero: entrar, encontrar la primera clase, reproducirla, completarla y pasar a la siguiente.

| Momento de duda | Ajuste |
|---|---|
| Al estudiante nuevo se le mostraba "0% del curso" y "En curso · 0%". | Sin barras en cero: ve "Empieza aquí" y "Empezar lección 1". |
| El avance del nivel salía dos veces en Mis cursos (en la ruta y en la cabecera). | La ruta muestra solo el estado; el porcentaje vive en la cabecera del nivel. |
| En Mis cursos no había forma directa de seguir; el curso en curso quedaba abajo. | La cabecera del nivel tiene "Continuar: Costos · lección 4". |
| En el celular, la misión del nivel empujaba ese botón hacia abajo. | La misión pasa al final de la cabecera. |
| Las portadas hacían las tarjetas de curso muy altas. | Portadas más bajas. |
| El video repetía "Lección 4", que ya está en el título. | Se quitó la etiqueta del video. |
| La ruta de ubicación ocupaba dos líneas en el celular. | En el celular es un solo enlace "← volver" al curso. |
| Al saltar a la lección 5 y marcarla, se marcaban también la 2, la 3 y la 4. | Cada lección se marca por separado. |
| Error: ningún botón respondía (el clic se leía como "cambiar de plan"). | Corregido y probado con clics reales. |
| Las ventanas cerradas seguían visibles para lectores de pantalla. | Ahora quedan ocultas hasta abrirse. |

## v7.1 — Marca real e iconografía

Tomado de la página de ingreso de la plataforma (`app.circulodeimportadores.com/ingresar/`):

- **Logo real** (símbolo del dragón + "CÍRCULO DE IMPORTADORES") en la barra lateral y en el celular, y el símbolo como ícono de pestaña. Archivos en `marca/`.
- **Paleta y superficies** de la plataforma: fondo `#0B0806` con brillos naranja y dorado suaves, tarjetas `#17110C` / `#1E150E`.
- **Botón principal** con el degradado naranja (`#E8541E → #F58634`) y texto en mayúsculas (Anton), igual que "Ingresar".
- **Etiquetas naranjas sobre fondo oscuro** en las portadas ("Paso 4") y **check verde en círculo** para lo completado, como en la tarjeta "Lección completada".

Iconografía agregada (cada cosa se reconoce antes de leer):

- **Encabezados:** ícono en cada página y en cada sección.
- **Niveles:** cada uno tiene su ícono (Blanco: caja · Rojo: carrito · Verde: crecimiento · Dorado: corona), visible en la ruta, en filtros y etiquetas.
- **Cursos y portadas:** el ícono del curso en la portada; lecciones y recursos con ícono en cada tarjeta.
- **Avance en Inicio:** tres datos con ícono (nivel, % de la ruta, lecciones completadas).
- **Recursos:** cada uno de los 10 recursos tiene su ícono (termómetro, calculadora, GPS, plantillas, glosario, etc.).
- **Clases en vivo:** hora y coach con íconos; botones con ícono de agendar y repetición.
- **Comunidad, soporte y ventanas de MAX:** logros, canales, temas y beneficios con ícono.

## v8 — Tema claro y estructura tipo comunidad

Comentario recibido: "el negro con naranja es muy pesado, se ve muy cargado". Referencia: Skool.

- **Tema claro:** fondo gris cálido muy suave, tarjetas blancas, bordes finos. El negro con naranja desaparece; solo el reproductor de video queda oscuro.
- **Menos color:** el naranja queda solo para la acción principal y lo activo; el dorado solo para MAX; el verde solo para lo completado.
- **Navegación arriba:** las 6 secciones pasan de la barra lateral a pestañas bajo el logo (como Skool). En celular sigue la barra inferior.
- **Inicio en dos columnas:** contenido al centro y una tarjeta lateral con el Círculo, el plan, el nivel, el % de la ruta, las lecciones y la próxima clase en vivo.
- **Logo para fondo claro** (`marca/cdi-logo-claro.png`).
- Sin cambios de funciones: cursos, lecciones, recursos, clases, modales y el cambio GO/MAX siguen igual.

## v8.1 — Comunidad como muro (tipo Facebook)

Comentario recibido: la comunidad debe verse como el muro de Facebook.

- **Cuadro para publicar** arriba ("¿Qué quieres compartir, Carlos?") con tipo de publicación: Publicación, Pregunta o Logro.
- **Filtros del muro:** Todo · Anuncios · Logros · Preguntas · Logística.
- **Publicaciones** con foto de perfil, nombre, nivel del miembro (o Admin / Coach), fecha y tema; texto, imagen o tarjeta enlazada (lección, recurso o clase en vivo con "Agendar").
- **Reacciones y comentarios:** Me gusta, Comentar y Compartir; burbujas de comentarios y campo para responder.
- **Columna lateral:** tarjeta de la comunidad, próxima clase en vivo, logros de la semana y novedades del ecosistema (el contenido que antes tenía la página).
- En el prototipo, publicar, comentar y dar Me gusta funcionan solo en el navegador y se borran al recargar. Las personas y publicaciones son ficticias.

## v8.2 — Asistente IA, buscador y menú de perfil

Comentarios recibidos: falta un botón de IA dentro de la plataforma, falta un buscador, el menú de la foto debe permitir cambiar la foto, la contraseña y elegir tema claro u oscuro, y Comunidad debe ir de primera.

- **Comunidad de primera** en las pestañas y en la barra del celular.
- **Buscador** en el encabezado (atajo `/`): busca en secciones, cursos (los de MAX aparecen con candado), recursos, clases en vivo y publicaciones de la comunidad. Se usa con el teclado (flechas y Enter). En celular se abre con la lupa.
- **Asistente IA:** botón flotante en todas las pantallas que abre un chat con preguntas sugeridas. Responde con enlaces a la lección, el curso, el recurso o la clase que corresponda. Si no encuentra algo, lleva a la comunidad o a soporte. El Equipo IA de MAX se abre desde ahí.
- **Menú de perfil** (al tocar la foto): subir o quitar la foto de perfil (se ve en el encabezado, en el muro y en los comentarios), cambiar contraseña (con validación), tema claro u oscuro, ayuda y cerrar sesión.
- **Tema oscuro** con la paleta de la plataforma CDI. El naranja se sigue usando con la misma medida que en el tema claro.
- En el prototipo: las respuestas de la IA son de demostración (armadas con el contenido de la plataforma), la contraseña no se guarda y la foto y el tema se guardan solo en este navegador.

## v8.3 — Onboarding dentro de la plataforma

Referencia recibida: el video de onboarding de una comunidad en Skool. Se tomó la **mecánica** del recorrido, adaptada al CDI. No se copió su marca, su contenido ni sus políticas.

- **Primeros pasos** (arriba en Comunidad, con recordatorio en Inicio): mirar el video de bienvenida, presentarse en la comunidad, subir la foto de perfil, agendar la próxima clase y empezar la ruta. Muestra el avance (1/5…) y cada paso se marca solo al hacerlo.
- **Video de bienvenida** en la publicación fijada del Equipo CDI.
- **Categoría obligatoria al publicar:** Presentación, Pregunta, Logro o Networking. "Presentarme" abre la publicación con la categoría y un texto guía. Nuevos filtros: Presentaciones, Networking y Clases en vivo.
- **Puntos y clasificación (30 días):** publicar, comentar y completar los primeros pasos suma puntos; la tabla muestra el top 5 y tu puesto.
- **Preguntas para la clase:** publicación fijada antes de cada clase en vivo para dejar preguntas en los comentarios. En la tarjeta de la próxima clase: cuánto falta, Agendar y "Dejar mi pregunta".
- **Clases en vivo:** explicación de cómo funcionan (clase → implementa → sesión de preguntas al día siguiente) y sesiones de preguntas marcadas en el calendario.
- **Formulario al terminar cada curso:** en la última lección, calificación de 1 a 5 y comentario opcional para mejorar el contenido.
- **Pendiente de definir con el negocio** (no se inventó): programa de afiliados, garantía y políticas, renovación de la suscripción, premios a los más activos, cuánto tiempo quedan disponibles las repeticiones, miembros y mapa.

## Qué es de demostración

- Sesiones, comunidad y videos son de demostración (igual que en v6).
- **Lecciones:** v6 solo tiene la cantidad de lecciones de cada curso, sin nombres. v7 las muestra como "Lección 1, 2, 3…" para no inventar títulos.
- **Descripciones cortas de cada curso:** son nuevas, redactadas a partir del objetivo de cada nivel. Conviene revisarlas.
- **Marcar como completada:** el avance se guarda solo mientras la página está abierta (es un prototipo sin servidor).
