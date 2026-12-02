import tuboPvcAsset from "@/assets/products/real/tubo-pvc.jpg.asset.json";
import tuboCpvc from "@/assets/products/tubo-cpvc.jpg";
import codoCobreAsset from "@/assets/products/real/codo-cobre.jpg.asset.json";
import valvulaEsferaAsset from "@/assets/products/real/valvula-esfera.jpg.asset.json";
import monomandoLavaboAsset from "@/assets/products/real/monomando-lavabo.jpg.asset.json";
import regaderaAsset from "@/assets/products/real/regadera.jpg.asset.json";
import wcCeramico from "@/assets/products/wc-ceramico.jpg";
import cintaTeflon from "@/assets/products/cinta-teflon.jpg";
import pegamentoPvc from "@/assets/products/pegamento-pvc.jpg";
import mangueraGas from "@/assets/products/manguera-gas.jpg";
import reguladorGas from "@/assets/products/regulador-gas.jpg";
import medidorAguaAsset from "@/assets/products/real/medidor-agua.jpg.asset.json";
import bombaPresurizadoraAsset from "@/assets/products/real/bomba-presurizadora.jpg.asset.json";
import bombaSumergibleAsset from "@/assets/products/real/bomba-sumergible.jpg.asset.json";
import calentadorPasoAsset from "@/assets/products/real/calentador-paso.jpg.asset.json";
import calentadorSolar from "@/assets/products/calentador-solar.jpg";
import tinacoAsset from "@/assets/products/real/tinaco.jpg.asset.json";
import cisternaAsset from "@/assets/products/real/cisterna.jpg.asset.json";
import rotomartilloAsset from "@/assets/products/real/rotomartillo.jpg.asset.json";
import llavesEspanolas from "@/assets/products/llaves-espanolas.jpg";
import cableThwAsset from "@/assets/products/real/cable-thw.jpg.asset.json";
import centroCargaAsset from "@/assets/products/real/centro-carga.jpg.asset.json";
import { CONTACTO_EMPRESA } from "@/lib/contacto-empresa";

const tuboPvc = tuboPvcAsset.url;
const valvulaEsfera = valvulaEsferaAsset.url;
const monomandoLavabo = monomandoLavaboAsset.url;
const regadera = regaderaAsset.url;
const tinaco = tinacoAsset.url;
const cisterna = cisternaAsset.url;
const rotomartillo = rotomartilloAsset.url;
const cableThw = cableThwAsset.url;
const centroCarga = centroCargaAsset.url;
const codoCobre = codoCobreAsset.url;
const medidorAgua = medidorAguaAsset.url;
const bombaPresurizadora = bombaPresurizadoraAsset.url;
const bombaSumergible = bombaSumergibleAsset.url;
const calentadorPaso = calentadorPasoAsset.url;

export type Category = {
  slug: string;
  name: string;
  description: string;
};

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  unit: string;
  sku: string;
  stock: number;
  image: string;
  highlight?: boolean;
  description: string;
};

export const CATEGORIES: Category[] = [
  { slug: "plomeria", name: "Plomería", description: "Griferías, válvulas y accesorios de instalación" },
  { slug: "tuberia", name: "Tubería", description: "PVC, CPVC, cobre y polipropileno" },
  { slug: "agua-gas", name: "Agua y Gas", description: "Sistemas de conducción certificados" },
  { slug: "bombeo", name: "Bombas", description: "Presurizadores y equipos de bombeo" },
  { slug: "calentadores", name: "Calentadores", description: "De paso, depósito y solares" },
  { slug: "ferreteria", name: "Ferretería", description: "Herramienta manual y eléctrica" },
  { slug: "electrico", name: "Eléctrico", description: "Cable, canalización y control" },
  { slug: "tinacos", name: "Tinacos y Cisternas", description: "Almacenamiento de agua" },
];

