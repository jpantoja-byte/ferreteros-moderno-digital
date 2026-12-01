import { supabase } from "@/integrations/supabase/client";

export type UsuarioInterno = {
  id: string;
  email: string;
  creado: string;
  ultimoAcceso: string | null;
  admin: boolean;
};

async function call<T>(body: Record<string, unknown>): Promise<T> {
  const { data, error } = await supabase.functions.invoke("admin-usuarios", { body });
  if (error) {
    let msg = error.message;
    try {
      const ctx = (error as { context?: Response }).context;
      const j = ctx ? await ctx.json() : null;
      if (j?.error) msg = j.error;
    } catch {
      /* ignore */
    }
    throw new Error(msg);
  }
  return data as T;
}

export const listarUsuarios = () => call<UsuarioInterno[]>({ action: "listar" });
export const crearUsuario = ({ data }: { data: { email: string; password: string; admin: boolean } }) =>
  call<{ ok: true }>({ action: "crear", ...data });
export const cambiarPasswordUsuario = ({ data }: { data: { id: string; password: string } }) =>
  call<{ ok: true }>({ action: "password", ...data });
export const eliminarUsuario = ({ data }: { data: { id: string } }) =>
  call<{ ok: true }>({ action: "eliminar", ...data });
