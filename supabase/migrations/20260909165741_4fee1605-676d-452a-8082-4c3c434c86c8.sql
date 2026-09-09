CREATE TABLE public.admins_autorizados (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT ALL ON public.admins_autorizados TO service_role;

ALTER TABLE public.admins_autorizados ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Solo administradores leen lista autorizada"
ON public.admins_autorizados FOR SELECT TO authenticated
USING (EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = auth.uid() AND r.role = 'admin'::app_role));

INSERT INTO public.admins_autorizados (email) VALUES ('cotizaciones@gcf.mx') ON CONFLICT DO NOTHING;

CREATE OR REPLACE FUNCTION public.grant_admin_if_authorized()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF EXISTS (SELECT 1 FROM public.admins_autorizados a WHERE lower(a.email) = lower(NEW.email)) THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'admin'::app_role)
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created_grant_admin
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.grant_admin_if_authorized();

INSERT INTO public.user_roles (user_id, role)
SELECT u.id, 'admin'::app_role
FROM auth.users u
JOIN public.admins_autorizados a ON lower(a.email) = lower(u.email)
ON CONFLICT (user_id, role) DO NOTHING;