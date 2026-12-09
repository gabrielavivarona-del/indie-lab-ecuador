# Indie Lab Ecuador — Entrega 3

Sitio multipágina basado en la plantilla oficial Astro + Tailwind CSS + Motion y conservando el diseño original proporcionado por la estudiante (React).

## Iniciar

Necesitas Node.js 22.12 o posterior y una conexión a Internet para instalar las dependencias.

```bash
npm install
npm run dev
```

Abre http://localhost:4321 y comprueba las ocho páginas. Luego ejecuta:

```bash
npm run verificar
```

Verifica en el navegador a 360, 768 y 1280 píxeles. Todos los componentes de contenido están en `src/components/<pagina>/` y conservan la implementación original en `src/indie/App.tsx`.

## Rutas

- `/` Inicio
- `/el-programa` El programa
- `/que-hacemos` Qué hacemos
- `/artistas` Artistas
- `/alianzas` Alianzas
- `/postula` Postula tu banda
- `/contacto` Contacto y preguntas frecuentes
- `/privacidad` Política de privacidad

## Archivos fundamentales

- `pack/plan.pdf`, `pack/brief.md`, `pack/prompts.md`: los materiales de la primera etapa.
- `src/styles/indie.css`: CSS original de Indie Lab, más ajustes de contraste y visualización accesible.
- `src/styles/global.css`: siete tokens de la rúbrica con contraste verificable.
- `src/indie/App.tsx`: componentes originales adaptados a rutas independientes.
- `pack/codigo-original-react.txt`: referencia exacta de la versión antes de la adaptación.
- `CAMBIOS.md`: registro de cambios y tareas.

## Notas importantes

- Las fotos de Unsplash se cargan por URL, como en el sitio entregado; algunas tienen copia temporal de respaldo para el caso de conexión fallida.
- Las fuentes Space Grotesk, Manrope e IBM Plex Mono se importan desde Google Fonts. Para la exigencia de archivos locales se deben incorporar los archivos libres correspondientes antes de entregar.
- Para activar los formularios necesitas una URL real de recepción en `VITE_MAKE_WEBHOOK_URL` (archivo `.env` local, NO incluir credenciales en el ZIP). Sin ella, el sitio muestra que el envío aún no está configurado y NO afirma recibir datos.
- No incluyas `node_modules`, `dist`, `.astro` ni archivos `.env` en el ZIP final.

## Presentación oral (guion breve)

1. **Marca:** laboratorio musical independiente en Quito; Generación 001 para tres bandas.
2. **Diseño:** tipografía fuerte, paleta azul/cian, rejilla y estética de escenario; responsive.
3. **Estructura:** ocho páginas, encabezado fijo, menú móvil, tarjetas, pestañas y FAQ.
4. **Proceso:** plan y pack → identidad y Inicio → páginas, accesibilidad y revisión.
5. **Demostración:** Inicio → El programa (mes 01/02/03) → Qué hacemos → Artistas → Postulación → Contacto. Explica que los formularios esperan conexión real al servicio receptor.
