// Toàn bộ chữ tiếng Tây Ban Nha của website. `en.ts` phải có cùng cấu trúc.
// TODO(nội dung): các mục ghi "TODO" là nội dung tạm vì thiết kế chưa có.

export const es = {
  meta: {
    siteName: 'TBAgri',
    home: {
      title: 'TBAgri | Del campo al mercado – Soluciones integrales para el arroz en Cuba',
      description:
        'Socio estratégico del sector arrocero cubano: semillas, insumos, mecanización, poscosecha y tecnología digital para toda la cadena de valor del arroz.',
    },
    intro: {
      title: 'Introducción | TBAgri',
      description:
        'Conozca a TBAgri: socio estratégico del sector arrocero cubano, su solución integral para el ciclo del arroz y su modelo de servicio.',
    },
    products: {
      title: 'Productos y servicios | TBAgri',
      description:
        'Semillas de arroz, insumos, maquinaria agrícola, soluciones de poscosecha y tecnologías digitales para productores cubanos.',
    },
    stores: {
      title: 'Nuestras tiendas | TBAgri',
      description: 'Oficina central de TBAgri en Miramar, La Habana. Dirección, horario y cómo llegar.',
    },
    contact: {
      title: 'Contacto | TBAgri',
      description:
        'Solicite una consulta y un presupuesto. TBAgri colabora con agricultores, cooperativas, empresas y entidades estatales cubanas.',
    },
  },

  nav: {
    home: 'Inicio',
    intro: 'Introducción',
    products: 'Productos',
    stores: 'Nuestras tiendas',
    contact: 'Contacto',
    menu: 'Menú',
    close: 'Cerrar menú',
    switchLang: 'English',
    skip: 'Saltar al contenido',
  },

  hero: {
    title: 'Del campo al mercado',
    subtitle: 'Junto a los productores por un desarrollo arrocero sostenible',
    imageAlt: 'Ciclo del arroz: siembra, mecanización, cosecha, insumos y arroz blanco',
  },

  partner: {
    title: 'TBAgri es un socio estratégico en el desarrollo del sector arrocero cubano',
    p1: 'Participa directamente en la producción y ofrece soluciones integrales para toda la cadena de valor del arroz.',
    p2: 'Acompaña a entidades estatales, cooperativas y productores con tecnología, insumos, mecanización y servicios técnicos para aumentar la productividad, reducir costos y avanzar hacia una agricultura sostenible y una mayor soberanía alimentaria.',
    audiences: [
      { label: 'Dirigido a agricultores', image: 'audience-farmers', alt: 'Agricultores cubanos en un campo de arroz' },
      { label: 'Dirigido a autoridades', image: 'audience-authorities', alt: 'Autoridades y técnicos visitando un arrozal' },
      { label: 'Para empresas y socios estratégicos', image: 'audience-companies', alt: 'Cosechadora y dron trabajando en un arrozal' },
    ],
    oneStopTitle: 'Un solo socio – soluciones completas',
    oneStopText: 'Insumos, maquinaria, técnica, tecnología y conexión comercial adaptadas a las condiciones de Cuba',
  },

  solution: {
    title: 'Solución integral',
    start: 'Inicio de ciclo',
    centerTitle: 'Recorrido del cultivo de arroz',
    centerText: 'El sistema de soluciones de TB Agri cubre todo el ciclo',
    steps: [
      'Diagnóstico del suelo',
      'Selección de semilla',
      'Preparación del terreno',
      'Siembra',
      'Fertilización',
      'Manejo fitosanitario',
      'Agua',
      'Cosecha',
      'Secado',
      'Molienda',
      'Empaque',
      'Conexión al mercado',
    ],
    cta: 'Contáctanos',
  },

  philosophy: {
    title: 'Filosofía de implementación',
    text: 'Ofrece soluciones integrales que combinan productos y servicios para los campos cubanos, con capacitación, seguimiento y mejora continua tras cada campaña agrícola.',
    items: [
      { label: 'Capacitación', image: 'philosophy-training', alt: 'Capacitación técnica a productores' },
      { label: 'Orientación', image: 'philosophy-guidance', alt: 'Orientación en campo con productores' },
      { label: 'Seguimiento', image: 'philosophy-followup', alt: 'Seguimiento y medición en el campo' },
    ],
    prev: 'Anterior',
    next: 'Siguiente',
  },

  serviceModel: {
    title: 'Modelo de servicio',
    items: ['Insumos', 'Maquinaria', 'Poscosecha', 'Digitalización', 'Asistencia técnica', 'Paquete integral por campaña'],
    bannerAlt: 'Productos TBAgri: arroz blanco, semilla OM5451, fertilizante NPK y protección de cultivos',
  },

  productGroups: {
    title: 'Grupo de productos y servicios',
    cta: 'Contáctenos para una consulta y un presupuesto',
    imageAlt: 'Manos sosteniendo granos de arroz',
    tabs: [
      {
        title: 'Semillas de arroz',
        text: 'Gama de semillas de arroz: variedades de ciclo corto y medio, de alta calidad, aptas para la agricultura mecanizada y adaptadas al calendario agrícola.',
      },
      // TODO(nội dung): tab 2–6 là nội dung tạm
      {
        title: 'Fertilizantes',
        text: 'Fertilizantes compuestos NPK y nutrición foliar formulados para cada etapa del cultivo y cada tipo de suelo.',
      },
      {
        title: 'Protección de cultivos',
        text: 'Productos para el manejo de insectos, malezas y enfermedades, aplicados con orientación técnica en el momento correcto.',
      },
      {
        title: 'Maquinaria agrícola',
        text: 'Tractores, sembradoras, cosechadoras y equipos de cuidado del cultivo, con capacitación y servicio técnico.',
      },
      {
        title: 'Poscosecha',
        text: 'Secado, molienda, empaque y almacenamiento para transformar la cosecha en productos comerciales.',
      },
      {
        title: 'Soluciones digitales',
        text: 'Sensores, bitácora digital de campaña y plataforma de apoyo a decisiones para cada lote.',
      },
    ],
  },

  seedsInputs: {
    title: 'Semillas e insumos',
    imageAlt: 'Ilustración de plántulas de arroz',
    tabs: [
      {
        title: 'Soluciones de manejo de insectos',
        text: 'Aplicación antes/después de la siembra, bajo el principio de momento correcto, condición del campo adecuada y orientación técnica aprobada.',
      },
      // TODO(nội dung): tab 2–5 là nội dung tạm
      {
        title: 'Manejo de malezas',
        text: 'Control de malezas pre y posemergente según la etapa del cultivo, con dosis y equipos recomendados.',
      },
      {
        title: 'Manejo de enfermedades',
        text: 'Prevención y control de enfermedades fúngicas y bacterianas con monitoreo de campo y productos aprobados.',
      },
      {
        title: 'Nutrición del cultivo',
        text: 'Planes de fertilización por lote basados en el diagnóstico del suelo y el rendimiento esperado.',
      },
      {
        title: 'Tratamiento de semillas',
        text: 'Tratamiento de semillas para una germinación uniforme y protección temprana de la plántula.',
      },
    ],
  },

  mechanization: {
    title: 'Mecanización agrícola',
    items: [
      {
        title: 'Maquinaria para preparación del terreno',
        text: 'Tractores, arados, rastras, nivelación y equipos de mejora del campo. Objetivo: superficie uniforme, siembra eficiente y mejor manejo del agua.',
        image: 'mech-land-prep',
        alt: 'Tractor preparando un campo inundado',
      },
      {
        title: 'Equipos de siembra',
        text: 'Sembradoras, herramientas de distribución uniforme de semilla, apoyo para controlar densidad y ahorrar semilla según condiciones locales.',
        image: 'mech-sowing',
        alt: 'Sembradora trabajando en el arrozal',
      },
      {
        title: 'Equipos de cuidado del cultivo',
        text: 'Tractores pequeños, desmalezado mecánico, bombas de agua, transporte interno y herramientas para inspección de campo.',
        image: 'mech-crop-care',
        alt: 'Tractor pulverizando el cultivo de arroz',
      },
    ],
    cta: 'Contáctenos para una consulta y un presupuesto',
  },

  postHarvest: {
    title: 'Procesamiento posterior a la cosecha para obtener productos comerciales',
    steps: [
      'Cosecha',
      'Transporte al almacén',
      'Cribado y limpieza',
      'Secado',
      'Descascarillado del arroz',
      'Pulido de los granos de arroz',
      'Envasado',
      'Distribución',
    ],
    imageAlt: 'Granos de arroz cayendo en una planta de secado',
    fieldAlt: 'Cosechadoras y drones en un campo de arroz',
    tabs: [
      {
        title: 'Soluciones de secado',
        text: 'Recepción de arroz fresco, limpieza preliminar, secado controlado, reducción de deterioro poscosecha y estabilización de calidad para molienda.',
      },
      // TODO(nội dung): 3 tab còn lại là nội dung tạm
      {
        title: 'Soluciones de empaque',
        text: 'Envasado en sacos y bolsas de distintos formatos, con etiquetado y trazabilidad de cada lote.',
      },
      {
        title: 'Soluciones de molienda',
        text: 'Descascarillado, pulido y clasificación del grano para obtener arroz blanco de calidad comercial.',
      },
      {
        title: 'Organización de almacenes',
        text: 'Diseño y gestión de almacenes, control de humedad e inventario para conservar la calidad del grano.',
      },
    ],
  },

  digital: {
    title: 'TB Agri incorpora tecnologías digitales y soluciones innovadoras',
    subtitle: 'Incorporar el grupo de digitalización',
    text: 'Sensores de campo, monitoreo de agua/humedad, bitácora agrícola, alertas de campaña, datos operativos y plataforma de apoyo a decisiones.',
    imageAlt: 'Productor de TBAgri consultando datos en su teléfono',
    cards: [
      {
        title: 'Aplicación de manejo inteligente',
        text: 'Para gestionar el riego mediante alternancia de inundación y sequía en el cultivo del arroz, facilitando el monitoreo del campo y la toma de decisiones sobre el uso del agua según recomendaciones técnicas.',
        icon: 'water',
      },
      {
        title: 'Bitácora digital de campaña',
        text: 'Siembra, fertilización, manejo, riesgos, fotos de campo, rendimiento y costos por lote.',
        icon: 'log',
      },
      {
        title: 'Transferencia técnica',
        text: 'Mediante procedimiento operativo estándar, capacitación en campo, guía de operación de maquinaria, talleres por campaña, evaluación poscosecha y mejora continua.',
        icon: 'water',
      },
      {
        title: 'Los datos digitales permiten',
        text: 'Monitorear zonas productivas, gestionar insumos, coordinar maquinaria, controlar el avance de campaña y reportar con transparencia a autoridades y socios.',
        icon: 'log',
      },
    ],
  },

  benefits: {
    title: 'Beneficio y contacto',
    items: [
      {
        title: 'Para los agricultores',
        text: 'Acceso a insumos adecuados, maquinaria oportuna, técnicas aplicables, menor riesgo de campaña y mayor eficiencia productiva.',
      },
      // TODO(nội dung): 3 mục còn lại là nội dung tạm (thiết kế lặp "Para las autoridades")
      {
        title: 'Para las autoridades',
        text: 'Mayor producción nacional de arroz, datos transparentes por campaña y modelos productivos replicables en cada provincia.',
      },
      {
        title: 'Para las empresas',
        text: 'Un socio local confiable para insumos, maquinaria y poscosecha, con presencia en el campo y cumplimiento de compromisos.',
      },
      {
        title: 'Para las cooperativas',
        text: 'Paquetes integrales por campaña, asistencia técnica continua y conexión comercial para la cosecha.',
      },
    ],
  },

  collaborate: {
    title: 'Invitación a colaborar',
    text: 'TB Agri está listo para colaborar con agricultores, cooperativas, empresas y entidades estatales cubanas para diseñar modelos arroceros adaptados a cada zona productiva.',
    cta: 'Contáctenos ahora',
  },

  pageHero: {
    intro: {
      title: 'Introducción',
      text: 'Conozca a TB Agri, su solución integral para el ciclo del arroz y su modelo de servicio.',
    },
    products: {
      title: 'Productos y servicios',
      text: 'Semillas, insumos, mecanización, poscosecha y tecnología digital para cada etapa del cultivo.',
    },
    stores: {
      title: 'Nuestras tiendas',
      text: 'Visítenos en La Habana o contáctenos para conocer el punto de atención más cercano a su zona productiva.',
    },
    contact: {
      title: 'Contacto',
      text: 'Cuéntenos su proyecto y un especialista de TB Agri le preparará una propuesta.',
    },
  },

  stores: {
    mainTitle: 'Oficina central – La Habana',
    addressLabel: 'Dirección',
    hoursLabel: 'Horario de atención',
    phoneLabel: 'Teléfono',
    emailLabel: 'Correo',
    directions: 'Cómo llegar',
    mapTitle: 'Mapa de la oficina de TBAgri en Miramar, La Habana',
    // TODO(nội dung): mạng lưới điểm bán chưa có trong thiết kế
    soonTitle: 'Próximamente',
    soonText: 'Red de puntos de venta y atención técnica en las principales provincias arroceras del país.',
  },

  lead: {
    eyebrow: 'Formulario de contacto',
    title: 'Solicite una consulta y un presupuesto',
    text: 'Déjenos sus datos y un especialista de TB Agri le contactará en menos de 24 horas hábiles.',
    name: 'Nombre y apellidos',
    company: 'Empresa / cooperativa',
    type: 'Tipo de cliente',
    typeOptions: ['Agricultor', 'Autoridad / entidad estatal', 'Empresa', 'Cooperativa'],
    phone: 'Teléfono / WhatsApp',
    email: 'Correo electrónico',
    province: 'Provincia',
    provincePlaceholder: 'Seleccione una provincia',
    interest: 'Le interesa',
    interestOptions: ['Insumos', 'Maquinaria', 'Poscosecha', 'Digitalización', 'Asistencia técnica', 'Paquete integral'],
    message: 'Mensaje',
    messagePlaceholder: 'Superficie, cultivo, necesidades o preguntas…',
    consent: 'Acepto que TB Agri utilice mis datos para responder a esta solicitud.',
    required: 'obligatorio',
    submit: 'Enviar solicitud',
    sending: 'Enviando…',
    success: '¡Gracias! Hemos recibido su solicitud y le contactaremos muy pronto.',
    error: 'No se pudo enviar la solicitud. Inténtelo de nuevo o escríbanos por WhatsApp.',
    errRequired: 'Este campo es obligatorio.',
    errPhone: 'Introduzca un número de teléfono válido.',
    errEmail: 'Introduzca un correo electrónico válido.',
    errConsent: 'Debe aceptar para continuar.',
    infoTitle: 'Información de la empresa',
    whatsapp: 'Escríbanos por WhatsApp',
  },

  company: {
    name: 'TB Agri Agriculture Corporation',
    address: 'Calle 32, #308, entre 3ra y 5ta, Miramar, municipio Playa, La Habana, Cuba',
    email: 'tbagri@thaibinh.com.vn',
    phone: '+53 5050 9999',
    // TODO(nội dung): giờ làm việc là tạm
    hours: 'Lunes a viernes, 8:00 – 17:00',
  },

  footer: {
    contactTitle: 'Contáctenos',
    navTitle: 'Navegación',
    aboutTitle: 'Acerca de TBAgri',
    about: ['Empleo', 'Noticias y blog', 'Sostenibilidad y gobernanza', 'Sala de prensa', 'Afiliados y socios', 'Proveedores'],
    rights: 'Todos los derechos reservados.',
    social: 'Redes sociales',
  },

  provinces: [
    'Pinar del Río',
    'Artemisa',
    'La Habana',
    'Mayabeque',
    'Matanzas',
    'Cienfuegos',
    'Villa Clara',
    'Sancti Spíritus',
    'Ciego de Ávila',
    'Camagüey',
    'Las Tunas',
    'Holguín',
    'Granma',
    'Santiago de Cuba',
    'Guantánamo',
    'Isla de la Juventud',
  ],
};

export type Dict = typeof es;
