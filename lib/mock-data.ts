export const activeConsultas = [
  {
    id: "cp-2026-qro-001",
    titulo: "Presupuesto Participativo 2026 — Colonia Centro",
    descripcion:
      "Decide cómo se invertirán $2,500,000 MXN en mejoras para la Colonia Centro. Las opciones incluyen rehabilitación de parques, mejora del alumbrado público y cámaras de videovigilancia.",
    tipo: "PRESUPUESTO_PARTICIPATIVO" as const,
    municipio: "Querétaro",
    colonia: "Centro",
    fechaInicio: "2026-03-01",
    fechaFin: "2026-04-15",
    totalVotos: 1_847,
    opciones: [
      { id: "o1", titulo: "Rehabilitación del Parque Zenea", votos: 823 },
      { id: "o2", titulo: "Alumbrado LED en 12 calles", votos: 612 },
      { id: "o3", titulo: "Cámaras de videovigilancia", votos: 412 },
    ],
    presupuesto: 2_500_000,
  },
  {
    id: "cc-2026-gdl-002",
    titulo: "Consulta sobre movilidad sustentable",
    descripcion:
      "¿Apoyas la creación de 15 km de ciclovías protegidas en las principales avenidas del municipio de Guadalajara? El proyecto conectaría la Línea 3 del Tren Ligero con el centro histórico.",
    tipo: "CONSULTA_CIUDADANA" as const,
    municipio: "Guadalajara",
    colonia: null,
    fechaInicio: "2026-03-10",
    fechaFin: "2026-04-20",
    totalVotos: 3_219,
    opciones: [
      { id: "o4", titulo: "A favor", votos: 2_341 },
      { id: "o5", titulo: "En contra", votos: 878 },
    ],
    presupuesto: null,
  },
  {
    id: "en-2026-mty-003",
    titulo: "Prioridades de seguridad pública — Zona Poniente",
    descripcion:
      "Ayúdanos a priorizar las acciones de seguridad para las colonias de la zona poniente de Monterrey. Tu opinión es anónima y verificable criptográficamente.",
    tipo: "ENCUESTA" as const,
    municipio: "Monterrey",
    colonia: "Zona Poniente",
    fechaInicio: "2026-03-15",
    fechaFin: "2026-04-10",
    totalVotos: 5_432,
    opciones: [
      { id: "o6", titulo: "Más patrullajes nocturnos", votos: 2_156 },
      { id: "o7", titulo: "Mejor iluminación en calles", votos: 1_843 },
      { id: "o8", titulo: "Botones de pánico comunitarios", votos: 1_433 },
    ],
    presupuesto: null,
  },
  {
    id: "pp-2026-mer-004",
    titulo: "Presupuesto Participativo 2026 — García Ginerés",
    descripcion:
      "Selecciona la obra prioritaria para tu colonia. El presupuesto asignado es de $1,800,000 MXN del Fondo de Infraestructura Social Municipal.",
    tipo: "PRESUPUESTO_PARTICIPATIVO" as const,
    municipio: "Mérida",
    colonia: "García Ginerés",
    fechaInicio: "2026-03-20",
    fechaFin: "2026-04-30",
    totalVotos: 956,
    opciones: [
      { id: "o9", titulo: "Drenaje pluvial en calle 25", votos: 423 },
      { id: "o10", titulo: "Parque lineal en Av. Colón", votos: 389 },
      { id: "o11", titulo: "Mercado municipal renovación", votos: 144 },
    ],
    presupuesto: 1_800_000,
  },
];

