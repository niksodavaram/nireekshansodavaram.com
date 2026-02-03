import React from 'react';
import Hero from './Hero';
import About from './About';
import TechnicalSkills from './TechnicalSkills';
import Projects from './Projects';
import ReferencesDocumentation from './ReferencesDocumentation';
import CaseStudies from './CaseStudies';
import Services from './Services';
import LicensesCertifications from './LicensesCertifications';
import ResearchPublications from './ResearchPublications';
import Blog from './Blog'; 
import Contact from './Contact';
import SEO from './SEO';

function Home() {
  return (
    <>
      <SEO 
        title="NovaStack | Secure Cloud Architecture & DevSecOps Consultancy" 
        description="Principal Consultant Dr. Nireekshan Sodavaram delivering secure cloud platforms for Defence, Government, and Banking. Expert in AWS, Azure, and ISM compliance."
      />
      <main className="flex flex-col">
        <Hero />
        <About />
        <TechnicalSkills />
        <Projects />
        <ReferencesDocumentation />
        <CaseStudies />
        <Services />
        <LicensesCertifications />
        <ResearchPublications />
        <Blog />
        <Contact />
      </main>
    </>
  );
}

export default Home;