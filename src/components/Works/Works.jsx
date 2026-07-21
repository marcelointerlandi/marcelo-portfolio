import { useState } from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import './Works.css'

const PROJECTS = [
  {
    id: 1, category: 'noticias', gradient: 1, cat: 'Noticias',
    title: 'InformateNecochea',
    desc: 'Portal de noticias local en producción para la ciudad de Necochea. Panel de administración con gestión de notas, secciones, imágenes y usuarios. Deploy en servidor Linux con Nginx y PM2.',
    tags: ['Next.js', 'Express', 'MongoDB', 'Nginx'],
    link: 'https://github.com/marcelointerlandi/InformateNecochea',
  },
  {
    id: 2, category: 'negocio', gradient: 2, cat: 'Negocio',
    title: 'PetShop — Sistema de Gestión',
    desc: 'Sistema completo para gestión de petshop: ventas, stock, clientes, puntos de fidelidad, remitos e historial. Dashboard con métricas y alertas de stock bajo.',
    tags: ['React', 'Vite', 'Express', 'MySQL'],
    link: 'https://github.com/marcelointerlandi/petshop',
  },
  {
    id: 3, category: 'organizacion', gradient: 3, cat: 'Organización',
    title: 'SEC Necochea — Sindicato de Empleados de Comercio',
    desc: 'Sitio web institucional para el Sindicato de Empleados de Comercio de Necochea con gestión de novedades y panel de administración.',
    tags: ['React', 'Vite', 'Express', 'MySQL', 'Sequelize'],
    link: 'https://github.com/marcelointerlandi/sec-necochea',
  },
  {
    id: 4, category: 'noticias', gradient: 4, cat: 'Noticias',
    title: 'El No Diario',
    desc: 'Portal de noticias con panel de administración de contenidos, gestión de secciones e imágenes.',
    tags: ['Next.js', 'Express', 'MongoDB'],
    link: 'https://github.com/marcelointerlandi/el-no-diario',
  },
  {
    id: 5, category: 'profesional', gradient: 5, cat: 'Profesional',
    title: 'Ramallo Asociados',
    desc: 'Sitio web institucional para estudio profesional. Diseño moderno y responsive.',
    tags: ['React', 'Vite', 'JavaScript'],
    link: 'https://github.com/marcelointerlandi/ramallo-asociados',
  },
  {
    id: 6, category: 'negocio', gradient: 6, cat: 'Negocio',
    title: 'Tu Despensa Saludable',
    desc: 'Sitio web para comercio de dietética y nutrición con catálogo de productos y sección de contacto.',
    tags: ['React', 'Vite', 'JavaScript'],
    link: 'https://github.com/marcelointerlandi/tu-despensa-saludable',
  },
]

const FILTERS = [
  { key: 'all',          label: 'Todos'          },
  { key: 'noticias',     label: 'Noticias'       },
  { key: 'negocio',      label: 'Negocios'       },
  { key: 'organizacion', label: 'Organizaciones' },
  { key: 'profesional',  label: 'Profesionales'  },
]

function WorkCard({ gradient, cat, title, desc, tags, link }) {
  const ref = useScrollReveal()
  return (
    <article className="work-card reveal" ref={ref}>
      <div className={`work-card__img work-card__img--${gradient}`}>
        <div className="work-card__overlay">
          <span className="work-card__cat">{cat}</span>
        </div>
      </div>
      <div className="work-card__body">
        <h3>{title}</h3>
        <p>{desc}</p>
        <div className="work-card__tags">
          {tags.map(t => <span key={t}>{t}</span>)}
        </div>
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="work-card__link">
            Ver en GitHub →
          </a>
        )}
      </div>
    </article>
  )
}

export default function Works() {
  const [active, setActive] = useState('all')
  const filtered = active === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === active)

  return (
    <section className="works" id="trabajos">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">// trabajos</span>
          <h2 className="section-title">Proyectos destacados</h2>
          <p className="section-subtitle">Una selección de proyectos que muestran mi trabajo y dedicación</p>
        </div>
        <div className="works__filter">
          {FILTERS.map(({ key, label }) => (
            <button key={key} className={`filter-btn${active === key ? ' filter-btn--active' : ''}`} onClick={() => setActive(key)}>
              {label}
            </button>
          ))}
        </div>
        <div className="works__grid">
          {filtered.map(p => <WorkCard key={p.id} {...p} />)}
        </div>
      </div>
    </section>
  )
}