export const closedConsultas = [
  {
    id: "r-pp-2025-leon-001",
    titulo: "Presupuesto Participativo 2025 — Zona Norte",
    descripcion:
      "Se decidió la inversión de $3,200,000 MXN en la Zona Norte de León. Alumbrado público ganó con 45% de preferencia.",
    tipo: "PRESUPUESTO_PARTICIPATIVO" as const,
    municipio: "León",
    fechaCierre: "2025-12-15",
    totalVotos: 8_234,
    resultado: "Alumbrado público LED — 45% de preferencia",
    estado: "EN_PROGRESO" as const,
    merkleRoot: "a3f8c2d1e5b9f4a7c3d8e1f5b2a9c4d7e8f1a3b5c7d9e2f4a6b8c1d3e5f7a9b2",
    compromisos: [
      {
        descripcion: "Instalación de 340 luminarias LED en Blvd. Torres Landa",
        estado: "EN_PROGRESO" as const,
        progreso: 65,
      },
      {
        descripcion: "Sustitución de cableado en Av. Olímpica",
        estado: "PENDIENTE" as const,
        progreso: 0,
      },
    ],
  },
  {
    id: "r-cc-2025-mer-002",
    titulo: "Rehabilitación del Parque de la Mejorada",
    descripcion:
      "Consulta ciudadana sobre la rehabilitación integral del Parque de la Mejorada. Aprobada con 78% de votos a favor.",
    tipo: "CONSULTA_CIUDADANA" as const,
    municipio: "Mérida",
    fechaCierre: "2025-11-30",
    totalVotos: 4_567,
    resultado: "Aprobada — 78% a favor",
    estado: "COMPLETADO" as const,
    merkleRoot: "b4f9d3e2a6c1f8b5d7e3a9c4f1b8d2e6a7c3f5b9d1e4a8c2f6b3d5e7a1c9f4b8",
    compromisos: [
      {
        descripcion: "Rehabilitación de andadores y jardinería",
        estado: "COMPLETADO" as const,
        progreso: 100,
      },
      {
        descripcion: "Instalación de juegos infantiles inclusivos",
        estado: "COMPLETADO" as const,
        progreso: 100,
      },
    ],
  },
  {
    id: "r-en-2025-qro-003",
    titulo: "Encuesta de movilidad — Av. Universidad",
    descripcion:
      "Encuesta para determinar preferencias de movilidad en el corredor de Av. Universidad en Querétaro.",
    tipo: "ENCUESTA" as const,
    municipio: "Querétaro",
    fechaCierre: "2025-10-15",
    totalVotos: 6_789,
    resultado: "BRT preferido sobre metro ligero — 52% vs 31%",
    estado: "PENDIENTE" as const,
    merkleRoot: "c5a1d4e3b7f2c8a6d9e5b1f4a3c7d2e8b6f9a4c1d5e2b8f3a7c9d6e1b4f5a2c3",
    compromisos: [
      {
        descripcion: "Estudio de factibilidad BRT Av. Universidad",
        estado: "PENDIENTE" as const,
        progreso: 0,
      },
    ],
  },
];

export const platformStats = {
  totalVotos: 31_245,
  consultasRealizadas: 18,
  municipiosActivos: 8,
  ciudadanosVerificados: 14_892,
  tasaVerificacion: 99.7,
};

export const municipios = [
  { id: "mun-qro", nombre: "Querétaro", estado: "Querétaro" },
  { id: "mun-gdl", nombre: "Guadalajara", estado: "Jalisco" },
  { id: "mun-mty", nombre: "Monterrey", estado: "Nuevo León" },
  { id: "mun-mer", nombre: "Mérida", estado: "Yucatán" },
  { id: "mun-leon", nombre: "León", estado: "Guanajuato" },
  { id: "mun-pue", nombre: "Puebla", estado: "Puebla" },
  { id: "mun-oax", nombre: "Oaxaca de Juárez", estado: "Oaxaca" },
  { id: "mun-slp", nombre: "San Luis Potosí", estado: "San Luis Potosí" },
];

export function formatConsultaType(type: string): string {
  const labels: Record<string, string> = {
    PRESUPUESTO_PARTICIPATIVO: "Presupuesto",
    CONSULTA_CIUDADANA: "Consulta",
    ENCUESTA: "Encuesta",
    PLEBISCITO: "Plebiscito",
  };
  return labels[type] ?? type;
}

export function formatCompromisoStatus(status: string): string {
  const labels: Record<string, string> = {
    PENDIENTE: "Pendiente",
    EN_PROGRESO: "En progreso",
    COMPLETADO: "Completado",
    CANCELADO: "Cancelado",
  };
  return labels[status] ?? status;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat("es-MX").format(num);
}
