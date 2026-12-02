import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Download, KeyRound, Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";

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
  const { data, isLoading, error } = useQuery({
    queryKey: ["usuarios"],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("listar_usuarios_admin");
      if (error) throw new Error(error.message);
      return (data ?? []).map((u) => ({
        id: u.id,
        email: u.email ?? "",
        creado: u.creado,
        ultimoAcceso: u.ultimo_acceso,
        admin: u.admin,
      }));
    },
  });

  async function enviarRestablecer(email: string) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) toast.error("No se pudo enviar", { description: error.message });
    else toast.success(`Correo enviado a ${email}`);
  }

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
        <div className="space-y-2 rounded-lg border bg-card p-6 text-sm text-muted-foreground">
          <h2 className="text-lg font-bold text-foreground">Altas y bajas de cuentas</h2>
          <p>
            Por seguridad, en este sitio no se crean ni eliminan cuentas. Para que alguien recupere su
            acceso, usa "Enviar correo" junto a su cuenta: le llegará un enlace para poner una
            contraseña nueva.
          </p>
        </div>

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
              <Button size="sm" variant="outline" onClick={() => enviarRestablecer(u.email)}>
                <Mail className="size-4" /> Enviar correo
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
