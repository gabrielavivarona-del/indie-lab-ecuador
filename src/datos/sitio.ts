/* Datos del sitio: pack/brief.md, secciones 1, 7, 8 y 10. */
export const sitio = {
  nombre: "Indie Lab Ecuador",
  descripcion:
    "Indie Lab Ecuador acompaña a bandas independientes de Quito en identidad, comunicación, oportunidades en vivo y música original.",
  correo: "", // CORREO · PRÓXIMAMENTE, sin dirección inventada.
  pie: "Del ensayo al escenario. Del escenario a tu propia música.",
  animacion: "sutil" as "ninguna" | "sutil" | "marcada",
};
export const encabezado = {
  menu: "desplegable" as "barra" | "desplegable" | "desplegable-siempre",
  fijo: true,
};
export const menu: { texto: string; href: string }[] = [
  { texto: "INICIO", href: "/" },
  { texto: "EL PROGRAMA", href: "/el-programa" },
  { texto: "QUÉ HACEMOS", href: "/que-hacemos" },
  { texto: "ARTISTAS", href: "/artistas" },
  { texto: "ALIANZAS", href: "/alianzas" },
  { texto: "CONTACTO", href: "/contacto" },
  { texto: "POSTULA TU BANDA", href: "/postula" },
];
export const redes: { nombre: string; href: string }[] = [];
