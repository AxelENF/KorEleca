export const TOTAL_REGIONAL_POPULATION = "431,344";
export const TOTAL_MUNICIPALITIES = 12;

export interface MunicipalityFaq {
  question: string;
  answer: string;
}

export interface MunicipalityInfo {
  slug: string;
  name: string;
  population: string;
  distance: string;
  visitNote: string;
  schedule: string;
  highlights: string;
  localities: string[];
  whyKorElec: string;
  faqs: MunicipalityFaq[];
}

export const SITE_CONFIG = {
  brandName: "KorElec.",
  baseUrl: "https://korelec.mx",
  parentBrand: "SnapGad Technology",
  tagline:
    "Centro Técnico Especializado en Electrónica, Pantallas, Audio y Cómputo",
  // =========================================================================
  // IMPORTANTE (Axel): Reemplaza este número con tu WhatsApp Business real
  // Formato internacional México sin signos: "52" + 10 dígitos (ej. "522491234567")
  // =========================================================================
  whatsappNumber: "522491000000",
  displayPhone: "+52 (249) 100 0000",
  email: "contacto@korelec.mx",
  address:
    "Av. 7 Oriente (frente al CIS), Col. La Villita, C.P. 75480, Tecamachalco, Puebla",
  shortLocation: "Av. 7 Oriente (frente al CIS), Tecamachalco",
  mapsUrl: "https://maps.app.goo.gl/J5m729GQ7VtQFtS8A",
  coordinates: {
    lat: 18.8805085,
    lng: -97.7266436,
  },
  socialProfiles: {
    // Reemplazar "" con la URL real en cuanto se creen las cuentas; se activan automáticamente en footer y JSON-LD sameAs
    facebook: "" as string,
    instagram: "" as string,
    tiktok: "" as string,
    youtube: "" as string,
    googleBusiness: "https://maps.app.goo.gl/J5m729GQ7VtQFtS8A" as string,
  },
  googleReviews: {
    // Activar cuando Google Business Profile supere 15 reseñas reales para inyectar AggregateRating sin penalización
    ratingValue: null as number | null,
    reviewCount: null as number | null,
  },
  hours: [
    "Lunes a Viernes: 9:30 AM – 7:00 PM",
    "Sábados: 10:00 AM – 4:00 PM",
  ],
  municipalities: [
    "Tecamachalco",
    "Quecholac",
    "Palmarito Tochapan",
    "Palmar de Bravo",
    "Yehualtepec",
    "Tochtepec",
    "San Salvador Huixcolotla",
    "Acatzingo",
    "Tlacotepec de Benito Juárez",
    "Los Reyes de Juárez",
    "General Felipe Ángeles",
    "Cuapiaxtla de Madero",
    "Xochitlán Todos Santos",
  ],
  municipalitiesData: [
    {
      slug: "tecamachalco",
      name: "Tecamachalco",
      population: "80,771",
      distance: "Sede Principal (Frente al CIS)",
      visitNote: "Pre-orientación por WhatsApp sin costo antes de venir",
      schedule:
        "Recepción directa frente al CIS: L–V 9:30 AM – 7:00 PM · Sáb 10:00 AM – 4:00 PM",
      highlights:
        "Smart TV, audio profesional, compraventa de equipos y pólizas para hoteles/escuelas",
      localities: [
        "Centro y Col. La Villita",
        "San Mateo Tlaixpan",
        "Santiago Alseseca",
        "Santa Rosa y Lomas de Romero",
      ],
      whyKorElec:
        "Nuestro taller físico está en Av. 7 Oriente justo frente al CIS. Recibimos tu equipo con 3 fotografías al ingreso, recibo con folio digital y más de 28 años de experiencia práctica en banco.",
      faqs: [
        {
          question: "¿Dónde está exactamente KorElec. en Tecamachalco?",
          answer:
            "En Av. 7 Oriente, Col. La Villita, justo frente al CIS de Tecamachalco (C.P. 75480), con atención directa de Lunes a Viernes de 9:30 AM a 7:00 PM y Sábados de 10:00 AM a 4:00 PM.",
        },
        {
          question: "¿Puedo preguntar primero por WhatsApp antes de llevar mi pantalla?",
          answer:
            "Sí. Mándanos foto o video corto de la falla por WhatsApp; te orientamos de inmediato si tiene reparación probable o si la compramos para que vengas a la segura.",
        },
      ],
    },
    {
      slug: "quecholac-palmarito",
      name: "Quecholac y Palmarito Tochapan",
      population: "51,605",
      distance: "A 15–20 min del taller",
      visitNote: "Pre-orientación por WhatsApp antes de trasladar tu equipo",
      schedule:
        "Atención directa frente al CIS (L–S) con cita rápida por WhatsApp",
      highlights:
        "Reparación de pantallas Smart TV y mantenimiento de audio de potencia para eventos",
      localities: [
        "Quecholac Centro",
        "Palmarito Tochapan",
        "San Simón de Bravo",
        "Guadalupe Enríquez",
      ],
      whyKorElec:
        "A menos de 20 minutos frente al CIS en Tecamachalco, atendemos tanto hogares de Quecholac y Palmarito Tochapan como sonideros y salones de eventos que necesitan fechas puntuales y garantía escrita.",
      faqs: [
        {
          question: "¿Cómo puedo revisar si conviene traer mi tele desde Palmarito Tochapan o Quecholac?",
          answer:
            "Escríbenos por WhatsApp con foto del problema o de la etiqueta trasera antes de salir. Te orientamos gratis si el panel está sano para que no des vuelta en balde.",
        },
        {
          question: "¿Reparan bafles activos y amplificadores para eventos de Quecholac?",
          answer:
            "Sí. Revisamos fuentes conmutadas, salidas de potencia y etapas térmicas para sonideros, iglesias y salones con fecha de entrega clara antes de tus eventos.",
        },
      ],
    },
    {
      slug: "palmar-de-bravo",
      name: "Palmar de Bravo",
      population: "46,525",
      distance: "A 20 min del taller",
      visitNote: "Pre-orientación por WhatsApp + recepción ágil frente al CIS",
      schedule:
        "Recepción directa en taller L–V 9:30 AM – 7:00 PM · Sáb 10:00 AM – 4:00 PM",
      highlights:
        "Reparación de fuentes de poder, tiras LED y tarjetas Main en banco",
      localities: [
        "Palmar de Bravo Centro",
        "Cuacnopalan",
        "San Miguel Xaltepec",
        "Bellavista de Victoria",
      ],
      whyKorElec:
        "En Palmar de Bravo y Cuacnopalan muchas pantallas se dañan por variaciones de voltaje. A 20 minutos frente al CIS medimos fuentes y tiras LED completas con garantía escrita de 30 a 90 días.",
      faqs: [
        {
          question: "¿Atienden clientes de Cuacnopalan y Palmar de Bravo?",
          answer:
            "Sí. Estamos a 20 minutos en Tecamachalco frente al CIS. Mándanos video corto por WhatsApp antes de venir para apartar tu turno de recepción.",
        },
        {
          question: "¿Pueden revisar una TV que ya llevaron a otro lado y dijeron que es tarjeta?",
          answer:
            "Sí, revisamos primero la fuente y tarjetas recuperables antes de sugerir un reemplazo completo.",
        },
      ],
    },
    {
      slug: "yehualtepec",
      name: "Yehualtepec",
      population: "25,073",
      distance: "A 15 min del taller",
      visitNote: "Pre-orientación por WhatsApp sin costo antes de viajar",
      schedule:
        "Recepción directa frente al CIS: L–V 9:30 AM – 7:00 PM · Sáb 10:00 AM – 4:00 PM",
      highlights:
        "Cambio de tiras LED (Backlight), compra de TVs dañadas y PCs de escritorio",
      localities: [
        "Yehualtepec Centro",
        "San Gabriel Tetzoyocan",
        "San Mateo Zoyamazalco",
        "Rancho Chico",
      ],
      whyKorElec:
        "A solo 15 minutos de Tecamachalco, ofrecemos a familias de Yehualtepec una alternativa seria con folio digital, presupuesto previo por WhatsApp y compraventa de pantallas descompuestas.",
      faqs: [
        {
          question: "¿Compran pantallas Smart TV descompuestas si voy desde Yehualtepec?",
          answer:
            "Sí. Envíanos foto de la etiqueta trasera y del estado físico por WhatsApp para darte oferta el mismo día antes de que vengas al local.",
        },
        {
          question: "¿Cuánto cuesta la revisión en taller?",
          answer:
            "El diagnóstico en taller cuesta $150–$250 MXN según tamaño del equipo y se descuenta al 100% si autorizas la reparación.",
        },
      ],
    },
    {
      slug: "tochtepec",
      name: "Tochtepec",
      population: "21,645",
      distance: "A 18 min del taller",
      visitNote: "Pre-orientación previa por WhatsApp + cita sin filas",
      schedule:
        "Recepción directa frente al CIS: L–V 9:30 AM – 7:00 PM · Sáb 10:00 AM – 4:00 PM",
      highlights:
        "Reparación de pantallas familiares, equipos de sonido y redes comerciales",
      localities: [
        "Tochtepec Centro",
        "San Lorenzo Ometepec",
        "San Martín Caltenco",
        "San Bartolomé Tepetlacaltechco",
      ],
      whyKorElec:
        "Atendemos a familias y comercios de Tochtepec y San Lorenzo Ometepec a 18 minutos en Tecamachalco, con recibo fotográfico claro y fechas puntuales.",
      faqs: [
        {
          question: "¿Cómo traslado sin riesgo una pantalla grande desde Tochtepec?",
          answer:
            "Te damos recomendaciones rápidas por WhatsApp para llevarla acostada sobre cobija acolchada y la recibimos de inmediato al llegar frente al CIS.",
        },
        {
          question: "¿Qué incluye la revisión técnica?",
          answer:
            "Desarme limpio en banco, medición de voltajes y tiras LED, 3 fotografías de respaldo y presupuesto por escrito ($150–$250 MXN abonables al 100% al reparar).",
        },
      ],
    },
    {
      slug: "san-salvador-huixcolotla",
      name: "San Salvador Huixcolotla",
      population: "16,790",
      distance: "A 15 min del taller",
      visitNote: "Atención prioritaria a comercios con cita por WhatsApp",
      schedule:
        "Recepción directa frente al CIS (L–S) · Soporte en sitio para pólizas B2B",
      highlights:
        "Atención rápida a comercios, pantallas, equipos de cómputo y audio",
      localities: [
        "San Salvador Huixcolotla Centro",
        "Corredor Central de Abasto",
        "Barrio San Antonio",
        "Zona Comercial Carretera Federal",
      ],
      whyKorElec:
        "Los comerciantes de Huixcolotla necesitan rapidez, facturación fiscal y equipos confiables para punto de venta, pantallas, redes WiFi y audio comercial.",
      faqs: [
        {
          question: "¿Facturan reparaciones y redes WiFi para bodegas o locales en Huixcolotla?",
          answer:
            "Sí. Emitimos factura fiscal RFC, aceptamos terminal bancaria y realizamos instalación de cableado UTP certificado bajo cotización formal.",
        },
        {
          question: "¿Qué tan lejos quedan de Huixcolotla?",
          answer:
            "Estamos a solo 15 minutos por carretera hacia Tecamachalco, justo frente al CIS en Av. 7 Oriente.",
        },
      ],
    },
    {
      slug: "acatzingo",
      name: "Acatzingo",
      population: "63,743",
      distance: "A 22 min del taller",
      visitNote: "Pre-orientación por WhatsApp para venir a la segura",
      schedule:
        "Recepción directa frente al CIS: L–V 9:30 AM – 7:00 PM · Sáb 10:00 AM – 4:00 PM",
      highlights:
        "Reparación de Smart TV 4K, audio de alta potencia, redes empresariales y compraventa",
      localities: [
        "Acatzingo de Hidalgo Centro",
        "Actipan de Morelos",
        "San Sebastián Villanueva",
        "Progreso de Juárez",
      ],
      whyKorElec:
        "A solo 22 minutos de Acatzingo, te ofrecemos más de 28 años de experiencia práctica en banco, juego completo de tiras LED nuevas, 3 fotos al ingreso y garantía por escrito de hasta 90 días.",
      faqs: [
        {
          question: "¿Vale la pena traer mi pantalla desde Acatzingo hasta KorElec. Tecamachalco?",
          answer:
            "Totalmente: estamos a 22 minutos frente al CIS y evitamos que pagues parches de un solo foco que vuelven a fallar al mes. Aquí recibes folio, fotos y garantía escrita.",
        },
        {
          question: "¿Atienden escuelas, hoteles o consultorios en Acatzingo?",
          answer:
            "Sí. Contamos con pólizas preventivas mensuales para proyectores escolares, pantallas de hotel y redes WiFi comerciales con facturación fiscal.",
        },
      ],
    },
    {
      slug: "tlacotepec-de-benito-juarez",
      name: "Tlacotepec de Benito Juárez",
      population: "54,757",
      distance: "A 25 min por Federal 150",
      visitNote: "Pre-orientación por WhatsApp antes de salir de Tlacotepec",
      schedule:
        "Recepción directa frente al CIS: L–V 9:30 AM – 7:00 PM · Sáb 10:00 AM – 4:00 PM",
      highlights:
        "Reparación de Smart TVs gran formato, equipos de sonido y pólizas escolares/B2B",
      localities: [
        "Tlacotepec Centro",
        "San Marcos Tlacoyalco",
        "Santo Nombre",
        "Santa María la Alta",
      ],
      whyKorElec:
        "Por la Carretera Federal 150 conectamos Tlacotepec y San Marcos Tlacoyalco en 25 minutos con nuestro taller en Tecamachalco, ofreciendo atención formal, orden y garantía escrita.",
      faqs: [
        {
          question: "¿Puedo confirmar primero si mi tele tiene arreglo antes de ir desde Tlacotepec?",
          answer:
            "Claro. Envíanos foto o video de la falla por WhatsApp antes de salir de Tlacotepec o San Marcos Tlacoyalco y te orientamos el mismo día.",
        },
        {
          question: "¿Compran televisiones descompuestas en Tlacotepec?",
          answer:
            "Sí, mándanos foto de la etiqueta trasera por WhatsApp; si te conviene la oferta, la traes directo a recepción y te pagamos al momento tras revisión rápida.",
        },
      ],
    },
    {
      slug: "los-reyes-de-juarez",
      name: "Los Reyes de Juárez",
      population: "30,021",
      distance: "A 18 min del taller",
      visitNote: "Pre-orientación WhatsApp + recepción rápida frente al CIS",
      schedule:
        "Recepción directa frente al CIS: L–V 9:30 AM – 7:00 PM · Sáb 10:00 AM – 4:00 PM",
      highlights:
        "Pantallas LED/4K, mantenimiento de PC de escritorio, audio y compraventa",
      localities: [
        "Los Reyes de Juárez Centro",
        "Concordia Aquiles Serdán",
        "Benito Juárez",
        "Vicente Guerrero",
      ],
      whyKorElec:
        "Para hogares y negocios de Los Reyes de Juárez, KorElec. elimina el riesgo de talleres sin comprobantes: cada equipo entra con folio, 3 fotos y presupuesto autorizado por WhatsApp.",
      faqs: [
        {
          question: "¿Tienen diagnóstico para pantallas Samsung, LG y Hisense si voy de Los Reyes?",
          answer:
            "Sí. Trabajamos diariamente las principales marcas (Samsung, LG, Hisense, TCL, Sony, Philips) a solo 18 minutos de Los Reyes de Juárez.",
        },
        {
          question: "¿Pueden facturar servicio técnico o mantenimiento de PCs para negocio?",
          answer:
            "Sí, emitimos factura fiscal y recibimos pagos con tarjeta en terminal o transferencia bancaria.",
        },
      ],
    },
    {
      slug: "general-felipe-angeles",
      name: "General Felipe Ángeles",
      population: "22,694",
      distance: "A 25 min del taller",
      visitNote: "Pre-orientación por WhatsApp antes de viajar a Tecamachalco",
      schedule:
        "Recepción directa frente al CIS: L–V 9:30 AM – 7:00 PM · Sáb 10:00 AM – 4:00 PM",
      highlights:
        "Servicio especializado en TVs con falla de LEDs/fuente y equipos de sonido",
      localities: [
        "San Pablo de las Tunas",
        "Santa Úrsula Chiconquiac",
        "Santiago Tenango",
        "Candelaria Portezuelo",
      ],
      whyKorElec:
        "Para familias de San Pablo de las Tunas y General Felipe Ángeles que buscan un taller serio a 25 minutos, ofrecemos diagnóstico real en banco sin adivinar fallas.",
      faqs: [
        {
          question: "¿Cómo funciona si vengo desde San Pablo de las Tunas o Santa Úrsula?",
          answer:
            "Escríbenos por WhatsApp con el síntoma o foto antes de viajar; apartamos tu recepción frente al CIS y te avisamos por WhatsApp en cuanto esté el presupuesto.",
        },
        {
          question: "¿No reparan nada sin mi permiso?",
          answer:
            "Correcto: ninguna reparación inicia hasta que tú apruebas el presupuesto exacto por WhatsApp.",
        },
      ],
    },
    {
      slug: "cuapiaxtla-de-madero",
      name: "Cuapiaxtla de Madero",
      population: "10,542",
      distance: "A 15 min del taller",
      visitNote: "Atención express por WhatsApp + entrega frente al CIS",
      schedule:
        "Recepción directa frente al CIS: L–V 9:30 AM – 7:00 PM · Sáb 10:00 AM – 4:00 PM",
      highlights:
        "Cambio rápido de backlight, fuentes conmutadas y venta de TVs y PCs garantizadas",
      localities: [
        "Cuapiaxtla de Madero Centro",
        "Miguel Negrete",
        "Zona Carretera Federal Puebla–Tehuacán",
      ],
      whyKorElec:
        "Cuapiaxtla de Madero está a escasos 15 minutos sobre el corredor Puebla–Tehuacán. Atendemos rápido frente al CIS tanto reparaciones como compraventa con garantía.",
      faqs: [
        {
          question: "¿Cuánto tardan en diagnosticar una pantalla llevada desde Cuapiaxtla de Madero?",
          answer:
            "Normalmente entregamos dictamen y presupuesto por WhatsApp dentro de las primeras 24 a 48 horas hábiles tras el ingreso al taller.",
        },
        {
          question: "¿Venden pantallas ya reparadas o PCs de escritorio para oficina?",
          answer:
            "Sí. Contamos con equipos restaurados con garantía escrita de 90 días y aceptamos pantallas descompuestas a cuenta.",
        },
      ],
    },
    {
      slug: "xochitlan-todos-santos",
      name: "Xochitlán Todos Santos",
      population: "7,178",
      distance: "A 18 min del taller",
      visitNote: "Pre-orientación por WhatsApp sin costo antes de venir",
      schedule:
        "Recepción directa frente al CIS: L–V 9:30 AM – 7:00 PM · Sáb 10:00 AM – 4:00 PM",
      highlights:
        "Reparación de pantallas LED/Smart TV, audio familiar y compra de TVs averiadas",
      localities: [
        "Xochitlán Todos Santos Centro",
        "San Jerónimo Alfaro",
        "Zonas rurales aledañas",
      ],
      whyKorElec:
        "Evitamos que las familias de Xochitlán Todos Santos tengan que viajar hasta Puebla capital: a solo 18 minutos en Tecamachalco tienen taller serio con +28 años de experiencia y garantía escrita.",
      faqs: [
        {
          question: "¿Puedo consultar mi falla por WhatsApp antes de bajar desde Xochitlán?",
          answer:
            "Sí. Mándanos foto o video corto del síntoma; te orientamos de inmediato para que vengas al CIS con total seguridad.",
        },
        {
          question: "¿Tienen garantía escrita aunque viva en Xochitlán?",
          answer:
            "Sí. Toda reparación electrónica incluye garantía escrita de 30 a 90 días respaldada con tu folio digital de recepción.",
        },
      ],
    },
  ] satisfies MunicipalityInfo[],
} as const;

