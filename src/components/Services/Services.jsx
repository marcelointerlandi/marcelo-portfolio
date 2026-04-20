import { useScrollReveal } from '../../hooks/useScrollReveal'
import './Services.css'

const SERVICES = [
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>,
    title: 'Tiendas Ecommerce',
    desc: 'Plataformas de venta online con carrito, pago con MercadoPago, gestión de stock y panel de administración.',
    items: ['MercadoPago integrado', 'Gestión de productos', 'Panel de administración'],
    featured: true,
    badge: 'Más solicitado',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    title: 'Negocios & Comercios',
    desc: 'Páginas para gimnasios, dietéticas, blanquerías y todo tipo de comercio local con presencia profesional online.',
    items: ['Catálogo de productos/servicios', 'Sistema de turnos online', 'Integración WhatsApp'],
    featured: false,
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>,
    title: 'Páginas Corporativas',
    desc: 'Sitios institucionales para empresas que generan confianza y posicionan tu marca en el mercado digital.',
    items: ['Diseño a medida', 'Optimización SEO', 'Carga ultrarrápida'],
    featured: false,
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    title: 'Páginas de Profesionales',
    desc: 'Sitios web para médicos, abogados, contadores y otros profesionales con sistema de turnos y contacto.',
    items: ['Perfil profesional', 'Sistema de turnos', 'Formulario de contacto'],
    featured: false,
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    title: 'Sistemas Web a Medida',
    desc: 'Aplicaciones web personalizadas: sistemas de gestión, paneles internos y cualquier herramienta que necesites.',
    items: ['Base de datos relacional', 'API REST', 'Autenticación segura'],
    featured: false,
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18.36 6.64a9 9 0 11-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg>,
    title: 'Mantenimiento Web',
    desc: 'Actualizaciones, mejoras de rendimiento, seguridad y soporte continuo para que tu sitio siempre funcione perfecto.',
    items: ['Soporte prioritario', 'Actualizaciones de seguridad', 'Backups automáticos'],
    featured: false,
  },
]

function ServiceCard({ icon, title, desc, items, featured, badge }) {
  const ref = useScrollReveal()
  return (
    <div className={`service-card reveal${featured ? ' service-card--featured' : ''}`} ref={ref}>
      {badge && <div className="service-card__badge">{badge}</div>}
      <div className="service-card__icon">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
      <ul className="service-card__list">
        {items.map(item => <li key={item}>{item}</li>)}
      </ul>
    </div>
  )
}

export default function Services() {
  return (
    <section className="services" id="servicios">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">// servicios</span>
          <h2 className="section-title">Lo que hago</h2>
          <p className="section-subtitle">Soluciones web completas para negocios, comercios y profesionales</p>
        </div>
        <div className="services__grid">
          {SERVICES.map(s => <ServiceCard key={s.title} {...s} />)}
        </div>
      </div>
    </section>
  )
}
