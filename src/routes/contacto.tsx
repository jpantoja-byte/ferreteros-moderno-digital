import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OrderRequestForm } from "@/components/site/OrderRequestForm";
import { waLink } from "@/lib/catalog";
import { CONTACTO_EMPRESA, DIRECCION_COMPLETA, TELEFONO_HREF, CORREO_HREF, MAPA_HREF, HORARIO_DETALLADO, horarioResumido } from "@/lib/contacto-empresa";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto y sucursales | Artículos Ferreteros de Puebla" },
      {
        name: "description",
        content:
          `Escríbenos por WhatsApp, teléfono o correo. Matriz en ${CONTACTO_EMPRESA.direccion.calle}, ${CONTACTO_EMPRESA.direccion.ciudad}. Pedidos en línea 24 h; entregas ${horarioResumido()}.`,
      },
      { property: "og:title", content: "Contacto | Artículos Ferreteros de Puebla" },
      {
        property: "og:description",
        content: "Cotizaciones y asesoría técnica para hidráulica, gas y ferretería en Puebla.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://gcf.mx/contacto/" }],
  }),
  component: Contacto,
});

function Contacto() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="eyebrow text-primary">Estamos para servirte</p>
      <h1 className="mt-2 text-5xl font-bold uppercase">Contacto</h1>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-4">
          <OrderRequestForm tipo="cotizacion" />
          <Button asChild variant="outline">
            <a href={waLink("Hola, quiero contactar a un asesor.")} target="_blank" rel="noreferrer">
              Prefiero WhatsApp
            </a>
          </Button>
        </div>

        <div className="space-y-6">
          {[
            {
              nombre: "Matriz · Artículos Ferreteros de Puebla",
              dir: DIRECCION_COMPLETA,
              tel: CONTACTO_EMPRESA.telefono,
              mail: CONTACTO_EMPRESA.correo,
            },
          ].map((s) => (
            <div key={s.nombre} className="rounded-lg border bg-card p-6 shadow-card">
              <h2 className="text-xl font-bold uppercase">{s.nombre}</h2>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <MapPin className="size-4 shrink-0 text-primary" /> {s.dir}
                </li>
                <li className="flex gap-2">
                  <Phone className="size-4 shrink-0 text-primary" />
                  <a href={TELEFONO_HREF}>{s.tel}</a>
                </li>
                <li className="flex gap-2">
                  <Mail className="size-4 shrink-0 text-primary" />
                  <a href={CORREO_HREF}>{s.mail}</a>
                </li>
              </ul>
            </div>
          ))}

          <div className="rounded-lg border bg-card p-6 shadow-card">
            <h2 className="flex items-center gap-2 text-xl font-bold uppercase">
              <Clock className="size-5 text-primary" /> Pedidos y entregas
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Puedes levantar tu pedido en línea o por WhatsApp las 24 horas, todos los días. Las
              entregas y el surtido en mostrador se realizan únicamente en horario comercial: {HORARIO_DETALLADO}.
            </p>
          </div>

          <iframe
            title="Ubicación de Artículos Ferreteros de Puebla"
            className="h-72 w-full rounded-lg border"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={MAPA_HREF}
          />
        </div>
      </div>
    </div>
  );
}
