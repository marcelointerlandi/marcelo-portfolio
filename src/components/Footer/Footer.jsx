import './Footer.css'

const NAV_LINKS    = ['#inicio','#sobre-mi','#servicios','#trabajos','#contacto']
const NAV_LABELS   = ['Inicio','Sobre mí','Servicios','Trabajos','Contacto']
const SVC_LINKS    = ['Ecommerce','Páginas Corporativas','Diarios Digitales','Páginas Personales','Sistemas Web']

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <a href="#inicio" className="footer__logo">
              <span className="footer__bracket">&lt;</span>MI<span className="footer__bracket">/&gt;</span>
            </a>
            <p>Desarrollo web profesional con pasión por la excelencia. Transformo ideas en experiencias digitales.</p>
          </div>

          <div className="footer__links">
            <h4>Navegación</h4>
            <ul>
              {NAV_LINKS.map((href, i) => (
                <li key={href}><a href={href}>{NAV_LABELS[i]}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer__links">
            <h4>Servicios</h4>
            <ul>
              {SVC_LINKS.map(s => (
                <li key={s}><a href="#servicios">{s}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer__contact-col">
            <h4>Contacto</h4>
            <a href="tel:2262677470">2262 677470</a>
            <a href="mailto:marcelointerlandi@gmail.com">marcelointerlandi@gmail.com</a>
            <a
              href="https://wa.me/542262677470"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__whatsapp"
            >
              WhatsApp directo
            </a>
            <a href="https://github.com/marcelointerlandi" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/marcelo-interlandi-634514213/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Marcelo Interlandi. Todos los derechos reservados.</p>
          <p>Programador Full Stack — Argentina</p>
        </div>
      </div>
    </footer>
  )
}
