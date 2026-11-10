import { ImageOff, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatMXN, waLink, type Product } from "@/lib/catalog";
import { useCart } from "@/lib/cart";

export function ProductCard({ product }: { product: Product }) {
  const { add, setOpen } = useCart();

  return (
    <article className="group flex flex-col rounded-lg border bg-card p-5 shadow-card transition-shadow hover:shadow-lift">
      <div className="mb-4 -mx-1 overflow-hidden rounded-md border bg-product-surface">
        {product.image ? <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={640}
          height={480}
          className="aspect-[4/3] w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
        /> : (
          <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 text-muted-foreground">
            <ImageOff className="size-8" aria-hidden="true" />
            <span className="text-xs">Fotografía pendiente</span>
          </div>
        )}
      </div>

      <div className="flex items-start justify-between gap-2">
        <Badge variant="secondary" className="uppercase tracking-wide">
          {product.brand}
        </Badge>
        {product.stock > 0 ? (
          <span className="text-xs font-medium text-success">En existencia</span>
        ) : (
          <span className="text-xs text-muted-foreground">Sobre pedido</span>
        )}
      </div>

      <h3 className="mt-3 text-lg font-semibold leading-tight">{product.name}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>

      <div className="mt-4 flex items-end justify-between">
        <div>
          <p className="font-display text-2xl font-bold">{formatMXN(product.price)}</p>
          <p className="text-xs text-muted-foreground">
            por {product.unit} · IVA incluido
          </p>
        </div>
        <span className="text-xs text-muted-foreground">SKU {product.sku}</span>
      </div>

      <div className="mt-4 flex gap-2">
        <Button
          className="flex-1"
          onClick={() => {
            add(product.id);
            setOpen(true);
            toast.success("Agregado al pedido", { description: product.name });
          }}
        >
          <Plus className="size-4" /> Agregar
        </Button>
        <Button asChild variant="outline" size="icon" aria-label="Consultar por WhatsApp">
          <a
            href={waLink(`Hola, quiero información de: ${product.name} (SKU ${product.sku})`)}
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.6 14.2c-.2.7-1.2 1.3-1.9 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.8-.6-3.1-1.3-5.1-4.4-5.3-4.6-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.5.2.6.8 2 .9 2.1.1.1.1.3 0 .5l-.4.5-.3.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1.9 2 1.2 2.3 1.4.3.1.4.1.6-.1l.9-1c.2-.2.4-.2.6-.1l1.9.9c.3.1.5.2.6.3.1.2.1.7-.1 1.3Z" />
            </svg>
          </a>
        </Button>
      </div>
    </article>
  );
}
