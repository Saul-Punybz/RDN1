export type Lang = "es" | "en";

export const nav = {
  es: [
    { href: "/servicios", label: "Servicios" },
    { href: "/impacto", label: "Impacto" },
    { href: "/empleos", label: "Empleos" },
    { href: "/blog", label: "Blog" },
    { href: "/contacto", label: "Contacto" }
  ],
  en: [
    { href: "/en/services", label: "Services" },
    { href: "/en/impact", label: "Impact" },
    { href: "/en/jobs", label: "Jobs" },
    { href: "/en/blog", label: "Blog" },
    { href: "/en/contact", label: "Contact" }
  ]
};

export const hero = {
  es: {
    eyebrow: "Reciclaje del Norte Inc. P.T.",
    title: "Infraestructura real para una economia circular en Puerto Rico.",
    subtitle:
      "Empresa puertorriquena con mas de 30 anos de experiencia, 200+ empleados y operaciones activas en toda la isla.",
    ctaPrimary: { href: "/servicios", label: "Ver servicios" },
    ctaSecondary: { href: "/contacto", label: "Solicitar cotizacion" }
  },
  en: {
    eyebrow: "Reciclaje del Norte Inc. P.T.",
    title: "Real infrastructure for a circular economy in Puerto Rico.",
    subtitle:
      "Worker-owned Puerto Rican company with 30+ years of experience, 200+ employees, and island-wide operations.",
    ctaPrimary: { href: "/en/services", label: "View services" },
    ctaSecondary: { href: "/en/contact", label: "Request quote" }
  }
};

export const stats = {
  es: [
    { label: "Empleados", value: "200+" },
    { label: "Anos de experiencia", value: "30+" },
    { label: "Facilidades activas", value: "4" }
  ],
  en: [
    { label: "Employees", value: "200+" },
    { label: "Years of experience", value: "30+" },
    { label: "Active facilities", value: "4" }
  ]
};

export const services = {
  es: [
    {
      title: "Trituracion de materiales",
      body: "Destruccion confidencial de documentos, empaques y materiales sensibles con protocolos estrictos de seguridad.",
      bullets: ["Confidencialidad 100%", "Servicio movil o en planta", "Certificados de cumplimiento"]
    },
    {
      title: "Decomiso de equipos electronicos",
      body: "Procesamiento seguro de activos tecnologicos con enfoque en proteccion de datos y manejo ambiental responsable.",
      bullets: ["Trituracion de discos", "Desmantelamiento de lineas", "Certificado de decomiso"]
    },
    {
      title: "Outsourcing operacional",
      body: "Equipos dedicados para gestionar desperdicios solidos en operaciones industriales, comerciales y municipales.",
      bullets: ["Mejora de tasa de reciclaje", "Consolidacion de suplidores", "Reduccion de costos"]
    },
    {
      title: "Logistica",
      body: "Flota y maquinaria propia para movimiento, clasificacion y procesamiento continuo de materiales reciclables.",
      bullets: ["Cobertura en toda la isla", "Contenedores y compactadores", "Coordinacion personalizada"]
    },
    {
      title: "Reciclaje municipal",
      body: "Programas municipales a la medida con consultoria, recuperacion de materiales y reportes detallados.",
      bullets: ["Carton, papel, vidrio y plasticos", "Informes mensuales", "Diseno de programas"]
    }
  ],
  en: [
    {
      title: "Confidential material destruction",
      body: "Secure destruction of sensitive documents and branded materials with strict chain-of-custody controls.",
      bullets: ["100% confidentiality", "Mobile or in-plant service", "Compliance certificates"]
    },
    {
      title: "Electronic equipment decommissioning",
      body: "Safe IT asset processing focused on data protection and environmentally responsible disposition.",
      bullets: ["Hard-drive shredding", "Line dismantling", "Decommission certificate"]
    },
    {
      title: "Operational outsourcing",
      body: "Dedicated teams to manage solid waste streams inside industrial, commercial and municipal operations.",
      bullets: ["Higher recycling rates", "Vendor consolidation", "Cost reduction"]
    },
    {
      title: "Logistics",
      body: "Own fleet and equipment for consistent movement, sorting and processing of recyclable materials.",
      bullets: ["Island-wide coverage", "Compactors and containers", "Custom routing"]
    },
    {
      title: "Municipal recycling",
      body: "Tailored municipal programs with consulting, materials recovery and detailed reporting.",
      bullets: ["Paper, cardboard, glass, plastics", "Monthly reports", "Program design"]
    }
  ]
};

