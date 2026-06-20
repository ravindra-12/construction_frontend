import AboutSection from "./components/Aboutsection"
import ContactSection from "./components/Contactsection"
import Footer from "./components/Footer"
import GallerySection from "./components/Gallerysection"
import HeroSection from "./components/Herosection"
import MarqueeStrip from "./components/Marqueestrip"
import Navbar from "./components/Navbar"
import ProjectsSection from "./components/Projectssection"
import ServicesSection from "./components/Servicessection"
import StatsBand from "./components/Statsband "


function App() {
 

  return (
    <>
     <Navbar/>
     <HeroSection/>
     <MarqueeStrip/>
     <AboutSection/>
      <ServicesSection/>
     <ProjectsSection/>
     <StatsBand/>
     <GallerySection/>
     <ContactSection/>
     <Footer/>
    </>
  )
}

export default App
