import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/site/ProductCard";
import { CATEGORIES } from "@/lib/catalog";
import { useCatalog } from "@/lib/use-catalog";

type CatalogSearch = { cat?: string | undefined; q?: string | undefined };

export const Route = createFileRoute("/catalogo")({
  validateSearch: (search: Record<string, unknown>): CatalogSearch => ({
    cat: typeof search["cat"] === "string" ? (search["cat"] as string) : undefined,
    q: typeof search["q"] === "string" ? (search["q"] as string) : undefined,
  }),

  head: () => ({
    meta: [
      { title: "Catálogo en línea | Artículos Ferreteros de Puebla" },
      {
        name: "description",
        content:
          "Compra tubería, conexiones, bombas, calentadores, tinacos y herramienta con precios actualizados y pago en línea por transferencia SPEI. Entrega sin costo solo en la zona metropolitana de Puebla.",
      },
      { property: "og:title", content: "Catálogo en línea | Artículos Ferreteros de Puebla" },
      {
        property: "og:description",
        content: "Más de 18 productos de plomería, gas y ferretería con pedidos en línea y pago seguro por transferencia SPEI.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://gcf.mx/catalogo/" }],
  }),
  component: Catalogo,
});

const ORDERS = [
  { value: "relevancia", label: "Relevancia" },
  { value: "precio-asc", label: "Menor precio" },
  { value: "precio-desc", label: "Mayor precio" },
] as const;

function Catalogo() {
  const { cat, q } = Route.useSearch();
  const navigate = useNavigate({ from: "/catalogo" });
  const { products, fromExcel } = useCatalog();
  const [order, setOrder] = useState<(typeof ORDERS)[number]["value"]>("relevancia");

  const results = useMemo(() => {
    const term = (q ?? "").trim().toLowerCase();
    let list = products.filter((p) => {
      const matchCat = !cat || p.category === cat;
      const matchTerm =
        !term ||
        `${p.name} ${p.brand} ${p.sku} ${p.description}`.toLowerCase().includes(term);
      return matchCat && matchTerm;
    });
    if (order === "precio-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (order === "precio-desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [cat, q, order, products]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="eyebrow text-primary">Tienda en línea</p>
      <h1 className="mt-2 text-5xl font-bold uppercase">Catálogo</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Precios con IVA incluido y existencias de nuestra matriz en Puebla. Agrega al carrito y paga
        en línea por transferencia SPEI al confirmar tu pedido, o envía tu lista por WhatsApp. En tienda
        física aceptamos tarjeta de crédito y débito, con 6 meses sin intereses con bancos participantes.
        El envío sin costo aplica solo en la zona metropolitana de Puebla.
      </p>

      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="relative w-full lg:max-w-sm">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Buscar producto, marca o SKU"
            value={q ?? ""}
            onChange={(e) =>
              navigate({ search: (prev) => ({ ...prev, q: e.target.value || undefined }) })
            }
          />
        </div>
        <div className="flex flex-wrap gap-2 lg:ml-auto">
          {ORDERS.map((o) => (
            <Button
              key={o.value}
              size="sm"
              variant={order === o.value ? "default" : "outline"}
              onClick={() => setOrder(o.value)}
            >
              {o.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <Button
          size="sm"
          variant={!cat ? "default" : "secondary"}
          onClick={() => navigate({ search: (prev) => ({ ...prev, cat: undefined }) })}
        >
          Todos
        </Button>
        {CATEGORIES.map((c) => (
          <Button
            key={c.slug}
            size="sm"
            variant={cat === c.slug ? "default" : "secondary"}
            onClick={() => navigate({ search: (prev) => ({ ...prev, cat: c.slug }) })}
          >
            {c.name}
          </Button>
        ))}
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        {fromExcel ? "Precios y existencias sincronizados desde nuestra lista de Excel. " : ""}
        {results.length} producto{results.length === 1 ? "" : "s"}
      </p>

      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {results.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {results.length === 0 && (
        <p className="mt-12 text-center text-muted-foreground">
          No encontramos coincidencias. Escríbenos por WhatsApp y lo conseguimos por ti.
        </p>
      )}
    </div>
  );
}
