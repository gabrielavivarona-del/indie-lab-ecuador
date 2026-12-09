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

/** Redes y contacto oficiales. Deja vacío ('') hasta tener las direcciones reales. */
export const SOCIAL = {
  instagram: "",
  email: "",
  youtube: "",
  spotify: "",
};

export const PRIVACY_URL = "/privacidad";

/** Las fotografías de artistas, ensayos y conciertos están pendientes de autorización.
 * No se cargan imágenes temporales ni URLs externas mientras no exista material aprobado. */

export type Artist = {
  rol: string;
  nombre?: string;
  genero?: string;
  ciudad?: string;
  bio?: string;
  foto?: string;
  links?: { spotify?: string; instagram?: string; youtube?: string; contacto?: string };
  confirmada: boolean;
};

/** Catálogo de artistas. Completa los datos solo con información real y autorizada. */
export const ARTISTS: Artist[] = [
  {
    rol: "BANDA FUNDADORA",
    confirmada: false,
    bio: "Espacio preparado para incorporar próximamente el nombre, fotografía y descripción auténticos de la banda inicial.",
  },
  { rol: "PRÓXIMA BANDA", confirmada: false, bio: "Convocatoria abierta." },
  { rol: "PRÓXIMA BANDA", confirmada: false, bio: "Convocatoria abierta." },
];

/** Eventos confirmados (vacío hasta confirmar). */
export const EVENTS: { titulo: string; fecha: string; lugar: string; url?: string }[] = [];

/** Aliados reales con acuerdo firmado (vacío hasta confirmar). */
export const PARTNERS: { nombre: string; logo?: string; url?: string }[] = [];

/** Noticias o resultados reales. */
export const NEWS: { titulo: string; fecha: string; texto: string }[] = [];
