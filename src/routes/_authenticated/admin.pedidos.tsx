import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, LogOut, RefreshCw, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { formatMXN } from "@/lib/catalog";

export const Route = createFileRoute("/_authenticated/admin/pedidos")({
  head: () => ({
    meta: [
      { title: "Solicitudes de pedido | Panel interno" },
      { name: "description", content: "Panel interno de solicitudes de pedido y cotización." },
      { property: "og:title", content: "Solicitudes de pedido | Panel interno" },
      { property: "og:description", content: "Administración interna de pedidos y cotizaciones." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPedidos,
});

const ESTADOS = ["nueva", "en_proceso", "cotizada", "cerrada", "cancelada"] as const;

type ProductoLinea = {
  sku?: string;
  nombre?: string;
  cantidad?: number;
  unidad?: string;
  precio?: number;
  importe?: number;
};

type Factura = { rfc?: string; razon_social?: string; regimen?: string; cp_fiscal?: string; uso_cfdi?: string; email_factura?: string; envio?: string; capturado_en?: string };
type Entrega = { tipo?: string; calle?: string; colonia?: string; cp?: string };

function AdminPedidos() {
  const qc = useQueryClient();
  const [filtro, setFiltro] = useState<string>("todas");

  const { data, isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ["solicitudes"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("solicitudes")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const update = useMutation({
    mutationFn: async (vars: { id: string; estado?: string; notas?: string; factura_estado?: string }) => {
      const patch: { estado?: string; notas?: string; factura_estado?: string } = {};
      if (vars.factura_estado !== undefined) patch.factura_estado = vars.factura_estado;
      if (vars.estado !== undefined) patch.estado = vars.estado;
      if (vars.notas !== undefined) patch.notas = vars.notas;
      const { error } = await supabase.from("solicitudes").update(patch).eq("id", vars.id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Solicitud actualizada");
      qc.invalidateQueries({ queryKey: ["solicitudes"] });
    },
    onError: (e: Error) => toast.error("No se pudo actualizar", { description: e.message }),
  });

  const lista = useMemo(
    () => (data ?? []).filter((s) => filtro === "todas" || s.estado === filtro),
    [data, filtro],
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-primary">Panel interno</p>
          <h1 className="mt-2 text-4xl font-bold uppercase">Solicitudes</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            <RefreshCw className={`size-4 ${isFetching ? "animate-spin" : ""}`} /> Actualizar
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link to="/admin/catalogo">
              <Upload className="size-4" /> Importar catálogo
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link to="/admin/usuarios">Usuarios</Link>
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={async () => {
              await supabase.auth.signOut();
              window.location.href = "/";
            }}
          >
            <LogOut className="size-4" /> Salir
          </Button>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {["todas", ...ESTADOS].map((e) => (
          <Button
            key={e}
            size="sm"
            variant={filtro === e ? "default" : "secondary"}
            onClick={() => setFiltro(e)}
          >
            {e.replace("_", " ")}
          </Button>
        ))}
      </div>

      {isLoading && (
        <p className="mt-10 flex items-center gap-2 text-muted-foreground">
          <Loader2 className="size-4 animate-spin" /> Cargando solicitudes…
        </p>
      )}
      {isError && (
        <p className="mt-10 text-sm text-destructive">
          No tienes permisos de administrador para ver las solicitudes.
        </p>
      )}

      <div className="mt-8 space-y-4">
        {lista.map((s) => {
          const productos = (Array.isArray(s.productos) ? s.productos : []) as ProductoLinea[];
          const totalLista = productos.reduce((t, p) => t + (Number(p.importe) || 0), 0);
          return (
            <article key={s.id} className="rounded-lg border bg-card p-5 shadow-card">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-muted-foreground">
                    Folio {s.id.slice(0, 8).toUpperCase()} ·{" "}
                    {new Date(s.created_at).toLocaleString("es-MX")}
                  </p>
                  <h2 className="text-lg font-semibold">
                    {s.nombre}
                    {s.empresa ? ` · ${s.empresa}` : ""}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    <a className="underline" href={`tel:${s.telefono}`}>
                      {s.telefono}
                    </a>{" "}
                    ·{" "}
                    <a className="underline" href={`mailto:${s.email}`}>
                      {s.email}
                    </a>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="uppercase">
                    {s.tipo}
                  </Badge>
                  <Select
                    value={s.estado}
                    onValueChange={(estado) => update.mutate({ id: s.id, estado })}
                  >
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ESTADOS.map((e) => (
                        <SelectItem key={e} value={e}>
                          {e.replace("_", " ")}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <p className="mt-3 whitespace-pre-wrap text-sm">{s.mensaje}</p>

              {productos.length > 0 && (
                <div className="mt-3 rounded-md border bg-muted/40 p-3 text-sm">
                  <p className="font-semibold uppercase">Lista de material</p>
                  <ul className="mt-1 space-y-0.5 text-muted-foreground">
                    {productos.map((p, i) => (
                      <li key={`${p.sku ?? i}`}>
                        {p.cantidad} × {p.nombre} ({p.sku}) — {formatMXN(Number(p.importe) || 0)}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-1 font-semibold">Total aprox: {formatMXN(totalLista)}</p>
                </div>
              )}

              {(() => {
                const f = s.facturacion as unknown as Factura | null;
                const en = s.entrega as unknown as Entrega | null;
                return (
                  <>
                    {en && (
                      <p className="mt-3 text-sm text-muted-foreground">
                        <strong>Entrega:</strong>{" "}
                        {en.tipo === "domicilio" ? `A domicilio · ${en.calle}, ${en.colonia}, C.P. ${en.cp}` : "Recoger en sucursal"}
                      </p>
                    )}
                    {f && (
                      <div className="mt-3 rounded-md border border-primary/40 bg-primary/5 p-3 text-sm">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-semibold uppercase">
                            Factura solicitada · {f.envio === "fisica" ? "IMPRESA con el pedido + correo" : "Solo por correo"}
                          </p>
                          <Select value={s.factura_estado} onValueChange={(v) => update.mutate({ id: s.id, factura_estado: v })}>
                            <SelectTrigger className="h-8 w-40"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              {["pendiente", "emitida", "enviada"].map((v) => (
                                <SelectItem key={v} value={v}>{v}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <dl className="mt-2 grid gap-x-4 gap-y-1 sm:grid-cols-2">
                          <div><dt className="inline font-medium">RFC: </dt><dd className="inline">{f.rfc}</dd></div>
                          <div><dt className="inline font-medium">C.P. fiscal: </dt><dd className="inline">{f.cp_fiscal}</dd></div>
                          <div className="sm:col-span-2"><dt className="inline font-medium">Razón social: </dt><dd className="inline">{f.razon_social}</dd></div>
                          <div><dt className="inline font-medium">Régimen: </dt><dd className="inline">{f.regimen}</dd></div>
                          <div><dt className="inline font-medium">Uso CFDI: </dt><dd className="inline">{f.uso_cfdi}</dd></div>
                          <div className="sm:col-span-2"><dt className="inline font-medium">Correo: </dt><dd className="inline">{f.email_factura}</dd></div>
                        </dl>
                        <p className="mt-2 text-xs text-muted-foreground">
                          Datos capturados por el cliente el {new Date(f.capturado_en ?? s.created_at).toLocaleString("es-MX")} · registro sin modificaciones (evidencia).
                        </p>
                      </div>
                    )}
                  </>
                );
              })()}

              <div className="mt-3">
                <Textarea
                  defaultValue={s.notas ?? ""}
                  rows={2}
                  placeholder="Notas internas"
                  onBlur={(e) => {
                    if (e.target.value !== (s.notas ?? "")) {
                      update.mutate({ id: s.id, notas: e.target.value });
                    }
                  }}
                />
              </div>
            </article>
          );
        })}
        {!isLoading && !isError && lista.length === 0 && (
          <p className="text-muted-foreground">Sin solicitudes en este estado.</p>
        )}
      </div>
    </div>
  );
}
