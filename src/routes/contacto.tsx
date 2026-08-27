import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { waLink } from "@/lib/catalog";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto y sucursales | Artículos Ferreteros de Puebla" },
      {
        name: "description",
        content:
          "Escríbenos por WhatsApp, teléfono o correo. Sucursales en 25 Sur 1710 y 11 Norte 3603, Puebla. Lun–Vie 8:00–18:00, Sáb 8:30–14:00.",
      },
      { property: "og:title", content: "Contacto | Artículos Ferreteros de Puebla" },
      {
        property: "og:description",
        content: "Cotizaciones y asesoría técnica para hidráulica, gas y ferretería en Puebla.",
      },
    ],
  }),
  component: Contacto,
});

function Contacto() {
  const [enviado, setEnviado] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="eyebrow text-primary">Estamos para servirte</p>
      <h1 className="mt-2 text-5xl font-bold uppercase">Contacto</h1>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
        <form
          className="rounded-lg border bg-card p-6 shadow-card"
          onSubmit={(e) => {
            e.preventDefault();
            setEnviado(true);
            toast.success("Mensaje enviado", {
              description: "Un asesor te responderá en horario hábil.",
            });
          }}
        >
          <h2 className="text-2xl font-bold uppercase">Envíanos un mensaje</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="c-nombre">Nombre</Label>
              <Input id="c-nombre" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="c-tel">Teléfono</Label>
              <Input id="c-tel" type="tel" required />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="c-email">Correo</Label>
              <Input id="c-email" type="email" required />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="c-msg">¿Qué necesitas cotizar?</Label>
              <Textarea id="c-msg" rows={5} required placeholder="Describe tu lista de material" />
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button type="submit">Enviar mensaje</Button>
            <Button asChild variant="outline">
              <a href={waLink("Hola, quiero contactar a un asesor.")} target="_blank" rel="noreferrer">
                Prefiero WhatsApp
              </a>
            </Button>
          </div>
          {enviado && (
            <p className="mt-4 text-sm text-success">Se ha enviado correctamente su mensaje.</p>
          )}
        </form>

        <div className="space-y-6">
          {[
            {
              nombre: "Matriz · Artículos Ferreteros de Puebla",
              dir: "Calle 25 Sur 1710, Rivera de Santiago, C.P. 72410 Puebla, Pue.",
              tel: "222 237 3450",
              mail: "cotizaciones@gcf.mx",
            },
            {
              nombre: "Sucursal · Plomber S.A. de C.V.",
              dir: "Calle 11 Norte 3603, Santa María, C.P. 72080 Puebla, Pue.",
              tel: "222 232 4882",
              mail: "plomber@gcf.mx",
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
                  <a href={`tel:+52${s.tel.replace(/\s/g, "")}`}>{s.tel}</a>
                </li>
                <li className="flex gap-2">
                  <Mail className="size-4 shrink-0 text-primary" />
                  <a href={`mailto:${s.mail}`}>{s.mail}</a>
                </li>
              </ul>
            </div>
          ))}

          <div className="rounded-lg border bg-card p-6 shadow-card">
            <h2 className="flex items-center gap-2 text-xl font-bold uppercase">
              <Clock className="size-5 text-primary" /> Horario
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Lunes a viernes de 8:00 a 18:00 h · Sábado de 8:30 a 14:00 h
            </p>
          </div>

          <iframe
            title="Ubicación de Artículos Ferreteros de Puebla"
            className="h-72 w-full rounded-lg border"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Calle%2025%20Sur%201710%2C%20Rivera%20de%20Santiago%2C%20Puebla&output=embed"
          />
        </div>
      </div>
    </div>
  );
}
