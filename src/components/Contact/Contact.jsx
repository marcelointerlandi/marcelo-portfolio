import { useState } from 'react'
import './Contact.css'

const CONTACT_ITEMS = [
  {
    href: 'tel:2262677470',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.12 2.18 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.09a16 16 0 006 6l.46-.46a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
      </svg>
    ),
    label: 'Teléfono / WhatsApp',
    value: '2262 677470',
    isLink: true,
  },
  {
    href: 'mailto:marcelointerlandi@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: 'Email',
    value: 'marcelointerlandi@gmail.com',
    isLink: true,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    label: 'Disponibilidad',
    value: 'Lunes a Viernes, 9:00 – 18:00 hs',
    isLink: false,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: 'Ubicación',
    value: 'Argentina — trabajo remoto en todo el país',
    isLink: false,
  },
]

function validate(fields) {
  const errors = {}
  if (!fields.nombre.trim()) errors.nombre = 'Por favor ingresá tu nombre.'
  if (!fields.email.trim())  errors.email  = 'Por favor ingresá tu email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email = 'El email no tiene un formato válido.'
  if (!fields.mensaje.trim()) errors.mensaje = 'Por favor escribí tu mensaje.'
  return errors
}

export default function Contact() {
  const [form,    setForm]    = useState({ nombre:'', email:'', telefono:'', servicio:'', mensaje:'' })
  const [errors,  setErrors]  = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = e => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: '' }))
  }

  const handleSubmit = e => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      setForm({ nombre:'', email:'', telefono:'', servicio:'', mensaje:'' })
      setTimeout(() => setSuccess(false), 6000)
    }, 1500)
  }

  return (
    <section className="contact" id="contacto">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">// contacto</span>
          <h2 className="section-title">¿Hablamos?</h2>
          <p className="section-subtitle">¿Tenés un proyecto en mente? Escribime y lo hacemos realidad.</p>
        </div>

        <div className="contact__grid">
          <div className="contact__info">
            <h3>Información de contacto</h3>
            <p>Estoy disponible para nuevos proyectos. No dudes en consultarme, te respondo a la brevedad.</p>

            <div className="contact__items">
              {CONTACT_ITEMS.map(({ href, icon, label, value, isLink }) =>
                isLink ? (
                  <a href={href} className="contact__item" key={label}>
                    <div className="contact__item-icon">{icon}</div>
                    <div><strong>{label}</strong><span>{value}</span></div>
                  </a>
                ) : (
                  <div className="contact__item" key={label}>
                    <div className="contact__item-icon">{icon}</div>
                    <div><strong>{label}</strong><span>{value}</span></div>
                  </div>
                )
              )}
            </div>

            <a
              href="https://wa.me/542262677470?text=Hola%20Marcelo%2C%20me%20interesa%20hablar%20sobre%20un%20proyecto%20web."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Escribir por WhatsApp
            </a>
          </div>

          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            <div className={`form-group${errors.nombre ? ' has-error' : ''}`}>
              <label htmlFor="nombre">Nombre completo *</label>
              <input type="text" id="nombre" name="nombre" placeholder="Tu nombre" value={form.nombre} onChange={handleChange} />
              {errors.nombre && <span className="form-error">{errors.nombre}</span>}
            </div>
            <div className={`form-group${errors.email ? ' has-error' : ''}`}>
              <label htmlFor="email">Email *</label>
              <input type="email" id="email" name="email" placeholder="tu@email.com" value={form.email} onChange={handleChange} />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="telefono">Teléfono</label>
              <input type="tel" id="telefono" name="telefono" placeholder="Tu número de teléfono" value={form.telefono} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="servicio">Tipo de proyecto</label>
              <select id="servicio" name="servicio" value={form.servicio} onChange={handleChange}>
                <option value="">Seleccioná un tipo de proyecto</option>
                <option value="ecommerce">Tienda Ecommerce</option>
                <option value="negocio">Negocio / Comercio (gimnasio, dietética, etc.)</option>
                <option value="corporativo">Página Corporativa / Empresa</option>
                <option value="profesional">Página de Profesional (médico, abogado, etc.)</option>
                <option value="organizacion">Organización / Asociación</option>
                <option value="sistema">Sistema Web a medida</option>
                <option value="mantenimiento">Mantenimiento</option>
                <option value="otro">Otro</option>
              </select>
            </div>
            <div className={`form-group${errors.mensaje ? ' has-error' : ''}`}>
              <label htmlFor="mensaje">Mensaje *</label>
              <textarea id="mensaje" name="mensaje" rows="4" placeholder="Contame sobre tu proyecto..." value={form.mensaje} onChange={handleChange} />
              {errors.mensaje && <span className="form-error">{errors.mensaje}</span>}
            </div>
            <button type="submit" className="btn btn--primary btn--full" disabled={loading}>
              <span>{loading ? 'Enviando...' : 'Enviar mensaje'}</span>
              {!loading && (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                  <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              )}
            </button>
            <p className="form-notice">* Te respondo en menos de 24 horas hábiles.</p>
            {success && <div className="form-success">¡Mensaje enviado! Te contacto a la brevedad.</div>}
          </form>
        </div>
      </div>
    </section>
  )
}
