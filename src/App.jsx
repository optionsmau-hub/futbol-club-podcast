import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Matches from './components/Matches'
import News from './components/News'
import About from './components/About'
import TwitchPromo from './components/TwitchPromo'
import Socials from './components/Socials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Matches />
        <News />
        <About />
        <TwitchPromo />
        <Socials />
        <Contact />
      </main>
      <Footer />
      <CookieBanner />
    </>
  )
}

export default App
