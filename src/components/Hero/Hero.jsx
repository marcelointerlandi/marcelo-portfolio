import { useState, useEffect } from 'react'
import { useTypewriter } from '../../hooks/useTypewriter'
import './Hero.css'

function useCounter(target, duration = 2000, trigger = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!trigger) return
    let start = 0
    const step = Math.ceil(duration / target)
    const interval = setInterval(() => {
      start++
      setCount(start)
      if (start >= target) clearInterval(interval)
    }, step)
    return () => clearInterval(interval)
  }, [trigger, target, duration])
  return count
}

export default function Hero() {
  const text = useTypewriter(1200)
  const [statsVisible, setStatsVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setStatsVisible(true), 1400)
    return () => clearTimeout(t)
  }, [])

  const projects = useCounter(8,   2000, statsVisible)
  const years    = useCounter(3,   1500, statsVisible)
  const satisfy  = useCounter(100, 2200, statsVisible)

  return (
    <section className="hero" id="inicio">
      <div className="hero__bg">
        <div className="hero__grid" />
        <div className="hero__glow hero__glow--1" />
        <div className="hero__glow hero__glow--2" />
      </div>

      <div className="container hero__content">
        <div className="hero__text">
          <p className="hero__greeting">Hola, soy</p>
          <h1 className="hero__name">
            Marcelo<br /><span>Interlandi</span>
          </h1>
          <div className="hero__typewriter">
            <span>{text}</span>
            <span className="hero__cursor">|</span>
          </div>
          <p className="hero__description">
            Diseño y desarrollo aplicaciones web completas: frontend, backend, base de datos y deploy en producción. Proyectos reales en producción para negocios, medios y organizaciones.
          </p>
          <div className="hero__actions">
            <a href="#trabajos" className="btn btn--primary">Ver mis trabajos</a>
            <a href="#contacto" className="btn btn--outline">Hablemos</a>
            <a href="/CV_Marcelo_Interlandi.pdf" className="btn btn--outline" download>Descargar CV</a>
          </div>
          <div className="hero__stats">
            <div className="stat">
              <span className="stat__number">{projects}</span>
              <span className="stat__plus">+</span>
              <span className="stat__label">Proyectos</span>
            </div>
            <div className="stat__divider" />
            <div className="stat">
              <span className="stat__number">{years}</span>
              <span className="stat__plus">+</span>
              <span className="stat__label">Años exp.</span>
            </div>
            <div className="stat__divider" />
            <div className="stat">
              <span className="stat__number">{satisfy}</span>
              <span className="stat__plus">%</span>
              <span className="stat__label">Satisfacción</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="code-card">
            <div className="code-card__header">
              <span className="dot dot--red"  />
              <span className="dot dot--yellow" />
              <span className="dot dot--green" />
              <span className="code-card__filename">marcelo.js</span>
            </div>
            <pre className="code-card__body">
              <code>
                <span className="c-kw">const </span>
                <span className="c-var">developer</span>
                {' = {\n'}
                {'  '}
                <span className="c-prop">nombre</span>
                {': '}
                <span className="c-str">"Marcelo Interlandi"</span>
                {',\n  '}
                <span className="c-prop">rol</span>
                {': '}
                <span className="c-str">"Full Stack Developer"</span>
                {',\n  '}
                <span className="c-prop">experiencia</span>
                {': '}
                <span className="c-str">"2 años"</span>
                {',\n  '}
                <span className="c-prop">stack</span>
                {': [\n    '}
                <span className="c-str">"React"</span>
                {', '}
                <span className="c-str">"Next.js"</span>
                {',\n    '}
                <span className="c-str">"Node.js"</span>
                {', '}
                <span className="c-str">"Express"</span>
                {',\n    '}
                <span className="c-str">"MySQL"</span>
                {', '}
                <span className="c-str">"TypeScript"</span>
                {'\n  ],\n  '}
                <span className="c-prop">disponible</span>
                {': '}
                <span className="c-bool">true</span>
                {'\n};'}
              </code>
            </pre>
          </div>
        </div>
      </div>

      <a href="#sobre-mi" className="hero__scroll" aria-label="Ir abajo">
        <span />
      </a>
    </section>
  )
}
