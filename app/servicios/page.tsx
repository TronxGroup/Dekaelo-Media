import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

const WHATSAPP_NUMBER = "56954100680";

const whatsappUrl = (mensaje: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;

export const metadata: Metadata = {
  title: "Servicios | Dekaelo Media",
  description:
    "Desarrollo, producción y dirección audiovisual para empresas, marcas e instituciones. Programas, vodcasts, contenido corporativo y proyectos audiovisuales.",
  alternates: {
    canonical: "/servicios",
  },
};

const servicios = [
  {
    numero: "01",
    titulo: "Programas y vodcasts",
    descripcion:
      "Creamos y producimos programas audiovisuales para empresas, marcas e instituciones. Desde el concepto y el formato hasta la grabación, edición y producción de cada episodio.",
    ejemplos:
      "Programas de conversación · Entrevistas · Paneles · Vodcasts corporativos",
  },
  {
    numero: "02",
    titulo: "Contenido corporativo",
    descripcion:
      "Producimos contenido audiovisual para comunicar la identidad, los proyectos y las personas detrás de cada organización.",
    ejemplos:
      "Videos institucionales · Comunicación interna · Testimonios · Videos comerciales",
  },
  {
    numero: "03",
    titulo: "Series y contenido digital",
    descripcion:
      "Desarrollamos contenidos audiovisuales con una identidad y línea editorial propias, pensados para distintas plataformas y audiencias.",
    ejemplos:
      "Series audiovisuales · Reels · Shorts · Documentales · Cápsulas",
  },
  {
    numero: "04",
    titulo: "Dirección y producción audiovisual",
    descripcion:
      "Nos hacemos cargo de la dirección creativa, planificación, grabación y postproducción, coordinando los equipos y recursos necesarios para cada proyecto.",
    ejemplos:
      "Desarrollo creativo · Dirección · Grabación · Edición · Sonido · Color",
  },
];

const etapas = [
  {
    numero: "01",
    titulo: "Conversamos",
    descripcion:
      "Conocemos tu idea, tus objetivos y lo que necesitas comunicar.",
  },
  {
    numero: "02",
    titulo: "Desarrollamos",
    descripcion:
      "Definimos el concepto, formato, alcance y propuesta de producción.",
  },
  {
    numero: "03",
    titulo: "Producimos",
    descripcion:
      "Organizamos el equipo y realizamos el proyecto audiovisual.",
  },
  {
    numero: "04",
    titulo: "Entregamos",
    descripcion:
      "Editamos y finalizamos las piezas para su publicación y difusión.",
  },
];

export default function ServiciosPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black">

      {/* HERO */}

      <section className="relative overflow-hidden border-b border-white/10 px-5 pb-24 pt-36 md:px-10 md:pb-32 md:pt-48">

        <div className="absolute inset-0">
          <Image
            src="/BG_Servicios.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl">

          <p className="text-[10px] uppercase tracking-[0.3em] text-[#f51b24]">
            Servicios · Dekaelo Media
          </p>

          <h1 className="mt-7 max-w-6xl text-[clamp(3.5rem,8vw,8rem)] font-medium leading-[0.85] tracking-[-0.07em]">
            Desarrollo.
            <br />
            Producción.
            <br />
            <span className="text-white/40">
              Dirección audiovisual.
            </span>
          </h1>

          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">

            <p className="max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              Desarrollamos y producimos programas, contenido corporativo
              y proyectos audiovisuales para empresas, marcas e instituciones.
              Desde la idea inicial hasta la entrega final.
            </p>

            <Link
              href="/contacto"
              className="group inline-flex w-fit items-center gap-4 border-b border-white/40 pb-3 text-[10px] uppercase tracking-[0.2em] transition hover:border-[#f51b24]"
            >
              Conversemos sobre tu proyecto
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>

          </div>

        </div>
      </section>


      {/* INTRODUCCIÓN */}

      <section className="border-b border-white/10 px-5 py-20 md:px-10 md:py-28">

        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12 md:items-end">

          <div className="md:col-span-6">

            <p className="text-[10px] uppercase tracking-[0.3em] text-[#f51b24]">
              Nuestra forma de trabajar
            </p>

            <h2 className="mt-6 text-[clamp(2.6rem,5vw,5rem)] font-medium leading-[0.92] tracking-[-0.06em]">
              Cada proyecto
              <span className="text-white/35">
                {" "}necesita su propia historia.
              </span>
            </h2>

          </div>

          <div className="md:col-span-5 md:col-start-8">

            <p className="text-base leading-relaxed text-white/55 md:text-lg">
              Podemos desarrollar una idea desde cero, trabajar sobre
              un proyecto existente o hacernos cargo de una producción
              completa.
            </p>

            <p className="mt-5 text-sm leading-relaxed text-white/35">
              Nos adaptamos a los objetivos, la escala y las necesidades
              de cada organización, conformando el equipo adecuado
              para cada producción.
            </p>

          </div>

        </div>
      </section>


      {/* SERVICIOS */}

      <section className="border-b border-white/10 px-5 py-20 md:px-10 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 max-w-3xl">

            <p className="text-[10px] uppercase tracking-[0.3em] text-[#f51b24]">
              Qué hacemos
            </p>

            <h2 className="mt-6 text-[clamp(2.8rem,6vw,6rem)] font-medium leading-[0.92] tracking-[-0.06em]">
              Soluciones
              <span className="text-white/35">
                {" "}audiovisuales.
              </span>
            </h2>

          </div>

          <div className="border-t border-white/10">

            {servicios.map((servicio) => (

              <article
                key={servicio.numero}
                className="grid gap-5 border-b border-white/10 py-9 md:grid-cols-12 md:gap-8 md:py-12"
              >

                <div className="text-xs text-[#f51b24] md:col-span-1">
                  {servicio.numero}
                </div>

                <div className="md:col-span-4">

                  <h3 className="text-2xl font-medium tracking-[-0.04em] md:text-3xl">
                    {servicio.titulo}
                  </h3>

                </div>

                <div className="md:col-span-6 md:col-start-7">

                  <p className="text-sm leading-relaxed text-white/55 md:text-base">
                    {servicio.descripcion}
                  </p>

                  <p className="mt-5 text-[10px] uppercase leading-relaxed tracking-[0.12em] text-white/30">
                    {servicio.ejemplos}
                  </p>

                </div>

              </article>

            ))}

          </div>

        </div>
      </section>


      {/* PROGRAMAS Y VODCASTS */}

      <section className="border-b border-white/10 px-5 py-20 md:px-10 md:py-28">

        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12 md:items-center">

          <div className="md:col-span-5">

            <p className="text-[10px] uppercase tracking-[0.3em] text-[#f51b24]">
              Producciones especializadas
            </p>

            <h2 className="mt-6 text-[clamp(2.8rem,5vw,5.5rem)] font-medium leading-[0.92] tracking-[-0.06em]">
              Tu propio
              <span className="text-white/35">
                {" "}programa.
              </span>
            </h2>

            <p className="mt-7 text-base leading-relaxed text-white/50">
              Desarrollamos programas y vodcasts para empresas,
              organizaciones y marcas que quieren comunicar,
              compartir ideas y conectar con sus audiencias.
            </p>

            <p className="mt-5 text-sm leading-relaxed text-white/35">
              Nos encargamos del concepto, formato, identidad
              audiovisual, producción de episodios y contenido
              derivado para distintas plataformas.
            </p>

            <a
              href={whatsappUrl(
                "Hola, me interesa desarrollar un programa o vodcast con Dekaelo Media. Quisiera conversar sobre el proyecto.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 border-b border-white/30 pb-3 text-[10px] uppercase tracking-[0.18em] transition hover:border-[#f51b24]"
            >
              Conversar sobre un vodcast
              <ArrowUpRight className="h-4 w-4" />
            </a>

          </div>

          <div className="md:col-span-6 md:col-start-7">

            <div className="relative aspect-[4/3] overflow-hidden bg-white/5">

              <Image
                src="/projects/lolosaurios/hero.png"
                alt="Producción de programa audiovisual de Dekaelo Media"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition duration-700 hover:scale-[1.025]"
              />

            </div>

            <p className="mt-4 text-[9px] uppercase tracking-[0.2em] text-white/30">
              Desarrollo · Dirección · Producción · Postproducción
            </p>

          </div>

        </div>
      </section>


      {/* PRODUCCIONES A MEDIDA */}

      <section className="border-b border-white/10 bg-[#0b0b0b] px-5 py-20 md:px-10 md:py-28">

        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12 md:items-center">

          <div className="md:col-span-7">

            <p className="text-[10px] uppercase tracking-[0.3em] text-[#f51b24]">
              Producción audiovisual por encargo
            </p>

            <h2 className="mt-6 text-[clamp(2.8rem,6vw,6rem)] font-medium leading-[0.92] tracking-[-0.06em]">
              Producciones
              <span className="text-white/35">
                {" "}a medida.
              </span>
            </h2>

          </div>

          <div className="md:col-span-5">

            <p className="text-base leading-relaxed text-white/55 md:text-lg">
              Cada empresa y cada proyecto tienen necesidades distintas.
              Por eso desarrollamos propuestas de producción según
              el alcance, los objetivos y los recursos de cada iniciativa.
            </p>

            <p className="mt-5 text-sm leading-relaxed text-white/35">
              Desde una producción puntual hasta proyectos de mayor
              escala o colaboraciones audiovisuales de largo plazo.
            </p>

            <Link
              href="/contacto"
              className="group mt-8 inline-flex items-center gap-4 border border-white/25 px-6 py-4 text-[10px] uppercase tracking-[0.18em] transition hover:border-[#f51b24] hover:bg-[#f51b24]"
            >
              Solicitar una propuesta
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>

          </div>

        </div>

        <div className="mx-auto mt-16 grid max-w-7xl gap-4 sm:grid-cols-3">

          <div className="border-t border-white/15 pt-5">

            <p className="text-lg font-medium">
              Producciones puntuales
            </p>

            <p className="mt-3 text-sm leading-relaxed text-white/40">
              Videos corporativos, entrevistas, registros y piezas
              audiovisuales específicas.
            </p>

          </div>

          <div className="border-t border-white/15 pt-5">

            <p className="text-lg font-medium">
              Proyectos integrales
            </p>

            <p className="mt-3 text-sm leading-relaxed text-white/40">
              Programas, series, campañas y proyectos que requieren
              desarrollo y producción completa.
            </p>

          </div>

          <div className="border-t border-white/15 pt-5">

            <p className="text-lg font-medium">
              Producción continua
            </p>

            <p className="mt-3 text-sm leading-relaxed text-white/40">
              Colaboraciones periódicas y generación de contenido
              audiovisual para organizaciones.
            </p>

          </div>

        </div>

      </section>


      {/* PROCESO */}

      <section className="border-b border-white/10 px-5 py-20 md:px-10 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="max-w-3xl">

            <p className="text-[10px] uppercase tracking-[0.3em] text-[#f51b24]">
              Cómo trabajamos
            </p>

            <h2 className="mt-6 text-[clamp(2.8rem,6vw,6rem)] font-medium leading-[0.92] tracking-[-0.06em]">
              De la idea
              <span className="text-white/35">
                {" "}a la pantalla.
              </span>
            </h2>

          </div>

          <div className="mt-16 grid gap-10 border-t border-white/10 pt-9 sm:grid-cols-2 md:grid-cols-4">

            {etapas.map((etapa) => (

              <div key={etapa.numero}>

                <p className="text-xs text-[#f51b24]">
                  {etapa.numero}
                </p>

                <h3 className="mt-6 text-2xl font-medium tracking-[-0.04em]">
                  {etapa.titulo}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-white/40">
                  {etapa.descripcion}
                </p>

              </div>

            ))}

          </div>

        </div>
      </section>


      {/* EXPERIENCIA */}

      <section className="border-b border-white/10 px-5 py-20 md:px-10 md:py-28">

        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12 md:items-center">

          <div className="md:col-span-5">

            <p className="text-[10px] uppercase tracking-[0.3em] text-[#f51b24]">
              Experiencia
            </p>

            <h2 className="mt-6 text-[clamp(2.8rem,5vw,5rem)] font-medium leading-[0.92] tracking-[-0.06em]">
              Más de una década
              <span className="text-white/35">
                {" "}produciendo.
              </span>
            </h2>

          </div>

          <div className="md:col-span-6 md:col-start-7">

            <p className="text-base leading-relaxed text-white/55 md:text-lg">
              Desde 2013 desarrollamos proyectos audiovisuales
              para empresas, marcas e instituciones.
            </p>

            <p className="mt-5 text-sm leading-relaxed text-white/40">
              Hemos trabajado en programas, comunicación corporativa,
              contenido digital y producciones institucionales,
              participando en distintas etapas de cada proyecto.
            </p>

            <Link
              href="/proyectos"
              className="group mt-8 inline-flex items-center gap-3 border-b border-white/30 pb-3 text-[10px] uppercase tracking-[0.18em] transition hover:border-[#f51b24]"
            >
              Conocer nuestros proyectos
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>

          </div>

        </div>
      </section>


      {/* CONTACTO FINAL */}

      <section className="relative overflow-hidden px-5 py-24 md:px-10 md:py-36">

        <div className="pointer-events-none absolute right-[-10%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#f51b24]/10 blur-[150px]" />

        <div className="relative mx-auto max-w-7xl">

          <p className="text-[10px] uppercase tracking-[0.3em] text-[#f51b24]">
            Hablemos
          </p>

          <h2 className="mt-7 max-w-5xl text-[clamp(3rem,7vw,7rem)] font-medium leading-[0.88] tracking-[-0.07em]">
            ¿Qué proyecto
            <br />
            <span className="text-white/35">
              quieres desarrollar?
            </span>
          </h2>

          <div className="mt-12 flex flex-col justify-between gap-8 border-t border-white/10 pt-8 md:flex-row md:items-end">

            <p className="max-w-lg text-base leading-relaxed text-white/45 md:text-lg">
              Cuéntanos qué necesitas producir. Conversemos sobre
              tu idea y preparemos una propuesta acorde a tu proyecto.
            </p>

            <div className="flex flex-wrap gap-3">

              <a
                href={whatsappUrl(
                  "Hola, vi los servicios de Dekaelo Media y quiero conversar sobre un proyecto audiovisual.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 border border-[#f51b24] bg-[#f51b24] px-6 py-4 text-[10px] uppercase tracking-[0.18em] transition hover:bg-transparent"
              >
                <MessageCircle className="h-4 w-4" />
                Escríbenos por WhatsApp
              </a>

              <Link
                href="/contacto"
                className="group inline-flex items-center gap-4 border border-white/25 px-6 py-4 text-[10px] uppercase tracking-[0.18em] transition hover:border-[#f51b24] hover:bg-[#f51b24]"
              >
                Formulario de contacto
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

            </div>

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
