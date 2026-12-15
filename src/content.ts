export type ProfileId = 'chemistry' | 'software'

export interface Education {
  title: string
  institution: string
  period: string
}

export interface Experience {
  title: string
  company: string
  period: string
  location: string
  description: string
  details: string[]
  skills: string[]
}

export interface Profile {
  slug: string
  title: string
  headline: string
  summary: string
  description: string
  cv: string
  skills: { title: string; items: string[] }[]
  education: Education[]
  experience: Experience[]
}

export interface Project {
  id: string
  title: string
  description: string
  problem: string
  technologies: string[]
  categories: string[]
  profile: ProfileId
  features: string[]
  result: string
  screenshot?: { path: string; alt: string; width: number; height: number }
  architecture?: string
  repository?: string
  demo?: string
}

export const person = {
  name: 'Camilo Cardona Calvo',
  title: 'Tecnólogo en Química Aplicada a la Industria · Estudiante de Ingeniería de Software',
  tagline: 'Conectando la ciencia, la ingeniería y la tecnología.',
  description: 'Combino la experiencia de laboratorio y el control de calidad con la programación, el análisis de datos y la automatización. Me interesa entender cómo funciona un proceso y encontrar formas de mejorarlo con evidencia y tecnología.',
  location: 'Caldas, Antioquia, Colombia',
  email: 'kmilo3031498@gmail.com',
  linkedin: 'https://www.linkedin.com/in/camilocardona',
  github: 'https://github.com/ccardonac',
}

const education = {
  chemistry: {
    title: 'Tecnología en Química Aplicada a la Industria',
    institution: 'Servicio Nacional de Aprendizaje (SENA)',
    period: '2020 – 2022',
  },
  software: {
    title: 'Ingeniería de Software',
    institution: 'Politécnico Grancolombiano',
    period: 'Desde julio de 2022 · En curso',
  },
  industrial: {
    title: 'Ingeniería Industrial',
    institution: 'Politécnico Grancolombiano',
    period: 'Desde julio de 2024 · En curso',
  },
  neuralNetworks: {
    title: 'Diplomado en Redes Neuronales',
    institution: 'Universidad de Antioquia',
    period: '2026 · Finalizado',
  },
}

const industryExperience: Experience[] = [
  {
    title: 'Analista químico sénior',
    company: 'Prebel S.A.',
    period: 'Noviembre de 2023 – diciembre de 2026',
    location: 'Medellín, Colombia',
    description: 'Control de calidad de materias primas y soporte técnico a producción en la industria cosmética.',
    details: [
      'Realicé análisis fisicoquímicos y organolépticos conforme a criterios USP e ISO/IEC 17025.',
      'Coordiné actividades operativas del laboratorio y documenté y estandaricé protocolos de control de calidad.',
      'Apoyé a las áreas productivas y participé en la implementación de sistemas de gestión de calidad.',
    ],
    skills: ['Análisis fisicoquímico', 'Documentación técnica', 'Gestión de laboratorio'],
  },
  {
    title: 'Especialista de campo en perforación diamantina',
    company: 'Fullcore Colombia S.A.S.',
    period: 'Agosto de 2022 – agosto de 2023',
    location: 'Itagüí, Colombia',
    description: 'Implementación de programas de fluidos de perforación y acompañamiento técnico-comercial en proyectos mineros.',
    details: [
      'Implementé programas de fluidos de perforación diamantina y participé en el desarrollo de soluciones para condiciones de campo.',
      'Asesoré a clientes en campo y capacité a equipos técnicos en procedimientos y tecnologías de perforación.',
    ],
    skills: ['Fluidos de perforación', 'Soporte técnico-comercial', 'Capacitación'],
  },
  {
    title: 'Analista de laboratorio en control de calidad',
    company: 'Artextil S.A.S.',
    period: 'Noviembre de 2021 – julio de 2022',
    location: 'Itagüí, Colombia',
    description: 'Control de calidad de materias primas y evaluación de tonos para manufactura textil.',
    details: [
      'Trabajé en el desarrollo de tonos textiles mediante espectrofotometría y realicé pruebas de pH y pilling.',
      'Colaboré en la validación de productos y procesos de manufactura y en la mejora de procedimientos de laboratorio.',
    ],
    skills: ['Espectrofotometría', 'Control de calidad textil', 'Validación de procesos'],
  },
]

export const profiles: Record<ProfileId, Profile> = {
  chemistry: {
    slug: 'quimica-industrial',
    title: 'Química Industrial',
    headline: 'Ciencia aplicada a procesos industriales',
    summary: 'Análisis fisicoquímico, control de calidad y soporte técnico en laboratorio y campo.',
    description: 'He trabajado con materias primas, procesos textiles y fluidos de perforación minera. Mi experiencia abarca análisis fisicoquímicos y organolépticos, documentación de protocolos, soporte técnico a producción y acompañamiento a clientes en campo. Me interesa aplicar el rigor de laboratorio al desarrollo de productos y la mejora de procesos.',
    cv: 'cv/quimica-industrial.pdf',
    skills: [
      { title: 'Ensayos de laboratorio', items: ['Análisis fisicoquímico y organoléptico', 'Espectrofotometría', 'Medición de pH', 'Pruebas de pilling'] },
      { title: 'Calidad y procesos', items: ['Control de materias primas', 'Documentación de protocolos', 'Criterios USP e ISO/IEC 17025', 'Mejora continua'] },
      { title: 'Industria y campo', items: ['Industria cosmética', 'Manufactura textil', 'Fluidos de perforación diamantina', 'Soporte técnico-comercial'] },
    ],
    education: [education.chemistry, education.industrial],
    experience: industryExperience,
  },
  software: {
    slug: 'ingenieria-software',
    title: 'Ingeniería de Software',
    headline: 'Software, datos y automatización',
    summary: 'Programación, análisis de datos y redes neuronales aplicados a proyectos académicos y de práctica.',
    description: 'Estudio Ingeniería de Software en el Politécnico Grancolombiano y finalicé un diplomado en Redes Neuronales en la Universidad de Antioquia. Trabajo con Python y Java en proyectos de formación, desde la generación de datos sintéticos hasta la evaluación de modelos de regresión. La experiencia en control de calidad guía mi forma de documentar y comprobar resultados.',
    cv: 'cv/ingenieria-software.pdf',
    skills: [
      { title: 'Programación y datos', items: ['Python', 'Java', 'SQL', 'Manejo de archivos CSV'] },
      { title: 'Análisis e inteligencia artificial', items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'scikit-learn', 'Redes neuronales', 'Validación cruzada'] },
      { title: 'Herramientas y automatización', items: ['GitHub', 'n8n', 'Automatización de flujos'] },
    ],
    education: [education.software, education.neuralNetworks, education.chemistry],
    experience: [],
  },
}

