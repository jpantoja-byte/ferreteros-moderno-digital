CREATE TABLE public.catalogo_productos (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  sku text NOT NULL UNIQUE,
  nombre text NOT NULL,
  marca text NOT NULL DEFAULT '',
  categoria text NOT NULL DEFAULT 'ferreteria',
  precio numeric(12,2) NOT NULL DEFAULT 0,
  unidad text NOT NULL DEFAULT 'pieza',
  existencia integer NOT NULL DEFAULT 0,
  descripcion text NOT NULL DEFAULT '',
  imagen_key text,
  destacado boolean NOT NULL DEFAULT false,
  activo boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.catalogo_productos TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.catalogo_productos TO authenticated;
GRANT ALL ON public.catalogo_productos TO service_role;

ALTER TABLE public.catalogo_productos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Catalogo activo visible para todos"
ON public.catalogo_productos FOR SELECT
TO anon, authenticated
USING (activo = true OR EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = auth.uid() AND r.role = 'admin'::app_role));

CREATE POLICY "Solo administradores insertan catalogo"
ON public.catalogo_productos FOR INSERT
TO authenticated
WITH CHECK (EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = auth.uid() AND r.role = 'admin'::app_role));

CREATE POLICY "Solo administradores actualizan catalogo"
ON public.catalogo_productos FOR UPDATE
TO authenticated
USING (EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = auth.uid() AND r.role = 'admin'::app_role))
WITH CHECK (EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = auth.uid() AND r.role = 'admin'::app_role));

CREATE POLICY "Solo administradores eliminan catalogo"
ON public.catalogo_productos FOR DELETE
TO authenticated
USING (EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = auth.uid() AND r.role = 'admin'::app_role));

CREATE TRIGGER update_catalogo_productos_updated_at
BEFORE UPDATE ON public.catalogo_productos
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX catalogo_productos_categoria_idx ON public.catalogo_productos (categoria);

-- Permite que el primer usuario registrado se convierta en administrador.
CREATE OR REPLACE FUNCTION public.claim_first_admin()
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  uid uuid := auth.uid();
BEGIN
  IF uid IS NULL THEN
    RETURN false;
  END IF;
  IF EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin'::app_role) THEN
    RETURN EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = uid AND role = 'admin'::app_role);
  END IF;
  INSERT INTO public.user_roles (user_id, role) VALUES (uid, 'admin'::app_role)
  ON CONFLICT (user_id, role) DO NOTHING;
  RETURN true;
END;
$$;

REVOKE ALL ON FUNCTION public.claim_first_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.claim_first_admin() TO authenticated;