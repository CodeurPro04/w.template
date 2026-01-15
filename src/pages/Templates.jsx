import React from 'react';
import Header from '../components/Header';
import TemplateShowcase from '../components/TemplateShowcase';
import Footer from '../components/Footer';

const Templates = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <TemplateShowcase />
      </main>
      <Footer />
    </div>
  );
};

export default Templates;