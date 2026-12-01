import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Nueva contraseña | Artículos Ferreteros de Puebla" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPassword,
});

function ResetPassword() {
  const navigate = useNavigate();
  const [cargando, setCargando] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const password = String(fd.get("password") ?? "");
    const confirmar = String(fd.get("confirmar") ?? "");
    if (password.length < 8) return void toast.error("Mínimo 8 caracteres");
    if (password !== confirmar) return void toast.error("Las contraseñas no coinciden");
    setCargando(true);
    const { error } = await supabase.auth.updateUser({ password });
    setCargando(false);
    if (error) {
      toast.error("No se pudo guardar", {
        description: "El enlace pudo haber vencido. Solicita uno nuevo desde Acceso interno.",
      });
      return;
    }
    toast.success("Contraseña actualizada");
    navigate({ to: "/admin/pedidos" });
  }

  return (
    <div className="mx-auto max-w-md px-4 py-20">
      <div className="rounded-lg border bg-card p-6 shadow-card">
        <h1 className="text-2xl font-bold uppercase">Nueva contraseña</h1>
        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          <div className="space-y-1.5">
            <Label htmlFor="password">Nueva contraseña (mín. 8)</Label>
            <Input id="password" name="password" type="password" required minLength={8} autoComplete="new-password" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="confirmar">Confirmar contraseña</Label>
            <Input id="confirmar" name="confirmar" type="password" required minLength={8} autoComplete="new-password" />
          </div>
          <Button type="submit" className="w-full" disabled={cargando}>Guardar</Button>
        </form>
      </div>
    </div>
  );
}
