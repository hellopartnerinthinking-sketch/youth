import { useEffect, useState } from 'react';
import { AboutCredentialsSection } from './components/AboutCredentialsSection';
import { AdminDashboard } from './components/AdminDashboard';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ParentProcessSection } from './components/ParentProcessSection';
import { TeenExploreSection } from './components/TeenExploreSection';
import { TeenKeywordCard } from './data/programData';

function checkIsAdminLocation(): boolean {
  return window.location.hash === '#admin' || window.location.pathname === '/admin';
}

export default function App() {
  const [selectedCards, setSelectedCards] = useState<TeenKeywordCard[]>([]);
  const [isAdminView, setIsAdminView] = useState<boolean>(checkIsAdminLocation);

  useEffect(() => {
    const syncRoute = () => {
      setIsAdminView(checkIsAdminLocation());
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const handleOpenAdmin = () => {
    window.location.hash = '#admin';
    setIsAdminView(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBackToHome = () => {
    if (window.location.pathname === '/admin') {
      window.history.pushState({}, '', '/');
    } else {
      window.location.hash = '#home';
    }
    setIsAdminView(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (isAdminView) {
    return <AdminDashboard onBackToHome={handleBackToHome} />;
  }

  return (
    <div className="min-h-screen bg-[#F5EFEA] text-[#2C241E]">
      <Header />
      <main>
        <HeroSection />
        <ParentProcessSection />
        <AboutCredentialsSection />
        <TeenExploreSection
          selectedCards={selectedCards}
          onChangeSelectedCards={setSelectedCards}
        />
        <FaqSection />
        <ContactSection
          selectedCards={selectedCards}
          onClearCards={() => setSelectedCards([])}
        />
      </main>
      <Footer onOpenAdmin={handleOpenAdmin} />
    </div>
  );
}
