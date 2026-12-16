import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { ARTISTS, CONVOCATORIA, MAKE_WEBHOOK_URL, PARTNERS, PRIVACY_URL, SOCIAL } from "./config";

const NAV = [
  ["INICIO", "/"],
  ["EL PROGRAMA", "/el-programa"],
  ["QUÉ HACEMOS", "/que-hacemos"],
  ["ARTISTAS", "/artistas"],
  ["ALIANZAS", "/alianzas"],
  ["CONTACTO", "/contacto"],
] as const;

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (es) =>
        es.forEach(
          (e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target)),
        ),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Eq({ bars = 5, h = 18 }: { bars?: number; h?: number }) {
  return (
    <span className="eq inline-flex items-end gap-[3px]" style={{ height: h }} aria-hidden>
      {Array.from({ length: bars }).map((_, i) => (
        <span key={i} style={{ height: h, animationDelay: `${(i * 0.17) % 1}s` }} />
      ))}
    </span>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <p className="reveal flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-cyan">
      <span className="h-px w-8 bg-cyan" />
      {children}
    </p>
  );
}

function H2({
  children,
  className = "",
  as: Heading = "h2",
}: {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <Heading
      className={`reveal mt-6 font-display text-[clamp(2.4rem,6.5vw,5.6rem)] leading-[0.92] font-bold tracking-tight uppercase ${className}`}
    >
      {children}
    </Heading>
  );
}

