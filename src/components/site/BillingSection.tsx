import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export const REGIMENES = [
  "601 General de Ley Personas Morales",
  "603 Personas Morales con Fines no Lucrativos",
  "605 Sueldos y Salarios",
  "606 Arrendamiento",
  "612 Personas Físicas con Actividades Empresariales y Profesionales",
  "616 Sin obligaciones fiscales",
  "621 Incorporación Fiscal",
  "626 Régimen Simplificado de Confianza",
];

export const USOS_CFDI = [
  "G01 Adquisición de mercancías",
  "G03 Gastos en general",
  "I01 Construcciones",
  "I08 Otra maquinaria y equipo",
  "S01 Sin efectos fiscales",
];

const selectCls =
  "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";

export function BillingSection({
  requiere,
  setRequiere,
  envio,
  setEnvio,
  entregaDomicilio,
}: {
  requiere: boolean;
  setRequiere: (v: boolean) => void;
  envio: string;
  setEnvio: (v: string) => void;
  entregaDomicilio: boolean;
}) {
  return (
    <section className="rounded-lg border bg-card p-6 shadow-card">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold uppercase">Facturación</h2>
          <p className="text-sm text-muted-foreground">
            Un asesor revisará tus datos y emitirá tu CFDI 4.0.
          </p>
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <Switch checked={requiere} onCheckedChange={setRequiere} /> Requiero factura
        </label>
      </div>

      {requiere && (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="rfc">RFC *</Label>
            <Input
              id="rfc"
              name="rfc"
              required
              maxLength={13}
              pattern="[A-Za-zÑñ&]{3,4}[0-9]{6}[A-Za-z0-9]{3}"
              title="RFC de 12 o 13 caracteres"
              className="uppercase"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="cp_fiscal">C.P. del domicilio fiscal *</Label>
            <Input id="cp_fiscal" name="cp_fiscal" required pattern="[0-9]{5}" maxLength={5} inputMode="numeric" />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="razon_social">Razón social / nombre (como en la Constancia) *</Label>
            <Input id="razon_social" name="razon_social" required maxLength={250} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="regimen">Régimen fiscal *</Label>
            <select id="regimen" name="regimen" required className={selectCls} defaultValue="">
              <option value="" disabled>Selecciona…</option>
              {REGIMENES.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="uso_cfdi">Uso de CFDI *</Label>
            <select id="uso_cfdi" name="uso_cfdi" required className={selectCls} defaultValue="G03 Gastos en general">
              {USOS_CFDI.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="email_factura">Correo para recibir la factura (PDF y XML) *</Label>
            <Input id="email_factura" name="email_factura" type="email" required maxLength={255} />
          </div>

          <div className="sm:col-span-2">
            <Label>¿Cómo quieres recibirla?</Label>
            <RadioGroup value={envio} onValueChange={setEnvio} className="mt-2 grid gap-3 sm:grid-cols-2">
              <Label htmlFor="f-correo" className="flex cursor-pointer items-start gap-3 rounded-md border p-4 has-[:checked]:border-primary">
                <RadioGroupItem value="correo" id="f-correo" />
                <span>
                  <span className="font-semibold">Solo por correo</span>
                  <span className="mt-1 block text-sm text-muted-foreground">PDF y XML a tu correo.</span>
                </span>
              </Label>
              <Label
                htmlFor="f-fisica"
                className={`flex cursor-pointer items-start gap-3 rounded-md border p-4 has-[:checked]:border-primary ${entregaDomicilio ? "" : "opacity-50"}`}
              >
                <RadioGroupItem value="fisica" id="f-fisica" disabled={!entregaDomicilio} />
                <span>
                  <span className="font-semibold">Impresa con mi pedido</span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {entregaDomicilio
                      ? "Se entrega junto con el material, además de enviarse por correo."
                      : "Disponible con entrega a domicilio."}
                  </span>
                </span>
              </Label>
            </RadioGroup>
          </div>
          <p className="sm:col-span-2 text-xs text-muted-foreground">
            Guardamos una copia de estos datos con fecha y hora como respaldo para cualquier aclaración.
          </p>
        </div>
      )}
    </section>
  );
}
