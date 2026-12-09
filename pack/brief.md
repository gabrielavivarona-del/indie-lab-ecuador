# Brief de la marca
> **Estudiante:** este archivo lo genera la IA (fase 2) a partir del plan aprobado. Revísalo antes de usar Cline: todo lo que dice aquí es lo que se va a construir.
> **Agente:** este brief es la única fuente de decisiones de diseño y contenido. Copia los textos exactamente. No inventes enlaces de redes, respuestas de FAQ, servicios ni funcionamiento de formularios.

## 1. Marca
| Campo | Decisión |
| --- | --- |
| Nombre de la marca | Indie Lab Ecuador |
| Tipo | marca / proyecto propio en desarrollo |
| Qué hace, en una frase | Transformamos ideas musicales en proyectos con identidad, estrategia y oportunidades reales para crecer. |
| Para quién es (público) | Bandas independientes de Quito; productores, espacios culturales, estudios, fotógrafos, medios y marcas como aliados. |
| Personalidad (3 adjetivos) | independiente, experimental, profesional |
| Eslogan | Del ensayo al escenario. Del escenario a tu propia música. |
| Descripción para Google (máx. 155 caracteres) | Indie Lab Ecuador acompaña a bandas independientes de Quito en identidad, comunicación, oportunidades en vivo y música original. |

## 2. Referencias
Capturas del sitio original de Indie Lab, como evidencia visual de la aplicación: `pack/plan.pdf` y `pack/imagenes/referencia-indielab-01.png` a `referencia-indielab-10.png`.
| Ref | Sitio | Detalle que tomamos | Dónde se aplica |
| --- | --- | --- | --- |
| 1a | COLORSxSTUDIOS — https://colorsxstudios.com/watch | Tarjetas visuales individualizadas para presentar músicos / actuaciones. | Artistas, tarjetas TRACK 01–03 |
| 1b | COLORSxSTUDIOS — https://colorsxstudios.com/ | Navegación por categorías reconocibles de contenido musical. | Menú y Qué hacemos |
| 2a | Sofar Sounds — https://www.sofarsounds.com/ | Fotografía de actuaciones reales como marco de una comunidad musical. | Inicio, portada y manifiesto |
| 2b | Sofar Sounds — https://help.sofarsounds.com/hc/en-us/articles/207028119-How-do-I-apply-to-play-a-Sofar-show | Solicitud artística con información y enlaces a material musical. | Postula tu banda |

## 3. Paleta de color
Los siete colores de la marca original son `#061523`, `#10283D`, `#29435A`, `#256FFF`, `#17D8E4`, `#F1F7FF`, `#9FB7C8`. En los siete tokens exigidos se reutiliza night en `marca-contraste`. `#256FFF` queda como acento visual decorativo y no como fondo de botones con texto pequeño blanco, por no alcanzar 4.5:1.
| Token | Hex | Para qué se usa |
| --- | --- | --- |
| `fondo` | `#061523` | Fondo de toda la página |
| `superficie` | `#10283D` | Tarjetas, bloques destacados |
| `texto` | `#F1F7FF` | Texto principal |
| `texto-suave` | `#9FB7C8` | Texto secundario, etiquetas legibles |
| `borde` | `#29435A` | Líneas, contornos |
| `marca` | `#17D8E4` | Color principal accesible de botones y resaltados; cambio de contraste explicado en el plan |
| `marca-contraste` | `#061523` | Texto oscuro sobre marca |

## 4. Tipografías
Fuentes libres SIL Open Font License. Para la implementación, los binarios se descargarán localmente de sus fuentes oficiales antes de ejecutar Cline; las rutas listadas son los nombres de archivo requeridos.
| Uso | Nombre de la fuente | Archivo(s) en `pack/fuentes/` | Grosores |
| --- | --- | --- | --- |
| Títulos | Space Grotesk | `space-grotesk-variable.ttf` | 500, 600, 700 |
| Texto | Manrope | `manrope-variable.ttf` | 400, 500, 600, 700 |
| Etiquetas y navegación | IBM Plex Mono | `ibm-plex-mono-regular.ttf`, `ibm-plex-mono-medium.ttf` | 400, 500 |

## 5. Forma
| Decisión | Opciones | Decisión |
| --- | --- | --- |
| Esquinas (`radio`) | `0px` recto · `4px` · `8px` · `16px` · `9999px` píldora | `0px` |
| Grosor de borde | `0px` · `1px` · `2px` · `3px` | `1px` |
| Sombra | `none` · suave `0 4px 12px rgb(0 0 0 / 0.12)` · dura `4px 4px 0 0 #29435A` | `none` |
| Ancho máximo del contenido | `max-w-3xl` · `max-w-5xl` · `max-w-7xl` | `max-w-7xl` |

