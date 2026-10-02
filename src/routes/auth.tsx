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
  const [modo, setModo] = useState<"login" | "signup">("login");
  const [cargando, setCargando] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "").trim();
    const password = String(fd.get("password") ?? "");
    if (!email || password.length < 6) {
      toast.error("Correo válido y contraseña de al menos 6 caracteres");
      return;
    }
    setCargando(true);
    const res =
      modo === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: `${window.location.origin}/auth` },
          });
    setCargando(false);

    if (res.error) {
      toast.error("No pudimos iniciar sesión", { description: res.error.message });
      return;
    }
    if (modo === "signup" && !res.data.session) {
      toast.success("Cuenta creada", { description: "Confirma tu correo para poder entrar." });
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
          Solo para personal autorizado de Artículos Ferreteros de Puebla.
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
              minLength={6}
              autoComplete={modo === "login" ? "current-password" : "new-password"}
            />
          </div>
          <Button type="submit" className="w-full" disabled={cargando}>
            {cargando && <Loader2 className="size-4 animate-spin" />}
            {modo === "login" ? "Entrar" : "Crear cuenta"}
          </Button>
        </form>
        <button
          className="mt-4 text-sm text-primary underline"
          onClick={() => setModo(modo === "login" ? "signup" : "login")}
        >
          {modo === "login" ? "Crear una cuenta nueva" : "Ya tengo cuenta"}
        </button>
      </div>
    </div>
  );
}
