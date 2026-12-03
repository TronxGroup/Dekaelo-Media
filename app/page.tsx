
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowDownRight, ArrowUpRight, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Dekaelo Media | Productora Audiovisual",
  },
  description:
    "Productora audiovisual independiente. Desarrollamos y producimos programas, vodcasts, contenido corporativo y proyectos audiovisuales para empresas e instituciones.",
  alternates: { canonical: "/" },
};

const REEL_YOUTUBE_ID = "MY0sTHMoy1s";
const WHATSAPP_NUMBER = "56954100680";
const WHATSAPP_MESSAGE =
  "Hola, vi el sitio de Dekaelo Media y quiero conversar sobre un proyecto audiovisual.";

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;

const projects = [
  {
    slug: "bice",
    title: "BICE",
    category: "Comunicación corporativa",
    client: "BICECORP",
    image: "/projects/bice/hero.png",
  },
  {
    slug: "lolosaurios",
    title: "LOLOSAURIOS",
    category: "Programa digital",
    client: "José Luis Larraín",
    image: "/projects/lolosaurios/hero.png",
  },
  {
    slug: "futbol-y-parrilla",
    title: "FÚTBOL Y PARRILLA",
    category: "Deporte y entretenimiento",
    client: "Ian Mac-Niven",
    image: "/projects/futbol-y-parrilla/hero.png",
  },
  {
    slug: "break-industrial",
    title: "BREAK INDUSTRIAL",
    category: "Contenido B2B",
    client: "iGromi",
    image: "/projects/break-industrial/hero.png",
  },
  {
    slug: "creando-lideres-para-asia",
    title: "CREANDO LÍDERES PARA ASIA",
    category: "Comunicación institucional",
    client: "Cámara de Comercio Asia Pacífico · APCC",
    image: "/projects/creando-lideres-asia/hero.png",
  },
];

const services = [
  {
    number: "01",
    title: "Programas y vodcasts",
    description:
      "Desarrollo y producción de programas, entrevistas y series para YouTube y plataformas digitales.",
  },
  {
    number: "02",
    title: "Contenido corporativo",
    description:
      "Videos institucionales, comunicación interna, testimonios y contenidos para empresas y organizaciones.",
  },
  {
    number: "03",
    title: "Producción audiovisual",
    description:
      "Dirección, realización y postproducción de proyectos audiovisuales, desde la idea hasta la entrega final.",
  },
];