## 6. Animación
| Decisión | Opciones | Decisión |
| --- | --- | --- |
| Intensidad | `ninguna` · `sutil` · `marcada` | `sutil` |
Animaciones del sitio original: aparición de secciones desde abajo (28 px y 0.9 s), grid de 64 px, ecualizador, ondas, glow; respetar `prefers-reduced-motion`. No usar efectos decorativos que tapen texto.

## 7. Logo y menú
| Decisión | Opciones | Decisión |
| --- | --- | --- |
| Logo (archivo en `pack/logos/` + texto alternativo) | archivo | `pack/logos/indie-lab-logo.svg` — alt: “Indie Lab Ecuador” |
| Tipo de menú | `barra` · `desplegable` · `desplegable-siempre` | `desplegable` |
| Encabezado fijo arriba al bajar | `sí` · `no` | `sí` |

## 8. Mapa del sitio
| Página | Ruta | Archivo | Texto en el menú | Título de la pestaña |
| --- | --- | --- | --- | --- |
| Inicio | `/` | `src/pages/index.astro` | Inicio | Indie Lab Ecuador | Inicio |
| El programa | `/el-programa` | `src/pages/el-programa.astro` | El programa | El programa | Indie Lab Ecuador |
| Qué hacemos | `/que-hacemos` | `src/pages/que-hacemos.astro` | Qué hacemos | Qué hacemos | Indie Lab Ecuador |
| Artistas | `/artistas` | `src/pages/artistas.astro` | Artistas | Artistas | Indie Lab Ecuador |
| Alianzas | `/alianzas` | `src/pages/alianzas.astro` | Alianzas | Alianzas | Indie Lab Ecuador |
| Postula tu banda | `/postula` | `src/pages/postula.astro` | Postula | Postula tu banda | Indie Lab Ecuador |
| Contacto | `/contacto` | `src/pages/contacto.astro` | Contacto | Contacto | Indie Lab Ecuador |
| Política de privacidad | `/privacidad` | `src/pages/privacidad.astro` | Política de privacidad | Política de privacidad | Indie Lab Ecuador |

## 9. Contenido por página
Un `<h1>` por página: el título de la primera sección. Los nombres de cada componente son únicos y corresponden al mapa. No añadir texto no escrito. Imágenes de baja resolución recortadas de las capturas están señaladas como temporales.

### Página: Inicio (`/`)

#### Sección: Portada
- **id:** `portada`
- **Archivo de componente:** `src/components/inicio/Portada.astro`
- **Título:** Tu música no termina en el ensayo.
- **Texto:** Transformamos ideas musicales en proyectos con identidad, estrategia y oportunidades reales para crecer.
- **Elementos:**
  - QUITO, ECUADOR — DESARROLLO MUSICAL INDEPENDIENTE
  - ● GENERACIÓN 001
  - CONVOCATORIA PARA 2 BANDAS
  - CH-01 / INPUT
  - -∞ dB ······ 0 dB
  - SCROLL ↓
- **Imágenes:** `pack/imagenes/referencia-indielab-01.png` — solo referencia del fondo de escenario, no usar como imagen completa (contiene texto superpuesto); para etapa de construcción usar fondo CSS oscuro hasta contar con foto autorizada
- **Botones:** POSTULA TU BANDA → /postula; DESCUBRE INDIE LAB → /el-programa
- **Disposición (celular / computadora):** En móvil: título en tres líneas, CTA apilados y recuadro GENERACIÓN 001 debajo; en desktop: hero de ancho completo, texto dominante a la izquierda, CTAs en una fila y recuadro a la derecha.
- **Referencia aplicada:** 1a

#### Sección: La escena independiente
- **id:** `escena`
- **Archivo de componente:** `src/components/inicio/Escenaindependiente.astro`
- **Título:** El talento necesita más que un escenario.
- **Texto:** Tener una banda implica mucho más que ensayar. También significa construir una identidad, conectar con nuevas audiencias, encontrar oportunidades y dar vida a música original.

Indie Lab Ecuador nace para acompañar ese proceso y contribuir a una escena musical independiente más profesional, conectada y sostenible.
- **Elementos:**
  - IDENTIDAD. /01
  - OPORTUNIDADES. /02
  - MÚSICA ORIGINAL. /03