export function getActiveSameAs(): string[] {
  return Object.values(SITE_CONFIG.socialProfiles).filter(
    (url): url is string => Boolean(url && url.trim().length > 0)
  );
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export const BRANDS = [
  "SAMSUNG",
  "LG",
  "SONY",
  "HISENSE",
  "TCL",
  "PHILIPS",
  "PANASONIC",
  "JBL",
  "BOSE",
  "YAMAHA",
  "QSC",
  "DELL",
] as const;

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  priceRange: string;
  warranty: string;
  symptomsSolved: string[];
  highlight: string;
  href: string;
  whatsappMsg: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "pantallas",
    index: "01",
    title: "Pantallas Smart TV, LED y 4K",
    category: "Taller Principal",
    description:
      "Revisamos primero antes de gastar: cambiamos juegos completos de tiras LED, reparamos fuentes de poder y tarjetas Main cuando tienen arreglo, o sustituimos tarjeta solo cuando el daño lo exige.",
    priceRange:
      "$700 – $2,200 MXN mano de obra + refacción (según pulgadas)",
    warranty: "30 a 90 días por escrito sobre etapa reparada",
    symptomsSolved: [
      "Se escucha el audio pero la pantalla se ve negra o muy oscura",
      "Imagen con tinte azulado, manchas blancas o parpadeo constante",
      "No enciende o solo parpadea el LED rojo de standby",
      "Se reinicia en el logo o falla en entradas HDMI / WiFi",
    ],
    highlight: "Garantía 30–90 días",
    href: "/servicios#pantallas",
    whatsappMsg:
      "Hola KorElec., quiero cotizar la revisión de una pantalla Smart TV / LED.",
  },
  {
    id: "audio",
    index: "02",
    title: "Audio Doméstico y Profesional",
    category: "Electrónica de Potencia",
    description:
      "Reparación y mantenimiento preventivo de bocinas activas, amplificadores, consolas y bafles para hogares, sonideros, iglesias y salones.",
    priceRange: "$500 – $1,400 doméstico · $1,500 – $8,000 audio pro",
    warranty: "30 a 60 días sobre reparación electrónica",
    symptomsSolved: [
      "Amplificador entra en modo protección o no da salida",
      "Bocina activa distorsiona, mete zumbido o pierde potencia",
      "Mantenimiento preventivo y limpieza antes de temporada de fiestas",
      "Reparación de fuentes y salidas de consolas mezcladoras",
    ],
    highlight: "Alta potencia",
    href: "/servicios#audio",
    whatsappMsg:
      "Hola KorElec., necesito revisión o mantenimiento para equipo de audio / sonido.",
  },
  {
    id: "compraventa",
    index: "03",
    title: "Compraventa de TVs y PCs de Escritorio",
    category: "Equipos Garantizados",
    description:
      "Compramos tu TV descompuesta (pantalla con display sano o para tarjetas) y vendemos pantallas restauradas y PCs de escritorio con garantía escrita.",
    priceRange:
      "Compra TV dañada: $300–$900 · Equipos listos: $2,800–$6,500 MXN",
    warranty: "90 días por escrito en equipos restaurados",
    symptomsSolved: [
      "Compra inmediata de Smart TV apagada, sin imagen o estrellada reciente",
      "Pantallas restauradas probadas en banco listas para estrenar",
      "PCs de escritorio corporativas con SSD nuevo para oficina, escuela o negocio",
      "Toma de equipo descompuesto a cuenta por uno funcionando",
    ],
    highlight: "Pago el mismo día",
    href: "/compraventa",
    whatsappMsg:
      "Hola KorElec., me interesa vender una TV descompuesta o cotizar un equipo garantizado.",
  },
  {
    id: "atencion-regional",
    index: "04",
    title: "Pre-Orientación y Atención Regional (12 Municipios)",
    category: "Cobertura Regional",
    description:
      "Antes de viajar desde municipios vecinos, envíanos foto o video por WhatsApp para decirte si tu equipo tiene arreglo y recibirte con cita ágil frente al CIS en Tecamachalco.",
    priceRange: "Pre-orientación por WhatsApp sin costo · Recepción frente al CIS",
    warranty: "Registro con 3 fotos + folio al ingresar",
    symptomsSolved: [
      "No das vueltas en balde: revisamos primero foto/video por WhatsApp",
      "Atención ágil a familias y técnicos de Acatzingo, Tlacotepec, Quecholac y la región",
      "Entrega probada y encendida frente a ti en mostrador",
    ],
    highlight: "12 Municipios",
    href: "/cobertura",
    whatsappMsg:
      "Hola KorElec., escribo desde un municipio cercano y quiero orientación antes de llevar mi equipo.",
  },
  {
    id: "polizas",
    index: "05",
    title: "Pólizas de Mantenimiento Comercial (B2B)",
    category: "Hoteles, Escuelas y Negocios",
    description:
      "Contratos mensuales preventivos y correctivos para pantallas, proyectores escolares y audio institucional con atención prioritaria, terminal y factura.",
    priceRange:
      "Desde $1,500 hasta $5,000 MXN / mes (según parque de equipos)",
    warranty: "Atención prioritaria y bitácora de servicio",
    symptomsSolved: [
      "Limpieza interna y revisión térmica de proyectores escolares y aulas",
      "Mantenimiento periódico de pantallas en habitaciones de hoteles y restaurantes",
      "Facturación fiscal y pagos con terminal bancaria",
    ],
    highlight: "Facturación RFC",
    href: "/polizas-empresas",
    whatsappMsg:
      "Hola KorElec., quiero información sobre pólizas de mantenimiento para mi negocio o escuela.",
  },
  {
    id: "redes",
    index: "06",
    title: "Redes Comerciales y WiFi Certificado",
    category: "Infraestructura",
    description:
      "Cableado estructurado certificado con reporte de prueba, cobertura WiFi empresarial/mesh y soporte técnico para oficinas, clínicas y comercios.",
    priceRange: "Proyectos desde $3,500 MXN (cotización tras levantamiento)",
    warranty: "Certificación de nodos con tester profesional",
    symptomsSolved: [
      "Red de clientes separada de red interna en comercios y consultorios",
      "Eliminación de zonas muertas con sistemas WiFi Mesh / Access Points",
      "Cableado UTP ordenado y certificado con reporte técnico",
    ],
    highlight: "Certificado con tester",
    href: "/polizas-empresas#redes",
    whatsappMsg:
      "Hola KorElec., necesito cotizar instalación o mejora de red / WiFi comercial.",
  },
];

