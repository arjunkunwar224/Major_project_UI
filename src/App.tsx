import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import ConditionsSection from './components/ConditionsSection';
import AnalysisSection from './components/AnalysisSection';
import ResultsGraphsPage from './components/ResultsGraphsPage';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const handleStartAnalysis = () => {
    setActiveSection('analysis');
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <HeroSection onStartAnalysis={handleStartAnalysis} />;
      case 'conditions':
        return <ConditionsSection />;
      case 'analysis':
        return <AnalysisSection />;
      case 'results-graphs':
        return <ResultsGraphsPage />;
      default:
        return <HeroSection onStartAnalysis={handleStartAnalysis} />;
    }
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-white flex flex-col">
        <Header activeSection={activeSection} setActiveSection={setActiveSection} />
        <main className="flex-grow">
          {renderSection()}
        </main>
        <Footer setActiveSection={setActiveSection} />
      </div>
    </AppProvider>
  );
}

export default App;