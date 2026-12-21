import { afterEach, expect, mock, test } from "bun:test";
import { enviarCopiaCrm, type CrmSolicitud } from "../src/lib/crm";

const originalFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = originalFetch; });

const solicitud: CrmSolicitud = {
  folio: "AFP-AB12CD34", tipo: "pedido", nombre: "Prueba CRM",
  empresa: "", telefono: "2220000000", email: "prueba@example.com",
  mensaje: "Prueba de seguimiento", productos: "2 x Tubo (SKU-1) — $200.00",
  total: "$200.00", entrega: "Recolección en sucursal",
  origen: "gcf.mx/checkout", sitio_web: "",
};

test("envía los campos en JSON con POST no-cors, text/plain y keepalive", async () => {
  const fetchMock = mock(async () => new Response(null));
  globalThis.fetch = fetchMock as unknown as typeof fetch;
  await enviarCopiaCrm(solicitud);
  expect(fetchMock).toHaveBeenCalledWith(
    "https://script.google.com/macros/s/AKfycbw2gamQWCAOpmRY9o2euSTpk4Mnkqi8poTZWgpfyKchJrCnZThdN2ef_aApbBKI3UAU/exec",
    { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, keepalive: true, body: JSON.stringify(solicitud) },
  );
});

test("un fallo de red del CRM se resuelve sin propagar el error", async () => {
  globalThis.fetch = mock(async () => { throw new Error("CRM no disponible"); }) as unknown as typeof fetch;
  await expect(enviarCopiaCrm(solicitud)).resolves.toBeUndefined();
});

test("un fallo síncrono del CRM tampoco se propaga", async () => {
  globalThis.fetch = mock(() => { throw new Error("No se pudo iniciar fetch"); }) as unknown as typeof fetch;
  await expect(enviarCopiaCrm(solicitud)).resolves.toBeUndefined();
});