export interface PricingMode {
  id: string;
  title: string;
  shortLabel: string;
  priceTag: string;
  badge: string;
  summary: string;
  features: string[];
  ctaText: string;
  whatsappMsg: string;
}

export const PRICING_MODES: PricingMode[] = [
  {
    id: "diagnostico",
    title: "Diagnóstico y Reparación",
    shortLabel: "Taller Electrónico",
    priceTag: "$150 – $250 MXN",
    badge: "100% Abonable",
    summary:
      "Revisamos tu equipo a fondo en taller con 3 fotos al ingreso, recibo con folio y presupuesto claro por WhatsApp. Si decides arreglarlo, la revisión se descuenta completa del total.",
    features: [
      "Revisión honesta de tiras LED, fuente y tarjeta sin adivinar fallas",
      "3 fotografías de respaldo y folio digital de seguimiento",
      "Presupuesto claro por WhatsApp antes de tocar cualquier refacción",
      "Garantía por escrito de 30 a 90 días sobre la etapa reparada",
    ],
    ctaText: "Agendar revisión por WhatsApp",
    whatsappMsg:
      "Hola KorElec., quiero llevar un equipo a diagnóstico frente al CIS.",
  },
  {
    id: "compramos-tv",
    title: "Compramos tu TV Descompuesta",
    shortLabel: "Compraventa Directa",
    priceTag: "Cotización el mismo día",
    badge: "Pago inmediato",
    summary:
      "No guardes ni regales esa pantalla apagada, sin imagen o estrellada. Evaluamos el modelo por WhatsApp y te hacemos una oferta justa en efectivo o transferencia.",
    features: [
      "Compramos Smart TVs con falla de encendido, tiras LED o tarjetas",
      "Recibimos también pantallas estrelladas recientes para refacciones",
      "Evaluación rápida enviando foto de la etiqueta trasera por WhatsApp",
      "Opción de tomarla a cuenta por una pantalla restaurada con garantía",
    ],
    ctaText: "Cotizar mi TV descompuesta",
    whatsappMsg:
      "Hola KorElec., quiero vender una TV descompuesta. Les envío modelo y falla:",
  },
  {
    id: "poliza-b2b",
    title: "Póliza Mensual Comercial (B2B)",
    shortLabel: "Hoteles, Escuelas y Empresas",
    priceTag: "Desde $1,500 / mes",
    badge: "Con Factura RFC",
    summary:
      "Estabilidad total para hoteles, universidades, restaurantes y clínicas. Mantenimiento preventivo programado de pantallas, proyectores, audio y red sin frenar tu operación.",
    features: [
      "Limpieza interna y revisión térmica preventiva programada",
      "Atención prioritaria en taller ante fallas urgentes",
      "Descuentos preferenciales en refacciones y mano de obra mayor",
      "Pago con terminal bancaria y facturación fiscal mensual",
    ],
    ctaText: "Solicitar propuesta B2B",
    whatsappMsg:
      "Hola KorElec., me interesa cotizar una póliza mensual de mantenimiento para mi empresa.",
  },
  {
    id: "atencion-regional",
    title: "Pre-Orientación Regional",
    shortLabel: "12 Municipios · WhatsApp",
    priceTag: "Sin costo previo",
    badge: "12 Municipios",
    summary:
      "¿Vienes de Acatzingo, Tlacotepec, Quecholac, Palmar de Bravo o Huixcolotla? Mándanos video corto por WhatsApp antes de salir para confirmarte viabilidad y horario frente al CIS.",
    features: [
      "Evaluación preliminar con foto o video antes de viajar",
      "Recepción directa frente al CIS sin filas ni esperas",
      "Consejos para transportar tu pantalla de forma segura en tu vehículo",
      "Entrega encendida y probada frente a ti en mostrador",
    ],
    ctaText: "Consultar antes de ir",
    whatsappMsg:
      "Hola KorElec., escribo desde un municipio cercano y quiero pre-orientación antes de llevar mi equipo.",
  },
];

