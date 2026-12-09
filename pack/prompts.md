# Prompts

## Prompt 01 · Identidad · Aplicar identidad visual
**Tarea:** Aplicar la paleta accesible, tipografías locales, forma, ancho máximo y animación sutil del brief.
**Datos:** brief, secciones 3, 4, 5 y 6.
**Archivos:** `src/styles/global.css`; comprobar fuentes en `pack/fuentes/`; actualizar `CAMBIOS.md`.
**Terminado cuando:**
- Se ven el fondo nocturno, superficies marine, títulos claros, detalles cian y estilo editorial de Indie Lab.
- Se usan las fuentes locales con sus grosores y el modo de movimiento reducido funciona.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 02 · Marco · Crear páginas y navegación
**Tarea:** Crear el encabezado fijo, menú responsive, logo, pie y todas las páginas vacías del mapa; quitar los componentes de ejemplo de Inicio.
**Datos:** brief, secciones 1, 7, 8 y 10.
**Archivos:** `src/pages/index.astro`; `src/pages/el-programa.astro`, `src/pages/que-hacemos.astro`, `src/pages/artistas.astro`, `src/pages/alianzas.astro`, `src/pages/postula.astro`, `src/pages/contacto.astro`, `src/pages/privacidad.astro`; `src/components/Header.astro`; `src/components/Footer.astro`; `src/components/inicio/Portada.astro`, `Comprobacion.astro` y `Pasos.astro` (eliminar solo los ejemplos originales); `CAMBIOS.md`.
**Terminado cuando:**
- El logo y los enlaces llevan a las ocho páginas y cada pestaña tiene su título definido.
- En celular el menú despliega sin perder la CTA de postulación; se muestran política, ubicación y redes próximamente.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 03 · Inicio · Portada
**Tarea:** Construir únicamente la sección “Portada” de la página Inicio, con los textos y elementos literales del brief.
**Datos:** brief, sección 9, Página Inicio, Sección Portada; encabezado y estilos de las secciones 3–7.
**Archivos:** crear `src/components/inicio/Portada.astro`; modificar `src/pages/index.astro`; actualizar `CAMBIOS.md`.
**Disposición:** En móvil: título en tres líneas, CTA apilados y recuadro GENERACIÓN 001 debajo; en desktop: hero de ancho completo, texto dominante a la izquierda, CTAs en una fila y recuadro a la derecha.
**Referencia:** 1a — según el detalle indicado en la sección 2 del brief.
**Terminado cuando:**
- La sección “Portada” se ve con el título exacto “Tu música no termina en el ensayo.” y conserva el orden de textos y elementos del brief.
- Las imágenes disponibles, los textos alternativos y los enlaces definidos se muestran sin contenido adicional.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 04 · Inicio · La escena independiente
**Tarea:** Construir únicamente la sección “La escena independiente” de la página Inicio, con los textos y elementos literales del brief.
**Datos:** brief, sección 9, Página Inicio, Sección La escena independiente; encabezado y estilos de las secciones 3–7.
**Archivos:** crear `src/components/inicio/Escenaindependiente.astro`; modificar `src/pages/index.astro`; actualizar `CAMBIOS.md`.
**Disposición:** Móvil: titular arriba, fotografía, dos párrafos y tres franjas numeradas. Computadora: titular a todo el ancho; debajo foto izquierda y texto más franjas a la derecha.
**Referencia:** 2a — según el detalle indicado en la sección 2 del brief.
**Terminado cuando:**
- La sección “La escena independiente” se ve con el título exacto “El talento necesita más que un escenario.” y conserva el orden de textos y elementos del brief.
- Las imágenes disponibles, los textos alternativos y los enlaces definidos se muestran sin contenido adicional.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 05 · El programa · Generación 001
**Tarea:** Construir únicamente la sección “Generación 001” de la página El programa, con los textos y elementos literales del brief.
**Datos:** brief, sección 9, Página El programa, Sección Generación 001; encabezado y estilos de las secciones 3–7.
**Archivos:** crear `src/components/el-programa/Generacion001.astro`; modificar `src/pages/el-programa.astro`; actualizar `CAMBIOS.md`.
**Disposición:** Móvil: titular, introducción y meses apilados. Computadora: titular izquierda e introducción derecha; pestañas de tres meses alineadas horizontalmente.
**Referencia:** 2b — según el detalle indicado en la sección 2 del brief.
**Terminado cuando:**
- La sección “Generación 001” se ve con el título exacto “Tres bandas. Tres meses. Una nueva etapa.” y conserva el orden de textos y elementos del brief.
- Las imágenes disponibles, los textos alternativos y los enlaces definidos se muestran sin contenido adicional.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 06 · El programa · Actividades del programa
**Tarea:** Construir únicamente la sección “Actividades del programa” de la página El programa, con los textos y elementos literales del brief.
**Datos:** brief, sección 9, Página El programa, Sección Actividades del programa; encabezado y estilos de las secciones 3–7.
**Archivos:** crear `src/components/el-programa/Actividadesprograma.astro`; modificar `src/pages/el-programa.astro`; actualizar `CAMBIOS.md`.
**Disposición:** Móvil: gran número 01, título, lista y nota más botón. Computadora: número 01 y título en columna izquierda, lista numerada en columna derecha, nota y CTA al final.
**Referencia:** 2b — según el detalle indicado en la sección 2 del brief.
**Terminado cuando:**
- La sección “Actividades del programa” se ve con el título exacto “Define tu identidad” y conserva el orden de textos y elementos del brief.
- Las imágenes disponibles, los textos alternativos y los enlaces definidos se muestran sin contenido adicional.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 07 · Qué hacemos · Servicios
**Tarea:** Construir únicamente la sección “Servicios” de la página Qué hacemos, con los textos y elementos literales del brief.
**Datos:** brief, sección 9, Página Qué hacemos, Sección Servicios; encabezado y estilos de las secciones 3–7.
**Archivos:** crear `src/components/que-hacemos/Servicios.astro`; modificar `src/pages/que-hacemos.astro`; actualizar `CAMBIOS.md`.
**Disposición:** Móvil: tres tarjetas verticales. Computadora: tres tarjetas en columnas de igual ancho, cada una con foto, título, descripción, servicios con indicadores y enlace inferior.
**Referencia:** 1b — según el detalle indicado en la sección 2 del brief.
**Terminado cuando:**
- La sección “Servicios” se ve con el título exacto “Tú creas la música. Nosotros te ayudamos a construir el camino.” y conserva el orden de textos y elementos del brief.
- Las imágenes disponibles, los textos alternativos y los enlaces definidos se muestran sin contenido adicional.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 08 · Artistas · Primera generación
**Tarea:** Construir únicamente la sección “Primera generación” de la página Artistas, con los textos y elementos literales del brief.
**Datos:** brief, sección 9, Página Artistas, Sección Primera generación; encabezado y estilos de las secciones 3–7.
**Archivos:** crear `src/components/artistas/Primerageneracion.astro`; modificar `src/pages/artistas.astro`; actualizar `CAMBIOS.md`.
**Disposición:** Móvil: tres tarjetas apiladas. Computadora: tres tarjetas TRACK 01, 02 y 03 alineadas; círculos y ecualizador decorativos; botón debajo.
**Referencia:** 1a — según el detalle indicado en la sección 2 del brief.
**Terminado cuando:**
- La sección “Primera generación” se ve con el título exacto “Una nueva generación de sonidos.” y conserva el orden de textos y elementos del brief.
- Las imágenes disponibles, los textos alternativos y los enlaces definidos se muestran sin contenido adicional.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 09 · Alianzas · Construimos escena
**Tarea:** Construir únicamente la sección “Construimos escena” de la página Alianzas, con los textos y elementos literales del brief.
**Datos:** brief, sección 9, Página Alianzas, Sección Construimos escena; encabezado y estilos de las secciones 3–7.
**Archivos:** crear `src/components/alianzas/Construimosescena.astro`; modificar `src/pages/alianzas.astro`; actualizar `CAMBIOS.md`.
**Disposición:** Móvil: título, introducción, cuatro tarjetas apiladas y botón. Computadora: titular izquierda, texto derecha y cuatro columnas de categorías debajo.
**Referencia:** 1b — según el detalle indicado en la sección 2 del brief.
**Terminado cuando:**
- La sección “Construimos escena” se ve con el título exacto “La escena se construye entre todos.” y conserva el orden de textos y elementos del brief.
- Las imágenes disponibles, los textos alternativos y los enlaces definidos se muestran sin contenido adicional.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 10 · Postula tu banda · Formulario de postulación
**Tarea:** Construir únicamente la sección “Formulario de postulación” de la página Postula tu banda, con los textos y elementos literales del brief.
**Datos:** brief, sección 9, Página Postula tu banda, Sección Formulario de postulación; encabezado y estilos de las secciones 3–7.
**Archivos:** crear `src/components/postula/Formulariopostulacion.astro`; modificar `src/pages/postula.astro`; actualizar `CAMBIOS.md`.
**Disposición:** Móvil: título, subtítulo y formulario de una columna. Computadora: título y descripción izquierda; formulario en tarjeta a la derecha con campos en dos columnas.
**Referencia:** 2b — según el detalle indicado en la sección 2 del brief.
**Terminado cuando:**
- La sección “Formulario de postulación” se ve con el título exacto “Tu próxima etapa comienza aquí.” y conserva el orden de textos y elementos del brief.
- Los elementos interactivos solo tienen acciones documentadas; no se inventan URLs, respuestas ni envíos de formularios.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 11 · Contacto · Hablemos
**Tarea:** Construir únicamente la sección “Hablemos” de la página Contacto, con los textos y elementos literales del brief.
**Datos:** brief, sección 9, Página Contacto, Sección Hablemos; encabezado y estilos de las secciones 3–7.
**Archivos:** crear `src/components/contacto/Hablemos.astro`; modificar `src/pages/contacto.astro`; actualizar `CAMBIOS.md`.
**Disposición:** Móvil: presentación y canales encima del formulario. Computadora: información izquierda, formulario derecha en dos columnas.
**Referencia:** 2b — según el detalle indicado en la sección 2 del brief.
**Terminado cuando:**
- La sección “Hablemos” se ve con el título exacto “Hablemos.” y conserva el orden de textos y elementos del brief.
- Los elementos interactivos solo tienen acciones documentadas; no se inventan URLs, respuestas ni envíos de formularios.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 12 · Contacto · Preguntas frecuentes
**Tarea:** Construir únicamente la sección “Preguntas frecuentes” de la página Contacto, con los textos y elementos literales del brief.
**Datos:** brief, sección 9, Página Contacto, Sección Preguntas frecuentes; encabezado y estilos de las secciones 3–7.
**Archivos:** crear `src/components/contacto/Preguntasfrecuentes.astro`; modificar `src/pages/contacto.astro`; actualizar `CAMBIOS.md`.
**Disposición:** Móvil: acordeón en una columna. Computadora: encabezado arriba y lista vertical de ocho preguntas en una columna centrada. Se utilizan las ocho respuestas originales presentes en el código del sitio entregado para la Entrega 3; no se redactan respuestas nuevas.
**Referencia:** 2a — según el detalle indicado en la sección 2 del brief.
**Terminado cuando:**
- La sección “Preguntas frecuentes” se ve con el título exacto “Preguntas frecuentes” y conserva el orden de textos y elementos del brief.
- Los elementos interactivos solo tienen acciones documentadas; no se inventan URLs, respuestas ni envíos de formularios.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 13 · Política de privacidad · Privacidad
**Tarea:** Construir únicamente la sección “Privacidad” de la página Política de privacidad, con los textos y elementos literales del brief.
**Datos:** brief, sección 9, Página Política de privacidad, Sección Privacidad; encabezado y estilos de las secciones 3–7.
**Archivos:** crear `src/components/privacidad/Privacidad.astro`; modificar `src/pages/privacidad.astro`; actualizar `CAMBIOS.md`.
**Disposición:** Móvil y computadora: bloque de lectura de ancho contenido estrecho; título y párrafo, sin gráficos.
**Referencia:** ninguna — según el detalle indicado en la sección 2 del brief.
**Terminado cuando:**
- La sección “Privacidad” se ve con el título exacto “Política de privacidad” y conserva el orden de textos y elementos del brief.
- Las imágenes disponibles, los textos alternativos y los enlaces definidos se muestran sin contenido adicional.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 14 · Revisión final · Verificar todas las páginas
**Tarea:** Revisar contraste, navegación, textos, imágenes y estados de las páginas; corregir únicamente fallos existentes sin agregar contenido.
**Datos:** brief, secciones 1–10; plan.pdf, bocetos por página.
**Archivos:** todos los archivos modificados en prompts previos, solamente cuando lo exija una corrección; `CAMBIOS.md`.
**Terminado cuando:**
- Las ocho páginas tienen exactamente un `h1`, foco visible y `alt` descriptivos.
- No hay enlaces rotos ni falsas promesas de envío en los dos formularios.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.
