
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Quiénes somos | Dekaelo Media",
  description:
    "Dekaelo Media es una productora audiovisual independiente. Desarrollamos y producimos programas, vodcasts, series y contenido audiovisual para marcas, empresas e instituciones.",
  alternates: {
    canonical: "/quienes-somos",
  },
};

const clients = [
  "BICECORP",
  "Ripley",
  "Hasbro",
  "Editorial Televisa Chile",
  "Grupo KGHM Chile",
  "Cámara de Comercio Asia Pacífico",
  "iGromi",
  "Prodalam",
  "Trewhela's School",
  "Acmanet",
  "Molinera San Cristóbal",
  "iCity Chile",
  "Inducom",
  "U-Payments",
  "Tapp",
  "Exploflex",
  "Coesam",
  "Lolosaurios",
];

const principles = [
  {
    number: "01",
    title: "Entendemos el proyecto",
    text: "Conversamos sobre tus objetivos, tu audiencia y lo que necesitas comunicar. Te ayudamos a definir la idea y encontrar el formato adecuado.",
  },
  {
    number: "02",
    title: "Desarrollamos y producimos",
    text: "Nos involucramos en el desarrollo creativo, la planificación, dirección, grabación y producción de cada proyecto.",
  },
  {
    number: "03",
    title: "Cuidamos el resultado",
    text: "Coordinamos la edición y postproducción para que cada pieza mantenga una identidad y responda al propósito del proyecto.",
  },
];

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[10px] uppercase tracking-[0.3em] text-[#f51b24]">
      {children}
    </p>
  );
}

function SectionHeading({
  eyebrow,
  children,
}: {
  eyebrow: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-6 text-[clamp(2.7rem,5vw,5.5rem)] font-medium leading-[0.94] tracking-[-0.06em]">
        {children}
      </h2>
    </div>
  );
}