export interface StandardCard {
  index: string;
  title: string;
  description: string;
}

export const STANDARDS: StandardCard[] = [
  {
    index: "01",
    title: "Evidencia al Ingreso",
    description:
      "Tomamos 3 fotografías de tu equipo al recibirlo (estado frontal, etiqueta de serie y carcasa) ligadas a tu folio digital.",
  },
  {
    index: "02",
    title: "Cero Sorpresas",
    description:
      "Ninguna reparación avanza sin tu confirmación expresa por WhatsApp sobre el presupuesto y alcance exacto.",
  },
  {
    index: "03",
    title: "Fechas Puntuales",
    description:
      "Confirmamos tu fecha de entrega únicamente con diagnóstico completo y refacción confirmada, con aviso preventivo automático.",
  },
  {
    index: "04",
    title: "Terminal y Factura",
    description:
      "Aceptamos efectivo, transferencia y tarjeta bancaria, además de emitir factura fiscal para comercios, hoteles e instituciones.",
  },
];

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  municipality: string;
  serviceTag: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Mi Smart TV de 55 pulgadas se escuchaba pero se quedó negra la pantalla. En otro lado me querían cobrar casi lo de una tele nueva; en KorElec. repararon los LEDs, me mandaron fotos por WhatsApp y quedó perfecta con garantía escrita.",
    author: "Carlos Mendoza",
    role: "Cliente Particular",
    municipality: "Tecamachalco Centro",
    serviceTag: 'Reparación Smart TV 55"',
  },
  {
    quote:
      "Nos salvaron dos amplificadores de audio antes de un evento en fin de semana. El trato en recepción es súper ordenado, te dan tu folio con fecha clara y cumplen exactamente cuando prometen.",
    author: "Ricardo Flores",
    role: "Sonido & Eventos",
    municipality: "Palmarito Tochapan",
    serviceTag: "Audio Profesional",
  },
  {
    quote:
      "Contratamos el servicio preventivo para los proyectores y pantallas del plantel con facturación. Tener un taller formal frente al CIS que responde rápido y entrega comprobante nos resolvió un dolor de cabeza enorme.",
    author: "Mtra. Laura Sánchez",
    role: "Coordinación Administrativa",
    municipality: "Quecholac, Puebla",
    serviceTag: "Póliza Institucional",
  },
  {
    quote:
      "Les mandé video de mi pantalla de 65 pulgadas por WhatsApp desde Huixcolotla antes de salir. Me confirmaron que sí tenía arreglo, la traje directo frente al CIS y me la entregaron probada y funcionando con el precio acordado.",
    author: "Miguel Ángel Juárez",
    role: "Comerciante",
    municipality: "San Salvador Huixcolotla",
    serviceTag: 'Smart TV 65" · Huixcolotla',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question:
      "¿Mi pantalla se escucha pero se ve negra o azulada, tiene arreglo en Tecamachalco?",
    answer:
      "Sí. En la mayoría de los casos la pantalla por dentro está sana y solo fallaron las tiras de luz LED o la fuente de poder. Aquí frente al CIS la revisamos primero y te damos presupuesto claro con garantía escrita de 30 a 90 días.",
  },
  {
    question: "¿Cuánto cuesta la revisión técnica y cómo funciona?",
    answer:
      "El diagnóstico técnico formal cuesta entre $150 y $250 MXN según el tipo y tamaño del equipo. Si autorizas la reparación tras recibir tu presupuesto por WhatsApp, ese monto se abona al 100% al costo final.",
  },
  {
    question: "¿Compran pantallas Smart TV descompuestas en Tecamachalco?",
    answer:
      "Sí. Compramos pantallas apagadas, sin imagen o incluso con display estrellado reciente para aprovechamiento de tarjetas originales. Solo envíanos foto de la etiqueta trasera por WhatsApp para cotizarla el mismo día.",
  },
  {
    question:
      "¿Atienden clientes de Acatzingo, Tlacotepec, Quecholac, Palmar de Bravo o Huixcolotla?",
    answer:
      "Sí. Atendemos en nuestro taller físico frente al CIS en Tecamachalco a clientes de los 12 municipios de la región. Puedes enviarnos primero foto o video de tu falla por WhatsApp para orientarte sin costo antes de viajar y que vengas a la segura.",
  },
  {
    question: "¿Reparan pantallas con el vidrio o display estrellado?",
    answer:
      "En la gran mayoría de modelos, reemplazar un panel estrellado cuesta casi lo mismo que una televisión nueva, por lo que no conviene al cliente. En esos casos realizamos el diagnóstico transparente y te ofrecemos comprar la tele para refacciones o tomarla a cuenta por una pantalla reacondicionada con garantía.",
  },
  {
    question:
      "¿Facturan servicios, redes o pólizas de mantenimiento para hoteles y escuelas?",
    answer:
      "Sí. Operamos con terminal bancaria y facturación fiscal para empresas, hoteles, universidades, restaurantes y comercios, respaldados tecnológicamente por SnapGad Technology.",
  },
];

