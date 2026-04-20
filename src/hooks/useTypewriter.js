import { useState, useEffect } from 'react'

const PHRASES = [
  'Programador Full Stack',
  'Desarrollador Web',
  'Especialista en Ecommerce',
  'Webs para negocios y profesionales',
]

export function useTypewriter(delay = 1200) {
  const [text, setText] = useState('')
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [charIndex, setCharIndex]     = useState(0)
  const [isDeleting, setIsDeleting]   = useState(false)
  const [started, setStarted]         = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), delay)
    return () => clearTimeout(t)
  }, [delay])

  useEffect(() => {
    if (!started) return
    const current = PHRASES[phraseIndex]
    let speed = isDeleting ? 50 : 90
    let nextChar = charIndex
    let nextDeleting = isDeleting
    let nextPhrase = phraseIndex

    if (!isDeleting && charIndex === current.length) {
      speed = 2200; nextDeleting = true
    } else if (isDeleting && charIndex === 0) {
      nextDeleting = false
      nextPhrase = (phraseIndex + 1) % PHRASES.length
      speed = 300
    } else {
      nextChar = isDeleting ? charIndex - 1 : charIndex + 1
    }

    const t = setTimeout(() => {
      setText(current.slice(0, nextChar))
      setCharIndex(nextChar)
      setIsDeleting(nextDeleting)
      setPhraseIndex(nextPhrase)
    }, speed)

    return () => clearTimeout(t)
  }, [started, phraseIndex, charIndex, isDeleting])

  return text
}
