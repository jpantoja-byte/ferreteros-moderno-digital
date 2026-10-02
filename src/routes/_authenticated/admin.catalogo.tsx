import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import * as XLSX from "xlsx";
import { Download, FileSpreadsheet, Loader2, ListOrdered } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { EXCEL_COLUMNS, formatMXN } from "@/lib/catalog";

export const Route = createFileRoute("/_authenticated/admin/catalogo")({
  head: () => ({
    meta: [
      { title: "Importar catálogo desde Excel | Panel interno" },
      {
        name: "description",
        content: "Sube el archivo de Excel con SKU, precios y existencias para actualizar el catálogo en línea.",
      },
      { property: "og:title", content: "Importar catálogo desde Excel | Panel interno" },
      { property: "og:description", content: "Administración interna del catálogo en línea." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminCatalogo,
});

type Fila = {
  sku: string;
  nombre: string;
  marca: string;
  categoria: string;
  precio: number;
  unidad: string;
  existencia: number;
  descripcion: string;
  destacado: boolean;
  activo: boolean;
};

function texto(v: unknown, def = "") {
  return v === undefined || v === null ? def : String(v).trim();
}
function numero(v: unknown) {
  const n = Number(String(v ?? "").replace(/[^0-9.-]/g, ""));
  return Number.isFinite(n) ? n : 0;
}
function boleano(v: unknown) {
  const s = texto(v).toLowerCase();
  return ["1", "si", "sí", "true", "x", "verdadero"].includes(s);
}

function normalizar(raw: Record<string, unknown>[]): Fila[] {
  const filas: Fila[] = [];
  for (const r of raw) {
    const lower: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(r)) lower[k.trim().toLowerCase()] = v;
    const sku = texto(lower["sku"]).toUpperCase();
    const nombre = texto(lower["nombre"]);
    if (!sku || !nombre) continue;
    filas.push({
      sku,
      nombre,
      marca: texto(lower["marca"], "Genérico"),
      categoria: texto(lower["categoria"], "ferreteria").toLowerCase(),
      precio: numero(lower["precio"]),
      unidad: texto(lower["unidad"], "pieza"),
      existencia: Math.round(numero(lower["existencia"])),
      descripcion: texto(lower["descripcion"]),
      destacado: boleano(lower["destacado"]),
      activo: true,
    });
  }
  return filas;
}

function AdminCatalogo() {
  const [filas, setFilas] = useState<Fila[]>([]);
  const [archivo, setArchivo] = useState<string>("");
  const [guardando, setGuardando] = useState(false);

  function descargarPlantilla() {
    const ejemplo = [
      {
        sku: "TUB-PVC-04",
        nombre: 'Tubo sanitario PVC 4" x 6 m',
        marca: "Amanco",
        categoria: "tuberia",
        precio: 389,
        unidad: "tramo",
        existencia: 120,
        descripcion: "Tubo sanitario serie 25 con campana integrada.",
        destacado: "si",
      },
    ];
    const ws = XLSX.utils.json_to_sheet(ejemplo, { header: [...EXCEL_COLUMNS] });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "catalogo");
    XLSX.writeFile(wb, "plantilla-catalogo-gcf.xlsx");
  }

  async function onArchivo(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setArchivo(file.name);
    try {
      const buf = await file.arrayBuffer();
      const wb = XLSX.read(buf, { type: "array" });
      const hoja = wb.Sheets[wb.SheetNames[0]!];
      const raw = XLSX.utils.sheet_to_json<Record<string, unknown>>(hoja!, { defval: "" });
      const parsed = normalizar(raw);
      setFilas(parsed);
      if (parsed.length === 0) {
        toast.error("No se encontraron filas válidas", {
          description: "Revisa que existan las columnas sku y nombre.",
        });
      } else {
        toast.success(`${parsed.length} productos listos para importar`);
      }
    } catch {
      toast.error("No pudimos leer el archivo", { description: "Debe ser .xlsx, .xls o .csv" });
    }
  }

  async function importar() {
    if (filas.length === 0) return;
    setGuardando(true);
    let ok = 0;
    for (let i = 0; i < filas.length; i += 200) {
      const lote = filas.slice(i, i + 200);
      const { error } = await supabase
        .from("catalogo_productos")
        .upsert(lote, { onConflict: "sku" });
      if (error) {
        setGuardando(false);
        toast.error("No se pudo guardar el catálogo", { description: error.message });
        return;
      }
      ok += lote.length;
    }
    setGuardando(false);
    toast.success(`Catálogo actualizado (${ok} productos)`);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-primary">Panel interno</p>
          <h1 className="mt-2 text-4xl font-bold uppercase">Importar catálogo</h1>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Sube tu archivo de Excel con los precios y existencias. Los productos se identifican por
            SKU: los existentes se actualizan y los nuevos se agregan.
          </p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link to="/admin/pedidos">
            <ListOrdered className="size-4" /> Ver solicitudes
          </Link>
        </Button>
      </div>

      <div className="mt-8 grid gap-4 rounded-lg border bg-card p-6 shadow-card">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="secondary" onClick={descargarPlantilla}>
            <Download className="size-4" /> Descargar plantilla
          </Button>
          <p className="text-sm text-muted-foreground">
            Columnas: {EXCEL_COLUMNS.join(", ")}
          </p>
        </div>

        <div className="space-y-2">
          <Input type="file" accept=".xlsx,.xls,.csv" onChange={onArchivo} />
          {archivo && (
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <FileSpreadsheet className="size-4 text-primary" /> {archivo} · {filas.length} filas
              válidas
            </p>
          )}
        </div>

        <div>
          <Button onClick={importar} disabled={guardando || filas.length === 0}>
            {guardando ? <Loader2 className="size-4 animate-spin" /> : null}
            Importar {filas.length > 0 ? `${filas.length} productos` : ""}
          </Button>
        </div>
      </div>

      {filas.length > 0 && (
        <div className="mt-8 overflow-x-auto rounded-lg border bg-card shadow-card">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left uppercase">
              <tr>
                <th className="p-3">SKU</th>
                <th className="p-3">Nombre</th>
                <th className="p-3">Categoría</th>
                <th className="p-3 text-right">Precio</th>
                <th className="p-3 text-right">Existencia</th>
              </tr>
            </thead>
            <tbody>
              {filas.slice(0, 50).map((f) => (
                <tr key={f.sku} className="border-t">
                  <td className="p-3 font-mono text-xs">{f.sku}</td>
                  <td className="p-3">{f.nombre}</td>
                  <td className="p-3">{f.categoria}</td>
                  <td className="p-3 text-right">{formatMXN(f.precio)}</td>
                  <td className="p-3 text-right">{f.existencia}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filas.length > 50 && (
            <p className="p-3 text-xs text-muted-foreground">
              Mostrando las primeras 50 de {filas.length} filas.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
