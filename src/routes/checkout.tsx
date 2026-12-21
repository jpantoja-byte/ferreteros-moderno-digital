import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Store, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { formatMXN, waLink } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { BillingSection } from "@/components/site/BillingSection";
import { DIRECCION_RECOLECCION } from "@/lib/contacto-empresa";
import { enviarCopiaCrm } from "@/lib/crm";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Finaliza tu pedido | Artículos Ferreteros de Puebla" },
      {
        name: "description",
        content:
          "Finaliza tu pedido con pago por transferencia SPEI y elige entrega a domicilio o recolección en sucursal.",
      },
      { property: "og:title", content: "Finaliza tu pedido | Artículos Ferreteros de Puebla" },
      {
        property: "og:description",
        content: "Pago seguro por transferencia SPEI y entrega sin costo solo en la zona metropolitana de Puebla.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Checkout,
});

function Checkout() {
  const { items, subtotal, iva, total, clear } = useCart();
  const [entrega, setEntrega] = useState("domicilio");
  const pago = "transferencia";
  const [procesando, setProcesando] = useState(false);
  const [orden, setOrden] = useState<string | null>(null);
  const [requiereFactura, setRequiereFactura] = useState(false);
  const [envioFactura, setEnvioFactura] = useState("correo");

  if (orden) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
        <CheckCircle2 className="size-14 text-success" />
        <h1 className="mt-4 text-4xl font-bold uppercase">¡Pedido confirmado!</h1>
        <p className="mt-3 text-muted-foreground">
          Tu número de orden es <strong>{orden}</strong>. Te contactaremos por WhatsApp para
          confirmar la ventana de entrega.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <a href={waLink(`Hola, mi número de orden es ${orden}.`)} target="_blank" rel="noreferrer">
              Dar seguimiento por WhatsApp
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link to="/catalogo">Seguir comprando</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
        <h1 className="text-4xl font-bold uppercase">Tu carrito está vacío</h1>
        <p className="mt-3 text-muted-foreground">Agrega productos del catálogo para continuar.</p>
        <Button asChild className="mt-6">
          <Link to="/catalogo">Ir al catálogo</Link>
        </Button>
      </div>
    );
  }

  const envio = entrega === "domicilio" ? 0 : 0;
  const envioFacturaEfectivo = entrega === "domicilio" ? envioFactura : "correo";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const g = (k: string) => String(fd.get(k) ?? "").trim();
    setProcesando(true);
    const folioLocal = Array.from(
      crypto.getRandomValues(new Uint8Array(8)),
      (byte) => "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[byte % 36],
    ).join("");
    const folioPedido = `AFP-${folioLocal}`;
    const facturacion = requiereFactura
      ? {
          rfc: g("rfc").toUpperCase(),
          razon_social: g("razon_social"),
          regimen: g("regimen"),
          cp_fiscal: g("cp_fiscal"),
          uso_cfdi: g("uso_cfdi"),
          email_factura: g("email_factura"),
          envio: envioFacturaEfectivo,
          capturado_en: new Date().toISOString(),
        }
      : null;
    const productos = items.map((i) => ({
      sku: i.product.sku,
      nombre: i.product.name,
      cantidad: i.qty,
      unidad: i.product.unit,
      precio: i.product.price,
      importe: i.product.price * i.qty,
    }));
    const { error } = await supabase.from("solicitudes").insert({
      nombre: g("nombre").slice(0, 150),
      telefono: g("tel").slice(0, 40),
      email: g("email").slice(0, 255),
      empresa: g("empresa") || null,
      tipo: "pedido",
      mensaje: `Pedido en línea · entrega: ${entrega} · pago: ${pago} · total ${formatMXN(total)}`,
      productos,
      estado: "nueva",
      facturacion,
      entrega:
        entrega === "domicilio"
          ? { tipo: "domicilio", calle: g("calle"), colonia: g("colonia"), cp: g("cp") }
          : { tipo: "sucursal" },
    });
    setProcesando(false);
    if (error) {
      toast.error("No pudimos registrar tu pedido", { description: "Intenta de nuevo o escríbenos por WhatsApp." });
      return;
    }
    void enviarCopiaCrm({
      folio: folioPedido,
      tipo: "pedido",
      nombre: g("nombre").slice(0, 150),
      empresa: g("empresa"),
      telefono: g("tel").slice(0, 40),
      email: g("email").slice(0, 255),
      mensaje: `Pedido en línea · entrega: ${entrega} · pago: ${pago} · total ${formatMXN(total)}`,
      productos: productos.map((p) => `${p.cantidad} x ${p.nombre} (${p.sku}) — ${formatMXN(p.importe)}`).join("\n"),
      total: formatMXN(total),
      entrega: entrega === "domicilio"
        ? `Domicilio: ${g("calle")}, ${g("colonia")}, ${g("cp")}`
        : "Recolección en sucursal",
      origen: "gcf.mx/checkout",
      sitio_web: g("sitio_web"),
    });
    setOrden(folioPedido);
    clear();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="eyebrow text-primary">Checkout seguro</p>
      <h1 className="mt-2 text-5xl font-bold uppercase">Finaliza tu pedido</h1>

      <form className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_.8fr]" onSubmit={onSubmit}>
        <div hidden aria-hidden="true">
          <input type="text" name="sitio_web" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>
        <div className="space-y-8">
          <section className="rounded-lg border bg-card p-6 shadow-card">
            <h2 className="text-2xl font-bold uppercase">Datos de contacto</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="nombre">Nombre completo</Label>
                <Input id="nombre" name="nombre" required placeholder="Juan Pérez" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="empresa">Empresa (opcional)</Label>
                <Input id="empresa" name="empresa" placeholder="Constructora S.A. de C.V." />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Correo electrónico</Label>
                <Input id="email" name="email" type="email" required placeholder="correo@empresa.com" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="tel">Teléfono / WhatsApp</Label>
                <Input id="tel" name="tel" type="tel" required placeholder="222 123 4567" />
              </div>
            </div>
          </section>

          <section className="rounded-lg border bg-card p-6 shadow-card">
            <h2 className="text-2xl font-bold uppercase">Entrega</h2>
            <RadioGroup value={entrega} onValueChange={setEntrega} className="mt-4 grid gap-3 sm:grid-cols-2">
              <Label
                htmlFor="domicilio"
                className="flex cursor-pointer items-start gap-3 rounded-md border p-4 has-[:checked]:border-primary"
              >
                <RadioGroupItem value="domicilio" id="domicilio" />
                <span>
                  <span className="flex items-center gap-2 font-semibold">
                    <Truck className="size-4 text-primary" /> A domicilio
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    Sin costo solo en la zona metropolitana de Puebla, 24–48 h.
                  </span>
                </span>
              </Label>
              <Label
                htmlFor="sucursal"
                className="flex cursor-pointer items-start gap-3 rounded-md border p-4 has-[:checked]:border-primary"
              >
                <RadioGroupItem value="sucursal" id="sucursal" />
                <span>
                  <span className="flex items-center gap-2 font-semibold">
                    <Store className="size-4 text-primary" /> Recoger en sucursal
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {DIRECCION_RECOLECCION}. Listo en 2 h hábiles.
                  </span>
                </span>
              </Label>
            </RadioGroup>

            {entrega === "domicilio" && (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="calle">Calle y número</Label>
                  <Input id="calle" name="calle" required placeholder="Av. Juárez 123" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="colonia">Colonia</Label>
                  <Input id="colonia" name="colonia" required placeholder="Centro" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="cp">Código postal</Label>
                  <Input id="cp" name="cp" required inputMode="numeric" placeholder="72410" />
                </div>
              </div>
            )}
          </section>

          <BillingSection
            requiere={requiereFactura}
            setRequiere={setRequiereFactura}
            envio={envioFacturaEfectivo}
            setEnvio={setEnvioFactura}
            entregaDomicilio={entrega === "domicilio"}
          />

          <section className="rounded-lg border bg-card p-6 shadow-card">
            <h2 className="text-2xl font-bold uppercase">Pago</h2>
            <p className="mt-4 rounded-md bg-muted p-4 text-sm text-muted-foreground">
              El pago seguro en línea es únicamente por transferencia SPEI. Al confirmar te enviaremos
              los datos bancarios y tu pedido se aparta por 24 horas. En tienda física aceptamos
              tarjeta de crédito y débito, con 6 meses sin intereses con bancos participantes.
              No se acepta pago con tarjeta en línea.
            </p>
          </section>
        </div>

        <aside className="h-fit rounded-lg border bg-card p-6 shadow-card lg:sticky lg:top-28">
          <h2 className="text-2xl font-bold uppercase">Resumen</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {items.map(({ product, qty }) => (
              <li key={product.id} className="flex justify-between gap-3">
                <span>
                  {qty} × {product.name}
                </span>
                <span className="whitespace-nowrap font-medium">
                  {formatMXN(product.price * qty)}
                </span>
              </li>
            ))}
          </ul>
          <Separator className="my-4" />
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatMXN(subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>IVA 16%</span>
              <span>{formatMXN(iva)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Envío (solo zona metropolitana de Puebla)</span>
              <span>{envio === 0 ? "Sin costo" : formatMXN(envio)}</span>
            </div>
          </div>
          <Separator className="my-4" />
          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>{formatMXN(total)}</span>
          </div>
          <Button type="submit" size="lg" className="mt-6 w-full" disabled={procesando}>
            {procesando ? "Enviando pedido…" : `Enviar pedido · ${formatMXN(total)}`}
          </Button>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            ¿Prefieres asesoría? Escríbenos por WhatsApp y completamos tu pedido contigo.
          </p>
          <p className="mt-2 text-center text-xs leading-5 text-muted-foreground">
            Al continuar aceptas nuestro{" "}
            <Link to="/privacidad" className="font-medium text-primary underline underline-offset-2">
              aviso de privacidad
            </Link>
            .
          </p>
        </aside>
      </form>
    </div>
  );
}