export const facilities = {
  es: [
    { name: "Arecibo #1", info: "Bo. Higuillar calle Tiara, Arecibo, PR 00612" },
    { name: "Arecibo #2", info: "Operacion industrial de procesamiento y manejo" },
    { name: "Santurce", info: "Centro de servicio y manejo logistico" },
    { name: "Hatillo", info: "Carr. #2 KM 88.1 Ave. Coballes Gandia, Hatillo PR 00659" }
  ],
  en: [
    { name: "Arecibo #1", info: "Bo. Higuillar calle Tiara, Arecibo, PR 00612" },
    { name: "Arecibo #2", info: "Industrial processing and handling operation" },
    { name: "Santurce", info: "Service and logistics center" },
    { name: "Hatillo", info: "Carr. #2 KM 88.1 Ave. Coballes Gandia, Hatillo PR 00659" }
  ]
};

export const contact = {
  emailServices: "serviciosrdn@reciclajedelnorte.com",
  emailHr: "recursoshumanos@reciclajedelnorte.com",
  emailProjects: "luis@reciclajedelnorte.com",
  phones: ["787.262.1825", "787.262.0305", "787.726.0444"]
};

export const reports = {
  y2023: [
    { labelEs: "Toneladas recicladas", labelEn: "Recycled tons", value: "27,362" },
    { labelEs: "Arboles preservados", labelEn: "Trees preserved", value: "226,736" },
    { labelEs: "Galones de agua evitados", labelEn: "Gallons of water saved", value: "1,051,034,149" },
    { labelEs: "kWh ahorrados", labelEn: "kWh saved", value: "157,078,719" },
    { labelEs: "Toneladas metricas de CO2", labelEn: "Metric tons of CO2", value: "79,074" },
    { labelEs: "Camiones desviados de relleno", labelEn: "Trucks diverted from landfill", value: "3,908" }
  ],
  y2022: [
    { labelEs: "Toneladas recicladas", labelEn: "Recycled tons", value: "34,877" },
    { labelEs: "Arboles preservados", labelEn: "Trees preserved", value: "223,282" },
    { labelEs: "Galones de agua evitados", labelEn: "Gallons of water saved", value: "1,115,169,966" },
    { labelEs: "kWh ahorrados", labelEn: "kWh saved", value: "224,784,207" },
    { labelEs: "Toneladas metricas de CO2", labelEn: "Metric tons of CO2", value: "100,795" },
    { labelEs: "Camiones desviados de relleno", labelEn: "Trucks diverted from landfill", value: "1,724" }
  ]
};

export const jobs = {
  es: [
    {
      title: "Chofer Remolques - Logistica, Arecibo",
      summary: "Operacion de acarreo de materiales reciclables y cumplimiento de rutas en toda la isla.",
      requirements: ["Licencia categoria 9", "Licencia CSP", "Disponibilidad completa", "Experiencia previa"]
    },
    {
      title: "Operador - Operaciones, Arecibo/Hatillo",
      summary: "Segregacion, carga y procesamiento de materiales reciclables en planta.",
      requirements: ["Cuarto ano", "Experiencia operando equipo", "Disponibilidad inmediata"]
    }
  ],
  en: [
    {
      title: "Trailer Driver - Logistics, Arecibo",
      summary: "Material hauling operations and route execution across Puerto Rico.",
      requirements: ["Category 9 license", "CSP license", "Full availability", "Previous experience"]
    },
    {
      title: "Operator - Operations, Arecibo/Hatillo",
      summary: "Sorting, loading and processing recyclable materials at plant level.",
      requirements: ["High school diploma", "Equipment handling experience", "Immediate availability"]
    }
  ]
};

export const posts = [
  {
    slug: "puerto-rico-estrena-materiales-de-construccion",
    title: "Puerto Rico estrena materiales de construccion",
    excerptEs: "Lanzamiento de una linea de materiales de construccion reciclados en Puerto Rico.",
    excerptEn: "Launch of a recycled construction materials line in Puerto Rico.",
    date: "2025-09-03"
  },
  {
    slug: "que-es-la-ley-gramm-leach-bliley-como-te-afecta",
    title: "Que es la Ley Gramm-Leach-Bliley y como te afecta",
    excerptEs: "Puntos clave de cumplimiento para organizaciones que manejan informacion financiera.",
    excerptEn: "Key compliance points for organizations handling financial information.",
    date: "2024-02-08"
  },
  {
    slug: "reciclaje-y-disposicion-de-equipos-electronicos",
    title: "Reciclaje y disposicion de equipos electronicos",
    excerptEs: "Buenas practicas para disposicion segura y responsable de electronicos.",
    excerptEn: "Best practices for secure and responsible e-waste processing.",
    date: "2024-02-08"
  }
];

export function t<T>(lang: Lang, localized: { es: T; en: T }): T {
  return localized[lang];
}
