/** Aparición discreta original usando Motion (requisito de la plantilla).
 * Se observan también componentes React hidratados después de cargar la página. */
import { inView } from "motion";

export function iniciarAnimaciones() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const registrados = new WeakSet<Element>();
  const registrar = () => {
    document.querySelectorAll<HTMLElement>(".reveal").forEach((elemento) => {
      if (registrados.has(elemento)) return;
      registrados.add(elemento);
      inView(
        elemento,
        () => {
          elemento.classList.add("in");
        },
        { amount: 0.07 },
      );
    });
  };
  registrar();
  const mutaciones = new MutationObserver(registrar);
  mutaciones.observe(document.body, { childList: true, subtree: true });
  document.documentElement.classList.add("motion-ready");
}
