import { useEffect, useState } from 'react';
import type { PageId } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { VlsiLabPage } from './pages/VlsiLabPage';
import { DigitalLabPage } from './pages/DigitalLabPage';
import { DspLabPage } from './pages/DspLabPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ArcadePage } from './pages/ArcadePage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'projects',
  'vlsi',
  'digital',
  'dsp',
  'resources',
  'arcade',
  'contact',
];

function readHashPage(): PageId {
  const clean = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  return VALID_PAGES.includes(clean as PageId) ? (clean as PageId) : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(readHashPage);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(readHashPage());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageId) => {
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setActivePage(page);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home': return <HomePage onNavigate={navigate} />;
      case 'about': return <AboutPage />;
      case 'projects': return <ProjectsPage />;
      case 'vlsi': return <VlsiLabPage />;
      case 'digital': return <DigitalLabPage />;
      case 'dsp': return <DspLabPage />;
      case 'resources': return <ResourcesPage />;
      case 'arcade': return <ArcadePage />;
      case 'contact': return <ContactPage />;
    }
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar activePage={activePage} onNavigate={navigate} />
      <main id="main-content" className="container page-shell">
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} />
    </>
  );
}
