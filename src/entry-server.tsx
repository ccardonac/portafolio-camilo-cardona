import { renderToStaticMarkup } from 'react-dom/server';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Atom, Binary, BookOpen, Braces, ChevronDown, CircuitBoard, Code2, Database, Download, FlaskConical, Github, GraduationCap, Linkedin, Mail, MapPin, Menu, Moon, Network, Sun } from 'lucide-react';
import type { ReactNode } from 'react';
import { categories, person, profiles, projects } from './content';
import type { FeaturedProject, Profile, ProfileId, Project } from './content';
import { contactAuthorization, createLegalDocuments, legalUpdatedAt, legalUpdatedLabel } from './legal';
import type { LegalDocument } from './legal';

export interface Hosting {
  host?: string;
  hostPrivacyUrl?: string;
  hostLogging?: string;
  portfolioRepository?: string;
}

interface PageContext {
  slug: string;
  legal: LegalDocument[];
  hosting: Hosting;
}

const homeDescription = `${person.title}. ${person.description}`;
const profileIds: ProfileId[] = ['chemistry', 'software'];

function href(context: PageContext, path = '') {
  if (!path) return context.slug ? '../' : './';
  if (path.startsWith('#') && !context.slug) return path;
  return `${context.slug ? '../' : './'}${path}`;
}

function SocialLinks({ labeled = false }: { labeled?: boolean }) {
  return <div className={`social-links ${labeled ? 'social-labeled' : ''}`}>
    <a href={person.linkedin} aria-label="LinkedIn" className="social-link"><Linkedin size={17} aria-hidden="true" />{labeled && 'LinkedIn'}</a>
    <a href={person.github} aria-label="GitHub" className="social-link"><Github size={18} aria-hidden="true" />{labeled && 'GitHub'}</a>
  </div>;
}

function Header({ context }: { context: PageContext }) {
  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href={href(context)} aria-label={`${person.name}, inicio`}>
          <span className="brand-icon"><Atom size={21} aria-hidden="true" /></span>
          <span>Camilo <strong>Cardona</strong></span>
        </a>
        <nav className="nav-main" aria-label="Navegación principal">
          <a href={href(context)} aria-current={context.slug ? undefined : 'page'}>Inicio</a>
          <a href={href(context, '#sobre-mi')}>Sobre mí</a>
          <a href={href(context, '#perfiles')}>Perfiles</a>
          <a href={href(context, '#proyectos')}>Proyectos</a>
          <a href={href(context, '#contacto')}>Contacto</a>
        </nav>
        <div className="header-controls">
          <SocialLinks />
          <button className="icon-button theme-toggle" type="button" data-theme-toggle aria-label="Cambiar tema" title="Cambiar tema">
            <Moon className="theme-moon" size={19} aria-hidden="true" /><Sun className="theme-sun" size={19} aria-hidden="true" />
          </button>
          <details className="mobile-nav">
            <summary className="icon-button" aria-label="Abrir navegación"><Menu size={21} aria-hidden="true" /></summary>
            <nav aria-label="Navegación móvil">
              <a href={href(context)}>Inicio</a><a href={href(context, '#sobre-mi')}>Sobre mí</a>
              <a href={href(context, '#perfiles')}>Perfiles profesionales</a><a href={href(context, '#proyectos')}>Proyectos</a>
              <a href={href(context, '#contacto')}>Contacto</a><SocialLinks labeled />
            </nav>
          </details>
        </div>
      </div>
    </header>
  </>;
}

function Footer({ context }: { context: PageContext }) {
  return <footer className="site-footer">
    <div className="shell footer-inner">
      <div className="footer-brand"><Atom size={23} aria-hidden="true" /><div><strong>{person.name}</strong><span>Química aplicada y software</span></div></div>
      <SocialLinks labeled />
    </div>
    <nav className="shell legal-links" aria-label="Privacidad y datos personales">
      {context.legal.map(document => <a key={document.slug} href={href(context, `${document.slug}/`)} aria-current={context.slug === document.slug ? 'page' : undefined}>{document.title}</a>)}
    </nav>
  </footer>;
}

function SectionTitle({ id, title, detail }: { id: string; title: string; detail?: string }) {
  return <div className="section-title"><h2 id={id}>{title}</h2>{detail && <p>{detail}</p>}</div>;
}

