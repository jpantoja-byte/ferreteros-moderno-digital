import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, MapPin, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACTO_EMPRESA, CORREO_HREF, DIRECCION_LEGAL, LOCALIDAD_LEGAL } from "@/lib/contacto-empresa";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Aviso de privacidad | Artículos Ferreteros de Puebla" },
      {
        name: "description",
        content:
          "Consulta cómo Artículos Ferreteros de Puebla recaba, utiliza, protege y permite ejercer derechos sobre los datos personales.",
      },
      {
        property: "og:title",
        content: "Aviso de privacidad | Artículos Ferreteros de Puebla",
      },
      {
        property: "og:description",
        content: "Información sobre el tratamiento y protección de datos personales de clientes y visitantes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://gcf.mx/privacidad/" }],
  }),
  component: Privacidad,
});

const sections = [
  {
    title: "Datos personales que recabamos",
    content: (
      <>
        <p>
          Podemos recabar nombre, teléfono, correo electrónico, empresa, domicilio de entrega y
          facturación, datos fiscales, productos solicitados, historial de pedidos, comunicaciones
          con nuestro equipo y datos técnicos básicos de navegación, como dirección IP, tipo de
          dispositivo y cookies.
        </p>
        <p>
          No solicitamos datos personales sensibles ni datos de tarjeta en este sitio. El pago en línea
          es únicamente por transferencia SPEI al confirmar tu pedido. Las tarjetas de crédito y
          débito, con 6 meses sin intereses con bancos participantes, se aceptan solo en tienda física.
        </p>
      </>
    ),
  },
  {
    title: "Finalidades del tratamiento",
    content: (
      <>
        <p className="font-semibold text-foreground">Finalidades necesarias:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Atender cotizaciones, pedidos, pagos, entregas, devoluciones y garantías.</li>
          <li>Contactarte para confirmar existencias, condiciones comerciales y seguimiento.</li>
          <li>Emitir comprobantes fiscales y cumplir obligaciones legales, contables y de seguridad.</li>
          <li>Prevenir fraude y proteger nuestras operaciones, clientes y plataformas.</li>
        </ul>
        <p className="font-semibold text-foreground">Finalidades secundarias:</p>
        <p>
          Con tu consentimiento podremos enviarte promociones, novedades o encuestas de servicio.
          Puedes negarte o dejar de recibirlas en cualquier momento escribiendo a{" "}
          {CONTACTO_EMPRESA.correo}; esta decisión no afectará tus compras ni solicitudes.
        </p>
      </>
    ),
  },
  {
    title: "Transferencias y encargados",
    content: (
      <p>
        Podemos comunicar los datos indispensables a empresas de mensajería, plataformas de pago,
        facturación, alojamiento tecnológico y otros proveedores que actúan por nuestra cuenta y
        bajo obligaciones de confidencialidad. También podremos transferirlos cuando una autoridad
        competente lo requiera o en los demás casos permitidos por la legislación mexicana sin
        consentimiento. No vendemos datos personales.
      </p>
    ),
  },
  {
    title: "Derechos ARCO",
    content: (
      <>
        <p>
          Puedes solicitar el Acceso, Rectificación, Cancelación u Oposición al tratamiento de tus
          datos. Envía tu solicitud a {CONTACTO_EMPRESA.correo} e incluye: nombre del titular, medio para
          recibir respuesta, documento que acredite tu identidad o representación, descripción
          clara de los datos y del derecho que deseas ejercer, y cualquier elemento que facilite su
          localización.
        </p>
        <p>
          Comunicaremos la determinación dentro de los 20 días siguientes a la recepción de una
          solicitud completa y, si resulta procedente, la haremos efectiva dentro de los 15 días
          siguientes. Los plazos podrán ampliarse una sola vez cuando la ley lo permita.
        </p>
      </>
    ),
  },
  {
    title: "Revocación y limitación de uso",
    content: (
      <p>
        También puedes revocar tu consentimiento o solicitar que limitemos el uso o divulgación de
        tus datos mediante el mismo correo. La revocación no tendrá efectos retroactivos ni impedirá
        tratamientos necesarios para cumplir una relación jurídica u obligación legal.
      </p>
    ),
  },
  {
    title: "Cookies y tecnologías similares",
    content: (
      <p>
        El sitio utiliza cookies necesarias para recordar el carrito, mantener sesiones, conservar
        preferencias y proteger la navegación. También utilizamos cookies de medición de Google
        Analytics, administradas mediante Google Tag Manager, para obtener estadísticas sobre las
        visitas, las páginas consultadas y el uso del sitio. Estas cookies pueden recopilar datos
        técnicos como el tipo de dispositivo, el navegador, la dirección IP y la actividad de
        navegación. Tu navegador permite bloquearlas o eliminarlas; hacerlo puede limitar algunas
        funciones del sitio.
      </p>
    ),
  },
  {
    title: "Conservación, seguridad y cambios",
    content: (
      <>
        <p>
          Conservamos los datos únicamente durante el tiempo necesario para las finalidades
          descritas y los plazos legales aplicables. Mantenemos medidas administrativas, técnicas y
          físicas razonables para evitar pérdida, alteración, acceso o uso no autorizado.
        </p>
        <p>
          Este aviso puede actualizarse por cambios legales, operativos o de nuestros servicios. La
          versión vigente estará siempre disponible en esta página, indicando la fecha de su última
          actualización.
        </p>
      </>
    ),
  },
];