- **Imágenes:** `pack/imagenes/ensayo-temporal.jpg` — alt: “Músico con guitarra en una sesión de ensayo”
- **Botones:** ninguno
- **Disposición (celular / computadora):** Móvil: titular arriba, fotografía, dos párrafos y tres franjas numeradas. Computadora: titular a todo el ancho; debajo foto izquierda y texto más franjas a la derecha.
- **Referencia aplicada:** 2a

### Página: El programa (`/el-programa`)

#### Sección: Generación 001
- **id:** `generacion-001`
- **Archivo de componente:** `src/components/el-programa/Generacion001.astro`
- **Título:** Tres bandas. Tres meses. Una nueva etapa.
- **Texto:** Indie Lab Ecuador inicia con un programa piloto que reunirá tres bandas independientes en Quito. Una agrupación será parte del equipo fundador y seleccionaremos otras dos mediante convocatoria.
- **Elementos:**
  - MES 01 — Define tu identidad
  - MES 02 — Hazte escuchar
  - MES 03 — Construye tu próximo lanzamiento
- **Imágenes:** ninguna
- **Botones:** ninguno
- **Disposición (celular / computadora):** Móvil: titular, introducción y meses apilados. Computadora: titular izquierda e introducción derecha; pestañas de tres meses alineadas horizontalmente.
- **Referencia aplicada:** 2b

#### Sección: Actividades del programa
- **id:** `actividades`
- **Archivo de componente:** `src/components/el-programa/Actividadesprograma.astro`
- **Título:** Define tu identidad
- **Texto:** NOTA — Las presentaciones en vivo dependerán de acuerdos con espacios. La grabación profesional no está incluida en el programa piloto.
- **Elementos:**
  - 01.1 — Diagnóstico del proyecto artístico.
  - 01.2 — Identidad y comunicación.
  - 01.3 — Elaboración de EPK profesional.
  - 01.4 — Plan de contenidos.
- **Imágenes:** ninguna
- **Botones:** QUIERO SER PARTE DE LA GENERACIÓN 001 → /postula
- **Disposición (celular / computadora):** Móvil: gran número 01, título, lista y nota más botón. Computadora: número 01 y título en columna izquierda, lista numerada en columna derecha, nota y CTA al final.
- **Referencia aplicada:** 2b

### Página: Qué hacemos (`/que-hacemos`)

#### Sección: Servicios
- **id:** `servicios`
- **Archivo de componente:** `src/components/que-hacemos/Servicios.astro`
- **Título:** Tú creas la música. Nosotros te ayudamos a construir el camino.
- **Texto:** LEYENDA — INCLUIDO EN EL PILOTO / SERVICIO FUTURO
- **Elementos:**
  - S/01 — INDIE PRESS
  - Comunicación e identidad artística.
  - EPK y press kits. (incluido en el piloto)
  - Branding musical. (incluido en el piloto)
  - Estrategia de comunicación. (incluido en el piloto)
  - Contenido digital. (incluido en el piloto)
  - Promoción de lanzamientos. (servicio futuro)
  - S/02 — INDIE LIVE
  - Desarrollo de oportunidades en vivo.
  - Contacto con escenarios. (servicio futuro)
  - Gestión de propuestas de conciertos. (incluido en el piloto)
  - Coordinación de showcases. (incluido en el piloto)
  - Preparación para booking. (servicio futuro)
  - Promoción de presentaciones. (incluido en el piloto)
  - S/03 — INDIE RELEASE
  - Desarrollo de música original.
  - Asesoría para planificar lanzamientos. (incluido en el piloto)
  - Coordinación con productores aliados. (incluido en el piloto)
  - Estrategia de distribución musical. (servicio futuro)
  - Comunicación de sencillos y EP. (servicio futuro)
  - Orientación inicial sobre derechos y créditos. (servicio futuro)
- **Imágenes:** `pack/imagenes/indie-press-temporal.jpg` — alt: “Mesa de audio para producción y comunicación musical”; `pack/imagenes/indie-live-temporal.jpg` — alt: “Público en concierto bajo luces de escenario”; `pack/imagenes/indie-release-temporal.jpg` — alt: “Consola de sonido para música original”
- **Botones:** CONSULTAR SOBRE INDIE PRESS → /contacto; CONSULTAR SOBRE INDIE LIVE → /contacto; CONSULTAR SOBRE INDIE RELEASE → /contacto
- **Disposición (celular / computadora):** Móvil: tres tarjetas verticales. Computadora: tres tarjetas en columnas de igual ancho, cada una con foto, título, descripción, servicios con indicadores y enlace inferior.
- **Referencia aplicada:** 1b

### Página: Artistas (`/artistas`)