export const categories = [
  'Desarrollo web',
  'Backend',
  'Inteligencia artificial',
  'Machine Learning',
  'Análisis de datos',
  'Automatización',
  'Arquitectura de software',
  'Proyectos académicos',
  'Control de calidad',
]

export const projects: Project[] = [
  {
    id: 'portafolio-profesional',
    title: 'Portafolio profesional',
    description: 'Sitio personal con rutas independientes para la trayectoria en química industrial y la formación en software.',
    problem: 'Presentar dos áreas profesionales bajo una identidad y permitir que cada visitante consulte la trayectoria pertinente.',
    technologies: ['React', 'TypeScript', 'HTML', 'CSS'],
    categories: ['Desarrollo web', 'Arquitectura de software'],
    profile: 'software',
    features: ['Perfiles independientes', 'Galería con filtros', 'Tema claro y oscuro', 'Visualización y descarga de hojas de vida'],
    architecture: 'Componentes React, contenido estructurado en TypeScript y páginas estáticas.',
    result: 'Un sitio adaptable que reúne el perfil profesional, proyectos y canales de contacto.',
    screenshot: { path: 'media/captura-portafolio.webp', alt: 'Inicio del portafolio con el nombre de Camilo Cardona Calvo y la ilustración molecular.', width: 960, height: 667 },
    demo: '/',
  },
  {
    id: 'generador-datos-productos',
    title: 'Generador de datos de productos',
    description: 'Programa en Java para generar un CSV de productos y precios sintéticos.',
    problem: 'Crear datos de ejemplo para practicar el manejo de archivos sin utilizar registros comerciales reales.',
    technologies: ['Java', 'CSV', 'Java NIO'],
    categories: ['Análisis de datos', 'Automatización'],
    profile: 'software',
    features: ['Nombres y precios de productos de ejemplo', 'Exportación como CSV', 'Validación de la cantidad y registro de errores'],
    architecture: 'Aplicación de consola con escritura de archivos, generación de datos y validación de parámetros.',
    result: 'Código público en GitHub para generar un archivo de productos de ejemplo.',
    repository: 'https://github.com/ccardonac/sales-data-generator-CFDP-G16',
  },
  {
    id: 'picas-fijas',
    title: 'Picas y Fijas en Java',
    description: 'Implementación en consola de un juego de deducción con números de cuatro dígitos.',
    problem: 'Aplicar validación de datos y lógica de comparación en una aplicación interactiva de consola.',
    technologies: ['Java', 'Consola'],
    categories: ['Proyectos académicos'],
    profile: 'software',
    features: ['Generación de números', 'Validación de dígitos únicos', 'Comparación y retroalimentación de cada intento'],
    architecture: 'El controlador gestiona la interacción y delega la lógica de comparación al modelo.',
    result: 'Código del juego publicado en GitHub.',
    repository: 'https://github.com/ccardonac/JUEGOS.JAVA',
  },
  {
    id: 'red-neuronal-regresion',
    title: 'Evaluación de una red neuronal de regresión',
    description: 'Proyecto académico centrado en preparar variables y evaluar un modelo de regresión en Python.',
    problem: 'Medir el desempeño de un modelo sobre distintas particiones de los datos.',
    technologies: ['Python', 'scikit-learn', 'Validación cruzada'],
    categories: ['Inteligencia artificial', 'Machine Learning', 'Análisis de datos', 'Proyectos académicos'],
    profile: 'software',
    features: ['Escalado de variables', 'Modelo de regresión', 'Cálculo de MAE y coeficiente de determinación'],
    architecture: 'Flujo de scikit-learn con preprocesamiento y estimación evaluado mediante validación cruzada.',
    result: 'Evaluación del modelo con el error absoluto medio (MAE) y el coeficiente de determinación (R²).',
  },
  {
    id: 'protocolos-control-calidad',
    title: 'Estandarización de protocolos de laboratorio',
    description: 'Documentación de procedimientos de control de calidad para el análisis de materias primas.',
    problem: 'Unificar la forma de ejecutar y documentar los controles de laboratorio.',
    technologies: ['Control de calidad', 'Documentación técnica', 'Análisis fisicoquímico'],
    categories: ['Control de calidad'],
    profile: 'chemistry',
    features: ['Estandarización de procedimientos', 'Documentación de protocolos', 'Soporte técnico a producción'],
    result: 'Procedimientos de control de calidad documentados para su uso en el laboratorio.',
  },
]
