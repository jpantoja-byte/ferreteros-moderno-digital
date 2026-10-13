DROP POLICY IF EXISTS "Cualquiera puede enviar una solicitud" ON public.solicitudes;
CREATE POLICY "Cualquiera puede enviar una solicitud" ON public.solicitudes
FOR INSERT TO anon, authenticated
WITH CHECK (
  estado = 'nueva'
  AND notas IS NULL
  AND tipo IN ('pedido','cotizacion')
  AND char_length(nombre) BETWEEN 1 AND 150
  AND char_length(telefono) BETWEEN 1 AND 40
  AND char_length(email) BETWEEN 3 AND 255
  AND (empresa IS NULL OR char_length(empresa) <= 200)
  AND char_length(mensaje) BETWEEN 1 AND 5000
  AND jsonb_typeof(productos) = 'array'
  AND jsonb_array_length(productos) <= 200
);