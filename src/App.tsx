import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './contexts/ThemeContext';
import Preloader from './components/Preloader';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './pages/About';
import Resume from './pages/Resume';
import Journey from './pages/Journey';
import Knowledge from './pages/Knowledge';
import Skills from './pages/Skills';
import Testimonials from './pages/Testimonials';
import Services from './pages/Services';
import Blog from './pages/Blog';
import Stats from './pages/Stats';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Footer from './components/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handlePreloaderComplete = () => {
    setIsLoading(false);
  };

  if (isLoading) {
    return <Preloader onComplete={handlePreloaderComplete} />;
  }

  return (
    <HelmetProvider>
      <ThemeProvider>
        <Router>
          <div className="min-h-screen bg-white dark:bg-gray-200 transition-colors duration-300">
            <Header />
            <main>
              <Hero />
              <About />
              <Resume />
              <Journey />
              <Knowledge />
              <Skills />
              <Testimonials />
              <Services />
              <Blog />
              <Stats />
              <FAQ />
              <Contact />
            </main>
            <Footer />
          </div>
        </Router>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;