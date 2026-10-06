import { useState } from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import imgInformate from '../../assets/projects/informate.jpg'
import imgPetshop from '../../assets/projects/petshop.jpg'
import imgSec from '../../assets/projects/sec.jpg'
import imgRamallo from '../../assets/projects/ramallo.jpg'
import imgDespensa from '../../assets/projects/despensa.jpg'
import './Works.css'

const GITHUB = 'https://github.com/marcelointerlandi'

const PROJECTS = [
  {
    id: 1, category: 'noticias', gradient: 1, cat: 'Noticias', live: true,
    title: 'InformateNecochea',
    image: imgInformate,
    desc: 'Diario digital de Necochea en producción. Sitio público con secciones y espacios publicitarios, API propia y panel para gestionar notas, imágenes, banners y usuarios. Deploy en VPS Linux con Nginx, PM2 y SSL.',
    tags: ['Next.js', 'TypeScript', 'Express', 'MySQL', 'Cloudinary', 'Nginx'],
    demo: 'https://informatenecochea.com',
    repo: `${GITHUB}/InformateNecochea`,
  },
  {
    id: 2, category: 'organizacion', gradient: 3, cat: 'Organización', live: true,
    title: 'SEC Necochea — Sindicato de Empleados de Comercio',
    image: imgSec,
    desc: 'Sitio institucional del sindicato y sus dos clínicas: profesionales, horarios y prácticas médicas. Panel de administración con login para publicar actividades con fotos y mantener los datos de cada clínica.',
    tags: ['React', 'Tailwind CSS', 'Express', 'Sequelize', 'MySQL'],
    demo: 'https://sindicatoempleadosdecomercionecochea.org.ar',
    repo: `${GITHUB}/sec-necochea`,
  },
  {
    id: 3, category: 'negocio', gradient: 2, cat: 'Sistema de gestión',
    title: 'PetShop — Sistema de Gestión',
    image: imgPetshop,
    desc: 'Sistema de gestión para un petshop: ventas, stock, clientes, puntos de fidelidad, remitos imprimibles y reportes. Dashboard con métricas del día y del mes y alertas de stock bajo.',
    tags: ['React', 'TypeScript', 'Ant Design', 'Express', 'Prisma', 'MySQL'],
    repo: `${GITHUB}/petshop`,
  },
  {
    id: 4, category: 'profesional', gradient: 5, cat: 'Profesional', live: true,
    title: 'Ramallo & Asociados',
    image: imgRamallo,
    desc: 'Sitio del estudio jurídico con trayectoria, servicios y contacto. Incluye una sección de novedades que el estudio publica desde su propio panel de administración.',
    tags: ['React', 'Vite', 'Express', 'Sequelize', 'MySQL'],
    demo: 'https://ramalloyasociados.com',
    repo: `${GITHUB}/ramallo-asociados`,
  },
  {
    id: 5, category: 'negocio', gradient: 4, cat: 'Ecommerce',
    title: 'VendedorWeb — Catálogo y tienda online',
    desc: 'Catálogo de electrodomésticos por categorías con ficha de producto, checkout con Mercado Pago, confirmación por email y panel para cargar productos y precios.',
    tags: ['React', 'Tailwind CSS', 'Express', 'MySQL', 'Mercado Pago'],
    repo: `${GITHUB}/vendedoreWeb`,
  },
  {
    id: 6, category: 'noticias', gradient: 6, cat: 'Noticias',
    title: 'El No Diario',
    desc: 'Portal de noticias con sitio público, API y panel de administración de contenidos: notas, secciones e imágenes alojadas en Cloudinary.',
    tags: ['Next.js', 'Express', 'MySQL', 'Cloudinary'],
    repo: `${GITHUB}/el-no-diario`,
  },
  {
    id: 7, category: 'negocio', gradient: 4, cat: 'Negocio',
    title: 'Tu Despensa Saludable',
    image: imgDespensa,
    desc: 'Sitio para una dietética: presentación del local, catálogo de productos, ubicación y contacto directo por teléfono.',
    tags: ['React', 'Vite', 'CSS'],
    repo: `${GITHUB}/tu-despensa-saludable`,
  },
  {
    id: 8, category: 'negocio', gradient: 1, cat: 'Landing',
    title: 'PowerFit Gym',
    desc: 'Landing page para gimnasio con clases, horarios, rutinas, galería y formulario de inscripción.',
    tags: ['React', 'JavaScript', 'CSS'],
    repo: `${GITHUB}/gimnasio-web`,
  },
]

const FILTERS = [
  { key: 'all',          label: 'Todos'          },
  { key: 'noticias',     label: 'Noticias'       },
  { key: 'negocio',      label: 'Negocios'       },
  { key: 'organizacion', label: 'Organizaciones' },
  { key: 'profesional',  label: 'Profesionales'  },
]

function WorkCard({ gradient, cat, title, desc, tags, image, demo, repo, live }) {
  const ref = useScrollReveal()
  return (
    <article className="work-card reveal" ref={ref}>
      <div className={`work-card__img work-card__img--${gradient}${image ? ' work-card__img--photo' : ''}`}>
        {image && <img src={image} alt={`Captura de ${title}`} loading="lazy" />}
        <div className="work-card__overlay">
          <span className="work-card__cat">{cat}</span>
          {live && <span className="work-card__live">En producción</span>}
        </div>
      </div>
      <div className="work-card__body">
        <h3>{title}</h3>
        <p>{desc}</p>
        <div className="work-card__tags">
          {tags.map(t => <span key={t}>{t}</span>)}
        </div>
        <div className="work-card__links">
          {demo && (
            <a href={demo} target="_blank" rel="noopener noreferrer" className="work-card__link work-card__link--demo">
              Ver sitio →
            </a>
          )}
          {repo && (
            <a href={repo} target="_blank" rel="noopener noreferrer" className="work-card__link">
              Código en GitHub
            </a>
          )}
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
          <p className="section-subtitle">Sitios y sistemas que desarrollé de punta a punta: frontend, backend, base de datos y deploy</p>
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
