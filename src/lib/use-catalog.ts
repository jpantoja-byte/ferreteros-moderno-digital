import { queryOptions, useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { mergeCatalog, PRODUCTS, type CatalogoRow, type Product } from "@/lib/catalog";

/** Lectura pública del catálogo importado desde Excel, directo desde el navegador. */
async function listCatalogo(): Promise<CatalogoRow[]> {
  const { data, error } = await supabase
    .from("catalogo_productos")
    .select("sku, nombre, marca, categoria, precio, unidad, existencia, descripcion, imagen_key, destacado")
    .eq("activo", true)
    .order("nombre", { ascending: true });
  if (error) {
    console.error("listCatalogo", error.message);
    return [];
  }
  return (data ?? []).map((r) => ({ ...r, precio: Number(r.precio) }));
}

export const catalogoQueryOptions = queryOptions({
  queryKey: ["catalogo"],
  queryFn: listCatalogo,
  staleTime: 5 * 60 * 1000,
  // Solo en el navegador: el sitio se publica como archivos estáticos.
  enabled: typeof window !== "undefined",
});

/** Catálogo activo: precios del Excel importado, o el de referencia. */
export function useCatalog(): { products: Product[]; fromExcel: boolean } {
  const { data } = useQuery(catalogoQueryOptions);
  const fromExcel = Boolean(data && data.length > 0);
  return { products: fromExcel ? mergeCatalog(data) : PRODUCTS, fromExcel };
}
