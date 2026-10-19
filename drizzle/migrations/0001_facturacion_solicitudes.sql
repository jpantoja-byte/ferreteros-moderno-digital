ALTER TABLE public.solicitudes
  ADD COLUMN facturacion jsonb,
  ADD COLUMN entrega jsonb,
  ADD COLUMN factura_estado text NOT NULL DEFAULT 'no_requerida';

ALTER TABLE public.solicitudes
  ADD CONSTRAINT solicitudes_factura_estado_chk CHECK (factura_estado IN ('no_requerida','pendiente','emitida','enviada')),
  ADD CONSTRAINT solicitudes_facturacion_chk CHECK (facturacion IS NULL OR (jsonb_typeof(facturacion) = 'object' AND pg_column_size(facturacion) <= 4000)),
  ADD CONSTRAINT solicitudes_entrega_chk CHECK (entrega IS NULL OR (jsonb_typeof(entrega) = 'object' AND pg_column_size(entrega) <= 2000));

-- Evidencia: los datos capturados por el cliente no pueden modificarse después.
CREATE OR REPLACE FUNCTION public.proteger_datos_cliente()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.facturacion IS DISTINCT FROM OLD.facturacion
     OR NEW.entrega IS DISTINCT FROM OLD.entrega
     OR NEW.nombre IS DISTINCT FROM OLD.nombre
     OR NEW.email IS DISTINCT FROM OLD.email
     OR NEW.telefono IS DISTINCT FROM OLD.telefono
     OR NEW.productos IS DISTINCT FROM OLD.productos
     OR NEW.created_at IS DISTINCT FROM OLD.created_at THEN
    RAISE EXCEPTION 'Los datos capturados por el cliente no pueden modificarse';
  END IF;
  RETURN NEW;
END $$;

CREATE TRIGGER solicitudes_proteger_datos_cliente
BEFORE UPDATE ON public.solicitudes
FOR EACH ROW EXECUTE FUNCTION public.proteger_datos_cliente();

CREATE OR REPLACE FUNCTION public.validar_factura_inicial()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  NEW.factura_estado := CASE WHEN NEW.facturacion IS NULL THEN 'no_requerida' ELSE 'pendiente' END;
  RETURN NEW;
END $$;

CREATE TRIGGER solicitudes_validar_factura_inicial
BEFORE INSERT ON public.solicitudes
FOR EACH ROW EXECUTE FUNCTION public.validar_factura_inicial();