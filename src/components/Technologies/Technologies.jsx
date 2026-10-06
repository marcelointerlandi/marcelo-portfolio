import { useEffect, useRef, useState } from 'react'
import './Technologies.css'

const CATEGORIES = [
  {
    title: 'Frontend',
    techs: [
      { id:'html',   label:'HTML5',      abbr:'H5'  },
      { id:'css',    label:'CSS3',       abbr:'CSS' },
      { id:'js',     label:'JavaScript', abbr:'JS'  },
      { id:'ts',     label:'TypeScript', abbr:'TS'  },
      { id:'react',  label:'React',      abbr:'Re'  },
      { id:'next',   label:'Next.js',    abbr:'Nx'  },
      { id:'vite',   label:'Vite',       abbr:'Vi'  },
      { id:'tailwind', label:'Tailwind CSS', abbr:'Tw' },
    ],
  },
  {
    title: 'Backend',
    techs: [
      { id:'node',    label:'Node.js',  abbr:'No'  },
      { id:'express', label:'Express',  abbr:'Ex'  },
      { id:'python',  label:'Python',   abbr:'Py'  },
      { id:'java',    label:'Java',     abbr:'Jv'  },
    ],
  },
  {
    title: 'Base de datos',
    techs: [
      { id:'mysql',   label:'MySQL',    abbr:'SQL' },
      { id:'prisma',    label:'Prisma',    abbr:'Pr'  },
      { id:'sequelize', label:'Sequelize', abbr:'Sq'  },
    ],
  },
  {
    title: 'Deploy & DevOps',
    techs: [
      { id:'linux',   label:'Linux',    abbr:'Lin' },
      { id:'nginx',   label:'Nginx',    abbr:'Ng'  },
      { id:'pm2',     label:'PM2',      abbr:'PM2' },
      { id:'netlify', label:'Netlify',  abbr:'Nf'  },
      { id:'git',     label:'Git',      abbr:'Git' },
    ],
  },
]

const SKILLS = [
  { label:'Desarrollo Frontend',  pct: 88 },
  { label:'Desarrollo Backend',   pct: 82 },
  { label:'Bases de datos',       pct: 85 },
  { label:'APIs REST',            pct: 87 },
  { label:'Deploy & DevOps',      pct: 75 },
  { label:'UI/UX Design',         pct: 78 },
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
