export type Lang = 'es' | 'en';

const translations: Record<string, Record<Lang, string>> = {
  // SEO / Page
  'meta.title': {
    es: 'Quimera - No Busques la Solución Común',
    en: 'Quimera - Don\'t Seek the Common Solution'
  },
  'meta.description': {
    es: 'Quimera: Pulsa la tecla de la creatividad. Desarrollo de vanguardia y diseño de alto impacto.',
    en: 'Quimera: Press the key of creativity. Cutting-edge development and high-impact design.'
  },

  // Header
  'header.logo.aria': { es: 'Volver al inicio', en: 'Back to home' },
  'header.nav.servicios': { es: 'Servicios', en: 'Services' },
  'header.nav.industrias': { es: 'Industrias', en: 'Industries' },
  'header.nav.portafolio': { es: 'Portafolio', en: 'Portfolio' },
  'header.nav.nosotros': { es: 'Nosotros', en: 'About Us' },
  'header.nav.blog': { es: 'Blog', en: 'Blog' },
  'header.nav.contacto': { es: 'Contacto', en: 'Contact' },
  'header.cta': { es: 'AGENDAR LLAMADA', en: 'SCHEDULE CALL' },
  'header.hamburger.aria': { es: 'Abrir menú', en: 'Open menu' },

  // Hero - Slide 1
  'hero.slide1.line1': { es: 'NO ✦', en: 'DON\'T ✦' },
  'hero.slide1.line2': { es: 'BUSQUES', en: 'SEEK THE' },
  'hero.slide1.line3': { es: 'LA SOLUCIÓN', en: 'COMMON' },
  'hero.slide1.line4': { es: 'COMÚN', en: 'SOLUTION' },
  'hero.slide1.subtitle.start': { es: 'Pulsa la tecla de la ', en: 'Press the key of ' },
  'hero.slide1.subtitle.end': { es: 'creatividad.', en: 'creativity.' },

  // Hero - Slide 2
  'hero.slide2.line1': { es: 'ROMPE ✦', en: 'BREAK ✦' },
  'hero.slide2.line2': { es: 'EL MOLDE', en: 'THE MOLD' },
  'hero.slide2.line3': { es: 'CON SOFTWARE', en: 'WITH CUSTOM' },
  'hero.slide2.line4': { es: 'A MEDIDA', en: 'SOFTWARE' },
  'hero.slide2.subtitle.start': { es: 'Lleva tus procesos hacia la ', en: 'Take your processes towards ' },
  'hero.slide2.subtitle.end': { es: 'eficiencia.', en: 'efficiency.' },

  // Hero - Slide 3
  'hero.slide3.line1': { es: 'REFLEJA ✦', en: 'REFLECT ✦' },
  'hero.slide3.line2': { es: 'TU VISIÓN', en: 'YOUR VISION' },
  'hero.slide3.line3': { es: 'CON TECNOLOGÍA', en: 'WITH UNIQUE' },
  'hero.slide3.line4': { es: 'ÚNICA', en: 'TECHNOLOGY' },
  'hero.slide3.subtitle.start': { es: 'Consigue el código que define el ', en: 'Get the code that defines ' },
  'hero.slide3.subtitle.end': { es: 'éxito.', en: 'success.' },

  // Hero - CTA
  'hero.cta': { es: '¡Hazlo Real!', en: 'Make it Real!' },
  'hero.slide.aria': { es: 'Ir a slide', en: 'Go to slide' },

  // TrustStrip
  'trust.title': { es: 'Trust Strip', en: 'Trust Strip' },
  'trust.proyects': { es: 'Proyectos <br/>Entregados', en: 'Projects <br/>Delivered' },
  'trust.teams': { es: 'EQUIPOS EN:', en: 'TEAMS IN:' },
  'trust.regions': { es: 'LATAM, USA, Europa', en: 'LATAM, USA, Europe' },
  'trust.dev': { es: 'DESARROLLO:', en: 'DEVELOPMENT:' },
  'trust.audit': { es: 'con Auditoría', en: 'with Audit' },

  // Metrics
  'metrics.subheading': {
    es: 'CON LA CONFIANZA DE EMPRESAS EN LATAM, EE.UU. Y EUROPA',
    en: 'TRUSTED BY COMPANIES IN LATAM, USA AND EUROPE'
  },
  'metrics.years.label': { es: 'Años en el Mercado', en: 'Years in Market' },
  'metrics.projects.label': { es: 'Proyectos Entregados', en: 'Projects Delivered' },
  'metrics.value.label': { es: 'Valor Generado p/ Clientes', en: 'Value Generated for Clients' },
  'metrics.satisfaction.label': { es: 'Clientes Satisfechos', en: 'Satisfied Clients' },

  // ProjectsShowcase
  'showcase.title.line1': { es: 'Proyectos que', en: 'Projects That' },
  'showcase.title.line2': { es: 'Transformaron', en: 'Transformed' },
  'showcase.title.line3': { es: 'Industrias', en: 'Entire' },
  'showcase.title.line4': { es: 'Enteras', en: 'Industries' },
  'showcase.description': {
    es: 'No entregamos código, entregamos impacto medible. Estos son los proyectos donde la tecnología transformó operaciones reales con resultados cuantificables.',
    en: 'We don\'t deliver code, we deliver measurable impact. These are the projects where technology transformed real operations with quantifiable results.'
  },
  'showcase.btn.case': { es: 'VER CASO COMPLETO', en: 'VIEW FULL CASE' },
  'showcase.btn.live': { es: 'VER SITIO EN VIVO', en: 'VIEW LIVE SITE' },
  'showcase.aria.up': { es: 'Desplazar arriba', en: 'Scroll up' },
  'showcase.aria.down': { es: 'Desplazar abajo', en: 'Scroll down' },

  // Project names (alt texts)
  'project.aia': { es: 'Academia Médica AIA', en: 'AIA Medical Academy' },
  'project.brechclo': { es: 'Brech Clo Store', en: 'Brech Clo Store' },
  'project.premier': { es: 'Premier Dead Sea Minerals', en: 'Premier Dead Sea Minerals' },
  'project.petite': { es: 'Petite Mascotte Store', en: 'Petite Mascotte Store' },
  'project.vpb': { es: 'VPB Perú Corporativo', en: 'VPB Peru Corporate' },
  'project.mammut': { es: 'Go Mammut Logística', en: 'Go Mammut Logistics' },
  'project.thermal': { es: 'Thermal Tech Systems', en: 'Thermal Tech Systems' },
  'project.finanzas': { es: 'Finanzas Digitales Global', en: 'Global Digital Finance' },
  'project.salud': { es: 'Salud Conectada Portal', en: 'Connected Health Portal' },
  'project.quimera.re': { es: 'Quimera Real Estate', en: 'Quimera Real Estate' },
  'project.educacion': { es: 'Educación Virtual Elite', en: 'Elite Virtual Education' },
  'project.agro': { es: 'AgroTecnología Futura', en: 'Future AgTech' },
  'project.gourmet': { es: 'Estilo de Vida Gourmet', en: 'Gourmet Lifestyle' },

  // CTA
  'cta.heading.line1': { es: '¿Tienes un', en: 'Have a' },
  'cta.heading.line2': { es: 'proyecto', en: 'similar' },
  'cta.heading.line3': { es: 'similar?', en: 'project?' },
  'cta.subheading.line1': { es: 'Hablemos sobre cómo podemos generar', en: 'Let\'s talk about how we can create' },
  'cta.subheading.line2': { es: 'el mismo impacto.', en: 'the same impact.' },
  'cta.btn': { es: 'Iniciar conversación', en: 'Start conversation' },
  'cta.img.alt': { es: 'Animación de cubo', en: 'Cube animation' },

  // PortfolioCarousel
  'portfolio.title': { es: 'Portafolio', en: 'Portfolio' },
  'portfolio.subtitle.line1': { es: '17+ Proyectos', en: '17+ Projects' },
  'portfolio.subtitle.line2': { es: 'Resultados reales.', en: 'Real results.' },
  'portfolio.description.line1': { es: 'Una muestra de lo que construimos', en: 'A sample of what we build' },
  'portfolio.description.line2': { es: 'de plataformas SaaS a e-commerce', en: 'from SaaS platforms to e-commerce' },
  'portfolio.description.line3': { es: 'y sistemas corporativos. Cada uno', en: 'and corporate systems. Each one' },
  'portfolio.description.line4': { es: 'con impacto medible.', en: 'with measurable impact.' },
  'portfolio.overlay.btn': { es: 'VER PROYECTO', en: 'VIEW PROJECT' },

  // VisionSection
  'vision.heading': { es: 'Tu visión, en alta definición.', en: 'Your vision, in high definition.' },
  'vision.subtitle': { es: '¿Por qué elegirnos?', en: 'Why choose us?' },
  'vision.text': {
    es: 'Sabemos que tu negocio es tu orgullo. Por eso, no usamos plantillas repetidas de internet. Nos sentamos contigo, escuchamos tu historia y la transformamos en un sitio web único que habla, vende y brilla por sí solo',
    en: 'We know your business is your pride. That\'s why we don\'t use repetitive internet templates. We sit with you, listen to your story, and transform it into a unique website that speaks, sells, and shines on its own.'
  },

  // Footer
  'footer.copyright': {
    es: 'Desarrollado con Astro + GSAP.',
    en: 'Built with Astro + GSAP.'
  },

  // ScrollToTop
  'scroll.aria': { es: 'Volver arriba', en: 'Back to top' }
};

export function t(lang: Lang, key: string): string {
  return translations[key]?.[lang] ?? translations[key]?.es ?? key;
}

export function getProjectTitles(lang: Lang) {
  return [
    { id: 0, titleKey: 'project.aia' },
    { id: 1, titleKey: 'project.brechclo' },
    { id: 2, titleKey: 'project.premier' },
    { id: 3, titleKey: 'project.petite' },
    { id: 4, titleKey: 'project.vpb' },
    { id: 5, titleKey: 'project.mammut' },
    { id: 6, titleKey: 'project.thermal' },
    { id: 7, titleKey: 'project.finanzas' },
    { id: 8, titleKey: 'project.salud' },
    { id: 9, titleKey: 'project.quimera.re' },
    { id: 10, titleKey: 'project.educacion' },
    { id: 11, titleKey: 'project.agro' },
    { id: 12, titleKey: 'project.gourmet' }
  ].map(p => ({ ...p, title: t(lang, p.titleKey) }));
}
