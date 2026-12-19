import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  CreditCard,
  Truck,
  Wrench,
  Clock,
  ShieldCheck,
} from "lucide-react";
import heroImg from "@/assets/hero-ferreteria.jpg";
import entregaImg from "@/assets/entrega.jpg";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/site/ProductCard";
import { CATEGORIES, waLink } from "@/lib/catalog";
import { useCatalog } from "@/lib/use-catalog";
import { getAnniversaryYears } from "@/lib/company";
import { horarioResumido } from "@/lib/contacto-empresa";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Artículos Ferreteros de Puebla | Compra en línea con envío gratis" },
      {
        name: "description",
        content:
          "Ferretería, tubería, plomería, bombas y calentadores en Puebla. Cotiza por WhatsApp, levanta tu pedido en línea, paga por transferencia SPEI y recibe sin costo solo en la zona metropolitana de Puebla.",
      },
      {
        name: "google-site-verification",
        content: "dJpPGDutqagaCa-5QXAGiZKKkwH0-TH8W8It2tL93sE",
      },
      { property: "og:title", content: "Artículos Ferreteros de Puebla" },
      {
        property: "og:description",
        content:
          `Celebramos ${getAnniversaryYears()} años surtiendo obra e industria en Puebla. Levanta tu pedido en línea con pago seguro por transferencia SPEI y entrega sin cargo solo en la zona metropolitana de Puebla.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://gcf.mx/" }],
  }),
  component: Index,
});

const BENEFITS = [
  { icon: Truck, title: "Pedidos 24/7, entrega en horario comercial", text: `Compra en línea a cualquier hora; entregamos sin cargo solo en la zona metropolitana de Puebla ${horarioResumido()}.` },
  { icon: CreditCard, title: "Formas de pago", text: "En línea, pago seguro por transferencia SPEI al confirmar tu pedido. En tienda física aceptamos tarjeta de crédito y débito, con 6 meses sin intereses con bancos participantes" },
  { icon: BadgeCheck, title: "Marcas certificadas", text: "Rotoplas, Helvex, Urrea, Truper, Nacobre, Calorex y más, con garantía." },
  { icon: Wrench, title: "Asesoría técnica", text: "Personal especializado en hidráulica, gas y bombeo para tu proyecto." },
];

function Index() {
  const { products } = useCatalog();
  const destacados = products.filter((p) => p.highlight).slice(0, 4);
  const years = getAnniversaryYears();

  return (
    <>
      <aside aria-label="Aviso de nuevo horario" className="surface-primary border-b border-primary-foreground/20">
        <div className="mx-auto flex max-w-7xl items-start justify-center gap-3 px-4 py-5 md:items-center">
          <Clock className="mt-0.5 size-6 shrink-0 md:mt-0" aria-hidden="true" />
          <p className="text-base font-semibold leading-relaxed md:text-center md:text-lg">
            Nuevo horario a partir del 2 de enero de 2027: lunes a viernes de 8:00 a 18:00 y sábado de 9:00 a 14:00
          </p>
        </div>
      </aside>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImg}
          alt="Almacén de tubería, conexiones y calentadores"
          width={1920}
          height={1088}
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-steel/85" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-24 md:grid-cols-[1.1fr_.9fr] md:py-32">
          <div className="text-steel-foreground">
            <p className="eyebrow text-brand-highlight">Puebla · desde agosto de 1992</p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary-foreground">
              Celebrando nuestro {years}° aniversario
            </p>
            <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] md:text-7xl">
              Todo en plomería
              <br />
              y gas
            </h1>
            <p className="mt-5 max-w-xl text-base opacity-85 md:text-lg">
              {years} años abasteciendo plomeros, constructoras e industria con precios justos.
              Ahora también puedes armar tu pedido en línea, pagarlo por transferencia SPEI y recibirlo sin costo en la zona metropolitana de Puebla.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/catalogo">
                  Comprar en línea <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/5 text-steel-foreground hover:bg-white/15 hover:text-steel-foreground">
                <a href={waLink("Hola, quiero una cotización.")} target="_blank" rel="noreferrer">
                  Cotizar por WhatsApp
                </a>
              </Button>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-6">
              {[
                [`${years}`, "años de experiencia"],
                ["8", "líneas de producto"],
                ["24/7", "levanta tu pedido en línea"],
              ].map(([k, v]) => (
                <div key={v}>
                  <dt className="font-display text-3xl font-bold text-brand-highlight">{k}</dt>
                  <dd className="text-xs uppercase tracking-wider opacity-75">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="relative z-10 mx-auto -mt-10 max-w-7xl px-4">
        <div className="grid gap-4 rounded-xl border bg-card p-6 shadow-lift md:grid-cols-4">
          {BENEFITS.map((b) => (
            <div key={b.title} className="flex gap-3">
              <b.icon className="size-6 shrink-0 text-primary" />
              <div>
                <p className="font-semibold">{b.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{b.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categorías */}
      <section className="mx-auto mt-24 max-w-7xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-primary">Líneas de producto</p>
            <h2 className="mt-2 text-4xl font-bold uppercase">Encuentra lo que tu obra necesita</h2>
          </div>
          <Button asChild variant="ghost">
            <Link to="/catalogo">
              Ver catálogo completo <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              to="/catalogo"
              search={{ cat: c.slug }}
              className="group rounded-lg border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <h3 className="text-xl font-bold uppercase">{c.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Ver productos <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Destacados */}
      <section className="mx-auto mt-24 max-w-7xl px-4">
        <p className="eyebrow text-primary">Más vendidos</p>
        <h2 className="mt-2 text-4xl font-bold uppercase">Productos destacados</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destacados.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Entrega */}
      <section className="mx-auto mt-24 max-w-7xl px-4">
        <div className="grid items-center gap-10 rounded-xl border bg-card p-6 shadow-card md:grid-cols-2 md:p-10">
          <img
            src={entregaImg}
            alt="Camioneta Nissan NP300 de Artículos Ferreteros de Puebla cargada con tubería"
            width={1200}
            height={800}
            loading="lazy"
            className="h-72 w-full rounded-lg object-cover md:h-96"
          />
          <div>
            <p className="eyebrow text-primary">Servicio</p>
            <h2 className="mt-2 text-4xl font-bold uppercase">Tu material en obra, a tiempo</h2>
            <p className="mt-4 text-muted-foreground">
              Programamos entregas sin cargo adicional solo en la zona metropolitana de Puebla y coordinamos
              embarques foráneos. Compra en línea o comparte tu lista por WhatsApp y nosotros
              armamos el pedido.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                [Clock, "Pedidos las 24 horas; entregas en horario comercial"],
                [ShieldCheck, "Facturación electrónica inmediata"],
                [CreditCard, "Crédito empresarial para clientes recurrentes"],
              ].map(([Icon, text]) => {
                const I = Icon as typeof Clock;
                return (
                  <li key={text as string} className="flex items-center gap-3">
                    <I className="size-5 text-primary" />
                    <span>{text as string}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto mt-24 max-w-7xl px-4">
        <div className="surface-primary flex flex-col items-center gap-5 rounded-xl px-6 py-14 text-center">
          <h2 className="max-w-2xl text-4xl font-bold uppercase">
            ¿Necesitas una cotización por volumen?
          </h2>
          <p className="max-w-xl opacity-90">
            Atendemos constructoras, industria y plomeros con precios preferenciales.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="secondary">
              <a href={waLink("Hola, requiero una cotización por volumen.")} target="_blank" rel="noreferrer">
                Escribir por WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/40 bg-white/10 text-primary-foreground hover:bg-white/20 hover:text-primary-foreground">
              <Link to="/contacto">Enviar solicitud</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
