INSERT INTO public.admins_autorizados (email) VALUES ('jpantoja@yahoo.com') ON CONFLICT DO NOTHING;

INSERT INTO public.user_roles (user_id, role)
SELECT u.id, 'admin'::app_role
FROM auth.users u
JOIN public.admins_autorizados a ON lower(a.email) = lower(u.email)
ON CONFLICT (user_id, role) DO NOTHING;