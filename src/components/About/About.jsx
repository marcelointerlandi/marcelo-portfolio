import { useScrollReveal } from '../../hooks/useScrollReveal'
import marceloFoto from '../../assets/marcelo.jpg'
import './About.css'

const HIGHLIGHTS = [
  {
    title: 'Desarrollo Full Stack',
    desc: 'Frontend y Backend desde cero',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
      </svg>
    ),
  },
  {
    title: 'Diseño Responsive',
    desc: 'Perfecto en todos los dispositivos',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
  },
  {
    title: 'Alto Rendimiento',
    desc: 'Optimizado para velocidad y SEO',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
      </svg>
    ),
  },
  {
    title: 'Entregas en Tiempo',
    desc: 'Cumplimiento y profesionalismo',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
      </svg>
    ),
  },
]

export default function About() {
  const contentRef = useScrollReveal()

  return (
    <section className="about" id="sobre-mi">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">// sobre mí</span>
          <h2 className="section-title">Quién soy</h2>
        </div>

        <div className="about__grid">
          <div className="about__image-wrap">
            <div className="about__avatar">
              <img src={marceloFoto} alt="Marcelo Interlandi" className="about__avatar-photo" />
              <div className="about__avatar-ring" />
              <div className="about__badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Disponible para proyectos
              </div>
            </div>
          </div>

          <div className="about__content reveal" ref={contentRef}>
            <h3 className="about__subtitle">
              Desarrollador Full Stack orientado a resultados
            </h3>
            <p>
              Soy Marcelo Interlandi, desarrollador Full Stack de Necochea, Argentina. Estoy cursando la última materia de la Tecnicatura Universitaria en Programación en la UTN. Construyo aplicaciones web completas, con sitios reales funcionando en producción: un diario digital, el sitio de un sindicato y sus clínicas, y el de un estudio jurídico.
            </p>
            <p>
              Trabajo con React, Next.js, TypeScript, Node.js/Express y MySQL, y despliego en servidores Linux con Nginx y PM2. Antes de programar pasé más de 20 años en ventas y gestión de negocios, cinco de ellos en Estados Unidos: hablo inglés avanzado y pienso cada proyecto desde el cliente que lo va a usar.
            </p>

            <div className="about__links">
              <a href="/CV_Marcelo_Interlandi.pdf" className="btn btn--primary" download>Descargar CV</a>
              <a href="https://github.com/marcelointerlandi" target="_blank" rel="noopener noreferrer" className="btn btn--outline">GitHub</a>
              <a href="https://www.linkedin.com/in/marcelo-interlandi-634514213/" target="_blank" rel="noopener noreferrer" className="btn btn--outline">LinkedIn</a>
            </div>

            <div className="about__highlights">
              {HIGHLIGHTS.map(({ title, desc, icon }) => (
                <div className="highlight" key={title}>
                  {icon}
                  <div>
                    <strong>{title}</strong>
                    <span>{desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
