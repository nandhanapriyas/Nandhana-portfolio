import { useState } from 'react';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import Hero from './components/sections/Hero.jsx';
import About from './components/sections/About.jsx';
import Skills from './components/sections/Skills.jsx';
import Projects from './components/sections/Projects.jsx';
import Experience from './components/sections/Experience.jsx';
import Achievements from './components/sections/Achievements.jsx';
import Certificates from './components/sections/Certificates.jsx';
import Education from './components/sections/Education.jsx';
import Contact from './components/sections/Contact.jsx';
import CertificateDialog from './components/ui/CertificateDialog.jsx';
import { useSmoothScroll } from './hooks/useSmoothScroll.js';

export default function App() {
  const [openCertificate, setOpenCertificate] = useState(null);
  useSmoothScroll({ paused: Boolean(openCertificate) });

  return (
    <>
      <a href="#about" className="sr-only z-60 rounded-lg bg-deep px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements onView={setOpenCertificate} />
        <Certificates onView={setOpenCertificate} />
        <Education />
        <Contact />
      </main>
      <Footer />
      <CertificateDialog certificate={openCertificate} onClose={() => setOpenCertificate(null)} />
    </>
  );
}
