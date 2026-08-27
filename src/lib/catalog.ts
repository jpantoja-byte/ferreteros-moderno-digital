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
    highlight: true,
    description: "Tubo sanitario de PVC serie 25 para drenaje, campana integrada.",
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
    description: "Conexión soldable de cobre tipo M, uso hidráulico y gas.",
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
    highlight: true,
    description: "Cuerpo de bronce forjado, paso total, manija de acero.",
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
    description: "Monomando de latón con acabado cromo y cartucho cerámico.",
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
    description: "Regulador de dos etapas para tanque estacionario.",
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
    highlight: true,
    description: "Presurizador automático para casa habitación hasta 3 baños.",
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
    description: "Cisterna reforzada para instalación subterránea.",
  },
  {
    id: "fer-taladro",
    name: "Rotomartillo 1/2\" 750 W",
    brand: "Truper",
    category: "ferreteria",
    price: 1890,
    unit: "pieza",
    sku: "FER-ROT-12",
    stock: 28,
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
    description: "Empotrable, barra de neutro y tierra incluidas.",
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
    description: "Lectura directa, cuerpo de latón, clase metrológica B.",
  },
];

export const WHATSAPP_NUMBER = "5212222170653";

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
