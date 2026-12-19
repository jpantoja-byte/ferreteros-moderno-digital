import { Link } from "@tanstack/react-router";
import { CATEGORIES } from "@/lib/catalog";
import { getAnniversaryYears } from "@/lib/company";
import { CONTACTO_EMPRESA, DIRECCION_CALLE, DIRECCION_LOCALIDAD, horarioResumido } from "@/lib/contacto-empresa";
import logo from "@/assets/logo-gcf.png";

export function Footer() {
  const years = getAnniversaryYears();
  return (
    <footer className="surface-steel mt-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <img
            src={logo}
            alt="Artículos Ferreteros de Puebla"
            width={159}
            height={109}
            className="h-14 w-auto"
          />
          <p className="mt-4 inline-flex rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground">
            Celebrando {years} años · desde agosto de 1992
          </p>
          <p className="mt-4 max-w-md text-sm opacity-80">
            {years} años surtiendo obra, plomería e industria en Puebla con precios justos y
            entrega sin cargo solo en la zona metropolitana de Puebla.
          </p>
        </div>

        <div>
          <p className="eyebrow text-brand-highlight">Líneas</p>
          <ul className="mt-3 space-y-1.5 text-sm opacity-85">
            {CATEGORIES.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link to="/catalogo" search={{ cat: c.slug }} className="hover:text-brand-highlight">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-brand-highlight">Matriz</p>
          <address className="mt-3 space-y-1 text-sm not-italic opacity-85">
            <p>{DIRECCION_CALLE}</p>
            <p>{DIRECCION_LOCALIDAD}</p>
            <p>Tel. {CONTACTO_EMPRESA.telefono}</p>
            <p>{CONTACTO_EMPRESA.correo}</p>
          </address>
          <p className="mt-4 text-sm opacity-85">
            Levanta tu pedido en línea las 24 horas. Las entregas se realizan únicamente en horario
            comercial: {horarioResumido()}.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs opacity-70 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Artículos Ferreteros de Puebla S.A. de C.V.</p>
          <div className="flex flex-wrap items-center gap-3">
            <span>Pago seguro en línea por transferencia SPEI. Tarjetas de crédito y débito, con 6 meses sin intereses con bancos participantes, solo en tienda física.</span>
            <Link to="/privacidad" className="font-medium underline underline-offset-4 hover:text-brand-highlight">
              Aviso de privacidad
            </Link>
            <Link
              to="/admin/pedidos"
              className="rounded-md border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-medium transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              Acceso interno
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