export interface GuideStep {
  title: string;
  detail: string;
}

export interface TechnicalGuide {
  slug: string;
  tag: string;
  readTime: string;
  updatedDate: string;
  title: string;
  metaDescription: string;
  directAnswer: string;
  costSummary: string;
  steps: GuideStep[];
  bullets: string[];
  relatedSlugs: string[];
  ctaText: string;
  whatsappMsg: string;
}

export const TECHNICAL_GUIDES: TechnicalGuide[] = [
  {
    slug: "smart-tv-se-escucha-pero-pantalla-negra",
    tag: "Fallas Smart TV",
    readTime: "3 min lectura",
    updatedDate: "2026-12-02",
    title:
      "Por qué tu Smart TV se escucha pero se ve negra o azulada (y cuánto cuesta repararla)",
    metaDescription:
      "Descubre por qué tu pantalla Smart TV tiene audio pero no da imagen en Tecamachalco, cómo probar el display con linterna en 10 segundos y cuánto cuesta cambiar las tiras LED.",
    directAnswer:
      "Cuando una pantalla Smart TV emite audio y responde al control pero la imagen está completamente negra, muy tenue o con tinte azul/morado, el panel de video suele estar intacto y la falla corresponde en el 90% de los casos al sistema de retroiluminación LED (backlight) o a su etapa elevadora en la fuente.",
    costSummary:
      "Diagnóstico $150–$250 MXN (100% abonable) · Reparación típica de tiras LED completas entre $750 y $2,200 MXN según pulgadas, con garantía escrita de 30 a 90 días.",
    steps: [
      {
        title: "Realiza la prueba rápida de la linterna sin abrir tu TV",
        detail:
          "Enciende la televisión y acerca la linterna de tu celular casi pegada al panel. Si alcanzas a ver letras o siluetas muy oscuras moviéndose, el display está completamente sano.",
      },
      {
        title: "Revisión de fuente y tiras LED en taller",
        detail:
          "En KorElec. medimos el voltaje del driver LED y probamos tira por tira para confirmar si falló la retroiluminación o la etapa elevadora de la fuente de poder.",
      },
      {
        title: "Sustitución del juego completo de tiras nuevas y calibración",
        detail:
          "Cambiamos el kit completo de regletas LED nuevas (nunca puentes ni parches de un solo foco) y ajustamos la corriente para extender su vida útil antes de entregar con garantía escrita.",
      },
    ],
    bullets: [
      "Prueba rápida sin abrirla: apunta una linterna de celular muy cerca de la pantalla encendida; si ves siluetas débiles de imagen, tu display está sano y sí tiene reparación.",
      "Por qué falla: el brillo al 100% de fábrica o picos de voltaje recalientan los diodos LED internos hasta abrir el circuito en serie.",
      "Solución profesional en KorElec.: reemplazo completo del juego de tiras LED nuevas + ajuste de corriente para evitar que vuelva a quemarse.",
      "Costo orientativo: diagnóstico $150–$250 MXN abonables; reparación típica entre $750 y $2,200 MXN según pulgadas, con garantía escrita de 30 a 90 días.",
    ],
    relatedSlugs: [
      "display-estrellado-vs-falla-electronica",
      "proteger-pantallas-y-audio-variaciones-voltaje",
    ],
    ctaText: "Cotizar cambio de LEDs",
    whatsappMsg:
      "Hola KorElec., leí su guía: mi TV se escucha pero no da imagen. Quiero cotizar.",
  },
  {
    slug: "display-estrellado-vs-falla-electronica",
    tag: "Guía de Decisión",
    readTime: "2 min lectura",
    updatedDate: "2026-12-02",
    title:
      "Display estrellado vs. falla electrónica: cómo saber en 10 segundos si conviene reparar",
    metaDescription:
      "Aprende a distinguir entre pantalla rota (display estrellado) y falla electrónica reparable en Smart TV, y conoce cuánto paga KorElec. por tu TV dañada.",
    directAnswer:
      "Si el cristal interno de tu pantalla presenta grietas, manchas negras tipo tinta derramada o telarañas de colores al encender tras un golpe, el display está roto y sustituirlo cuesta alrededor del 75%–85% de una TV nueva; en cambio, si no hay golpe físico, la falla electrónica sí es altamente rentable de reparar.",
    costSummary:
      "Si no es viable cambiar display, compramos tu TV descompuesta ($300–$900 MXN según modelo/tamaño) o la tomamos a cuenta por una pantalla restaurada con 90 días de garantía.",
    steps: [
      {
        title: "Inspecciona el cristal encendido y apagado a contraluz",
        detail:
          "Busca golpes en esquinas, grietas internas tipo telaraña o manchas oscuras irregulares que no cambian al presionar el menú.",
      },
      {
        title: "Distingue fallas 100% reparables sin cambiar panel",
        detail:
          "Si el cristal está intacto y la TV no prende, parpadea foco rojo, se escucha sin imagen o se reinicia en el logo, el panel suele estar sano.",
      },
      {
        title: "Cotiza reparación o venta por WhatsApp con etiqueta trasera",
        detail:
          "Si el display se estrelló, envíanos foto encendida y foto de la etiqueta trasera: te damos oferta de compra el mismo día para recuperar tarjetas originales.",
      },
    ],
    bullets: [
      "Falla electrónica reparable (SÍ conviene): no prende, parpadea foco rojo, se escucha sin imagen, se reinicia en el logo o falla sonido.",
      "Daño físico en display (NO conviene cambiar panel): líneas verticales permanentes tras golpe, mancha negra interna o cristal roto.",
      "Alternativa inteligente en KorElec.: si tu TV tiene el display estrellado, te ofrecemos comprarla en $300–$900 MXN según modelo para recuperar tarjetas buenas, o tomarla a cuenta por una pantalla restaurada con garantía.",
    ],
    relatedSlugs: [
      "smart-tv-se-escucha-pero-pantalla-negra",
      "smart-tv-no-enciende-parpadea-foco-rojo",
    ],
    ctaText: "Cotizar venta o cambio de TV",
    whatsappMsg:
      "Hola KorElec., tengo una pantalla con display dañado y quiero saber si la compran.",
  },
  {
    slug: "smart-tv-no-enciende-parpadea-foco-rojo",
    tag: "Diagnóstico Eléctrico",
    readTime: "3 min lectura",
    updatedDate: "2026-12-02",
    title:
      "Mi Smart TV no enciende y solo parpadea el foco rojo: causas y costo de reparación",
    metaDescription:
      "Qué significa cuando una pantalla Samsung, LG, Sony o Hisense no prende y solo parpadea el LED rojo de standby. Causas en fuente, tarjeta Main y solución.",
    directAnswer:
      "Cuando una Smart TV no da señal de vida o el foco rojo de standby parpadea en ciclos (2, 3, 5 o más destellos), el microcontrolador está bloqueando el encendido por protección ante un corto en la fuente de poder, una falla en la tarjeta Main o un circuito abierto en tiras LED / T-Con.",
    costSummary:
      "Diagnóstico electrónico $150–$250 MXN abonables · Reparación o reemplazo de fuente/Main típica entre $650 y $1,950 MXN con garantía escrita.",
    steps: [
      {
        title: "Desconecta de la luz 10 minutos y revisa cables externos",
        detail:
          "Retira consolas HDMI, memorias USB y antena, y prueba directo en otro contacto eléctrico sin multicontactos dañados.",
      },
      {
        title: "Cuenta el patrón de parpadeo del foco rojo",
        detail:
          "En marcas como Sony, LG o Samsung, el número de destellos indica qué etapa entró en protección (fuente, backlight o T-Con).",
      },
      {
        title: "Medición en taller antes de cambiar cualquier tarjeta",
        detail:
          "Revisamos voltajes de standby (3.3V / 5V), MOSFETs y capacitores para reparar la placa si es recuperable o reemplazar tarjeta completa solo cuando el procesador falló.",
      },
    ],
    bullets: [
      "Causa frecuente #1: picos de voltaje o tormentas eléctricas que queman diodos, fusibles o MOSFETs de la fuente conmutada.",
      "Causa frecuente #2: memoria corrupta o corto en tarjeta Main provocado por descargas en puertos HDMI.",
      "Causa frecuente #3: protección disparada por corto en tarjeta T-Con o tiras de retroiluminación LED.",
      "Importante: no cambies tarjetas completas usadas sin medir antes; puedes volver a quemar la placa de reemplazo.",
    ],
    relatedSlugs: [
      "smart-tv-se-escucha-pero-pantalla-negra",
      "proteger-pantallas-y-audio-variaciones-voltaje",
    ],
    ctaText: "Diagnosticar foco rojo",
    whatsappMsg:
      "Hola KorElec., mi pantalla no enciende y solo parpadea el foco rojo. Quiero agendar revisión.",
  },
  {
    slug: "cuanto-cuesta-reparar-bocina-amplificada-o-amplificador",
    tag: "Audio Profesional",
    readTime: "3 min lectura",
    updatedDate: "2026-12-02",
    title:
      "Cuánto cuesta reparar una bocina amplificada, bafle activo o amplificador de sonido en Puebla",
    metaDescription:
      "Guía de costos y fallas reales para reparación de bafles activos, amplificadores de sonidero, consolas y bocinas JBL, QSC o Yamaha en el Valle de Tecamachalco.",
    directAnswer:
      "El costo de reparar una bocina amplificada o equipo de audio depende de la etapa dañada: reparaciones domésticas o de preamplificador suelen oscilar entre $500 y $1,400 MXN, mientras que mantenimiento correctivo en amplificadores profesionales clase D/AB de alta potencia va de $1,500 a $8,000 MXN tras medición.",
    costSummary:
      "Diagnóstico en banco de potencia $150–$250 MXN abonables · Audio doméstico $500–$1,400 MXN · Amplificadores y bafles profesionales $1,500–$8,000 MXN.",
    steps: [
      {
        title: "Describe cómo ocurrió la falla (voltaje, saturación o humedad)",
        detail:
          "Indícanos si entró en modo Protect, huele a quemado, mete zumbido de corriente o perdió graves/agudos tras un evento.",
      },
      {
        title: "Prueba en banco con carga controlada",
        detail:
          "Desarmamos el módulo amplificador para medir transistores de salida, fuentes conmutadas, relevadores y capacitores antes de energizar a plena potencia.",
      },
      {
        title: "Mantenimiento térmico y prueba prolongada antes de evento",
        detail:
          "Sustituimos pasta térmica seca, limpiamos disipadores y probamos el equipo bajo carga continua para evitar fallas en pleno baile o servicio religioso.",
      },
    ],
    bullets: [
      "Atendemos bafles activos, amplificadores de rack, consolas mezcladoras, crossovers y bocinas portátiles.",
      "Falla clásica evitable: ventiladores atascados por polvo o pelusa que disparan la temperatura en etapas clase AB/D.",
      "Mantenimiento preventivo recomendado para sonideros, grupos musicales, salones de fiestas e iglesias antes de temporada alta.",
      "Garantía escrita de 30 a 60 días sobre la etapa electrónica reparada.",
    ],
    relatedSlugs: [
      "proteger-pantallas-y-audio-variaciones-voltaje",
      "mantenimiento-preventivo-hoteles-escuelas-proyectores",
    ],
    ctaText: "Cotizar revisión de audio",
    whatsappMsg:
      "Hola KorElec., quiero cotizar revisión o mantenimiento de bocina amplificada / amplificador.",
  },
  {
    slug: "proteger-pantallas-y-audio-variaciones-voltaje",
    tag: "Prevención",
    readTime: "3 min lectura",
    updatedDate: "2026-12-02",
    title:
      "Cómo proteger tus pantallas y amplificadores contra variaciones de voltaje en Puebla",
    metaDescription:
      "Consejos prácticos para evitar que apagones y picos de voltaje quemen tu Smart TV o equipo de audio en Tecamachalco y la región.",
    directAnswer:
      "En zonas comerciales y municipios de la región de Tecamachalco, los bajones y picos de voltaje son la causa #1 de fuentes conmutadas quemadas en Smart TVs y módulos dañados en bafles activos. Un supresor económico genérico no regula el voltaje.",
    costSummary:
      "Invertir en un regulador electrónico adecuado (~$450–$950 MXN) y ajustar la luz de fondo evita reparaciones de $1,000 a $3,500 MXN en fuentes o LEDs.",
    steps: [
      {
        title: "Reemplaza multicontactos baratos por regulador real",
        detail:
          'Conecta tus pantallas de 55"–75" y equipo de audio a un regulador electrónico o No-Break de mínimo 1000VA con tierra física.',
      },
      {
        title: "Reduce la Luz de Fondo (Backlight) al 70%–75%",
        detail:
          "En los ajustes de imagen de tu TV, bajar la retroiluminación de 100% a 75% disminuye drásticamente el calor de las regletas LED.",
      },
      {
        title: "Desconecta HDMI y corriente en tormentas eléctricas",
        detail:
          "Muchas descargas viajan por el cable de internet o antena hacia los puertos HDMI de la tarjeta Main incluso con la tele apagada.",
      },
    ],
    bullets: [
      'Usa regulador de voltaje electrónico real (mínimo 1000VA para pantallas de 55"–75" o consolas) en lugar de simples multicontactos.',
      "Baja el ajuste de Luz de Fondo (Backlight) de 100% a 75% en el menú de tu TV: duplica la vida útil de los LEDs sin perder calidad visible.",
      "En audio profesional para sonideros y salones: verifica tierra física y voltaje estable antes de conectar plantas de luz o tomas improvisadas.",
    ],
    relatedSlugs: [
      "smart-tv-no-enciende-parpadea-foco-rojo",
      "cuanto-cuesta-reparar-bocina-amplificada-o-amplificador",
    ],
    ctaText: "Consultar mantenimiento preventivo",
    whatsappMsg:
      "Hola KorElec., quiero asesoría o mantenimiento para proteger mis equipos.",
  },
  {
    slug: "mantenimiento-preventivo-hoteles-escuelas-proyectores",
    tag: "Empresas e Instituciones",
    readTime: "3 min lectura",
    updatedDate: "2026-12-02",
    title:
      "Mantenimiento preventivo de pantallas, proyectores y audio para hoteles y escuelas",
    metaDescription:
      "Por qué las pólizas preventivas mensuales con facturación RFC reducen costos de reposición de proyectores, pantallas y WiFi en hoteles y escuelas de Puebla.",
    directAnswer:
      "El polvo acumulado en ventiladores de proyectores escolares y la operación continua de pantallas en habitaciones de hotel disparan el calor interno, reduciendo a la mitad la vida útil de lámparas, fuentes y tarjetas. Una póliza preventiva mensual cuesta menos que reponer un solo equipo quemado.",
    costSummary:
      "Pólizas B2B desde $1,500 hasta $5,000 MXN/mes según parque instalado, con facturación RFC, pago con terminal y prioridad en taller.",
    steps: [
      {
        title: "Levantamiento e inventario inicial de equipos y aulas/habitaciones",
        detail:
          "Catalogamos número de pantallas, proyectores, bocinas ambientales y nodos de red con su estado térmico actual.",
      },
      {
        title: "Programa periódico de limpieza y revisión de voltajes",
        detail:
          "Limpiamos filtros, turbinas ópticas de proyectores, conexiones HDMI y soportes de pared fuera de horas pico de servicio.",
      },
      {
        title: "Bitácora técnica, prioridad de taller y factura mensual",
        detail:
          "Entregamos reporte firmado para dirección administrativa o compras con comprobante fiscal RFC.",
      },
    ],
    bullets: [
      "Limpieza interna de filtros, turbinas y disipadores en proyectores antes de cada ciclo escolar o temporada alta.",
      "Revisión de voltajes, conectores HDMI, soportes de pared y nivelación de audio en salones y auditorios.",
      "Facturación fiscal (RFC), pago con terminal bancaria y prioridad de atención en KorElec. frente al CIS.",
    ],
    relatedSlugs: [
      "proteger-pantallas-y-audio-variaciones-voltaje",
      "cuanto-cuesta-reparar-bocina-amplificada-o-amplificador",
    ],
    ctaText: "Solicitar póliza B2B",
    whatsappMsg:
      "Hola KorElec., me interesa información de póliza preventiva para escuela / hotel.",
  },
];