function Privacidad() {
  return (
    <div>
      <section className="surface-steel">
        <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
          <div className="flex items-center gap-3 text-primary">
            <ShieldCheck className="size-7" aria-hidden="true" />
            <p className="eyebrow">Protección de datos personales</p>
          </div>
          <h1 className="mt-3 text-5xl font-bold uppercase md:text-6xl">Aviso de privacidad</h1>
          <p className="mt-5 max-w-3xl text-sm opacity-85 md:text-base">
            Aviso integral emitido conforme a la Ley Federal de Protección de Datos Personales en
            Posesión de los Particulares y demás disposiciones aplicables en México.
          </p>
          <p className="mt-4 text-xs uppercase tracking-wider opacity-70">
            Última actualización: 2 de octubre de 2026
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-14 md:py-20">
        <section className="border-b border-border pb-10">
          <p className="eyebrow text-primary">Responsable</p>
          <h2 className="mt-2 text-3xl font-bold uppercase">Quién trata tus datos</h2>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            Artículos Ferreteros de Puebla S.A. de C.V. es responsable del tratamiento de tus datos
            personales, con domicilio en {DIRECCION_LEGAL}.
          </p>
          <div className="mt-5 flex flex-col gap-2 text-sm sm:flex-row sm:gap-6">
            <span className="inline-flex items-center gap-2">
              <Mail className="size-4 text-primary" aria-hidden="true" />
              <a className="font-medium hover:text-primary" href={CORREO_HREF}>
                {CONTACTO_EMPRESA.correo}
              </a>
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 text-primary" aria-hidden="true" /> {LOCALIDAD_LEGAL}
            </span>
          </div>
        </section>

        <div className="divide-y divide-border">
          {sections.map((section, index) => (
            <section key={section.title} className="grid gap-4 py-10 md:grid-cols-[3rem_1fr] md:gap-8">
              <span className="font-display text-3xl font-bold text-primary" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="text-3xl font-bold uppercase">{section.title}</h2>
                <div className="mt-4 space-y-4 leading-7 text-muted-foreground">{section.content}</div>
              </div>
            </section>
          ))}
        </div>

        <section className="mt-4 border-t-4 border-primary bg-muted px-6 py-8 md:px-8">
          <h2 className="text-2xl font-bold uppercase">Dudas o inconformidades</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
            Para cualquier duda sobre este aviso o el tratamiento de tus datos, escríbenos a{" "}
            {CONTACTO_EMPRESA.correo}. Si consideras que tu derecho a la protección de datos ha sido
            vulnerado, puedes acudir ante la autoridad mexicana competente en materia de protección
            de datos personales.
          </p>
          <Button asChild className="mt-6">
            <Link to="/contacto">Contactar a la empresa</Link>
          </Button>
        </section>
      </main>
    </div>
  );
}