import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Matches from './components/Matches'
import News from './components/News'
import About from './components/About'
import Socials from './components/Socials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Matches />
        <News />
        <About />
        <Socials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
