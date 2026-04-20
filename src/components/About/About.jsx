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
              Programador Full Stack orientado a resultados
            </h3>
            <p>
              Soy un desarrollador web con 2 años de experiencia creando soluciones digitales para negocios, comercios y profesionales. Me especializo en tiendas ecommerce, páginas para gimnasios, dietéticas, blanquerías, médicos, abogados y organizaciones.
            </p>
            <p>
              Trabajo con React, Node.js, Java y bases de datos relacionales (MySQL, PostgreSQL) para entregar productos modernos, rápidos y fáciles de administrar. Cada proyecto lo tomo con la misma dedicación que si fuera el mío.
            </p>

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
