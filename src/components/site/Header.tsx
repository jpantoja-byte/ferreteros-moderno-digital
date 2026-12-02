import { Link } from "@tanstack/react-router";
import { Menu, Phone, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart";
import { waLink } from "@/lib/catalog";
import { CONTACTO_EMPRESA, TELEFONO_HREF, CORREO_HREF, horarioResumido } from "@/lib/contacto-empresa";
import logo from "@/assets/logo-gcf.png";

const NAV = [
  { to: "/", label: "Inicio" },
  { to: "/catalogo", label: "Catálogo" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/contacto", label: "Contacto" },
] as const;

export function Header() {
  const { count, setOpen } = useCart();

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="surface-steel hidden text-xs md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2">
          <p>
            Pedidos en línea las 24 horas · Entregas en horario comercial: {horarioResumido(", ")}
          </p>
          <div className="flex items-center gap-4">
            <a className="hover:text-primary" href={TELEFONO_HREF}>
              Tel. {CONTACTO_EMPRESA.telefono}
            </a>
            <a className="hover:text-primary" href={CORREO_HREF}>
              {CONTACTO_EMPRESA.correo}
            </a>
          </div>
        </div>
      </div>

      <div className="border-b bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="Artículos Ferreteros de Puebla"
              width={159}
              height={109}
              className="h-11 w-auto"
            />
            <span className="leading-none">
              <span className="block font-display text-lg font-bold uppercase tracking-wide">
                Artículos Ferreteros
              </span>
              <span className="block text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                de Puebla · desde 1992
              </span>
            </span>
          </Link>

          <nav className="ml-auto hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground [&.active]:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
              <a href={waLink("Hola, necesito asesoría sobre sus productos.")} target="_blank" rel="noreferrer">
                <Phone className="size-4" /> WhatsApp
              </a>
            </Button>

            <Button size="sm" onClick={() => setOpen(true)} className="relative">
              <ShoppingCart className="size-4" />
              <span className="hidden sm:inline">Carrito</span>
              {count > 0 && (
                <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-steel text-[11px] font-bold text-steel-foreground">
                  {count}
                </span>
              )}
            </Button>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" aria-label="Abrir menú">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-6">
                <SheetTitle className="mb-4">Menú</SheetTitle>
                <nav className="flex flex-col gap-1">
                  {NAV.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted [&.active]:text-primary"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