export const PRODUCTS: Product[] = [
  {
    id: "tub-pvc-4",
    name: 'Tubo sanitario PVC 4" x 6 m',
    brand: "Amanco",
    category: "tuberia",
    price: 389,
    unit: "tramo",
    sku: "TUB-PVC-04",
    stock: 120,
    image: tuboPvc,
    highlight: true,
    description: "Tubo sanitario de PVC serie 25 para drenaje, con campana integrada.",
  },
  {
    id: "tub-cpvc-13",
    name: 'Tubo CPVC 1/2" x 3 m agua caliente',
    brand: "Rotoplas",
    category: "tuberia",
    price: 148,
    unit: "tramo",
    sku: "TUB-CPVC-13",
    stock: 210,
    image: tuboCpvc,
    description: "Resistente a alta temperatura, ideal para líneas de agua caliente.",
  },
  {
    id: "con-cobre-19",
    name: 'Codo de cobre 3/4" 90°',
    brand: "Nacobre",
    category: "plomeria",
    price: 42,
    unit: "pieza",
    sku: "CON-CU-19",
    stock: 480,
    image: codoCobre,
    description: "Conexión soldable de cobre tipo M para uso hidráulico y gas.",
  },
  {
    id: "val-esfera-13",
    name: 'Válvula de esfera bronce 1/2"',
    brand: "Urrea",
    category: "plomeria",
    price: 219,
    unit: "pieza",
    sku: "VAL-BR-13",
    stock: 95,
    image: valvulaEsfera,
    highlight: true,
    description: "Cuerpo de bronce forjado, paso total y manija de acero.",
  },
  {
    id: "gri-mono-lav",
    name: "Monomando para lavabo cromo",
    brand: "Helvex",
    category: "plomeria",
    price: 1249,
    unit: "pieza",
    sku: "GRI-MON-01",
    stock: 34,
    image: monomandoLavabo,
    description: "Monomando de latón con acabado cromo y cartucho cerámico.",
  },
  {
    id: "gri-regadera",
    name: "Juego de regadera con barra deslizable",
    brand: "Helvex",
    category: "plomeria",
    price: 1690,
    unit: "juego",
    sku: "GRI-REG-04",
    stock: 26,
    image: regadera,
    description: "Regadera de mano con manguera flexible, barra y soporte cromados.",
  },
  {
    id: "san-wc-dual",
    name: "WC dos piezas con descarga dual 4.8 L",
    brand: "Lamosa",
    category: "plomeria",
    price: 2790,
    unit: "pieza",
    sku: "SAN-WC-48",
    stock: 19,
    image: wcCeramico,
    highlight: true,
    description: "Sanitario de cerámica vitrificada, incluye asiento y herrajes.",
  },
  {
    id: "fer-teflon",
    name: 'Cinta teflón 1/2" x 10 m (paquete 10 pzas)',
    brand: "Truper",
    category: "ferreteria",
    price: 89,
    unit: "paquete",
    sku: "FER-TEF-10",
    stock: 300,
    image: cintaTeflon,
    description: "Cinta selladora PTFE de alta densidad para roscas hidráulicas.",
  },
  {
    id: "fer-pegamento",
    name: "Cemento solvente para PVC 500 ml con brocha",
    brand: "Amanco",
    category: "ferreteria",
    price: 215,
    unit: "bote",
    sku: "FER-CEM-500",
    stock: 140,
    image: pegamentoPvc,
    description: "Adhesivo de secado rápido para uniones de PVC hidráulico y sanitario.",
  },
  {
    id: "gas-manguera",
    name: 'Manguera flexible para gas 1/2" x 1.5 m',
    brand: "Foset",
    category: "agua-gas",
    price: 275,
    unit: "pieza",
    sku: "GAS-FLEX-15",
    stock: 68,
    image: mangueraGas,
    description: "Manguera certificada NOM para instalación de gas LP.",
  },
  {
    id: "gas-regulador",
    name: "Regulador de gas LP alta presión",
    brand: "Fiesta",
    category: "agua-gas",
    price: 430,
    unit: "pieza",
    sku: "GAS-REG-02",
    stock: 41,
    image: reguladorGas,
    description: "Regulador de dos etapas para tanque estacionario.",
  },
  {
    id: "agua-medidor",
    name: 'Medidor de agua 1/2" chorro múltiple',
    brand: "Elster",
    category: "agua-gas",
    price: 1560,
    unit: "pieza",
    sku: "AGU-MED-13",
    stock: 18,
    image: medidorAgua,
    description: "Lectura directa, cuerpo de latón, clase metrológica B.",
  },
  {
    id: "bom-presur",
    name: "Bomba presurizadora 1/2 HP",
    brand: "Evans",
    category: "bombeo",
    price: 3890,
    unit: "equipo",
    sku: "BOM-PRE-05",
    stock: 12,
    image: bombaPresurizadora,
    highlight: true,
    description: "Presurizador automático para casa habitación de hasta 3 baños.",
  },
  {
    id: "bom-sumergible",
    name: "Bomba sumergible para agua limpia 1 HP",
    brand: "Truper",
    category: "bombeo",
    price: 5490,
    unit: "equipo",
    sku: "BOM-SUM-10",
    stock: 7,
    image: bombaSumergible,
    description: "Ideal para cisternas y pozos poco profundos, cuerpo inoxidable.",
  },
  {
    id: "cal-paso-13",
    name: "Calentador de paso 13 L instantáneo",
    brand: "Calorex",
    category: "calentadores",
    price: 7290,
    unit: "equipo",
    sku: "CAL-PAS-13",
    stock: 15,
    image: calentadorPaso,
    highlight: true,
    description: "Encendido electrónico, hasta 3 servicios simultáneos. Gas LP.",
  },
  {
    id: "cal-solar",
    name: "Calentador solar 150 L 15 tubos",
    brand: "Rotoplas",
    category: "calentadores",
    price: 11900,
    unit: "equipo",
    sku: "CAL-SOL-150",
    stock: 6,
    image: calentadorSolar,
    description: "Sistema termosifónico con tanque de acero inoxidable.",
  },
  {
    id: "tin-1100",
    name: "Tinaco 1,100 L con accesorios",
    brand: "Rotoplas",
    category: "tinacos",
    price: 3450,
    unit: "pieza",
    sku: "TIN-1100",
    stock: 22,
    image: tinaco,
    description: "Tricapa con capa antibacterial, incluye kit de instalación.",
  },
  {
    id: "cis-2800",
    name: "Cisterna 2,800 L horizontal",
    brand: "Rotoplas",
    category: "tinacos",
    price: 12400,
    unit: "pieza",
    sku: "CIS-2800",
    stock: 5,
    image: cisterna,
    description: "Cisterna reforzada para instalación subterránea.",
  },
  {
    id: "fer-taladro",
    name: 'Rotomartillo 1/2" 750 W',
    brand: "Truper",
    category: "ferreteria",
    price: 1890,
    unit: "pieza",
    sku: "FER-ROT-12",
    stock: 28,
    image: rotomartillo,
    description: "Velocidad variable y reversa, incluye maletín y brocas.",
  },
  {
    id: "fer-llave",
    name: "Juego de llaves españolas 12 piezas",
    brand: "Urrea",
    category: "ferreteria",
    price: 1140,
    unit: "juego",
    sku: "FER-LLA-12",
    stock: 40,
    image: llavesEspanolas,
    description: "Acero al cromo vanadio, medidas milimétricas.",
  },
  {
    id: "ele-cable",
    name: "Cable THW cal. 12 rollo 100 m",
    brand: "Iusa",
    category: "electrico",
    price: 2190,
    unit: "rollo",
    sku: "ELE-THW-12",
    stock: 30,
    image: cableThw,
    description: "Cobre suave 100% certificado, aislamiento 600 V.",
  },
  {
    id: "ele-centro",
    name: "Centro de carga 6 circuitos",
    brand: "Schneider",
    category: "electrico",
    price: 980,
    unit: "pieza",
    sku: "ELE-CC-06",
    stock: 26,
    image: centroCarga,
    description: "Empotrable, con barra de neutro y tierra incluidas.",
  },
];

