CREATE OR REPLACE FUNCTION public.listar_usuarios_admin()
RETURNS TABLE (id uuid, email text, creado timestamptz, ultimo_acceso timestamptz, admin boolean)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN
    RAISE EXCEPTION 'Solo el administrador puede ver los usuarios';
  END IF;
  RETURN QUERY
    SELECT u.id, u.email::text, u.created_at, u.last_sign_in_at,
           EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = u.id AND r.role = 'admin')
    FROM auth.users u ORDER BY u.created_at;
END $$;
REVOKE EXECUTE ON FUNCTION public.listar_usuarios_admin() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.listar_usuarios_admin() TO authenticated;