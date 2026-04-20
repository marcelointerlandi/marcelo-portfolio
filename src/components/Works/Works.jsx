import { useState } from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import './Works.css'

const PROJECTS = [
  {
    id: 1, category: 'ecommerce', gradient: 1, cat: 'Ecommerce',
    title: 'Tienda Online de Indumentaria',
    desc: 'Plataforma de venta online con catálogo de productos, carrito de compras, pago con MercadoPago y panel de administración de pedidos.',
    tags: ['React', 'Node.js', 'MySQL', 'MercadoPago'],
  },
  {
    id: 2, category: 'negocio', gradient: 2, cat: 'Negocio',
    title: 'Centro de Fitness & Gimnasio',
    desc: 'Sitio web con planes y precios, galería de instalaciones, sistema de turnos online para clases y sección de instructores.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 3, category: 'negocio', gradient: 3, cat: 'Negocio',
    title: 'Dietética & Productos Naturales',
    desc: 'Página web con catálogo de productos, información nutricional, blog de tips saludables y formulario de pedidos personalizados.',
    tags: ['JavaScript', 'HTML5', 'CSS', 'MySQL'],
  },
  {
    id: 4, category: 'ecommerce', gradient: 4, cat: 'Ecommerce',
    title: 'Blanquería & Textiles del Hogar',
    desc: 'Tienda online con categorías de productos, variantes por talle y color, gestión de stock y checkout integrado con MercadoPago.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 5, category: 'profesional', gradient: 5, cat: 'Profesional',
    title: 'Consultorio Médico Online',
    desc: 'Sistema de turnos online, presentación de especialidades y servicios, integración con WhatsApp para confirmación de citas.',
    tags: ['React', 'Node.js', 'MySQL'],
  },
  {
    id: 6, category: 'organizacion', gradient: 6, cat: 'Organización',
    title: 'Asociación Civil & Deportiva',
    desc: 'Sitio institucional con noticias, galería de eventos, área de socios, sistema de cuotas y panel de administración propio.',
    tags: ['JavaScript', 'Node.js', 'PostgreSQL'],
  },
]

const FILTERS = [
  { key: 'all',          label: 'Todos'         },
  { key: 'ecommerce',    label: 'Ecommerce'      },
  { key: 'negocio',      label: 'Negocios'       },
  { key: 'profesional',  label: 'Profesionales'  },
  { key: 'organizacion', label: 'Organizaciones' },
]

function WorkCard({ gradient, cat, title, desc, tags }) {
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