export const WHATSAPP_NUMBER = CONTACTO_EMPRESA.whatsapp;

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatMXN(value: number) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 2,
  }).format(value);
}

/* ---------------------------------------------------------------------------
 * Catálogo vinculado a Excel
 * Los precios y existencias reales viven en la tabla `catalogo_productos`,
 * que se alimenta importando un archivo de Excel desde /admin/catalogo.
 * Si la tabla está vacía se usa el catálogo de referencia de arriba.
 * ------------------------------------------------------------------------- */

export const IMAGE_BY_SKU: Record<string, string> = Object.fromEntries(
  PRODUCTS.map((p) => [p.sku.toUpperCase(), p.image]),
);

// Unknown imported SKUs must not display an unrelated PVC product photograph.
export const FALLBACK_IMAGE = "";

export type CatalogoRow = {
  sku: string;
  nombre: string;
  marca: string;
  categoria: string;
  precio: number;
  unidad: string;
  existencia: number;
  descripcion: string;
  imagen_key: string | null;
  destacado: boolean;
};

/** Encabezados esperados en el archivo de Excel (fila 1). */
export const EXCEL_COLUMNS = [
  "sku",
  "nombre",
  "marca",
  "categoria",
  "precio",
  "unidad",
  "existencia",
  "descripcion",
  "destacado",
] as const;

export function imageForSku(sku: string, imagenKey?: string | null) {
  const bySku = IMAGE_BY_SKU[sku.toUpperCase()];
  if (bySku) return bySku;
  if (imagenKey) {
    const byKey = IMAGE_BY_SKU[imagenKey.toUpperCase()];
    if (byKey) return byKey;
  }
  return FALLBACK_IMAGE;
}

export function rowToProduct(row: CatalogoRow): Product {
  return {
    id: row.sku,
    name: row.nombre,
    brand: row.marca || "Genérico",
    category: row.categoria || "ferreteria",
    price: Number(row.precio) || 0,
    unit: row.unidad || "pieza",
    sku: row.sku,
    stock: Number(row.existencia) || 0,
    image: imageForSku(row.sku, row.imagen_key),
    highlight: Boolean(row.destacado),
    description: row.descripcion || "",
  };
}

/** Productos importados desde Excel; si no hay, el catálogo de referencia. */
export function mergeCatalog(rows: CatalogoRow[] | null | undefined): Product[] {
  if (!rows || rows.length === 0) return PRODUCTS;
  return rows.map(rowToProduct);
}
