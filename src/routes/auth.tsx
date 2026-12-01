import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Loader2, Lock } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Acceso administrativo | Artículos Ferreteros de Puebla" },
      {
        name: "description",
        content:
          "Acceso interno para el equipo de Artículos Ferreteros de Puebla: consulta de solicitudes de pedido e importación del catálogo.",
      },
      { property: "og:title", content: "Acceso administrativo | Artículos Ferreteros de Puebla" },
      { property: "og:description", content: "Panel interno de solicitudes y catálogo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [cargando, setCargando] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "").trim();
    const password = String(fd.get("password") ?? "");
    if (!email || !password) {
      toast.error("Escribe tu correo y contraseña");
      return;
    }
    setCargando(true);
    const res = await supabase.auth.signInWithPassword({ email, password });
    setCargando(false);
    if (res.error) {
      toast.error("No pudimos iniciar sesión", { description: res.error.message });
      return;
    }
    navigate({ to: "/admin/pedidos" });
  }

  return (
    <div className="mx-auto max-w-md px-4 py-20">
      <div className="rounded-lg border bg-card p-6 shadow-card">
        <h1 className="flex items-center gap-2 text-2xl font-bold uppercase">
          <Lock className="size-5 text-primary" /> Acceso interno
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Solo para personal autorizado. Las cuentas las crea el administrador general.
        </p>
        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          <div className="space-y-1.5">
            <Label htmlFor="email">Correo</Label>
            <Input id="email" name="email" type="email" required autoComplete="email" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Contraseña</Label>
            <Input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
            />
          </div>
          <Button type="submit" className="w-full" disabled={cargando}>
            {cargando && <Loader2 className="size-4 animate-spin" />}
            Entrar
          </Button>
        </form>
        <button
          type="button"
          className="mt-4 text-sm text-primary underline underline-offset-4"
          onClick={async () => {
            const input = document.getElementById("email") as HTMLInputElement | null;
            const email = input?.value.trim() ?? "";
            if (!email) {
              toast.error("Escribe primero tu correo");
              return;
            }
            const { error } = await supabase.auth.resetPasswordForEmail(email, {
              redirectTo: `${window.location.origin}/reset-password`,
            });
            if (error) {
              toast.error("No se pudo enviar", { description: error.message });
              return;
            }
            toast.success("Te enviamos un correo para crear una nueva contraseña");
          }}
        >
          ¿Olvidaste tu contraseña?
        </button>
      </div>
    </div>
  );
}
