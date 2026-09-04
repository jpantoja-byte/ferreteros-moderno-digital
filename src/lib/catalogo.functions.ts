import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { CatalogoRow } from "@/lib/catalog";

/** Lectura pública del catálogo importado desde Excel (política TO anon). */
export const listCatalogo = createServerFn({ method: "GET" }).handler(async (): Promise<CatalogoRow[]> => {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) return [];

  const supabase = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) {
          h.delete("Authorization");
        }
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });

  const { data, error } = await supabase
    .from("catalogo_productos")
    .select("sku, nombre, marca, categoria, precio, unidad, existencia, descripcion, imagen_key, destacado")
    .eq("activo", true)
    .order("nombre", { ascending: true });

  if (error) {
    console.error("listCatalogo", error.message);
    return [];
  }

  return (data ?? []).map((r) => ({
    sku: r.sku,
    nombre: r.nombre,
    marca: r.marca,
    categoria: r.categoria,
    precio: Number(r.precio),
    unidad: r.unidad,
    existencia: r.existencia,
    descripcion: r.descripcion,
    imagen_key: r.imagen_key,
    destacado: r.destacado,
  }));
});
