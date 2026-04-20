import { useEffect, useRef, useState } from 'react'
import './Technologies.css'

const CATEGORIES = [
  {
    title: 'Frontend',
    techs: [
      { id:'html',  label:'HTML5',      abbr:'H5'  },
      { id:'css',   label:'CSS3',       abbr:'CSS' },
      { id:'js',    label:'JavaScript', abbr:'JS'  },
      { id:'react', label:'React',      abbr:'Re'  },
    ],
  },
  {
    title: 'Backend',
    techs: [
      { id:'node',   label:'Node.js',    abbr:'No'  },
      { id:'java',   label:'Java',       abbr:'Jv'  },
    ],
  },
  {
    title: 'Base de datos',
    techs: [
      { id:'mysql',  label:'MySQL',      abbr:'SQL' },
      { id:'pg',     label:'PostgreSQL', abbr:'PG'  },
    ],
  },
]

const SKILLS = [
  { label:'Desarrollo Frontend',  pct: 88 },
  { label:'Desarrollo Backend',   pct: 82 },
  { label:'Bases de datos',       pct: 85 },
  { label:'Ecommerce & Pagos',    pct: 90 },
  { label:'SEO & Performance',    pct: 78 },
  { label:'UI/UX Design',         pct: 80 },
]

function SkillBar({ label, pct, animate }) {
  return (
    <div className="skill">
      <div className="skill__header">
        <span>{label}</span>
        <span>{pct}%</span>
      </div>
      <div className="skill__bar">
        <div className="skill__fill" style={{ width: animate ? `${pct}%` : '0%' }} />
      </div>
    </div>
  )
}

export default function Technologies() {
  const [animate, setAnimate] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setAnimate(true); observer.disconnect() } },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="tech" id="tecnologias">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">// tecnologías</span>
          <h2 className="section-title">Mi stack tecnológico</h2>
          <p className="section-subtitle">Las herramientas que uso para construir cada proyecto</p>
        </div>

        <div className="tech__categories">
          {CATEGORIES.map(({ title, techs }) => (
            <div className="tech-category" key={title}>
              <h3 className="tech-category__title">{title}</h3>
              <div className="tech__grid">
                {techs.map(({ id, label, abbr }) => (
                  <div className="tech-item" key={id}>
                    <div className={`tech-item__icon tech-item__icon--${id}`}>{abbr}</div>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills" ref={ref}>
          {SKILLS.map(s => <SkillBar key={s.label} {...s} animate={animate} />)}
        </div>
      </div>
    </section>
  )
}
