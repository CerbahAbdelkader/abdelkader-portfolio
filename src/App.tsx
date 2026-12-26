import { useState } from 'react';
import { About } from './components/About';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Contact } from './components/Contact';
import { CreativeWork } from './components/CreativeWork';
import { Experience } from './components/Experience';
import { Expertise } from './components/Expertise';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import type { CreativeWorkItem, ProjectItem } from './data/portfolio';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedMedia, setSelectedMedia] = useState<CreativeWorkItem | null>(null);

  return (
    <div className="min-h-screen bg-[#080B12] text-[#F5F7FA]">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#267BFF] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <Navbar />

      <main>
        <Hero />
        <About />
        <Expertise />
        <Projects onSelectProject={setSelectedProject} />
        <Experience />
        <CreativeWork onSelectMedia={setSelectedMedia} />
        <Contact />
      </main>

      <Footer />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <LightboxModal
        item={selectedMedia}
        onClose={() => setSelectedMedia(null)}
      />
    </div>
  );
}

export default App;
