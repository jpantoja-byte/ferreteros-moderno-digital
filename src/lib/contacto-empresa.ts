/**
 * EDITA AQUÍ los datos de contacto y los horarios de la empresa.
 * Las páginas, enlaces de teléfono/correo/WhatsApp y el mapa los usan automáticamente.
 * Conserva las comillas; los horarios usan el formato de 24 horas.
 */
export const CONTACTO_EMPRESA = {
  direccion: {
    calle: "25 Sur 1710",
    colonia: "Rivera de Santiago",
    codigoPostal: "72410",
    ciudad: "Puebla",
    estado: "Puebla",
    estadoAbreviado: "Pue.",
    pais: "México",
  },
  telefono: "222 237 3450",
  prefijoTelefonico: "+52",
  correo: "cotizaciones@gcf.mx",
  // Número internacional, sin espacios ni signo +. Es distinto al teléfono fijo.
  whatsapp: "5212222170653",
  horarios: {
    lunesAViernes: { apertura: "8:00", cierre: "18:00" },
    sabado: { apertura: "8:30", cierre: "14:00" },
  },
} as const;

const d = CONTACTO_EMPRESA.direccion;
const h = CONTACTO_EMPRESA.horarios;

export const DIRECCION_CALLE = `Calle ${d.calle}, ${d.colonia}`;
export const DIRECCION_LOCALIDAD = `C.P. ${d.codigoPostal} ${d.ciudad}, ${d.estadoAbreviado}`;
export const DIRECCION_COMPLETA = `${DIRECCION_CALLE}, ${DIRECCION_LOCALIDAD}`;
export const DIRECCION_RECOLECCION = `${d.calle}, ${d.colonia}`;
export const LOCALIDAD_LEGAL = `${d.ciudad}, ${d.estado}, ${d.pais}`;
export const DIRECCION_LEGAL = `${DIRECCION_CALLE}, C.P. ${d.codigoPostal}, ${LOCALIDAD_LEGAL}`;
export const TELEFONO_HREF = `tel:${CONTACTO_EMPRESA.prefijoTelefonico}${CONTACTO_EMPRESA.telefono.replace(/\s/g, "")}`;
export const CORREO_HREF = `mailto:${CONTACTO_EMPRESA.correo}`;
export const MAPA_HREF = `https://www.google.com/maps?q=${encodeURIComponent(`${DIRECCION_CALLE}, ${d.ciudad}`)}&output=embed`;

export function horarioResumido(separador = " y "): string {
  return `Lun–Vie ${h.lunesAViernes.apertura}–${h.lunesAViernes.cierre}${separador}Sáb ${h.sabado.apertura}–${h.sabado.cierre}`;
}

export const HORARIO_DETALLADO = `lunes a viernes de ${h.lunesAViernes.apertura} a ${h.lunesAViernes.cierre} h y sábado de ${h.sabado.apertura} a ${h.sabado.cierre} h`;