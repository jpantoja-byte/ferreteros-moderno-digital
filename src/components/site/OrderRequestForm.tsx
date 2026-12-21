import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { formatMXN, waLink } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { enviarCopiaCrm } from "@/lib/crm";

const schema = z.object({
  nombre: z.string().trim().min(3, "Escribe tu nombre completo").max(120),
  telefono: z
    .string()
    .trim()
    .min(10, "Teléfono a 10 dígitos")
    .max(20)
    .regex(/^[\d\s()+-]+$/, "Teléfono inválido"),
  email: z.string().trim().email("Correo inválido").max(255),
  empresa: z.string().trim().max(160).optional(),
  mensaje: z.string().trim().min(10, "Describe tu pedido").max(2000),
});

export function OrderRequestForm({ tipo = "pedido" }: { tipo?: "pedido" | "cotizacion" }) {
  const { items, total, clear } = useCart();
  const [enviando, setEnviando] = useState(false);
  const [folio, setFolio] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const parsed = schema.safeParse({
      nombre: fd.get("nombre"),
      telefono: fd.get("telefono"),
      email: fd.get("email"),
      empresa: fd.get("empresa") || undefined,
      mensaje: fd.get("mensaje"),
    });

    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      toast.error("Revisa los datos del formulario");
      return;
    }
    setErrors({});
    setEnviando(true);

    const folioLocal = Array.from(
      crypto.getRandomValues(new Uint8Array(8)),
      (byte) => "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[byte % 36],
    ).join("");

    const productos = items.map((i) => ({
      sku: i.product.sku,
      nombre: i.product.name,
      marca: i.product.brand,
      cantidad: i.qty,
      unidad: i.product.unit,
      precio: i.product.price,
      importe: i.product.price * i.qty,
    }));

    const { error } = await supabase.from("solicitudes").insert({
      nombre: parsed.data.nombre,
      telefono: parsed.data.telefono,
      email: parsed.data.email,
      empresa: parsed.data.empresa ?? null,
      tipo,
      mensaje: parsed.data.mensaje,
      productos,
      estado: "nueva",
    });

    setEnviando(false);

    if (error) {
      toast.error("No pudimos enviar tu solicitud", { description: "Intenta de nuevo o escríbenos por WhatsApp." });
      return;
    }

    void enviarCopiaCrm({
      folio: folioLocal,
      tipo,
      nombre: parsed.data.nombre,
      empresa: parsed.data.empresa ?? "",
      telefono: parsed.data.telefono,
      email: parsed.data.email,
      mensaje: parsed.data.mensaje,
      productos: productos.map((p) => `${p.cantidad} x ${p.nombre} (${p.sku}) — ${formatMXN(p.importe)}`).join("\n"),
      total: items.length ? formatMXN(total) : "",
      entrega: "",
      origen: "gcf.mx/contacto",
      sitio_web: String(fd.get("sitio_web") ?? ""),
    });
    setFolio(folioLocal);
    clear();
    form.reset();
    toast.success("Solicitud registrada", { description: "Un asesor te contactará en horario hábil." });
  }

  const waMessage =
    "Hola, envío mi solicitud de material:\n" +
    (items.length
      ? items.map((i) => `• ${i.qty} x ${i.product.name} (${i.product.sku})`).join("\n") +
        `\nTotal aprox: ${formatMXN(total)}`
      : "(sin lista aún)");

  return (
    <form className="rounded-lg border bg-card p-6 shadow-card" onSubmit={onSubmit}>
      <div hidden aria-hidden="true">
        <input type="text" name="sitio_web" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <h2 className="text-2xl font-bold uppercase">Solicitud de pedido</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Recibimos solicitudes las 24 horas; las entregas se realizan en horario comercial.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="nombre">Nombre *</Label>
          <Input id="nombre" name="nombre" required maxLength={120} />
          {errors["nombre"] && <p className="text-xs text-destructive">{errors["nombre"]}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="telefono">Teléfono *</Label>
          <Input id="telefono" name="telefono" type="tel" required maxLength={20} />
          {errors["telefono"] && <p className="text-xs text-destructive">{errors["telefono"]}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Correo *</Label>
          <Input id="email" name="email" type="email" required maxLength={255} />
          {errors["email"] && <p className="text-xs text-destructive">{errors["email"]}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="empresa">Empresa (opcional)</Label>
          <Input id="empresa" name="empresa" maxLength={160} />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="mensaje">Detalle de tu pedido *</Label>
          <Textarea
            id="mensaje"
            name="mensaje"
            rows={5}
            required
            maxLength={2000}
            placeholder="Describe el material, cantidades, obra y fecha requerida"
          />
          {errors["mensaje"] && <p className="text-xs text-destructive">{errors["mensaje"]}</p>}
        </div>
      </div>

      <div className="mt-5 rounded-md border bg-muted/40 p-4">
        <p className="text-sm font-semibold uppercase">Lista de material adjunta</p>
        {items.length === 0 ? (
          <p className="mt-1 text-sm text-muted-foreground">
            Tu carrito está vacío. Puedes agregar productos del catálogo y se enviarán junto con esta
            solicitud.
          </p>
        ) : (
          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
            {items.map((i) => (
              <li key={i.product.id}>
                {i.qty} × {i.product.name} — {formatMXN(i.product.price * i.qty)}
              </li>
            ))}
            <li className="pt-1 font-semibold text-foreground">Total aprox: {formatMXN(total)}</li>
          </ul>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <Button type="submit" disabled={enviando}>
          {enviando ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
          Enviar solicitud
        </Button>
        <Button asChild variant="outline">
          <a href={waLink(waMessage)} target="_blank" rel="noreferrer">
            Enviar por WhatsApp
          </a>
        </Button>
      </div>

      <p className="mt-4 text-xs leading-5 text-muted-foreground">
        Al enviar aceptas que tratemos tus datos para atender esta solicitud, conforme a nuestro{" "}
        <Link to="/privacidad" className="font-medium text-primary underline underline-offset-2">
          aviso de privacidad
        </Link>
        .
      </p>

      {folio && (
        <p className="mt-4 text-sm text-success">
          Solicitud recibida con folio <strong>{folio}</strong>. Te contactaremos en horario hábil.
        </p>
      )}
    </form>
  );
}
