import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { formatMXN, waLink } from "@/lib/catalog";
import { useCart } from "@/lib/cart";

export function CartSheet() {
  const { open, setOpen, items, subtotal, iva, total, setQty, remove, clear } = useCart();

  const waMessage =
    "Hola, quiero cotizar este pedido:\n" +
    items.map((i) => `• ${i.qty} x ${i.product.name} (${i.product.sku})`).join("\n") +
    `\nTotal aprox: ${formatMXN(total)}`;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col gap-0 sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="text-2xl">Tu pedido</SheetTitle>
          <SheetDescription>
            Precios con IVA incluido. Envío sin costo solo en la zona metropolitana de Puebla.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
              <ShoppingCart className="size-10 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Aún no agregas productos.</p>
              <Button asChild variant="outline" onClick={() => setOpen(false)}>
                <Link to="/catalogo">Ver catálogo</Link>
              </Button>
            </div>
          ) : (
            <ul className="divide-y">
              {items.map(({ product, qty }) => (
                <li key={product.id} className="flex gap-3 py-4">
                  <div className="flex-1">
                    <p className="text-sm font-semibold leading-tight">{product.name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {product.brand} · SKU {product.sku}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex items-center rounded-md border">
                        <button
                          aria-label="Quitar uno"
                          className="px-2 py-1 text-muted-foreground hover:text-foreground"
                          onClick={() => setQty(product.id, qty - 1)}
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="min-w-8 text-center text-sm font-medium">{qty}</span>
                        <button
                          aria-label="Agregar uno"
                          className="px-2 py-1 text-muted-foreground hover:text-foreground"
                          onClick={() => setQty(product.id, qty + 1)}
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                      <button
                        aria-label="Eliminar producto"
                        className="text-muted-foreground hover:text-destructive"
                        onClick={() => remove(product.id)}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm font-semibold">{formatMXN(product.price * qty)}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <SheetFooter className="gap-3 border-t">
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>{formatMXN(subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>IVA 16%</span>
                <span>{formatMXN(iva)}</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between text-base font-semibold">
                <span>Total</span>
                <span>{formatMXN(total)}</span>
              </div>
            </div>
            <Button asChild size="lg" onClick={() => setOpen(false)}>
              <Link to="/checkout">Continuar pedido · pago SPEI</Link>
            </Button>
            <Button asChild variant="outline" onClick={() => setOpen(false)}>
              <a href={waLink(waMessage)} target="_blank" rel="noreferrer">
                Cotizar por WhatsApp
              </a>
            </Button>
            <button
              className="text-xs text-muted-foreground underline underline-offset-4"
              onClick={clear}
            >
              Vaciar carrito
            </button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