function Btn({
  href,
  children,
  variant = "primary",
  onClick,
}: {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  onClick?: () => void;
}) {
  const cls =
    variant === "primary"
      ? "bg-electric text-ice btn-aa hover:shadow-[0_0_30px_-4px_#256FFF]"
      : "border border-steel/40 text-ice hover:border-cyan hover:text-cyan";
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center gap-3 px-6 py-4 font-mono text-xs font-medium tracking-[0.16em] transition-all duration-300 ${cls}`}
    >
      {children}
      <span className="transition-transform group-hover:translate-x-1" aria-hidden>
        →
      </span>
    </a>
  );
}

function Wave({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`wave ${className}`}
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path
        d="M0 60 Q 50 10 100 60 T 200 60 T 300 60 T 400 60 T 500 60 T 600 60 T 700 60 T 800 60 T 900 60 T 1000 60 T 1100 60 T 1200 60"
        fill="none"
        stroke="#17D8E4"
        strokeOpacity=".5"
        strokeWidth="1.2"
      />
      <path
        d="M0 60 Q 75 100 150 60 T 300 60 T 450 60 T 600 60 T 750 60 T 900 60 T 1050 60 T 1200 60"
        fill="none"
        stroke="#256FFF"
        strokeOpacity=".5"
        strokeWidth="1"
      />
    </svg>
  );
}

/* ---------------- NAV ---------------- */
function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled || open ? "border-b border-slate/60 bg-night/90 backdrop-blur-md" : ""}`}
    >
      <div className="mx-auto flex h-18 max-w-[1400px] items-center justify-between px-5 py-4 md:px-10">
        <a
          href="/"
          aria-label="Indie Lab Ecuador, ir al inicio"
          className="flex shrink-0 items-center"
        >
          <img
            src="/indie-lab-logo.svg"
            alt="Indie Lab Ecuador"
            width="208"
            height="42"
            className="h-9 w-auto sm:h-10"
          />
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
          {NAV.map(([l, id]) => (
            <a
              key={id}
              href={id}
              className="font-mono text-[11px] tracking-[0.16em] text-steel transition-colors hover:text-cyan"
            >
              {l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="/postula"
            className="btn-aa hidden bg-electric px-5 py-3 font-mono text-[11px] tracking-[0.16em] transition-shadow hover:shadow-[0_0_24px_-4px_#256FFF] sm:inline-flex"
          >
            POSTULA TU BANDA
          </a>
          <button
            className="p-3 lg:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span
              className={`block h-px w-6 bg-ice transition ${open ? "translate-y-[3px] rotate-45" : ""}`}
            />
            <span
              className={`mt-[6px] block h-px w-6 bg-ice transition ${open ? "-translate-y-[4px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-slate/60 px-5 pt-4 pb-8 lg:hidden" aria-label="Móvil">
          {NAV.map(([l, id], i) => (
            <a
              key={id}
              href={id}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b border-slate/40 py-4 font-display text-2xl font-semibold"
            >
              <span className="font-mono text-xs text-cyan">0{i}</span>
              {l}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-[100svh] items-end overflow-hidden">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_38%,rgba(23,216,228,.16),transparent_38%),radial-gradient(ellipse_at_18%_72%,rgba(37,111,255,.14),transparent_42%)]"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-night via-night/75 to-night/30" />
      <div className="absolute inset-0 bg-electric/10 mix-blend-color" />
      <div className="grid-bg absolute inset-0 opacity-60" />
      <div className="relative mx-auto w-full max-w-[1400px] px-5 pt-32 pb-16 md:px-10">
        <p className="reveal font-mono text-[11px] tracking-[0.22em] text-cyan">
          QUITO, ECUADOR — DESARROLLO MUSICAL INDEPENDIENTE
        </p>
        <h1 className="reveal mt-6 max-w-[12ch] font-display text-[clamp(3.2rem,11vw,10.5rem)] leading-[0.86] font-bold tracking-[-0.03em] uppercase">
          Tu música no termina en el{" "}
          <span className="text-cyan [text-shadow:0_0_40px_rgba(23,216,228,.35)]">ensayo.</span>
        </h1>
        <div className="mt-10 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="reveal max-w-xl text-lg leading-relaxed text-ice/85 md:text-xl">
              Transformamos ideas musicales en proyectos con identidad, estrategia y oportunidades
              reales para crecer.
            </p>
            <div className="reveal mt-8 flex flex-wrap gap-3">
              <Btn href="/postula">POSTULA TU BANDA</Btn>
              <Btn href="/contacto" variant="ghost">
                CONTACTAR
              </Btn>
              <Btn href="/#vision" variant="ghost">
                DESCUBRE INDIE LAB
              </Btn>
            </div>
          </div>
          <div className="reveal glow flex items-center gap-4 self-start bg-marine/70 px-5 py-4 backdrop-blur md:self-end">
            <Eq bars={6} h={22} />
            <div className="font-mono text-[11px] tracking-[0.16em]">
              <p className="text-cyan">● {CONVOCATORIA.label}</p>
              <p className="mt-1 text-ice">{CONVOCATORIA.estado}</p>
            </div>
          </div>
        </div>
        <Wave className="mt-14 h-16 w-full opacity-70" />
        <div className="flex justify-between font-mono text-[10px] tracking-[0.2em] text-steel/70">
          <span>CH-01 / INPUT</span>
          <span className="hidden sm:inline">-∞ dB ······ 0 dB</span>
          <span>SCROLL ↓</span>
        </div>
      </div>
    </section>
  );
}

/* ---------------- VISION ---------------- */
function Vision() {
  return (
    <section id="vision" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Tag>01 / THE INDEPENDENT SCENE</Tag>
        <H2 className="max-w-[16ch]">El talento necesita más que un escenario.</H2>
        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <figure className="reveal relative aspect-[4/5] min-h-[320px] overflow-hidden border border-slate bg-[radial-gradient(ellipse_at_50%_45%,rgba(23,216,228,.18),transparent_42%),linear-gradient(145deg,#10283d,#061523)] md:col-span-6 md:aspect-auto">
            <div className="grid-bg absolute inset-0 opacity-70" aria-hidden="true" />
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-5"
              aria-hidden="true"
            >
              <div className="flex h-28 items-end gap-2 sm:h-40">
                {Array.from({ length: 19 }, (_, i) => (
                  <span
                    key={i}
                    className="w-2 bg-cyan/70"
                    style={{ height: `${22 + ((i * 37) % 75)}%` }}
                  />
                ))}
              </div>
              <span className="font-mono text-[10px] tracking-[.24em] text-steel">
                ESPACIO PARA FOTOGRAFÍA AUTORIZADA
              </span>
            </div>
            <figcaption className="absolute bottom-4 left-4 z-10 font-mono text-[10px] tracking-[0.2em] text-ice/80">
              REC ● TAKE 01
            </figcaption>
          </figure>
          <div className="flex flex-col justify-between gap-12 md:col-span-5 md:col-start-8">
            <div className="space-y-6 text-lg leading-relaxed text-steel">
              <p className="reveal text-xl text-ice">
                Tener una banda implica mucho más que ensayar. También significa construir una
                identidad, conectar con nuevas audiencias, encontrar oportunidades y dar vida a
                música original.
              </p>
              <p className="reveal">
                Indie Lab Ecuador nace para acompañar ese proceso y contribuir a una escena musical
                independiente más profesional, conectada y sostenible.
              </p>
            </div>
            <ul className="border-t border-slate">
              {["IDENTIDAD.", "OPORTUNIDADES.", "MÚSICA ORIGINAL."].map((w, i) => (
                <li
                  key={w}
                  className="reveal group flex items-baseline justify-between border-b border-slate px-2 py-5 transition-colors hover:bg-marine/50"
                >
                  <span className="font-display text-3xl font-bold transition-colors group-hover:text-cyan md:text-4xl">
                    {w}
                  </span>
                  <span className="font-mono text-xs text-steel">/0{i + 1}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- PROGRAM ---------------- */
const MONTHS = [
  {
    n: "01",
    t: "Define tu identidad",
    items: [
      "Diagnóstico del proyecto artístico.",
      "Identidad y comunicación.",
      "Elaboración de EPK profesional.",
      "Plan de contenidos.",
    ],
  },
  {
    n: "02",
    t: "Hazte escuchar",
    items: [
      "Preparación de material promocional.",
      "Gestión de contactos con espacios culturales.",
      "Desarrollo de una propuesta de presentación colaborativa.",
      "Planificación y promoción de un evento en vivo.",
    ],
  },
  {
    n: "03",
    t: "Construye tu próximo lanzamiento",
    items: [
      "Diagnóstico de repertorio original.",
      "Ruta de producción musical.",
      "Acercamiento a productores y estudios.",
      "Planificación de un futuro lanzamiento.",
    ],
  },
];
function Program() {
  const [a, setA] = useState(0);
  return (
    <section id="programa" className="relative overflow-hidden bg-marine py-28 md:py-40">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute top-20 -right-40 h-96 w-96 rounded-full bg-electric/20 blur-[120px]" />
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <Tag>02 / OUR FIRST GENERATION</Tag>
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <H2 as="h1" className="md:col-span-8">
            Tres bandas. Tres meses. Una nueva etapa.
          </H2>
          <p className="reveal text-lg leading-relaxed text-steel md:col-span-4">
            Indie Lab Ecuador inicia con un programa piloto que reunirá tres bandas independientes
            en Quito. Una agrupación será parte del equipo fundador y seleccionaremos otras dos
            mediante convocatoria.
          </p>
        </div>

        <div className="reveal mt-16">
          <div
            role="tablist"
            aria-label="Etapas del programa"
            className="relative grid grid-cols-3 border-y border-slate"
          >
            <div
              className="absolute bottom-0 left-0 h-[2px] bg-cyan shadow-[0_0_12px_#17D8E4] transition-all duration-500"
              style={{ width: "33.333%", transform: `translateX(${a * 100}%)` }}
            />
            {MONTHS.map((m, i) => (
              <button
                key={m.n}
                role="tab"
                id={`tab-${i}`}
                aria-selected={a === i}
                aria-controls={`panel-${i}`}
                onClick={() => setA(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") setA((a + 1) % 3);
                  if (e.key === "ArrowLeft") setA((a + 2) % 3);
                }}
                className={`px-3 py-6 text-left transition-colors md:px-6 ${a === i ? "text-ice" : "text-steel hover:text-ice"}`}
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-cyan md:text-xs">
                  MES {m.n}
                </span>
                <span className="mt-2 hidden font-display text-xl font-semibold uppercase md:block">
                  {m.t}
                </span>
              </button>
            ))}
          </div>
          {MONTHS.map(
            (m, i) =>
              a === i && (
                <div
                  key={m.n}
                  role="tabpanel"
                  id={`panel-${i}`}
                  aria-labelledby={`tab-${i}`}
                  className="grid animate-[fadeIn_.5s] gap-10 pt-12 md:grid-cols-12"
                >
                  <div className="md:col-span-5">
                    <p className="font-display text-[clamp(6rem,16vw,13rem)] leading-none font-bold text-transparent [-webkit-text-stroke:1px_#17D8E4]">
                      {m.n}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-bold uppercase md:text-4xl">
                      {m.t}
                    </h3>
                  </div>
                  <ul className="self-end md:col-span-6 md:col-start-7">
                    {m.items.map((it, j) => (
                      <li key={it} className="flex gap-5 border-b border-slate py-5 text-lg">
                        <span className="pt-1.5 font-mono text-xs text-cyan">
                          {m.n}.{j + 1}
                        </span>
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ),
          )}
        </div>

        <div className="mt-16 flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <p className="reveal max-w-xl border-l-2 border-cyan pl-4 font-mono text-xs leading-relaxed text-steel">
            <span className="text-cyan">NOTA —</span> Las presentaciones en vivo dependerán de
            acuerdos con espacios. La grabación profesional no está incluida en el programa piloto.
          </p>
          <div className="reveal">
            <Btn href="/postula">QUIERO SER PARTE DE LA GENERACIÓN 001</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
const SERVICES = [
  {
    k: "INDIE PRESS",
    s: "Comunicación e identidad artística.",
    tone: "from-cyan/20 via-marine to-night",
    items: [
      "EPK y press kits.",
      "Branding musical.",
      "Estrategia de comunicación.",
      "Contenido digital.",
      "Promoción de lanzamientos.",
    ],
    pilot: [0, 1, 2, 3],
  },
  {
    k: "INDIE LIVE",
    s: "Desarrollo de oportunidades en vivo.",
    tone: "from-electric/25 via-marine to-night",
    items: [
      "Contacto con escenarios.",
      "Gestión de propuestas de conciertos.",
      "Coordinación de showcases.",
      "Preparación para booking.",
      "Promoción de presentaciones.",
    ],
    pilot: [1, 2, 4],
  },
  {
    k: "INDIE RELEASE",
    s: "Desarrollo de música original.",
    tone: "from-cyan/15 via-[#10283D] to-night",
    items: [
      "Asesoría para planificar lanzamientos.",
      "Coordinación con productores aliados.",
      "Estrategia de distribución musical.",
      "Comunicación de sencillos y EP.",
      "Orientación inicial sobre derechos y créditos.",
    ],
    pilot: [0, 1],
  },
];
function Services() {
  return (
    <section id="servicios" className="py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Tag>03 / OUR SERVICES</Tag>
        <H2 as="h1" className="max-w-[20ch]">
          Tú creas la música.{" "}
          <span className="text-steel">Nosotros te ayudamos a construir el camino.</span>
        </H2>
        <div
          className="reveal mt-12 flex flex-wrap items-center gap-x-10 gap-y-3 border-y border-slate py-4 font-mono text-[11px] tracking-[0.16em]"
          aria-label="Leyenda de servicios"
        >
          <span className="text-steel/70">LEYENDA —</span>
          <span className="flex items-center gap-3 text-ice">
            <span className="h-2.5 w-2.5 bg-[#17D8E4] shadow-[0_0_8px_#17D8E4]" aria-hidden />
            INCLUIDO EN EL PILOTO
          </span>
          <span className="flex items-center gap-3 text-steel">
            <span className="h-2.5 w-2.5 border border-[#9FB7C8]" aria-hidden />
            SERVICIO FUTURO
          </span>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {SERVICES.map((sv, i) => (
            <article
              key={sv.k}
              className="reveal group flex flex-col border border-slate bg-slate/30 transition-all duration-500 hover:-translate-y-1 hover:border-cyan/60"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div
                className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${sv.tone}`}
              >
                <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <Eq bars={15} h={76} />
                </div>
                <span className="absolute top-4 left-4 z-10 bg-night/80 px-2 py-1 font-mono text-[10px] tracking-[0.2em]">
                  S/0{i + 1}
                </span>
                <span className="absolute right-4 bottom-4 z-10 font-mono text-[9px] tracking-[.18em] text-steel">
                  FOTO OFICIAL PENDIENTE
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h3 className="font-display text-3xl font-bold">{sv.k}</h3>
                <p className="mt-1 text-steel">{sv.s}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {sv.items.map((it, j) => {
                    const p = sv.pilot.includes(j);
                    return (
                      <li
                        key={it}
                        className={`flex items-start gap-3 text-sm ${p ? "text-ice" : "text-steel"}`}
                      >
                        <span
                          className={`mt-1.5 h-2 w-2 shrink-0 ${p ? "bg-cyan" : "border border-steel"}`}
                          aria-hidden
                        />
                        {it}
                        <span className="sr-only">
                          {p ? " (incluido en el piloto)" : " (servicio futuro)"}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <a
                  href={`/contacto?motivo=${encodeURIComponent(sv.k)}`}
                  className="mt-8 flex items-center justify-between border-t border-slate pt-5 font-mono text-xs tracking-[0.16em] text-cyan transition-colors hover:text-ice"
                >
                  CONSULTAR SOBRE {sv.k}
                  <span aria-hidden>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- ARTISTS ---------------- */
function Artists() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const move = (direction: -1 | 1) =>
    trackRef.current?.scrollBy({
      left: direction * Math.max(280, trackRef.current.clientWidth * 0.78),
      behavior: "smooth",
    });
  const onTrackKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
  };
  return (
    <section id="artistas" className="relative overflow-hidden bg-marine py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Tag>04 / THE ARTISTS</Tag>
        <H2 as="h1">Una nueva generación de sonidos.</H2>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[10px] tracking-[.18em] text-steel">EXPLORA LA ESCENA</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Ver artistas anteriores"
              className="border border-slate px-4 py-3 text-cyan hover:border-cyan focus-visible:outline-cyan"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Ver artistas siguientes"
              className="border border-slate px-4 py-3 text-cyan hover:border-cyan focus-visible:outline-cyan"
            >
              →
            </button>
          </div>
        </div>
        <div
          ref={trackRef}
          onKeyDown={onTrackKeyDown}
          tabIndex={0}
          aria-label="Galería de bandas. Usa las flechas izquierda y derecha para desplazarte."
          className="mt-5 flex snap-x snap-mandatory [scrollbar-width:thin] [scrollbar-color:#17D8E4_#061523] gap-5 overflow-x-auto overscroll-x-contain pb-5 focus-visible:outline-cyan"
        >
          {ARTISTS.map((ar, i) => (
            <article
              key={i}
              className="reveal group relative w-[min(82vw,390px)] shrink-0 snap-start border border-slate bg-night"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <button
                type="button"
                aria-expanded={selected === i}
                aria-controls={`artist-info-${i}`}
                onClick={() => setSelected(selected === i ? null : i)}
                className="relative block aspect-[4/3] w-full overflow-hidden text-left focus-visible:outline-cyan"
              >
                {ar.foto ? (
                  <>
                    <img
                      src={ar.foto}
                      alt={ar.fotoAlt ?? `Fotografía de ${ar.nombre ?? ar.rol}`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-night/60"
                      aria-hidden="true"
                    />
                  </>
                ) : (
                  <div className="grid-bg absolute inset-0 flex flex-col items-center justify-center gap-6 bg-[radial-gradient(ellipse_at_50%_45%,rgba(23,216,228,.15),transparent_48%)]">
                    <div className="relative grid h-28 w-28 place-items-center rounded-full border border-slate transition-colors duration-500 group-hover:border-cyan">
                      <div className="h-20 w-20 rounded-full border border-dashed border-steel/40 transition-transform duration-[2s] group-hover:rotate-180" />
                      <div className="absolute h-3 w-3 rounded-full bg-cyan shadow-[0_0_14px_#17D8E4]" />
                    </div>
                    <Eq bars={9} h={16} />
                  </div>
                )}
                <span className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.2em] text-cyan">
                  TRACK 0{i + 1}
                </span>
                <span className="absolute top-4 right-4 font-mono text-[10px] tracking-[0.2em] text-steel">
                  {ar.confirmada ? "CONFIRMADA" : i === 0 ? "PRÓXIMAMENTE" : "OPEN CALL"}
                </span>
                <span className="absolute bottom-4 left-4 font-mono text-[10px] tracking-[.16em] text-ice">
                  {selected === i ? "CERRAR DETALLE −" : "DESCUBRIR +"}{" "}
                </span>
              </button>
              <div
                id={`artist-info-${i}`}
                hidden={selected !== i}
                className="border-t border-slate p-6"
              >
                <p className="font-mono text-[11px] tracking-[0.2em] text-cyan">{ar.rol}</p>
                <h3 className="mt-2 font-display text-2xl font-bold">
                  {ar.nombre ?? (i === 0 ? "Por anunciar" : "Convocatoria abierta")}
                </h3>
                {(ar.genero || ar.ciudad) && (
                  <p className="mt-1 font-mono text-xs text-steel">
                    {[ar.genero, ar.ciudad].filter(Boolean).join(" · ")}
                  </p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-steel">{ar.bio}</p>
                {ar.links && (
                  <div className="mt-4 flex flex-wrap gap-4 font-mono text-xs">
                    {Object.entries(ar.links)
                      .filter(([, v]) => v)
                      .map(([k, v]) => (
                        <a key={k} href={v} className="text-cyan uppercase hover:text-ice">
                          {k}
                        </a>
                      ))}
                  </div>
                )}
                <a
                  href={`/contacto?motivo=${encodeURIComponent(ar.nombre ?? "Artistas")}`}
                  className="mt-5 inline-flex border border-cyan px-4 py-3 font-mono text-[10px] tracking-[.14em] text-cyan hover:bg-cyan hover:text-night"
                >
                  CONOCER EL PROYECTO →
                </a>
              </div>
              {selected !== i && (
                <div className="p-5">
                  <p className="font-mono text-[10px] tracking-[.16em] text-steel">{ar.rol}</p>
                  <h3 className="mt-2 font-display text-xl font-bold">
                    {ar.nombre ?? (i === 0 ? "Por anunciar" : "Convocatoria abierta")}
                  </h3>
                </div>
              )}
            </article>
          ))}
        </div>
        <p className="mt-3 font-mono text-[10px] tracking-[.14em] text-steel">
          ← DESLIZA PARA DESCUBRIR →
        </p>
        {!ARTISTS.some((a) => a.foto) && (
          <p className="reveal mt-8 font-mono text-[11px] text-steel/80">
            Las fotografías de artistas reales se incorporarán cuando estén confirmadas y cuenten
            con autorización.
          </p>
        )}
        <div className="reveal mt-10 flex flex-wrap gap-3">
          <Btn href="/postula">POSTULA PARA FORMAR PARTE</Btn>
          <Btn href="/contacto?motivo=Artistas" variant="ghost">
            CONTACTAR
          </Btn>
        </div>
      </div>
    </section>
  );
}

/* ---------------- PARTNERS ---------------- */
const PCATS = [
  ["Escenarios y espacios culturales", "Salas de conciertos, bares culturales, festivales."],
  ["Estudios y productores", "Grabación, mezcla, producción musical."],
  ["Comunicación y medios", "Fotografía, audiovisual, prensa, radio."],
  ["Marcas y colaboradores", "Empresas que apoyan la escena emergente."],
];
function Partners() {
  return (
    <section id="alianzas" className="relative overflow-hidden py-28 md:py-40">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(23,216,228,.10),transparent_40%)]"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-night/80 via-night to-night" />
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <Tag>05 / BUILD THE SCENE</Tag>
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <H2 as="h1" className="md:col-span-7">
            La escena se construye entre todos.
          </H2>
          <p className="reveal text-lg leading-relaxed text-steel md:col-span-5">
            Buscamos conectar con salas de conciertos, bares culturales, estudios de grabación,
            productores musicales, fotógrafos, realizadores audiovisuales, medios de comunicación y
            marcas que quieran apoyar el desarrollo de nuevas bandas ecuatorianas.
          </p>
        </div>
        <div className="mt-16 grid gap-px border border-slate bg-slate sm:grid-cols-2 lg:grid-cols-4">
          {PCATS.map(([t, d], i) => (
            <div
              key={t}
              className="reveal group flex min-h-64 flex-col justify-between bg-night/90 p-8 transition-colors hover:bg-marine"
            >
              <span className="font-mono text-xs text-cyan">A/0{i + 1}</span>
              <div>
                <h3 className="font-display text-2xl leading-tight font-bold transition-colors group-hover:text-cyan">
                  {t}
                </h3>
                <p className="mt-3 text-sm text-steel">{d}</p>
              </div>
            </div>
          ))}
        </div>
        {PARTNERS.length > 0 && (
          <div className="mt-12 flex flex-wrap items-center gap-8">
            {PARTNERS.map((p) => (
              <a key={p.nombre} href={p.url}>
                {p.logo ? (
                  <img src={p.logo} alt={p.nombre} className="h-10 opacity-70 hover:opacity-100" />
                ) : (
                  p.nombre
                )}
              </a>
            ))}
          </div>
        )}
        <div className="reveal mt-12 flex flex-wrap gap-3">
          <Btn href="/contacto?motivo=Escenarios%20y%20espacios%20culturales">QUIERO COLABORAR</Btn>
          <Btn href="/postula" variant="ghost">
            POSTULA TU BANDA
          </Btn>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FORM HELPERS ---------------- */
type Status = "idle" | "loading" | "success" | "error" | "pending-config";
const inputCls =
  "w-full bg-night border border-slate px-4 py-3.5 text-ice placeholder:text-steel/50 focus:border-cyan focus:outline-none transition-colors aria-[invalid=true]:border-red-400";
function Field({
  label,
  name,
  req,
  err,
  children,
  className = "",
}: {
  label: string;
  name: string;
  req?: boolean;
  err?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={name}
        className="mb-2 block font-mono text-[11px] tracking-[0.14em] text-steel"
      >
        {label}
        {req && <span className="text-cyan"> *</span>}
      </label>
      {children}
      {err && (
        <p id={`${name}-err`} className="mt-1.5 text-xs text-red-300" role="alert">
          {err}
        </p>
      )}
    </div>
  );
}
function StatusBox({ status, msg }: { status: Status; msg?: string }) {
  if (status === "idle" || status === "loading") return null;
  const map = {
    success: [
      "border-cyan text-cyan",
      "✓ RECIBIDO",
      msg ?? "Tu envío fue registrado correctamente.",
    ],
    error: [
      "border-red-400 text-red-300",
      "✕ ERROR",
      msg ?? "No pudimos enviar el formulario. Inténtalo de nuevo.",
    ],
    "pending-config": [
      "border-steel text-steel",
      "◌ CONFIGURACIÓN PENDIENTE",
      "El formulario aún no está conectado a su servidor de recepción (MAKE_WEBHOOK_URL). Tu información NO ha sido enviada ni guardada. Vuelve pronto.",
    ],
  } as const;
  const [c, t, d] = map[status];
  return (
    <div role="status" aria-live="polite" className={`border-l-2 ${c} bg-night/60 p-4`}>
      <p className="font-mono text-xs tracking-[0.16em]">{t}</p>
      <p className="mt-1 text-sm text-ice/90">{d}</p>
    </div>
  );
}
async function postWebhook(payload: Record<string, unknown>): Promise<Status> {
  if (!MAKE_WEBHOOK_URL) return "pending-config";
  const r = await fetch(MAKE_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return r.ok ? "success" : "error";
}

/* ---------------- APPLICATION FORM ---------------- */
const GENRES = [
  "Rock alternativo",
  "Indie rock",
  "Indie pop",
  "Punk / Post-punk",
  "Metal",
  "Shoegaze / Dream pop",
  "Electrónica / Synth",
  "Fusión / Música ecuatoriana",
  "Otro",
];
function ApplyForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errs, setErrs] = useState<Record<string, string>>({});
  const ref = useRef<HTMLFormElement>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const er: Record<string, string> = {};
    for (const k of ["banda", "representante", "email", "whatsapp", "ciudad", "integrantes"])
      if (!v(k)) er[k] = "Este campo es obligatorio.";
    if (v("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")))
      er.email = "Ingresa un correo válido.";
    if (v("whatsapp") && !/^\+\d[\d\s-]{6,}$/.test(v("whatsapp")))
      er.whatsapp = "Incluye el código de país, p. ej. +593 99 999 9999.";
    if (v("integrantes") && (Number(v("integrantes")) < 1 || Number(v("integrantes")) > 30))
      er.integrantes = "Indica un número válido.";
    if (!fd.get("consentimiento"))
      er.consentimiento = "Necesitamos tu consentimiento para procesar la postulación.";
    setErrs(er);
    if (Object.keys(er).length) {
      ref.current?.querySelector<HTMLElement>(`[name="${Object.keys(er)[0]}"]`)?.focus();
      return;
    }
    setStatus("loading");
    try {
      const s = await postWebhook({
        tipo: "postulacion",
        convocatoria: CONVOCATORIA.id,
        fecha_envio: new Date().toISOString(),
        banda: v("banda"),
        representante: v("representante"),
        email: v("email"),
        whatsapp: v("whatsapp"),
        ciudad: v("ciudad"),
        genero: v("genero"),
        integrantes: Number(v("integrantes")),
        redes: v("redes"),
        material: v("material"),
        canciones_originales: v("originales"),
        toco_en_vivo: v("envivo"),
        objetivo: v("objetivo"),
        motivacion: v("motivacion"),
        consentimiento: true,
        consentimiento_fecha: new Date().toISOString(),
      });
      setStatus(s);
      if (s === "success") ref.current?.reset();
    } catch {
      setStatus("error");
    }
  }
  const a = (n: string) => ({
    id: n,
    name: n,
    "aria-invalid": !!errs[n],
    "aria-describedby": errs[n] ? `${n}-err` : undefined,
  });

  return (
    <section id="postula" className="relative overflow-hidden bg-marine py-28 md:py-40">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute top-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-electric/15 blur-[140px]" />
      <div className="relative mx-auto grid max-w-[1400px] gap-14 px-5 md:px-10 lg:grid-cols-12">
        <div className="self-start lg:sticky lg:top-28 lg:col-span-5">
          <Tag>06 / {CONVOCATORIA.label}</Tag>
          <H2 as="h1" className="text-[clamp(2.4rem,5.5vw,4.8rem)]">
            Tu próxima etapa comienza aquí.
          </H2>
          <p className="reveal mt-6 text-lg leading-relaxed text-steel">
            Buscamos dos bandas independientes de Quito para formar parte de nuestra primera
            generación.
          </p>
          <div className="reveal mt-10 flex items-center gap-4 font-mono text-[11px] tracking-[0.16em] text-cyan">
            <Eq /> {CONVOCATORIA.abierta ? "CONVOCATORIA ABIERTA" : "CONVOCATORIA CERRADA"}
          </div>
        </div>
        <form
          ref={ref}
          noValidate
          onSubmit={submit}
          className="reveal grid gap-6 border border-slate bg-night/70 p-6 backdrop-blur md:grid-cols-2 md:p-10 lg:col-span-7"
        >
          <Field label="NOMBRE DE LA BANDA" name="banda" req err={errs.banda}>
            <input {...a("banda")} className={inputCls} autoComplete="organization" />
          </Field>
          <Field
            label="NOMBRE COMPLETO DEL REPRESENTANTE"
            name="representante"
            req
            err={errs.representante}
          >
            <input {...a("representante")} className={inputCls} autoComplete="name" />
          </Field>
          <Field label="CORREO ELECTRÓNICO" name="email" req err={errs.email}>
            <input
              {...a("email")}
              type="email"
              inputMode="email"
              className={inputCls}
              autoComplete="email"
            />
          </Field>
          <Field label="WHATSAPP (CON CÓDIGO DE PAÍS)" name="whatsapp" req err={errs.whatsapp}>
            <input
              {...a("whatsapp")}
              type="tel"
              inputMode="tel"
              placeholder="+593 …"
              className={inputCls}
              autoComplete="tel"
            />
          </Field>
          <Field label="CIUDAD" name="ciudad" req err={errs.ciudad}>
            <input
              {...a("ciudad")}
              defaultValue="Quito"
              className={inputCls}
              autoComplete="address-level2"
            />
          </Field>
          <Field label="GÉNERO MUSICAL" name="genero">
            <select {...a("genero")} className={inputCls} defaultValue="">
              <option value="" disabled>
                Selecciona…
              </option>
              {GENRES.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </Field>
          <Field label="NÚMERO DE INTEGRANTES" name="integrantes" req err={errs.integrantes}>
            <input
              {...a("integrantes")}
              type="number"
              min={1}
              max={30}
              inputMode="numeric"
              className={inputCls}
            />
          </Field>
          <Field label="INSTAGRAM O REDES (OPCIONAL)" name="redes">
            <input {...a("redes")} className={inputCls} placeholder="@tubanda" />
          </Field>
          <Field
            label="ENLACE A MATERIAL MUSICAL O AUDIOVISUAL (OPCIONAL)"
            name="material"
            className="md:col-span-2"
          >
            <input {...a("material")} type="url" className={inputCls} placeholder="https://" />
          </Field>
          <fieldset className="md:col-span-1">
            <legend className="mb-2 font-mono text-[11px] tracking-[0.14em] text-steel">
              ¿TIENEN CANCIONES ORIGINALES?
            </legend>
            <div className="flex flex-wrap gap-2">
              {["Sí", "No", "En proceso"].map((o) => (
                <Radio key={o} name="originales" value={o} />
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 font-mono text-[11px] tracking-[0.14em] text-steel">
              ¿HAN TOCADO EN VIVO?
            </legend>
            <div className="flex flex-wrap gap-2">
              {["Sí", "No"].map((o) => (
                <Radio key={o} name="envivo" value={o} />
              ))}
            </div>
          </fieldset>
          <Field
            label="¿CUÁL ES SU PRINCIPAL OBJETIVO MUSICAL?"
            name="objetivo"
            className="md:col-span-2"
          >
            <textarea {...a("objetivo")} rows={3} className={inputCls} />
          </Field>
          <Field label="¿POR QUÉ QUIEREN PARTICIPAR?" name="motivacion" className="md:col-span-2">
            <textarea {...a("motivacion")} rows={3} className={inputCls} />
          </Field>
          <div className="md:col-span-2">
            <label className="flex cursor-pointer items-start gap-3 text-sm text-steel">
              <input
                type="checkbox"
                name="consentimiento"
                aria-invalid={!!errs.consentimiento}
                className="mt-1 h-4 w-4 accent-[#17D8E4]"
              />
              <span>
                Autorizo a Indie Lab Ecuador a tratar mis datos de contacto únicamente para
                gestionar esta postulación, conforme a la{" "}
                <a href={PRIVACY_URL} className="text-cyan underline underline-offset-2">
                  política de privacidad
                </a>
                . <span className="text-cyan">*</span>
              </span>
            </label>
            {errs.consentimiento && (
              <p className="mt-1.5 text-xs text-red-300" role="alert">
                {errs.consentimiento}
              </p>
            )}
          </div>
          <div className="grid gap-4 md:col-span-2">
            <StatusBox
              status={status}
              msg={
                status === "success"
                  ? "Hemos recibido tu postulación a la Generación 001. Te contactaremos por los medios indicados."
                  : undefined
              }
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="btn-aa flex w-full items-center justify-center gap-3 bg-electric py-5 font-mono text-sm tracking-[0.18em] transition-all hover:shadow-[0_0_30px_-4px_#256FFF] disabled:opacity-60"
            >
              {status === "loading" ? (
                <>
                  <Eq bars={4} h={14} /> ENVIANDO…
                </>
              ) : (
                "ENVIAR POSTULACIÓN →"
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
function Radio({ name, value }: { name: string; value: string }) {
  return (
    <label className="cursor-pointer">
      <input type="radio" name={name} value={value} className="peer sr-only" />
      <span className="block border border-slate px-4 py-2.5 text-sm transition-colors peer-checked:border-cyan peer-checked:bg-cyan/10 peer-checked:text-cyan peer-focus-visible:outline-2 peer-focus-visible:outline-cyan hover:border-steel">
        {value}
      </span>
    </label>
  );
}

/* ---------------- CONTACT ---------------- */
const MOTIVOS = [
  "Bandas",
  "Productores",
  "Locales y organizadores",
  "Marcas",
  "Prensa y colaboraciones",
  "INDIE PRESS",
  "INDIE LIVE",
  "INDIE RELEASE",
  "Escenarios y espacios culturales",
];
function Contact({ motivo, setMotivo }: { motivo: string; setMotivo: (m: string) => void }) {
  const [status, setStatus] = useState<Status>("idle");
  const [err, setErr] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const form = e.currentTarget;
    if (
      !v("nombre") ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")) ||
      !v("mensaje") ||
      !fd.get("ok")
    ) {
      setErr("Completa nombre, correo válido, mensaje y consentimiento.");
      return;
    }
    setErr("");
    setStatus("loading");
    try {
      const s = await postWebhook({
        tipo: "contacto",
        convocatoria: CONVOCATORIA.id,
        fecha_envio: new Date().toISOString(),
        motivo,
        nombre: v("nombre"),
        email: v("email"),
        organizacion: v("org"),
        mensaje: v("mensaje"),
        consentimiento: true,
      });
      setStatus(s);
      if (s === "success") form.reset();
    } catch {
      setStatus("error");
    }
  }
  const chips = [
    "Bandas",
    "Productores",
    "Locales y organizadores",
    "Marcas",
    "Prensa y colaboraciones",
  ];
  return (
    <section id="contacto" className="py-28 md:py-40">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Tag>07 / CONTACT</Tag>
          <H2 as="h1" className="text-[clamp(2.4rem,5.5vw,4.8rem)]">
            Hablemos.
          </H2>
          <p className="reveal mt-6 text-lg text-steel">
            Bandas, productores, locales, marcas y prensa: cuéntanos cómo quieres sumar a la escena.
          </p>
          <div className="reveal mt-10 flex flex-wrap gap-3">
            <SocialBtn label="INSTAGRAM" href={SOCIAL.instagram} />
            <SocialBtn label="CORREO" href={SOCIAL.email ? `mailto:${SOCIAL.email}` : ""} />
            <SocialBtn label="WHATSAPP" href={SOCIAL.whatsapp} />
          </div>
        </div>
        <form
          noValidate
          onSubmit={submit}
          className="reveal grid gap-6 border border-slate bg-marine/40 p-6 md:p-10 lg:col-span-7"
        >
          <fieldset>
            <legend className="mb-3 font-mono text-[11px] tracking-[0.14em] text-steel">
              MOTIVO DE CONSULTA
            </legend>
            <div className="flex flex-wrap gap-2">
              {[...chips, ...(chips.includes(motivo) ? [] : [motivo])].map((c) => (
                <button
                  type="button"
                  key={c}
                  aria-pressed={motivo === c}
                  onClick={() => setMotivo(c)}
                  className={`border px-4 py-2.5 text-sm transition-colors ${motivo === c ? "border-cyan bg-cyan/10 text-cyan" : "border-slate hover:border-steel"}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-6 md:grid-cols-2">
            <Field label="NOMBRE" name="c-nombre" req>
              <input id="c-nombre" name="nombre" className={inputCls} autoComplete="name" />
            </Field>
            <Field label="CORREO" name="c-email" req>
              <input
                id="c-email"
                name="email"
                type="email"
                className={inputCls}
                autoComplete="email"
              />
            </Field>
          </div>
          <Field label="ORGANIZACIÓN / BANDA (OPCIONAL)" name="c-org">
            <input id="c-org" name="org" className={inputCls} />
          </Field>
          <Field label="MENSAJE" name="c-msg" req>
            <textarea id="c-msg" name="mensaje" rows={4} className={inputCls} />
          </Field>
          <label className="flex items-start gap-3 text-sm text-steel">
            <input type="checkbox" name="ok" className="mt-1 h-4 w-4 accent-[#17D8E4]" />
            <span>
              Acepto la{" "}
              <a href={PRIVACY_URL} className="text-cyan underline">
                política de privacidad
              </a>
              .
            </span>
          </label>
          {err && (
            <p className="text-sm text-red-300" role="alert">
              {err}
            </p>
          )}
          <StatusBox
            status={status}
            msg={status === "success" ? "Mensaje recibido. Te responderemos pronto." : undefined}
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="btn-aa bg-electric py-4 font-mono text-sm tracking-[0.18em] transition-shadow hover:shadow-[0_0_30px_-4px_#256FFF] disabled:opacity-60"
          >
            {status === "loading" ? "ENVIANDO…" : "ENVIAR MENSAJE →"}
          </button>
        </form>
      </div>
    </section>
  );
}
function SocialBtn({ label, href }: { label: string; href: string }) {
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="border border-steel/40 px-5 py-3 font-mono text-xs tracking-[0.16em] transition-colors hover:border-cyan hover:text-cyan"
    >
      {label} ↗
    </a>
  ) : (
    <span
      aria-disabled
      className="border border-dashed border-slate px-5 py-3 font-mono text-xs tracking-[0.16em] text-steel/60"
      title="Disponible próximamente"
    >
      {label} · PRÓXIMAMENTE
    </span>
  );
}

/* ---------------- FAQ ---------------- */
const FAQS = [
  [
    "¿Qué es Indie Lab Ecuador?",
    "Un laboratorio de desarrollo y profesionalización de bandas independientes con base en Quito. Acompañamos a las bandas en comunicación estratégica, gestión artística, oportunidades en vivo y planificación de música original. Somos un proyecto nuevo que comienza con un programa piloto de tres bandas.",
  ],
  ["¿Quiénes pueden postular?", "Respuesta pendiente de aprobación."],
  ["¿Debemos tener canciones publicadas?", "Respuesta pendiente de aprobación."],
  ["¿Es obligatorio tener experiencia en conciertos?", "Respuesta pendiente de aprobación."],
  ["¿Cuánto dura el programa?", "Respuesta pendiente de aprobación."],
  ["¿Tiene costo la primera generación?", "Respuesta pendiente de aprobación."],
  ["¿Indie Lab grabará nuestra música?", "Respuesta pendiente de aprobación."],
  ["¿Qué ocurre después de enviar la postulación?", "Respuesta pendiente de aprobación."],
];
function Faq() {
  const [o, setO] = useState<number | null>(0);
  return (
    <section id="faq" className="border-t border-slate/60 py-28 md:py-40">
      <div className="mx-auto max-w-[850px] px-5 md:px-8">
        <Tag>08 / FAQ</Tag>
        <H2 className="text-[clamp(2.2rem,5vw,4.2rem)]">Preguntas frecuentes</H2>
        <p className="reveal mt-5 text-lg leading-relaxed text-steel">
          Todo lo que necesitas saber antes de formar parte de Indie Lab Ecuador.
        </p>
        <div className="mt-12 flex flex-col gap-[18px]">
          {FAQS.map(([q, ans], i) => {
            const open = o === i;
            return (
              <div
                key={q}
                className={`rounded-sm border bg-marine transition-colors duration-300 ${open ? "border-cyan/50 shadow-[0_0_28px_-12px_#17D8E4]" : "border-slate hover:border-steel/50"}`}
              >
                <h3>
                  <button
                    id={`faq-q-${i}`}
                    aria-expanded={open}
                    aria-controls={`faq-${i}`}
                    onClick={() => setO(open ? null : i)}
                    className="group flex w-full items-start justify-between gap-5 p-6 text-left md:p-7"
                  >
                    <span className="flex min-w-0 gap-4">
                      <span className="shrink-0 pt-1.5 font-mono text-xs text-cyan">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 font-display text-lg leading-snug font-semibold break-words text-ice md:text-xl">
                        {q}
                      </span>
                    </span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center border font-mono text-lg leading-none transition-colors ${open ? "border-cyan text-cyan" : "border-slate text-ice group-hover:border-steel"}`}
                      aria-hidden
                    >
                      {open ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  role="region"
                  aria-hidden={!open}
                  aria-labelledby={`faq-q-${i}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="px-6 pb-6 pl-[3.25rem] leading-relaxed break-words text-steel md:px-7 md:pb-7 md:pl-[3.5rem]">
                      {ans}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate pt-20 pb-28 md:pb-10">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <p className="font-display text-[clamp(3rem,12vw,11rem)] leading-[0.85] font-bold tracking-tight uppercase">
          Indie Lab
          <br />
          <span className="text-transparent [-webkit-text-stroke:1px_#17D8E4]">Ecuador</span>
        </p>
        <div className="mt-12 grid gap-10 border-t border-slate pt-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="text-lg">Del ensayo al escenario. Del escenario a tu propia música.</p>
            <p className="mt-2 font-mono text-xs text-steel">QUITO, ECUADOR</p>
          </div>
          <nav
            aria-label="Pie de página"
            className="grid grid-cols-2 gap-2 font-mono text-xs text-steel"
          >
            {NAV.map(([l, id]) => (
              <a key={id} href={id} className="hover:text-cyan">
                {l}
              </a>
            ))}
            <a href="/postula" className="text-cyan">
              POSTULA
            </a>
          </nav>
          <div className="flex flex-col gap-2 font-mono text-xs text-steel">
            {Object.entries(SOCIAL).map(([k, v]) =>
              v ? (
                <a
                  key={k}
                  href={k === "email" ? `mailto:${v}` : v}
                  className="uppercase hover:text-cyan"
                >
                  {k} ↗
                </a>
              ) : (
                <span key={k} className="uppercase opacity-50">
                  {k} · próximamente
                </span>
              ),
            )}
          </div>
        </div>
        <div
          id="privacidad"
          className="mt-12 border-t border-slate pt-6 text-xs leading-relaxed text-steel"
        >
          <a
            href="/privacidad"
            className="inline-block font-mono tracking-[0.14em] text-ice hover:text-cyan"
          >
            POLÍTICA DE PRIVACIDAD
          </a>
          <p className="mt-2 max-w-3xl">
            Los datos enviados mediante los formularios se utilizan exclusivamente para gestionar
            postulaciones y consultas de Indie Lab Ecuador. No se venden ni se comparten con
            terceros sin consentimiento. Puedes solicitar la rectificación o eliminación de tus
            datos a través de nuestros canales oficiales de contacto.
          </p>
          <p className="mt-6 font-mono">
            © {new Date().getFullYear()} INDIE LAB ECUADOR. TODOS LOS DERECHOS RESERVADOS. ·
            Imágenes temporales: Unsplash.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useReveal();
  const [motivo, setMotivo] = useState("Bandas");
  const pick = (m: string) => {
    setMotivo(m);
    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <>
      <a
        href="#main"
        className="sr-only bg-electric px-4 py-2 focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60]"
      >
        Saltar al contenido
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Vision />
        <Program />
        <Services />
        <Artists />
        <Partners />
        <ApplyForm />
        <Contact motivo={motivo} setMotivo={setMotivo} />
        <Faq />
      </main>
      <Footer />
      <a
        href="/postula"
        className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-between bg-electric px-5 py-4 font-mono text-xs tracking-[0.16em] shadow-[0_10px_40px_-10px_#256FFF] sm:hidden"
      >
        <span className="flex items-center gap-3">
          <Eq bars={4} h={12} />
          POSTULA TU BANDA
        </span>
        <span>→</span>
      </a>
    </>
  );
}

/** Página Contacto, compatible con enlaces de servicios y alianzas. */
export function ContactPage() {
  const [motivo, setMotivo] = useState("Bandas");
  useEffect(() => {
    const elegido = new URLSearchParams(window.location.search).get("motivo");
    if (elegido) setMotivo(elegido);
  }, []);
  return <Contact motivo={motivo} setMotivo={setMotivo} />;
}

export { Header, Footer, Hero, Vision, Program, Services, Artists, Partners, ApplyForm, Faq };

/** Separación visual original por componentes académicos del Prompt 05. */
export function ProgramIntro() {
  return (
    <section id="programa" className="relative overflow-hidden bg-marine pt-28 md:pt-40">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute top-20 -right-40 h-96 w-96 rounded-full bg-electric/20 blur-[120px]" />
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <Tag>02 / OUR FIRST GENERATION</Tag>
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <H2 as="h1" className="md:col-span-8">
            Tres bandas. Tres meses. Una nueva etapa.
          </H2>
          <p className="reveal text-lg leading-relaxed text-steel md:col-span-4">
            Indie Lab Ecuador inicia con un programa piloto que reunirá tres bandas independientes
            en Quito. Una agrupación será parte del equipo fundador y seleccionaremos otras dos
            mediante convocatoria.
          </p>
        </div>
      </div>
    </section>
  );
}

/** Pestañas, actividades de cada mes y CTA: Prompt 06, sin modificar contenidos. */
export function ProgramActivities() {
  const [a, setA] = useState(0);
  return (
    <section id="actividades" className="relative overflow-hidden bg-marine pb-28 md:pb-40">
      <div className="grid-bg absolute inset-0" />
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="reveal mt-16">
          <div
            role="tablist"
            aria-label="Etapas del programa"
            className="relative grid grid-cols-3 border-y border-slate"
          >
            <div
              className="absolute bottom-0 left-0 h-[2px] bg-cyan shadow-[0_0_12px_#17D8E4] transition-all duration-500"
              style={{ width: "33.333%", transform: `translateX(${a * 100}%)` }}
            />
            {MONTHS.map((m, i) => (
              <button
                key={m.n}
                role="tab"
                id={`tab-${i}`}
                aria-selected={a === i}
                aria-controls={`panel-${i}`}
                onClick={() => setA(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") setA((a + 1) % 3);
                  if (e.key === "ArrowLeft") setA((a + 2) % 3);
                }}
                className={`px-3 py-6 text-left transition-colors md:px-6 ${a === i ? "text-ice" : "text-steel hover:text-ice"}`}
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-cyan md:text-xs">
                  MES {m.n}
                </span>
                <span className="mt-2 hidden font-display text-xl font-semibold uppercase md:block">
                  {m.t}
                </span>
              </button>
            ))}
          </div>
          {MONTHS.map(
            (m, i) =>
              a === i && (
                <div
                  key={m.n}
                  role="tabpanel"
                  id={`panel-${i}`}
                  aria-labelledby={`tab-${i}`}
                  className="grid animate-[fadeIn_.5s] gap-10 pt-12 md:grid-cols-12"
                >
                  <div className="md:col-span-5">
                    <p className="font-display text-[clamp(6rem,16vw,13rem)] leading-none font-bold text-transparent [-webkit-text-stroke:1px_#17D8E4]">
                      {m.n}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-bold uppercase md:text-4xl">
                      {m.t}
                    </h3>
                  </div>
                  <ul className="self-end md:col-span-6 md:col-start-7">
                    {m.items.map((it, j) => (
                      <li key={it} className="flex gap-5 border-b border-slate py-5 text-lg">
                        <span className="pt-1.5 font-mono text-xs text-cyan">
                          {m.n}.{j + 1}
                        </span>
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ),
          )}
        </div>

        <div className="mt-16 flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <p className="reveal max-w-xl border-l-2 border-cyan pl-4 font-mono text-xs leading-relaxed text-steel">
            <span className="text-cyan">NOTA —</span> Las presentaciones en vivo dependerán de
            acuerdos con espacios. La grabación profesional no está incluida en el programa piloto.
          </p>
          <div className="reveal">
            <Btn href="/postula">QUIERO SER PARTE DE LA GENERACIÓN 001</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}
