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

interface Screenshot {
  path: string
  alt: string
  width: number
  height: number
}

interface ProjectCase {
  id: string
  title: string
  description: string
  problem: string
  technologies: string[]
  categories: string[]
  profile: ProfileId
  features: string[]
  result: string
  screenshot?: Screenshot
  architecture?: string
  repository?: string
  demo?: string
}

export interface FeaturedProject extends ProjectCase {
  logo: string
  version: string
  screenshot: Screenshot
  secondaryScreenshot: Screenshot
  solution: string
  competencies: string[]
  architecture: string
  architectureUrl: string
  documentation: string
  repository: string
  demo: string
}

export type Project = ProjectCase | FeaturedProject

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
    summary: 'Desarrollo web, análisis de datos y aprendizaje automático aplicados a proyectos como MOVICALDAS.',
    description: 'Estudio Ingeniería de Software en el Politécnico Grancolombiano y finalicé un diplomado en Redes Neuronales en la Universidad de Antioquia. Trabajo con Python y Java en proyectos de formación, desde la generación de datos sintéticos hasta la evaluación de modelos de regresión. La experiencia en control de calidad guía mi forma de documentar y comprobar resultados.',
    cv: 'cv/ingenieria-software.pdf',
    skills: [
      { title: 'Programación y datos', items: ['Python', 'FastAPI', 'Java', 'SQL', 'PostgreSQL', 'PostGIS', 'WebSockets'] },
      { title: 'Análisis e inteligencia artificial', items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'scikit-learn', 'Redes neuronales', 'Validación cruzada'] },
      { title: 'Herramientas y automatización', items: ['Git', 'GitHub Actions', 'Docker', 'Pytest', 'Playwright', 'n8n'] },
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
    id: 'movicaldas',
    title: 'MOVICALDAS',
    profile: 'software',
    version: '0.3.0-beta.1',
    description: '¿Cuánto falta para que pase el bus? Elige un paradero en Caldas, Antioquia, sigue el recorrido en el mapa y consulta la llegada estimada. La demostración usa datos simulados y se puede probar sin registro.',
    categories: ['Desarrollo web', 'Backend', 'Inteligencia artificial', 'Machine Learning', 'Análisis de datos', 'Arquitectura de software', 'Proyectos académicos'],
    technologies: ['Python', 'FastAPI', 'PostGIS', 'WebSockets', 'Leaflet', 'scikit-learn'],
    problem: 'Conocer el horario de salida de un bus no basta para saber cuándo pasará por un paradero intermedio. El tráfico y la vigencia de la última posición cambian la respuesta.',
    solution: 'Diseñé un simulador en Python para estudiar esos cambios sin depender del GPS de una empresa. La interfaz muestra cuánto falta para la llegada y retira los vehículos que dejan de reportar su posición.',
    architecture: 'Un monolito modular con arquitectura hexagonal separa los cálculos de transporte de la API REST, los WebSockets y la persistencia. El mismo cliente web reproduce datos precalculados en GitHub Pages y se conecta a FastAPI en la instalación local.',
    features: [
      'Buscar una ruta por origen y destino, cambiar de sentido y guardar favoritas.',
      'Localizar paraderos cercanos con permiso del visitante.',
      'Simular la pérdida de señal desde la vista de conductor y revisar su efecto en el panel de empresa.',
      'Comparar demanda, frecuencia y retrasos por ruta y hora.',
    ],
    competencies: [
      'Desarrollo full stack con un mapa de OpenStreetMap y un backend en Python que transmite posiciones en tiempo real.',
      'Modelado relacional y geoespacial con PostgreSQL y PostGIS. Control de acceso por roles y protección de contraseñas con Argon2id.',
      'Análisis de datos y aprendizaje automático. Comparé un modelo de bosque aleatorio con la duración media por ruta y sentido, reservando los últimos cuatro días simulados para evaluar las predicciones.',
      'DevOps con Docker, Git y GitHub Actions. Pruebas automatizadas de la API y de la navegación con Pytest y Playwright.',
    ],
    result: 'Prototipo académico en fase beta. Las rutas y los tiempos son ilustrativos. Las cuentas, los permisos y la administración de datos requieren el servidor local.',
    logo: 'media/movicaldas.svg',
    screenshot: { path: 'media/movicaldas-mapa.webp', alt: 'Mapa de MOVICALDAS con los paraderos de la ruta seleccionada y la posición de los buses simulados.', width: 1440, height: 1050 },
    secondaryScreenshot: { path: 'media/movicaldas-analisis.webp', alt: 'Panel de análisis de MOVICALDAS con indicadores y gráfica de los viajes simulados.', width: 1440, height: 1050 },
    repository: 'https://github.com/ccardonac/MOVICALDAS',
    demo: 'https://ccardonac.github.io/MOVICALDAS/',
    documentation: 'https://ccardonac.github.io/MOVICALDAS/docs/',
    architectureUrl: 'https://ccardonac.github.io/MOVICALDAS/docs/architecture/',
  },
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
