import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { getAnniversaryYears } from "@/lib/company";
import heroImg from "@/assets/hero-ferreteria.jpg";
import founderImg from "@/assets/alejandro-castell-romero-ferreteria.jpg";

export const Route = createFileRoute("/nosotros")({
  head: () => ({
    meta: [
      { title: "Nuestra historia | Artículos Ferreteros de Puebla" },
      {
        name: "description",
        content:
          `${getAnniversaryYears()} años como empresa líder del ramo ferretero en Puebla, especialistas en tubería, conexiones para agua y gas, griferías y bombeo.`,
      },
      { property: "og:title", content: "Nuestra historia | Artículos Ferreteros de Puebla" },
      {
        property: "og:description",
        content: "Empresa poblana de tradición en materiales para hidráulica, gas y ferretería.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://gcf.mx/nosotros/" }],
  }),
  component: Nosotros,
});

const HITOS = [
  [
    "Agosto 1992",
    "Alejandro Castell Romero inicia operaciones con la primera bodega en Puebla especializada en ferretería en general.",
  ],
  ["2004", "Ampliamos la línea a bombeo, calentadores y almacenamiento de agua."],
  ["2013", "Consolidamos el área de plomería profesional y venta a constructoras e industria."],
  ["2026", "Lanzamos nuestra tienda en línea con pago por transferencia SPEI y entrega programada. El envío sin costo aplica solo en la zona metropolitana de Puebla. Las tarjetas de crédito y débito, con 6 meses sin intereses con bancos participantes, se aceptan solo en tienda física."],
];

function Nosotros() {
  const years = getAnniversaryYears();
  return (
    <div>
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImg}
          alt="Interior del almacén de Artículos Ferreteros de Puebla"
          width={1920}
          height={1088}
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-steel/85" />
        <div className="relative mx-auto max-w-4xl px-4 py-24 text-steel-foreground">
          <p className="eyebrow text-brand-highlight">Nuestra historia</p>
          <h1 className="mt-3 text-5xl font-bold uppercase md:text-6xl">
            Una empresa poblana de tradición
          </h1>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary-foreground">
            Celebrando nuestro {years}° aniversario · desde agosto de 1992
          </p>
          <p className="mt-5 max-w-2xl opacity-85">
            Con {years} años en el ramo ferretero, somos una empresa líder en la ciudad de Puebla
            con la convicción de brindar un excelente servicio con precios justos y competitivos,
            ofreciendo lo más reciente en sistemas de tubería y conexiones para agua, gas y
            griferías.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            ["Misión", "Abastecer con oportunidad y precio justo a plomeros, constructoras e industria de la región."],
            ["Visión", "Ser la ferretería especializada más confiable de Puebla, dentro y fuera del mostrador."],
            ["Valores", "Honestidad en el precio, calidad certificada y cumplimiento en cada entrega."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-lg border bg-card p-6 shadow-card">
              <h2 className="text-2xl font-bold uppercase">{t}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>

        <section className="mt-16 overflow-hidden border bg-card shadow-card">
          <div className="grid md:grid-cols-[minmax(0,1.2fr)_minmax(280px,.8fr)]">
            <div className="p-8 md:p-12">
              <p className="eyebrow text-primary">Nuestro fundador</p>
              <h2 className="mt-2 text-4xl font-bold uppercase md:text-5xl">Alejandro Castell Romero</h2>
              <p className="mt-5 text-muted-foreground">
                La historia de Artículos Ferreteros de Puebla comienza con la visión de Alejandro
                Castell Romero, quien entendió antes que nadie que el plomero, el constructor y la
                industria poblana necesitaban un proveedor que combinara existencia real, asesoría
                técnica honesta y precios justos. Con esa convicción inició operaciones en agosto de
                1992 con una pequeña bodega de ferretería que hoy es una de las casas ferreteras
                especializadas más reconocidas de la ciudad.
              </p>
              <p className="mt-4 text-muted-foreground">
                Su liderazgo se ha distinguido por anticiparse al mercado: fue de los primeros en la
                región en incorporar sistemas modernos de tubería para agua y gas, en profesionalizar
                la venta a constructoras e industria y en impulsar la transformación digital de la
                empresa hacia la venta en línea con pedidos disponibles las 24 horas.
              </p>
              <blockquote className="mt-7 border-l-4 border-primary pl-5 font-display text-xl uppercase leading-snug">
                “Vender material es fácil; lo valioso es que el cliente regrese porque le cumpliste.”
                <footer className="mt-2 font-sans text-sm normal-case text-muted-foreground">
                  Alejandro Castell Romero, fundador
                </footer>
              </blockquote>
            </div>

            <figure className="flex items-center justify-center overflow-hidden bg-muted">
              <img
                src={founderImg}
                alt="Alejandro Castell Romero sentado en una ferretería con tubería y conexiones al fondo"
                width={768}
                height={1376}
                loading="lazy"
                className="h-auto w-full object-contain"
              />
              <figcaption className="sr-only">Retrato de Alejandro Castell Romero.</figcaption>
            </figure>
          </div>

          <div className="grid gap-6 border-t bg-background p-8 sm:grid-cols-3 md:px-12">
            {[
              ["Visión de largo plazo", "Construyó una empresa pensada para trascender generaciones."],
              ["Cercanía con el cliente", "Relaciones de confianza de décadas con plomeros y constructoras."],
              ["Innovación constante", "Nuevas líneas, nuevas marcas y hoy comercio electrónico propio."],
            ].map(([t, d]) => (
              <div key={t}>
                <p className="font-semibold">{t}</p>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-16">
          <h2 className="text-4xl font-bold uppercase">Línea del tiempo</h2>
          <ol className="mt-8 space-y-6 border-l-2 border-border pl-6">
            {HITOS.map(([year, text]) => (
              <li key={year} className="relative">
                <span className="absolute -left-[31px] top-1.5 size-3 rounded-full bg-primary" />
                <p className="font-display text-2xl font-bold text-primary">{year}</p>
                <p className="text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link to="/catalogo">Ver catálogo</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/contacto">Contactar a un asesor</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