const clientLogos = [
  "/logo_2.png",
  "/logo_3.png",
  "/logo_4.png",
  "/logo_13.png",
  "/logo_5.png",
  "/logo_9.png",
  "/logo_1.png",
  "/logo_10.png",
  "/logo_15.png",
  "/logo_12.png",
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#050505] text-white">

      {/* HERO */}
      <section className="relative flex min-h-[680px] h-[92svh] max-h-[1000px] items-end overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/hero-poster.jpg"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/dekaelo-reel.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/20" />

        <div className="relative mx-auto w-full max-w-[1600px] px-5 pb-12 md:px-10 md:pb-16 lg:px-16">
          <div className="max-w-5xl">
            <p className="mb-6 text-[10px] uppercase tracking-[0.32em] text-white/70 md:text-xs">
              Dekaelo Media · Desarrollo · Producción · Dirección audiovisual
            </p>

            <h1 className="max-w-5xl text-[clamp(3.2rem,8vw,8rem)] font-medium leading-[0.88] tracking-[-0.065em]">
              Ideas que toman
              <br />
              <span className="text-white/60">forma audiovisual.</span>
            </h1>

            <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <p className="max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
                Desarrollamos y producimos programas, contenido corporativo y
                proyectos audiovisuales para empresas e instituciones.
              </p>

              <div className="flex shrink-0 flex-wrap items-center gap-5">
                <a
                  href="#proyectos"
                  className="group inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-white/85 transition hover:text-white"
                >
                  Ver proyectos
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 transition group-hover:border-white group-hover:bg-white group-hover:text-black">
                    <ArrowDownRight className="h-4 w-4" />
                  </span>
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Conversar con Dekaelo Media por WhatsApp"
                  className="inline-flex items-center gap-2 border border-white/30 bg-black/20 px-5 py-3.5 text-[10px] uppercase tracking-[0.16em] backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-black"
                >
                  <MessageCircle className="h-4 w-4" />
                  Hablemos
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUÉ HACEMOS */}
      <section
        id="servicios"
        className="border-b border-white/10 px-5 py-20 md:px-10 md:py-28 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-5">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#f51b24]">
                Qué hacemos
              </p>

              <h2 className="mt-5 text-[clamp(2.6rem,5vw,5.2rem)] font-medium leading-[0.94] tracking-[-0.06em]">
                Contenido que
                <span className="text-white/35"> conecta.</span>
              </h2>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-white/55 md:col-span-6 md:col-start-7 md:text-lg">
              Acompañamos cada proyecto desde su desarrollo creativo hasta la
              producción y entrega final. Nos adaptamos a la escala, los
              objetivos y las necesidades de cada organización.
            </p>
          </div>

          <div className="mt-14 grid border-l border-t border-white/15 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="border-b border-r border-white/15 p-6 md:min-h-[220px] md:p-8"
              >
                <p className="text-[10px] tracking-[0.2em] text-[#f51b24]">
                  {service.number}
                </p>

                <h3 className="mt-8 text-xl font-medium tracking-[-0.03em] md:text-2xl">
                  {service.title}
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/45">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* REEL */}
      <section className="border-b border-white/10 px-5 py-20 md:px-10 md:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#f51b24]">
                Una mirada a nuestro trabajo
              </p>

              <h2 className="mt-4 text-[clamp(2.5rem,5vw,5rem)] font-medium leading-[0.94] tracking-[-0.06em]">
                Dekaelo en acción.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-white/40 md:text-right">
              Una selección de imágenes y proyectos realizados por nuestro
              equipo.
            </p>
          </div>

          <div className="relative aspect-video overflow-hidden bg-white/5">
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube.com/embed/${REEL_YOUTUBE_ID}`}
              title="Dekaelo Media — Reel audiovisual"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* PROYECTOS */}
      <section
        id="proyectos"
        className="border-b border-white/10 px-5 py-20 md:px-10 md:py-28 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#f51b24]">
                Selección de trabajos
              </p>

              <h2 className="mt-4 text-[clamp(2.8rem,6vw,6rem)] font-medium leading-[0.9] tracking-[-0.06em]">
                Proyectos.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-white/40 md:text-right">
              Distintas historias, formatos y desafíos. Un mismo compromiso
              con cada producción.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2">
            {projects.map((project, index) => (
              <Link
                key={project.slug}
                href={`/proyectos/${project.slug}`}
                className="group"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-white/5">
                  <Image
                    src={project.image}
                    alt={`${project.title} — ${project.category}, producción de Dekaelo Media`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.035]"
                  />

                  <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/20" />

                  <div className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black opacity-0 transition duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>

                <div className="mt-4 flex items-start justify-between gap-5">
                  <div>
                    <h3 className="text-lg font-medium tracking-[-0.025em] md:text-xl">
                      {project.title}
                    </h3>

                    <p className="mt-1 text-xs text-white/40">
                      {project.category}
                    </p>

                    <p className="mt-2 text-[9px] uppercase tracking-[0.16em] text-white/25">
                      {project.client}
                    </p>
                  </div>

                  <span className="pt-1 text-[10px] text-white/25">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 flex justify-end">
            <Link
              href="/proyectos"
              className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-white/55 transition hover:text-white"
            >
              Ver todos los proyectos
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* RESULTADOS LOLOSAURIOS */}
      <section
        id="resultados-lolosaurios"
        className="border-b border-white/10 px-5 py-20 md:px-10 md:py-28 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#f51b24]">
                Caso destacado · Lolosaurios
              </p>

              <h2 className="mt-4 max-w-5xl text-[clamp(2.5rem,5.5vw,5.5rem)] font-medium leading-[0.94] tracking-[-0.06em]">
                Una comunidad que crece en
                <span className="text-white/35"> YouTube e Instagram.</span>
              </h2>
            </div>

            <p className="text-sm leading-relaxed text-white/40 md:col-span-4 md:text-right">
              Desarrollo y producción de un programa digital, con una
              comunidad activa y alcance orgánico en distintas plataformas.

              <span className="mt-3 block text-[9px] uppercase tracking-[0.16em] text-white/25">
                Datos al 29 de noviembre de 2026
              </span>
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">

            {/* YOUTUBE */}
            <div className="border border-white/10 bg-white/[0.025] p-5 md:p-7">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <h3 className="text-2xl font-medium tracking-tight">
                  YouTube
                </h3>

                <span className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Canal Lolosaurios
                </span>
              </div>

              {/* CIFRAS ACUMULADAS */}
              <div className="mt-5">
                <p className="mb-3 text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Acumulado · 12 de julio al 29 de noviembre de 2026
                </p>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="bg-white/[0.06] p-4">
                    <p className="text-2xl font-semibold tracking-[-0.05em] text-[#e6b64d] md:text-3xl">
                      349.619
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-white/55">
                      visualizaciones
                    </p>
                  </div>

                  <div className="bg-white/[0.06] p-4">
                    <p className="text-2xl font-semibold tracking-[-0.05em] text-[#e6b64d] md:text-3xl">
                      40.387
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-white/55">
                      horas de reproducción
                    </p>
                  </div>

                  <div className="bg-white/[0.06] p-4">
                    <p className="text-2xl font-semibold tracking-[-0.05em] text-[#e6b64d] md:text-3xl">
                      3.553
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-white/55">
                      suscriptores
                    </p>
                  </div>

                  <div className="bg-white/[0.06] p-4">
                    <p className="text-2xl font-semibold tracking-[-0.05em] text-[#e6b64d] md:text-3xl">
                      1,6 M
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-white/55">
                      impresiones
                    </p>
                  </div>
                </div>
              </div>

              {/* ÚLTIMOS 28 DÍAS */}
              <div className="mt-7">
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Últimos 28 días · 2 al 29 de noviembre
                </p>

                <div className="mt-4 grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-2xl font-semibold tracking-tight md:text-3xl">
                      111.946
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-white/40">
                      visualizaciones
                    </p>
                  </div>

                  <div>
                    <p className="text-2xl font-semibold tracking-tight md:text-3xl">
                      8.726,7
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-white/40">
                      horas de reproducción
                    </p>
                  </div>

                  <div>
                    <p className="text-2xl font-semibold tracking-tight md:text-3xl">
                      639
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-white/40">
                      nuevos suscriptores
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="text-sm text-white/60">
                    Tasa de clics en impresiones:{" "}
                    <strong className="text-white">6,1%</strong>
                  </p>
                </div>
              </div>

              {/* AUDIENCIA */}
              <div className="mt-7 border-l-2 border-[#e6b64d] bg-white/[0.04] p-4">
                <p className="text-sm leading-relaxed text-white/65">
                  <strong className="text-white">41,1 mil</strong> espectadores
                  únicos en los últimos 28 días. El{" "}
                  <strong className="text-white">85,7%</strong> de las
                  visualizaciones corresponde a personas de 45 años o más.
                </p>

                <p className="mt-2 text-[10px] leading-relaxed text-white/35">
                  El 86,8% de las visualizaciones provino de Chile y el 89,4%
                  de la audiencia fue masculina. El 51,2% del tiempo de
                  reproducción ocurrió en televisores.
                </p>

                <p className="mt-2 text-[10px] leading-relaxed text-white/35">
                  Entre los canales que también ve nuestra audiencia se
                  encuentra Viajeros Viajando.
                </p>
              </div>
            </div>

            {/* INSTAGRAM */}
            <div className="border border-white/10 bg-white/[0.025] p-5 md:p-7">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <h3 className="text-2xl font-medium tracking-tight">
                  Instagram
                </h3>

                <span className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                  @lolosaurios.chile
                </span>
              </div>

              {/* CIFRAS PRINCIPALES */}
              <div className="mt-5">
                <p className="mb-3 text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Últimos 30 días
                </p>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div className="bg-white/[0.06] p-4">
                    <p className="text-3xl font-semibold tracking-[-0.05em] text-[#e6b64d] md:text-4xl">
                      1,79 M
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-white/55">
                      visualizaciones
                    </p>
                  </div>

                  <div className="bg-white/[0.06] p-4">
                    <p className="text-3xl font-semibold tracking-[-0.05em] text-[#e6b64d] md:text-4xl">
                      113 mil
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-white/55">
                      interacciones con el contenido
                    </p>
                  </div>

                  <div className="bg-white/[0.06] p-4">
                    <p className="text-3xl font-semibold tracking-[-0.05em] text-[#e6b64d] md:text-4xl">
                      44,5 mil
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-white/55">
                      seguidores actuales
                    </p>
                  </div>
                </div>
              </div>

              {/* ACTIVIDAD */}
              <div className="mt-7">
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Actividad · últimos 30 días
                </p>

                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div>
                    <p className="text-xl font-semibold tracking-tight md:text-2xl">
                      998.141
                    </p>
                    <p className="mt-1 text-[10px] leading-relaxed text-white/40">
                      cuentas alcanzadas
                    </p>
                  </div>

                  <div>
                    <p className="text-xl font-semibold tracking-tight md:text-2xl">
                      69.775
                    </p>
                    <p className="mt-1 text-[10px] leading-relaxed text-white/40">
                      cuentas con interacciones
                    </p>
                  </div>

                  <div>
                    <p className="text-xl font-semibold tracking-tight md:text-2xl">
                      21.184
                    </p>
                    <p className="mt-1 text-[10px] leading-relaxed text-white/40">
                      visitas al perfil
                    </p>
                  </div>

                  <div>
                    <p className="text-xl font-semibold tracking-tight md:text-2xl">
                      896
                    </p>
                    <p className="mt-1 text-[10px] leading-relaxed text-white/40">
                      toques en enlace externo
                    </p>
                  </div>
                </div>
              </div>

              {/* ALCANCE Y FORMATO */}
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <div className="border-l-2 border-[#f51b24] bg-white/[0.04] p-4">
                  <p className="text-2xl font-semibold text-[#e6b64d]">
                    94%
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/55">
                    de las visualizaciones proviene de personas que no siguen
                    la cuenta.
                  </p>
                </div>

                <div className="border-l-2 border-[#f51b24] bg-white/[0.04] p-4">
                  <p className="text-2xl font-semibold text-[#e6b64d]">
                    99,4%
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/55">
                    de las visualizaciones corresponde a Reels.
                  </p>
                </div>
              </div>

              {/* HITO */}
              <div className="mt-4 bg-white/[0.06] p-4">
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#e6b64d]">
                  Hito de contenido
                </p>

                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Uno de nuestros Reels superó el{" "}
                  <strong className="text-white">
                    millón de visualizaciones.
                  </strong>
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 text-[9px] leading-relaxed text-white/30">
            Fuentes: YouTube Studio, canal Lolosaurios; estadísticas de
            Instagram de @lolosaurios.chile. Datos acumulados de YouTube:
            12 de julio al 29 de noviembre de 2026. Datos recientes:
            últimos 28 días en YouTube y últimos 30 días en Instagram.
            Visualizaciones no equivalen a personas únicas. Cifras orgánicas,
            sin publicidad pagada.
          </p>

          <div className="mt-8 flex justify-end">
            <Link
              href="/proyectos/lolosaurios"
              className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-white/55 transition hover:text-white"
            >
              Ver proyecto Lolosaurios
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* QUIÉNES SOMOS */}
      <section
        id="nosotros"
        className="border-b border-white/10 px-5 py-20 md:px-10 md:py-28 lg:px-16"
      >
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-6">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#f51b24]">
              Quiénes somos
            </p>

            <h2 className="mt-5 text-[clamp(2.5rem,4.5vw,4.5rem)] font-medium leading-[0.94] tracking-[-0.06em]">
              Una productora
              <span className="text-white/35"> independiente.</span>
            </h2>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <p className="text-sm leading-relaxed text-white/50 md:text-base">
              Desde 2013 desarrollamos y producimos proyectos audiovisuales
              para empresas, marcas e instituciones. Trabajamos con equipos
              profesionales y estructuras flexibles, adaptadas a cada proyecto.
            </p>

            <Link
              href="/quienes-somos"
              className="mt-7 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-white/65 transition hover:text-white"
            >
              Conocer Dekaelo
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <p className="mt-12 border-t border-white/15 pt-5 text-[clamp(3.5rem,8vw,7rem)] font-medium leading-none tracking-[-0.07em] text-white/15">
              2013<span className="text-[#f51b24]/70">—</span>
            </p>
          </div>
        </div>
      </section>

      {/* CLIENTES */}
      <section className="border-b border-white/10 px-5 py-14 md:px-10 md:py-20 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-center text-[9px] uppercase tracking-[0.28em] text-white/35">
            Experiencia junto a marcas e instituciones
          </p>

          <div className="mt-9 grid grid-cols-2 items-center gap-x-8 gap-y-8 sm:grid-cols-3 md:grid-cols-5">
            {clientLogos.map((src, index) => (
              <div
                key={src}
                className="flex h-16 items-center justify-center px-4"
              >
                <Image
                  src={src}
                  alt={`Marca cliente ${index + 1}`}
                  width={180}
                  height={80}
                  className="max-h-10 w-auto max-w-[145px] object-contain opacity-50 grayscale transition duration-300 hover:opacity-90 hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section className="relative overflow-hidden px-5 py-24 md:px-10 md:py-36 lg:px-16">
        <div className="pointer-events-none absolute right-[-12%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#f51b24]/10 blur-[150px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#f51b24]">
            Hablemos
          </p>

          <h2 className="mt-7 max-w-5xl text-[clamp(3rem,7vw,7rem)] font-medium leading-[0.9] tracking-[-0.06em]">
            ¿Tienes un proyecto
            <span className="text-white/35"> en mente?</span>
          </h2>

          <div className="mt-9 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <p className="max-w-lg text-base leading-relaxed text-white/45 md:text-lg">
              Conversemos sobre lo que necesitas desarrollar y encontremos la
              mejor manera de llevarlo a cabo.
            </p>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-3 border border-white/30 px-6 py-4 text-[10px] uppercase tracking-[0.18em] transition hover:border-[#f51b24] hover:bg-[#f51b24]"
            >
              <MessageCircle className="h-4 w-4" />
              Conversar sobre un proyecto
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-20 flex flex-col gap-3 border-t border-white/10 pt-6 text-[9px] uppercase tracking-[0.18em] text-white/30 md:flex-row md:items-center md:justify-between">
            <span>Dekaelo Media</span>

            <span>
              Desarrollo · Producción · Dirección audiovisual
            </span>

            <span>Santiago, Chile · Desde 2013</span>
          </div>
        </div>
      </section>
    </main>
  );
}