export default function QuienesSomosPage() {
  return (
    <main className="overflow-hidden bg-[#050505] text-white selection:bg-white selection:text-black">

      {/* HERO */}
      <section className="relative flex min-h-[78vh] items-end overflow-hidden border-b border-white/10 px-5 pb-20 pt-40 md:min-h-[88vh] md:px-10 md:pb-28 md:pt-48">
        <div className="absolute inset-0">
          <Image
            src="/BG_Nosotros.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/20 to-black/25" />

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <Eyebrow>Dekaelo Media · Productora audiovisual</Eyebrow>

          <div className="mt-7 grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-9">
              <h1 className="max-w-6xl text-[clamp(3.2rem,8vw,8rem)] font-medium leading-[0.88] tracking-[-0.065em]">
                Detrás de cada
                <br />
                <span className="text-white/45">historia, hay una mirada.</span>
              </h1>
            </div>

            <div className="md:col-span-3">
              <p className="text-sm leading-relaxed text-white/70 md:text-base">
                Somos una productora audiovisual independiente. Desarrollamos,
                producimos y dirigimos contenidos para marcas, empresas e
                instituciones.
              </p>

              <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-white/45">
                Desde 2013 · Chile
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRESENTACIÓN */}
      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <SectionHeading eyebrow="Quiénes somos">
                Ideas que
                <br />
                <span className="text-white/35">se convierten en historias.</span>
              </SectionHeading>
            </div>

            <div className="md:col-span-7">
              <p className="text-xl leading-relaxed text-white/75 md:text-2xl">
                En Dekaelo transformamos ideas en contenidos audiovisuales con
                identidad, criterio y una mirada propia.
              </p>

              <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/50 md:text-lg">
                Trabajamos en el desarrollo y producción de programas,
                vodcasts, series y proyectos audiovisuales corporativos.
                Nos involucramos desde la idea inicial hasta la entrega final.
              </p>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/50 md:text-lg">
                Cada proyecto tiene sus propios objetivos y necesidades.
                Por eso construimos equipos y procesos de trabajo a la medida
                de cada producción.
              </p>
            </div>
          </div>

          <div className="mt-16 md:mt-20">
            <Image
              src="/qs_dekaelo_3.png"
              alt="Equipo y producción audiovisual de Dekaelo Media"
              width={1600}
              height={900}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ORIGEN */}
      <section className="border-y border-white/10 px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <SectionHeading eyebrow="Nuestra historia">
              Una trayectoria
              <br />
              que nace del
              <br />
              <span className="text-white/35">cine independiente.</span>
            </SectionHeading>
          </div>

          <div className="md:col-span-7">
            <p className="text-xl leading-relaxed text-white/70 md:text-2xl">
              Nuestra experiencia comenzó desarrollando proyectos
              audiovisuales desde cero, aprendiendo a resolver con creatividad
              y construir equipos en cada etapa.
            </p>

            <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/50 md:text-lg">
              En 2013 participamos en la producción de <em>Yokai</em>,
              un largometraje independiente realizado con recursos mínimos,
              seleccionado en Sitges Film Festival y Buenos Aires Rojo Sangre.
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/50 md:text-lg">
              Esa experiencia marcó nuestra manera de trabajar: encontrar
              soluciones, cuidar los detalles y llevar una idea hasta la
              pantalla. Hoy aplicamos ese aprendizaje a proyectos
              corporativos, editoriales y digitales.
            </p>
          </div>
        </div>
      </section>

      {/* FORMA DE TRABAJO */}
      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <SectionHeading eyebrow="Cómo trabajamos">
                De la idea
                <br />
                <span className="text-white/35">al resultado.</span>
              </SectionHeading>

              <p className="mt-8 max-w-sm text-base leading-relaxed text-white/45 md:text-lg">
                Acompañamos cada proyecto de principio a fin, con una
                estructura flexible y un equipo adecuado a sus necesidades.
              </p>
            </div>

            <div className="md:col-span-8">
              <div className="border-t border-white/15">
                {principles.map((item) => (
                  <div
                    key={item.number}
                    className="grid grid-cols-[38px_1fr] gap-5 border-b border-white/10 py-8 md:grid-cols-[54px_1fr] md:gap-8 md:py-9"
                  >
                    <span className="pt-1 text-[10px] tracking-wider text-[#f51b24]">
                      {item.number}
                    </span>

                    <div>
                      <h3 className="text-xl font-medium tracking-tight md:text-2xl">
                        {item.title}
                      </h3>

                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/45 md:text-base">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCIA */}
      <section className="border-y border-white/10 bg-white/[0.02] px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <SectionHeading eyebrow="Experiencia">
                Hemos trabajado
                <br />
                <span className="text-white/35">con distintas historias.</span>
              </SectionHeading>

              <p className="mt-7 max-w-md text-base leading-relaxed text-white/45 md:text-lg">
                A lo largo de nuestra trayectoria hemos colaborado con
                empresas, marcas e instituciones de distintos sectores,
                desarrollando proyectos y contenidos audiovisuales.
              </p>
            </div>

            <div className="md:col-span-7">
              <div className="grid grid-cols-2 border-l border-t border-white/10 md:grid-cols-3">
                {clients.map((client) => (
                  <div
                    key={client}
                    className="flex min-h-[76px] items-center border-b border-r border-white/10 px-4 py-5 md:min-h-[92px] md:px-6"
                  >
                    <p className="text-xs font-medium leading-snug text-white/60 md:text-sm">
                      {client}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-[10px] leading-relaxed text-white/30">
                Algunas de las marcas, empresas e instituciones con las que
                hemos desarrollado proyectos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10 px-5 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-5xl">
          <Eyebrow>Hablemos</Eyebrow>

          <h2 className="mt-7 max-w-4xl text-[clamp(3rem,7vw,7rem)] font-medium leading-[0.9] tracking-[-0.06em]">
            Las buenas ideas
            <br />
            <span className="text-white/35">merecen hacerse realidad.</span>
          </h2>

          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-base leading-relaxed text-white/45 md:text-lg">
              Cuéntanos qué tienes en mente. Podemos ayudarte a desarrollar
              el concepto, encontrar el formato y producirlo.
            </p>

            <Link
              href="/contacto"
              className="inline-flex w-fit shrink-0 items-center gap-3 bg-white px-8 py-4 text-xs uppercase tracking-[0.18em] text-black transition hover:bg-white/90"
            >
              Hablemos de tu proyecto
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
