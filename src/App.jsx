import Navbar from './components/Navbar';
import Hero3D from './components/Hero3D';
import About3D from './components/About3D';
import Skills3D from './components/Skills3D';
import Projects3D from './components/Projects3D';
import OpenSource3D from './components/OpenSource3D';
import Journey3D from './components/Journey3D';
import Contact3D from './components/Contact3D';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />
      <main>
        <Hero3D />
        <About3D />
        <Skills3D />
        <Projects3D />
        <OpenSource3D />
        <Journey3D />
        <Contact3D />
      </main>
      <Footer />
    </div>
  );
}