export const FORMAL_POLICIES = [
  {
    number: "01",
    title: "Diagnóstico técnico con costo ($150 – $250 MXN)",
    body: "El desarme, medición electrónica y dictamen requieren tiempo técnico, equipo de prueba y energía. Se cubre al ingresar o dictaminar y se abona al 100% cuando el cliente autoriza la reparación. Si decide no reparar o el equipo no es viable (ej. panel estrellado), cubre la revisión realizada.",
  },
  {
    number: "02",
    title: "Presupuesto previo y autorización digital por WhatsApp",
    body: "Ninguna reparación ni compra de refacción se ejecuta sin que el cliente apruebe expresamente el presupuesto enviado por escrito a su WhatsApp.",
  },
  {
    number: "03",
    title: "Anticipo del 50% para pedido de refacciones",
    body: "Cuando el equipo requiere tiras LED específicas, circuitos integrados o tarjetas bajo pedido, el cliente cubre un anticipo del 50% para solicitar la pieza de inmediato.",
  },
  {
    number: "04",
    title: "Registro de 3 fotografías y folio digital al ingreso",
    body: "Cada recepción queda documentada con folio único y 3 fotografías (frente, etiqueta trasera de serie/modelo y estado estético) para proteger tanto al cliente como al taller.",
  },
  {
    number: "05",
    title: "Fechas de entrega claras con aviso preventivo",
    body: "La recepción confirma fecha de entrega únicamente tras concluir la revisión y confirmar existencia física de la refacción en taller. Ante cualquier imprevisto técnico, notificamos por WhatsApp 24 horas antes.",
  },
  {
    number: "06",
    title: "Garantía escrita (30–90 días) y plazo de recolección (30 días)",
    body: "Toda reparación incluye garantía por escrito de 30 a 90 días limitada exclusivamente a la falla y componente intervenido (con sello de seguridad intacto). Una vez notificado como listo por WhatsApp, el cliente cuenta con 30 días naturales para recogerlo sin cargo adicional de almacenaje.",
  },
];
