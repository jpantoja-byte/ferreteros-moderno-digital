import { queryOptions, useQuery } from "@tanstack/react-query";
import { listCatalogo } from "@/lib/catalogo.functions";
import { mergeCatalog, PRODUCTS, type Product } from "@/lib/catalog";

export const catalogoQueryOptions = queryOptions({
  queryKey: ["catalogo"],
  queryFn: () => listCatalogo(),
  staleTime: 5 * 60 * 1000,
});

/** Catálogo activo: precios del Excel importado, o el de referencia. */
export function useCatalog(): { products: Product[]; fromExcel: boolean } {
  const { data } = useQuery(catalogoQueryOptions);
  const fromExcel = Boolean(data && data.length > 0);
  return { products: fromExcel ? mergeCatalog(data) : PRODUCTS, fromExcel };
}
