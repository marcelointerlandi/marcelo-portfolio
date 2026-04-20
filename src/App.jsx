import Header      from './components/Header/Header'
import Hero         from './components/Hero/Hero'
import About        from './components/About/About'
import Services     from './components/Services/Services'
import Works        from './components/Works/Works'
import Technologies from './components/Technologies/Technologies'
import Contact      from './components/Contact/Contact'
import Footer       from './components/Footer/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Works />
        <Technologies />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
