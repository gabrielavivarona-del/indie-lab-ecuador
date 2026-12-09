# CAMBIOS — Indie Lab Ecuador · Entrega 3

Se aplicó el **Plan de mejora del sitio web** (PDF adjunto, diciembre de 2026) sobre la estructura Astro/React existente. Se conserva la identidad azul oscuro y cian, la composición editorial y el contenido disponible en el brief. No se inventaron datos oficiales ni se simularon envíos.

## Cambios implementados

### Identidad y recursos
- El encabezado ahora utiliza el logo horizontal `public/indie-lab-logo.svg`, con texto alternativo y enlace a Inicio.
- Se retiraron las fotografías temporales/externas de la portada, la sección de ensayo y las tarjetas de servicios. Se usan fondos gráficos provisionales que no se hacen pasar por fotografías reales.
- Se conserva la paleta azul oscuro y cian.
- Se eliminó la importación remota de Google Fonts. El sitio usa alternativas del sistema mientras se incorporan los binarios locales de Space Grotesk, Manrope e IBM Plex Mono.
- Los archivos de tipografía no venían en el ZIP. `public/fuentes/LEEME.txt` documenta los nombres exactos pendientes; no se declara que las fuentes estén instaladas.

### Navegación y llamadas a la acción
- El logo permite volver a Inicio.
- Se mantienen las ocho rutas reales: Inicio, El programa, Qué hacemos, Artistas, Alianzas, Postula, Contacto y Privacidad.
- Se incorporaron llamadas a Postula y Contactar desde Inicio, Artistas y Alianzas.
- El menú móvil conserva el botón accesible de apertura/cierre y cierra al elegir un enlace.

### Artistas — Explora la escena
- La sección Artistas ahora presenta una galería horizontal TRACK 01, 02 y 03.
- Se añadieron controles de flechas, desplazamiento táctil/arrastre nativo, scroll-snap y navegación con flechas del teclado.
- Al seleccionar una tarjeta se revela la información disponible y el enlace para conocer el proyecto/contactar.
- No se agregaron nombres, biografías, fotografías ni enlaces musicales no confirmados.

### Formularios, redes y privacidad
- Los formularios conservan validación de campos y consentimiento, además de estados de error y confirmación.
- Sin `VITE_MAKE_WEBHOOK_URL`, el sitio informa que los datos **no se enviaron ni guardaron**.
- Correo, Instagram, YouTube, Spotify y WhatsApp siguen pendientes de sus direcciones/número oficiales; no se activaron enlaces ficticios.
- La política de privacidad permanece enlazada desde formularios y pie de página.
- Las respuestas FAQ que no constaban como aprobadas en el brief se marcan como pendientes de aprobación en lugar de publicar respuestas inventadas.

## Verificaciones realizadas
- `node herramientas/revisar-marca.mjs`: **Marca OK**. Contrastes comprobados: texto/fondo 17.11:1; texto/superficie 13.99:1; texto-suave/fondo 8.85:1; marca-contraste/marca 10.51:1.
- Se realizó revisión estática de rutas, recursos, enlaces y estructura de componentes.
- Se intentó instalar dependencias para ejecutar `npm run verificar`, pero el entorno no tuvo acceso al registro npm y no había caché local. Por ello **no se pudo ejecutar Astro check/build ni una prueba visual real en navegador**.

## Pendientes para publicar
1. Incorporar las cuatro fuentes TTF oficiales en `public/fuentes/`.
2. Sustituir los fondos gráficos provisionales por fotografías autorizadas de músicos, ensayos y conciertos, con alt descriptivo.
3. Confirmar y configurar correo, teléfono/WhatsApp, Instagram, YouTube y Spotify.
4. Configurar y probar el servicio receptor de los formularios (`VITE_MAKE_WEBHOOK_URL`).
5. Aprobar las respuestas restantes de FAQ y revisar el texto legal completo de privacidad.
6. Con dependencias instaladas, ejecutar `npm run verificar` y probar el sitio a 360, 768 y 1280 px, además de teclado y móvil real.

> **Nota de alcance:** el PDF solicita fotografías autorizadas y fuentes locales completas. El ZIP de entrada no contenía esos materiales ni sus archivos binarios; por eso se dejaron espacios visuales provisionales y una guía de incorporación, sin reutilizar fotos temporales ni descargar/inventar recursos.
