import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import TemplateShowcase from '../components/TemplateShowcase';
import Pricing from '../components/Pricing';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <TemplateShowcase />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
};

export default Home;