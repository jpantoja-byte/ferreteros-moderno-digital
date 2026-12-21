const CRM_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbw2gamQWCAOpmRY9o2euSTpk4Mnkqi8poTZWgpfyKchJrCnZThdN2ef_aApbBKI3UAU/exec";

export type CrmSolicitud = {
  folio: string;
  tipo: "cotizacion" | "pedido";
  nombre: string;
  empresa: string;
  telefono: string;
  email: string;
  mensaje: string;
  productos: string;
  total: string;
  entrega: string;
  origen: "gcf.mx/contacto" | "gcf.mx/checkout";
  sitio_web: string;
};

/** Copia de seguimiento: no se espera ni se comprueba la respuesta opaca del CRM. */
export async function enviarCopiaCrm(solicitud: CrmSolicitud): Promise<void> {
  try {
    await fetch(CRM_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      keepalive: true,
      body: JSON.stringify(solicitud),
    });
  } catch {
    // El guardado principal ya se confirmó; un fallo del CRM no afecta al cliente.
  }
}