#### Sección: Primera generación
- **id:** `artistas`
- **Archivo de componente:** `src/components/artistas/Primerageneracion.astro`
- **Título:** Una nueva generación de sonidos.
- **Texto:** Las fotografías de artistas reales se incorporarán cuando estén confirmadas y cuenten con autorización.
- **Elementos:**
  - TRACK 01 — PRÓXIMAMENTE — BANDA FUNDADORA
  - Por anunciar
  - Espacio preparado para incorporar próximamente el nombre, fotografía y descripción auténticos de la banda inicial.
  - TRACK 02 — OPEN CALL — PRÓXIMA BANDA
  - Convocatoria abierta
  - Convocatoria abierta.
  - TRACK 03 — OPEN CALL — PRÓXIMA BANDA
  - Convocatoria abierta
  - Convocatoria abierta.
- **Imágenes:** ninguna
- **Botones:** POSTULA PARA FORMAR PARTE → /postula
- **Disposición (celular / computadora):** Móvil: tres tarjetas apiladas. Computadora: tres tarjetas TRACK 01, 02 y 03 alineadas; círculos y ecualizador decorativos; botón debajo.
- **Referencia aplicada:** 1a

### Página: Alianzas (`/alianzas`)

#### Sección: Construimos escena
- **id:** `alianzas`
- **Archivo de componente:** `src/components/alianzas/Construimosescena.astro`
- **Título:** La escena se construye entre todos.
- **Texto:** Buscamos conectar con salas de conciertos, bares culturales, estudios de grabación, productores musicales, fotógrafos, realizadores audiovisuales, medios de comunicación y marcas que quieran apoyar el desarrollo de nuevas bandas ecuatorianas.
- **Elementos:**
  - A/01 — Escenarios y espacios culturales
  - Salas de conciertos, bares culturales, festivales.
  - A/02 — Estudios y productores
  - Grabación, mezcla, producción musical.
  - A/03 — Comunicación y medios
  - Fotografía, audiovisual, prensa, radio.
  - A/04 — Marcas y colaboradores
  - Empresas que apoyan la escena emergente.
- **Imágenes:** ninguna
- **Botones:** QUIERO COLABORAR → /contacto
- **Disposición (celular / computadora):** Móvil: título, introducción, cuatro tarjetas apiladas y botón. Computadora: titular izquierda, texto derecha y cuatro columnas de categorías debajo.
- **Referencia aplicada:** 1b

### Página: Postula tu banda (`/postula`)

#### Sección: Formulario de postulación
- **id:** `postulacion`
- **Archivo de componente:** `src/components/postula/Formulariopostulacion.astro`
- **Título:** Tu próxima etapa comienza aquí.
- **Texto:** Buscamos dos bandas independientes de Quito para formar parte de nuestra primera generación.
- **Elementos:**
  - CONVOCATORIA ABIERTA
  - NOMBRE DE LA BANDA *
  - NOMBRE COMPLETO DEL REPRESENTANTE *
  - CORREO ELECTRÓNICO *
  - WHATSAPP (CON CÓDIGO DE PAÍS) *
  - CIUDAD * — Quito
  - GÉNERO MUSICAL — Selecciona…
  - NÚMERO DE INTEGRANTES *
  - INSTAGRAM O REDES (OPCIONAL) — @tubanda
  - ENLACE A MATERIAL MUSICAL O AUDIOVISUAL (OPCIONAL) — https://
  - ¿TIENEN CANCIONES ORIGINALES? — Sí / No / En proceso
  - ¿HAN TOCADO EN VIVO? — Sí / No
  - ¿CUÁL ES SU PRINCIPAL OBJETIVO MUSICAL?
  - ¿POR QUÉ QUIEREN PARTICIPAR?
  - Autorizo a Indie Lab Ecuador a tratar mis datos de contacto únicamente para gestionar esta postulación, conforme a la política de privacidad. *
- **Imágenes:** ninguna
- **Botones:** ENVIAR POSTULACIÓN → formulario: solo interfaz; entrega de datos no configurada
- **Disposición (celular / computadora):** Móvil: título, subtítulo y formulario de una columna. Computadora: título y descripción izquierda; formulario en tarjeta a la derecha con campos en dos columnas.
- **Referencia aplicada:** 2b
- **Regla funcional:** los campos tienen etiquetas visibles y validación local, pero no existe endpoint / destinatario. Mostrar interfaz sin fingir que se envían datos; el botón de envío no realiza solicitudes de red.

