DROP POLICY "Solo administradores leen solicitudes" ON public.solicitudes;
DROP POLICY "Solo administradores actualizan solicitudes" ON public.solicitudes;
DROP POLICY "Solo administradores eliminan solicitudes" ON public.solicitudes;

CREATE POLICY "Solo administradores leen solicitudes"
ON public.solicitudes FOR SELECT TO authenticated
USING (EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = auth.uid() AND r.role = 'admin'));

CREATE POLICY "Solo administradores actualizan solicitudes"
ON public.solicitudes FOR UPDATE TO authenticated
USING (EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = auth.uid() AND r.role = 'admin'))
WITH CHECK (EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = auth.uid() AND r.role = 'admin'));

CREATE POLICY "Solo administradores eliminan solicitudes"
ON public.solicitudes FOR DELETE TO authenticated
USING (EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = auth.uid() AND r.role = 'admin'));