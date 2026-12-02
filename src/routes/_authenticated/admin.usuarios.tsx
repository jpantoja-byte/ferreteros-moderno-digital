import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Download, KeyRound, Loader2, Trash2, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import {
  cambiarPasswordUsuario,
  crearUsuario,
  eliminarUsuario,
  listarUsuarios,
} from "@/lib/usuarios.functions";

export const Route = createFileRoute("/_authenticated/admin/usuarios")({
  head: () => ({
    meta: [
      { title: "Usuarios | Panel interno" },
      { name: "description", content: "Alta y administración de usuarios del panel interno." },
      { property: "og:title", content: "Usuarios | Panel interno" },
      { property: "og:description", content: "Administración de cuentas del personal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminUsuarios,
});

function AdminUsuarios() {
  const qc = useQueryClient();
  const listar = useServerFn(listarUsuarios);
  const crear = useServerFn(crearUsuario);
  const cambiar = useServerFn(cambiarPasswordUsuario);
  const eliminar = useServerFn(eliminarUsuario);
  const [esAdmin, setEsAdmin] = useState(false);

  const { data, isLoading, error } = useQuery({
    queryKey: ["usuarios"],
    queryFn: () => listar(),
  });

  const alta = useMutation({
    mutationFn: (v: { email: string; password: string; admin: boolean }) => crear({ data: v }),
    onSuccess: () => {
      toast.success("Usuario creado");
      qc.invalidateQueries({ queryKey: ["usuarios"] });
    },
    onError: (e: Error) => toast.error("No se pudo crear", { description: e.message }),
  });

  async function miPassword(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const password = String(new FormData(form).get("nueva") ?? "");
    if (password.length < 8) {
      toast.error("Mínimo 8 caracteres");
      return;
    }
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      toast.error("No se pudo cambiar", { description: error.message });
      return;
    }
    toast.success("Tu contraseña se actualizó");
    form.reset();
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Panel interno</p>
          <h1 className="mt-2 text-4xl font-bold uppercase">Usuarios</h1>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link to="/admin/pedidos">Volver a solicitudes</Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <form
          className="space-y-4 rounded-lg border bg-card p-6"
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const fd = new FormData(form);
            alta.mutate(
              {
                email: String(fd.get("email") ?? "").trim(),
                password: String(fd.get("password") ?? ""),
                admin: esAdmin,
              },
              { onSuccess: () => form.reset() },
            );
          }}
        >
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <UserPlus className="size-5 text-primary" /> Dar de alta usuario
          </h2>
          <div className="space-y-1.5">
            <Label htmlFor="email">Correo</Label>
            <Input id="email" name="email" type="email" required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Contraseña inicial (mín. 8)</Label>
            <Input id="password" name="password" type="text" required minLength={8} />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={esAdmin} onChange={(e) => setEsAdmin(e.target.checked)} />
            Dar permisos de administrador
          </label>
          <Button type="submit" disabled={alta.isPending}>
            {alta.isPending && <Loader2 className="size-4 animate-spin" />} Crear usuario
          </Button>
        </form>

        <form className="space-y-4 rounded-lg border bg-card p-6" onSubmit={miPassword}>
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <KeyRound className="size-5 text-primary" /> Cambiar mi contraseña
          </h2>
          <div className="space-y-1.5">
            <Label htmlFor="nueva">Nueva contraseña</Label>
            <Input id="nueva" name="nueva" type="password" required minLength={8} autoComplete="new-password" />
          </div>
          <Button type="submit">Guardar</Button>
        </form>
      </div>

      <div className="rounded-lg border bg-card">
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="text-lg font-bold">Cuentas registradas</h2>
          <Button
            size="sm"
            variant="outline"
            disabled={!data?.length}
            onClick={async () => {
              const XLSX = await import("xlsx");
              const filas = (data ?? []).map((u) => ({
                Correo: u.email,
                Rol: u.admin ? "Administrador" : "Usuario",
                Creado: new Date(u.creado).toLocaleString("es-MX"),
                "Último acceso": u.ultimoAcceso
                  ? new Date(u.ultimoAcceso).toLocaleString("es-MX")
                  : "nunca",
              }));
              const wb = XLSX.utils.book_new();
              XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(filas), "Usuarios");
              XLSX.writeFile(wb, "usuarios-panel-interno.xlsx");
            }}
          >
            <Download className="size-4" /> Descargar Excel
          </Button>
        </div>
        {isLoading && <p className="p-4 text-sm text-muted-foreground">Cargando…</p>}
        {error && <p className="p-4 text-sm text-destructive">{(error as Error).message}</p>}
        <ul className="divide-y">
          {(data ?? []).map((u) => (
            <li key={u.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="font-medium">
                  {u.email} {u.admin && <Badge className="ml-2">Admin</Badge>}
                </p>
                <p className="text-xs text-muted-foreground">
                  Último acceso:{" "}
                  {u.ultimoAcceso ? new Date(u.ultimoAcceso).toLocaleString("es-MX") : "nunca"}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={async () => {
                    const p = window.prompt(`Nueva contraseña para ${u.email} (mín. 8)`);
                    if (!p) return;
                    try {
                      await cambiar({ data: { id: u.id, password: p } });
                      toast.success("Contraseña actualizada");
                    } catch (e) {
                      toast.error("No se pudo cambiar", { description: (e as Error).message });
                    }
                  }}
                >
                  <KeyRound className="size-4" /> Contraseña
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={async () => {
                    if (!window.confirm(`¿Eliminar la cuenta ${u.email}?`)) return;
                    try {
                      await eliminar({ data: { id: u.id } });
                      toast.success("Usuario eliminado");
                      qc.invalidateQueries({ queryKey: ["usuarios"] });
                    } catch (e) {
                      toast.error("No se pudo eliminar", { description: (e as Error).message });
                    }
                  }}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