function ProfileCards({ context }: { context: PageContext }) {
  return <div className="profile-grid">
    {profileIds.map(id => {
      const profile = profiles[id];
      const Icon = id === 'chemistry' ? FlaskConical : Code2;
      const Artwork = id === 'chemistry' ? Network : CircuitBoard;
      return <a key={id} className={`profile-card profile-${id}`} href={href(context, `${profile.slug}/`)}>
        <div className="profile-art" aria-hidden="true"><Artwork size={170} strokeWidth={0.8} /></div>
        <span className="profile-icon"><Icon size={26} aria-hidden="true" /></span>
        <h3>{profile.title}</h3>
        <p>{profile.summary}</p>
        <span className="text-link">Explorar perfil <ArrowRight size={17} aria-hidden="true" /></span>
      </a>;
    })}
  </div>;
}

const projectIcons = {
  'portafolio-profesional': Code2,
  'generador-datos-productos': Database,
  'picas-fijas': Binary,
  'red-neuronal-regresion': Network,
  'protocolos-control-calidad': FlaskConical,
};

function CaseImage({ context, image, children }: { context: PageContext; image: FeaturedProject['screenshot']; children: ReactNode }) {
  const src = href(context, image.path);
  return <figure className="case-image">
    <a href={src} title="Ampliar captura">
      <span className="sr-only">Ampliar captura. </span>
      <img src={src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
    </a>
    <figcaption>{children}</figcaption>
  </figure>;
}

function FeaturedCard({ project, context }: { project: FeaturedProject; context: PageContext }) {
  return <article id={project.id} className="project-card featured-card" data-project data-categories={JSON.stringify(project.categories)} aria-labelledby={`${project.id}-titulo`}>
    <div className="featured-main">
      <div className="featured-intro">
        <div className="featured-heading">
          <img src={href(context, project.logo)} alt="" width={56} height={56} loading="lazy" />
          <div>
            <div className="section-kicker">Proyecto destacado</div>
            <h3 id={`${project.id}-titulo`}>{project.title}</h3>
          </div>
        </div>
        <p>{project.description}</p>
        <ul className="tags" aria-label="Tecnologías utilizadas">{project.technologies.map(item => <li key={item}>{item}</li>)}</ul>
        <div className="featured-actions">
          <a className="button button-primary" href={project.demo}>Probar aplicación <ArrowUpRight size={17} aria-hidden="true" /></a>
          <a className="button button-secondary" href={project.repository}><Github size={17} aria-hidden="true" />Ver código en GitHub</a>
        </div>
        <div className="featured-reading">
          <a className="text-link" href={project.documentation}><BookOpen size={16} aria-hidden="true" />Consultar documentación</a>
          <a className="text-link" href={project.architectureUrl}><Network size={16} aria-hidden="true" />Ver arquitectura</a>
        </div>
      </div>
      <div className="featured-cover">
        <CaseImage context={context} image={project.screenshot}>
          <span>Versión {project.version}</span>
          <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>
        </CaseImage>
      </div>
    </div>
    <details className="project-details featured-details">
      <summary>Ver proyecto <ChevronDown size={18} aria-hidden="true" /></summary>
      <div className="details-copy">
        <div>
          <h4>Problema</h4><p>{project.problem}</p>
          <h4>Solución</h4><p>{project.solution}</p>
          <h4>¿Qué puedes probar?</h4>
          <ul>{project.features.map(item => <li key={item}>{item}</li>)}</ul>
          <CaseImage context={context} image={project.secondaryScreenshot}>Análisis de viajes con datos sintéticos</CaseImage>
        </div>
        <div>
          <h4>Arquitectura</h4><p>{project.architecture}</p>
          <h4>Competencias técnicas</h4>
          <ul>{project.competencies.map(item => <li key={item}>{item}</li>)}</ul>
          <h4>Estado del proyecto</h4><p>{project.result}</p>
        </div>
      </div>
    </details>
  </article>;
}

function ProjectCard({ project, context }: { project: Project; context: PageContext }) {
  if ('logo' in project) return <FeaturedCard project={project} context={context} />;
  const Icon = projectIcons[project.id as keyof typeof projectIcons] ?? Braces;
  const repository = project.repository ?? (project.demo === '/' ? context.hosting.portfolioRepository : undefined);
  return <article className="project-card" data-project data-categories={JSON.stringify(project.categories)}>
    <div className={`project-visual project-${project.profile}`}>
      <Icon size={36} strokeWidth={1.5} aria-hidden="true" />
      <span>{project.categories[0]}</span>
    </div>
    <div className="project-body">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <ul className="tags" aria-label="Tecnologías y métodos">{project.technologies.map(item => <li key={item}>{item}</li>)}</ul>
      <details className="project-details">
        <summary>Ver caso <ChevronDown size={16} aria-hidden="true" /></summary>
        <div className="details-copy">
          <h4>Problema</h4><p>{project.problem}</p>
          {project.architecture && <><h4>Arquitectura</h4><p>{project.architecture}</p></>}
          <h4>{project.profile === 'chemistry' ? 'Trabajo realizado' : 'Funcionalidades y método'}</h4>
          <ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
          <h4>Resultado</h4><p>{project.result}</p>
          {project.screenshot && <figure className="project-screenshot"><img src={href(context, project.screenshot.path)} alt={project.screenshot.alt} width={project.screenshot.width} height={project.screenshot.height} loading="lazy" decoding="async" /><figcaption>Captura del sitio publicado</figcaption></figure>}
        </div>
      </details>
      {(repository || project.demo) && <div className="project-links">
        {repository && <a className="text-link" href={repository}><Github size={16} aria-hidden="true" /> Repositorio</a>}
        {project.demo && <a className="text-link" href={project.demo === '/' ? href(context) : project.demo}>Ver sitio <ArrowUpRight size={16} aria-hidden="true" /></a>}
      </div>}
    </div>
  </article>;
}

function ProjectGallery({ context, profileId }: { context: PageContext; profileId?: ProfileId }) {
  const selection = projects.filter(project => !profileId || project.profile === profileId);
  const filters = categories.filter(category => profileId !== 'chemistry' || selection.some(project => project.categories.includes(category)));
  return <section id="proyectos" className="section section-projects" aria-labelledby="proyectos-titulo">
    <div className="shell" data-gallery>
      <SectionTitle id="proyectos-titulo" title={profileId === 'chemistry' ? 'Casos de estudio' : 'Proyectos'} detail={profileId === 'chemistry' ? 'Aplicaciones del control de calidad y la documentación técnica en laboratorio.' : profileId === 'software' ? 'Desarrollo web, análisis de datos y aprendizaje automático.' : 'Desarrollo web, análisis de datos y control de calidad.'} />
      {filters.length > 1 && <div className="filters" data-filters hidden role="group" aria-label="Filtrar proyectos">
        <button className="filter" type="button" data-filter="" aria-pressed="true">Todos</button>
        {filters.filter(item => profileId !== 'software' || item !== 'Control de calidad').map(category => <button key={category} type="button" className="filter" data-filter={category} aria-pressed="false">{category}</button>)}
      </div>}
      <p className="sr-only" role="status" data-results></p>
      <div className="project-grid">{selection.map(project => <ProjectCard key={project.id} project={project} context={context} />)}</div>
      <p className="empty-state" data-empty hidden>Actualmente esta categoría no tiene proyectos publicados.</p>
    </div>
  </section>;
}

function Contact({ context }: { context: PageContext }) {
  return <section id="contacto" className="section section-contact" aria-labelledby="contacto-titulo">
    <div className="shell contact-layout">
      <div className="contact-intro">
        <div className="section-kicker">Contacto</div>
        <h2 id="contacto-titulo">Hablemos.</h2>
        <p>Si buscas un perfil que reúna laboratorio, control de calidad y software, puedes escribirme para conversar.</p>
        <ul className="contact-list">
          <li><Mail size={19} aria-hidden="true" /><a href={`mailto:${person.email}`}>{person.email}</a></li>
          <li><MapPin size={19} aria-hidden="true" />{person.location}</li>
        </ul>
        <SocialLinks labeled />
      </div>
      <form className="contact-form" data-contact data-recipient={person.email} data-policy-version={legalUpdatedAt} method="post" action="#contacto">
        <h3>Escríbeme un mensaje</h3>
        <fieldset disabled>
          <legend className="sr-only">Datos de contacto</legend>
          <div className="form-row">
            <label>Nombre<input name="name" type="text" autoComplete="name" required maxLength={100} /></label>
            <label>Correo electrónico<input name="email" type="email" autoComplete="email" required maxLength={160} /></label>
          </div>
          <label>Asunto<input name="subject" type="text" required maxLength={110} /></label>
          <label>Mensaje<textarea name="message" rows={4} required maxLength={1200}></textarea></label>
          <div className="form-honeypot" aria-hidden="true"><label>Sitio web<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <label className="check-field"><input name="consent" type="checkbox" required /><span>{contactAuthorization} <a href={href(context, 'tratamiento-datos/')}>Leer la política</a>.</span></label>
          <button className="button button-primary" type="submit">Preparar correo <Mail size={16} aria-hidden="true" /></button>
        </fieldset>
        <p className="form-help">El borrador se abre en tu aplicación de correo para que puedas revisarlo y enviarlo.</p>
        <p className="form-status" role="status" data-contact-status></p>
        <div className="prepared-message" data-contact-fallback hidden>
          <label>Borrador preparado<textarea readOnly rows={5} data-draft /></label>
          <button className="button button-secondary" type="button" data-copy>Copiar borrador</button>
        </div>
        <noscript><p>Usa el enlace de correo para escribir sin JavaScript.</p></noscript>
      </form>
    </div>
  </section>;
}

function Home({ context }: { context: PageContext }) {
  return <>
    <section className="shell hero" aria-labelledby="nombre">
      <div className="hero-copy">
        <p className="section-kicker">Química aplicada <span aria-hidden="true">/</span> Ingeniería de Software</p>
        <h1 id="nombre">Camilo<br />Cardona Calvo<span>.</span></h1>
        <p className="hero-tagline">{person.tagline}</p>
        <p className="hero-description">{person.description}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#perfiles">Explorar perfiles <ArrowDown size={17} aria-hidden="true" /></a>
          <a className="button button-secondary" href="#contacto">Contacto</a>
        </div>
        <SocialLinks labeled />
      </div>
      <div className="hero-art">
        <img src={href(context, 'media/estructura-1152.webp')} srcSet={`${href(context, 'media/estructura-640.webp')} 640w, ${href(context, 'media/estructura-1152.webp')} 1152w`} sizes="(max-width: 760px) 92vw, 52vw" width={1152} height={768} fetchPriority="high" alt="Ilustración de esferas de vidrio conectadas en una red de inspiración molecular." />
      </div>
    </section>
    <section className="shell section section-profiles" id="perfiles" aria-labelledby="perfiles-titulo">
      <SectionTitle id="perfiles-titulo" title="Perfiles profesionales" detail="Explora mi experiencia en la industria química o mi formación y proyectos en software." />
      <ProfileCards context={context} />
    </section>
    <section className="section section-about" id="sobre-mi" aria-labelledby="sobre-titulo">
      <div className="shell about-layout">
        <div><div className="section-kicker">Sobre mí</div><h2 id="sobre-titulo">Del laboratorio<br />a los datos.</h2></div>
        <div className="about-copy"><p>Soy tecnólogo en Química Aplicada a la Industria y estudiante de Ingeniería de Software. El trabajo en laboratorio me enseñó a documentar cómo llego a un resultado. En programación, aplico ese mismo criterio al analizar datos y comprobar soluciones.</p><p>Finalicé un diplomado en Redes Neuronales en la Universidad de Antioquia. Me interesa llevar el análisis de datos y la automatización a problemas concretos de la industria.</p></div>
      </div>
    </section>
    <ProjectGallery context={context} />
    <Contact context={context} />
  </>;
}

function Timeline({ profile }: { profile: Profile }) {
  return <section className="section shell" id="experiencia" aria-labelledby="experiencia-titulo">
    <SectionTitle id="experiencia-titulo" title="Experiencia profesional" detail="Funciones y competencias en laboratorio, producción y campo." />
    <ol className="timeline">
      {profile.experience.map((item, index) => <li key={item.company}>
        <details open={index === 0}>
          <summary><div><span className="timeline-period">{item.period} · {item.location}</span><h3>{item.title}</h3><p>{item.company}</p></div><ChevronDown className="timeline-chevron" size={20} aria-hidden="true" /></summary>
          <div className="timeline-body"><p>{item.description}</p><ul className="detail-list">{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul><ul className="tags" aria-label="Competencias">{item.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></div>
        </details>
      </li>)}
    </ol>
  </section>;
}

function ProfilePage({ context, profileId }: { context: PageContext; profileId: ProfileId }) {
  const profile = profiles[profileId];
  const other = profiles[profileId === 'chemistry' ? 'software' : 'chemistry'];
  const Icon = profileId === 'chemistry' ? FlaskConical : Code2;
  const Artwork = profileId === 'chemistry' ? Network : CircuitBoard;
  return <>
    <div className={`profile-banner profile-${profileId}`}>
      <section className="shell profile-hero" aria-labelledby="perfil-titulo">
        <a className="text-link back-link" href={href(context, '#perfiles')}><ArrowLeft size={17} aria-hidden="true" /> Volver a perfiles</a>
        <div className="profile-hero-content">
          <div><span className="profile-icon"><Icon size={27} aria-hidden="true" /></span><h1 id="perfil-titulo">{profile.title}<span>.</span></h1><p className="hero-tagline">{profile.headline}</p><p className="profile-description">{profile.description}</p>
            <div className="hero-actions" aria-label="Hoja de vida">
              <a className="button button-primary" href={href(context, profile.cv)} download><Download size={17} aria-hidden="true" /> Descargar CV</a>
              <a className="button button-secondary" href={href(context, profile.cv)} target="_blank" rel="noopener"><BookOpen size={17} aria-hidden="true" /> Ver PDF <span className="sr-only">en una nueva pestaña</span></a>
            </div>
          </div>
          <div className="profile-hero-art" aria-hidden="true"><Artwork size={195} strokeWidth={0.8} /></div>
        </div>
        <nav className="profile-nav" aria-label="Secciones del perfil">
          {profileId === 'software' && <a href="#movicaldas">MOVICALDAS <ArrowDown size={15} aria-hidden="true" /></a>}
          {profile.experience.length > 0 && <a href="#experiencia">Experiencia</a>}<a href="#habilidades">Habilidades</a><a href="#formacion">Formación</a><a href="#proyectos">Proyectos</a>
        </nav>
      </section>
    </div>
    {profile.experience.length > 0 && <Timeline profile={profile} />}
    <section className="section shell" id="habilidades" aria-labelledby="habilidades-titulo">
      <SectionTitle id="habilidades-titulo" title="Habilidades" detail={profileId === 'software' ? 'Tecnologías utilizadas en proyectos académicos y de práctica.' : 'Métodos, herramientas y ámbitos de trabajo en la industria.'} />
      <div className="skills-grid">{profile.skills.map(skill => <article className="skill-card" key={skill.title}><h3>{skill.title}</h3><ul className="tags">{skill.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div>
    </section>
    <section className="section section-about" id="formacion" aria-labelledby="formacion-titulo">
      <div className="shell"><SectionTitle id="formacion-titulo" title="Formación" />
        <ul className="education-list">{profile.education.map(item => <li key={item.title}><GraduationCap size={25} aria-hidden="true" /><div><h3>{item.title}</h3><p>{item.institution}</p></div><span>{item.period}</span></li>)}</ul>
      </div>
    </section>
    <ProjectGallery context={context} profileId={profileId} />
    <section className="shell profile-end" aria-label="Más sobre Camilo Cardona Calvo">
      {profileId === 'software' && <a className="button button-secondary" href={`${person.github}?tab=repositories`}><Github size={17} aria-hidden="true" /> Repositorios públicos</a>}
      <a className="button button-secondary" href={href(context, `${other.slug}/`)}>Explorar {other.title} <ArrowRight size={17} aria-hidden="true" /></a>
      <a className="button button-primary" href={href(context, '#contacto')}>Contacto <Mail size={17} aria-hidden="true" /></a>
    </section>
  </>;
}

function LegalPage({ context, document }: { context: PageContext; document: LegalDocument }) {
  return <article className="shell reading-page">
    <a className="text-link back-link" href={href(context)}><ArrowLeft size={17} aria-hidden="true" /> Volver al inicio</a>
    <h1>{document.title}</h1><p className="legal-lead">{document.description}</p>
    <p className="legal-date">Actualización <time dateTime={document.updatedAt}>{legalUpdatedLabel}</time></p>
    {document.sections.map(section => <section className="legal-section" key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>)}
    <section className="legal-section"><h2>Referencias</h2><ul>{document.sources.map(source => <li key={source.url}><a href={source.url}>{source.label}</a></li>)}</ul></section>
    <a className="text-link" href={href(context, '#contacto')}>Canales de contacto <ArrowRight size={16} aria-hidden="true" /></a>
  </article>;
}

interface Page {
  slug: string;
  title: string;
  description: string;
  markup: string;
  noindex?: boolean;
}

export function renderPages(hosting: Hosting): Page[] {
  const legal = createLegalDocuments({ email: person.email, domicile: person.location, ...hosting });
  function page(slug: string, title: string, description: string, render: (context: PageContext) => ReactNode, noindex = false) {
    const context: PageContext = { slug, hosting, legal };
    return { slug, title, description, noindex, markup: renderToStaticMarkup(<>
      <Header context={context} /><main id="contenido" tabIndex={-1}>{render(context)}</main><Footer context={context} />
    </>) };
  }

  return [
    page('', `${person.name} · Química aplicada y software`, homeDescription, context => <Home context={context} />),
    ...profileIds.map(id => page(profiles[id].slug, `${profiles[id].title} · ${person.name}`, profiles[id].summary, context => <ProfilePage context={context} profileId={id} />)),
    ...legal.map(document => page(document.slug, `${document.title} · ${person.name}`, document.description, context => <LegalPage context={context} document={document} />)),
    page('404', `Página no encontrada · ${person.name}`, 'La página solicitada no está disponible.', context => <div className="shell reading-page"><h1>Página no encontrada</h1><p>La dirección solicitada no está disponible.</p><a href={href(context)} className="button button-primary">Ir al inicio</a></div>, true),
  ];
}

export { person };
