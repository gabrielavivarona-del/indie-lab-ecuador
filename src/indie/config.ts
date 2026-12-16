// ============================================================
// INDIE LAB ECUADOR — CONFIGURACIÓN EDITABLE
// Edita este archivo para actualizar contenido sin tocar el diseño.
// ============================================================

/** Webhook de Make.com (escenario → Google Sheets).
 *  Configura VITE_MAKE_WEBHOOK_URL en un archivo .env, o pega la URL aquí. */
export const MAKE_WEBHOOK_URL: string = import.meta.env.VITE_MAKE_WEBHOOK_URL ?? "";

export const CONVOCATORIA = {
  id: "GENERACION-001",
  label: "GENERACIÓN 001",
  estado: "CONVOCATORIA PARA 2 BANDAS", // p. ej. 'CONVOCATORIA CERRADA'
  abierta: true,
};

/** WhatsApp oficial: solo dígitos, con código de país (Ecuador = 593, sin el 0 inicial). */
export const WHATSAPP_NUMERO = "593980955641";
export const WHATSAPP_MENSAJE = "Hola, Indie Lab Ecuador. Quisiera conocer más sobre el programa.";

/** Redes y contacto oficiales. Al pulsarlos, el visitante es redirigido a cada destino. */
export const SOCIAL = {
  instagram: "https://www.instagram.com/orugaby_/",
  email: "gabrielavivarona@gmail.com",
  whatsapp: `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAJE)}`,
};

export const PRIVACY_URL = "/privacidad";

export type Artist = {
  rol: string;
  nombre?: string;
  genero?: string;
  ciudad?: string;
  bio?: string;
  /** Ruta de la foto, p. ej. "/imagenes/banda-1.jpg" (archivo dentro de public/imagenes). */
  foto?: string;
  /** Texto alternativo que describe la foto. */
  fotoAlt?: string;
  links?: { spotify?: string; instagram?: string; youtube?: string; contacto?: string };
  confirmada: boolean;
};

/** Catálogo de artistas. Cada bloque es una tarjeta TRACK. Las fotos van en public/imagenes/. */
export const ARTISTS: Artist[] = [
  {
    rol: "BANDA ECUATORIANA",
    nombre: "Lolabúm",
    genero: "Rock / indie alternativo",
    ciudad: "Quito",
    bio: "Banda de rock e indie alternativo formada en Quito en 2014. Publicó los álbumes El Cielo (2016) y Tristes Trópicos (2018) y ha llevado su música a festivales dentro y fuera del país, como el Estéreo Picnic en Bogotá.",
    foto: "/imagenes/banda-1.jpg",
    fotoAlt: "Fotografía de la banda Lolabúm",
    confirmada: true,
  },
  {
    rol: "CANTAUTOR ECUATORIANO",
    nombre: "Alex Ponce",
    genero: "Pop / pop rock",
    ciudad: "Cuenca",
    bio: "Cantautor cuencano que debutó en 2020 con el sencillo «Distancia» y publicó Ser humano en 2023 con el sello NEON16. En 2025 fue el primer ecuatoriano en la lista Future of Music de Rolling Stone en Español y el primero nominado a los Premios Juventud.",
    foto: "/imagenes/banda-2.jpg",
    fotoAlt: "Fotografía del cantautor Alex Ponce",
    confirmada: true,
  },
  { rol: "PRÓXIMA BANDA", confirmada: false, bio: "Convocatoria abierta." },
];

/** Eventos confirmados (vacío hasta confirmar). */
export const EVENTS: { titulo: string; fecha: string; lugar: string; url?: string }[] = [];

/** Aliados reales con acuerdo firmado (vacío hasta confirmar). */
export const PARTNERS: { nombre: string; logo?: string; url?: string }[] = [];

/** Noticias o resultados reales. */
export const NEWS: { titulo: string; fecha: string; texto: string }[] = [];