**Actualización de la Entrega 3:** las respuestas 02–08 del FAQ están disponibles en el código original de Indie Lab aportado por la estudiante; se conservan literalmente, sin redactar otras respuestas.

### Página: Contacto (`/contacto`)

#### Sección: Hablemos
- **id:** `contacto`
- **Archivo de componente:** `src/components/contacto/Hablemos.astro`
- **Título:** Hablemos.
- **Texto:** Bandas, productores, locales, marcas y prensa: cuéntanos cómo quieres sumar a la escena.
- **Elementos:**
  - INSTAGRAM · PRÓXIMAMENTE
  - CORREO · PRÓXIMAMENTE
  - MOTIVO DE CONSULTA — Bandas / Productores / Locales y organizadores / Marcas / Prensa y colaboraciones
  - NOMBRE *
  - CORREO *
  - ORGANIZACIÓN / BANDA (OPCIONAL)
  - MENSAJE *
  - Acepto la política de privacidad.
- **Imágenes:** ninguna
- **Botones:** ENVIAR MENSAJE → formulario: solo interfaz; entrega de datos no configurada
- **Disposición (celular / computadora):** Móvil: presentación y canales encima del formulario. Computadora: información izquierda, formulario derecha en dos columnas.
- **Referencia aplicada:** 2b
- **Regla funcional:** los campos tienen etiquetas visibles y validación local, pero no existe endpoint / destinatario. Mostrar interfaz sin fingir que se envían datos; el botón de envío no realiza solicitudes de red.

#### Sección: Preguntas frecuentes
- **id:** `faq`
- **Archivo de componente:** `src/components/contacto/Preguntasfrecuentes.astro`
- **Título:** Preguntas frecuentes
- **Texto:** Todo lo que necesitas saber antes de formar parte de Indie Lab Ecuador.
- **Elementos:**
  - 01
  - ¿Qué es Indie Lab Ecuador?
  - Un laboratorio de desarrollo y profesionalización de bandas independientes con base en Quito. Acompañamos a las bandas en comunicación estratégica, gestión artística, oportunidades en vivo y planificación de música original. Somos un proyecto nuevo que comienza con un programa piloto de tres bandas.
  - 02
  - ¿Quiénes pueden postular?
  - 03
  - ¿Debemos tener canciones publicadas?
  - 04
  - ¿Es obligatorio tener experiencia en conciertos?
  - 05
  - ¿Cuánto dura el programa?
  - 06
  - ¿Tiene costo la primera generación?
  - 07
  - ¿Indie Lab grabará nuestra música?
  - 08
  - ¿Qué ocurre después de enviar la postulación?
- **Imágenes:** ninguna
- **Botones:** ninguno
- **Disposición (celular / computadora):** Móvil: acordeón en una columna. Computadora: encabezado arriba y lista vertical de ocho preguntas en una columna centrada. Solo 01 tiene respuesta proporcionada; no se inventan respuestas para 02–08.
- **Referencia aplicada:** 2a
- **Regla de contenido:** solo la pregunta 01 dispone de respuesta. Las preguntas 02–08 se muestran como títulos sin panel inventado. No añadir respuestas hasta recibir el texto real.

### Página: Política de privacidad (`/privacidad`)

#### Sección: Privacidad
- **id:** `privacidad`
- **Archivo de componente:** `src/components/privacidad/Privacidad.astro`
- **Título:** Política de privacidad
- **Texto:** Los datos enviados mediante los formularios se utilizan exclusivamente para gestionar postulaciones y consultas de Indie Lab Ecuador. No se venden ni se comparten con terceros sin consentimiento. Puedes solicitar la rectificación o eliminación de tus datos a través de nuestros canales oficiales de contacto.
- **Elementos:**
  - ninguno
- **Imágenes:** ninguna
- **Botones:** ninguno
- **Disposición (celular / computadora):** Móvil y computadora: bloque de lectura de ancho contenido estrecho; título y párrafo, sin gráficos.
- **Referencia aplicada:** ninguna

## 10. Contacto y pie de página
| Campo | Decisión |
| --- | --- |
| Correo | CORREO · PRÓXIMAMENTE; no enlazar dirección inexistente |
| Redes (nombre → enlace) | instagram · próximamente / youtube · próximamente / spotify · próximamente; sin URL ni enlace activo |
| Texto del pie | Del ensayo al escenario. Del escenario a tu propia música. |
| Lugar | QUITO, ECUADOR |
| Derechos | © 2026 INDIE LAB ECUADOR. TODOS LOS DERECHOS RESERVADOS. · Imágenes temporales: Unsplash. |
| Política | `/privacidad` con el texto literal de la página |
