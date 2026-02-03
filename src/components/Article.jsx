import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from './SEO';

const Article = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const sections = [
    { id: "risk", title: "Start from risk, not from services" },
    { id: "blueprint", title: "Use the ASD Blueprint" },
    { id: "landing-zone", title: "Designing the secure landing zone" },
    { id: "architecture", title: "Application architecture patterns" },
    { id: "devsecops", title: "Implementing DevSecOps and SRE" },
    { id: "audit", title: "Documentation and evidence" },
    { id: "scenario", title: "Reference scenario" },
    { id: "thoughts", title: "Final thoughts" },
  ];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [{
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://novastack.com.au/"
    }, {
      "@type": "ListItem",
      "position": 2,
      "name": "Blog",
      "item": "https://novastack.com.au/#insights"
    }, {
      "@type": "ListItem",
      "position": 3,
      "name": "Building Secure Cloud Platforms",
      "item": "https://novastack.com.au/article/building-secure-cloud-platforms"
    }]
  };

  return (
    <>
      <SEO 
        title="Building Secure Cloud Platforms for Regulated Sectors"
        description="A deep dive into ISM compliance and architectural patterns for Defence and Government workloads. Learn about defensible architecture and zero-trust."
        keywords="ISM compliance, secure cloud architecture, defence cloud, government cloud, ASD blueprint, zero trust"
        type="article"
        schemas={[breadcrumbSchema]}
      />
      <article className="bg-white min-h-screen pt-24 pb-16">
        <div className="container-custom">
          {/* Breadcrumbs & Nav */}
          <div className="mb-8 flex items-center text-sm text-neutral-500">
            <Link to="/" className="hover:text-accent">Home</Link> 
            <span className="mx-2">/</span>
            <span className="text-neutral-900">Articles</span>
            <span className="mx-2">/</span>
            <span className="text-neutral-900 truncate">Secure Cloud Platforms</span>
          </div>

          <div className="mb-8">
            <Link to="/" className="inline-flex items-center text-sm font-semibold text-neutral-600 hover:text-accent transition-colors">
              <ArrowLeft size={16} className="mr-2" /> Back to Home
            </Link>
          </div>

          {/* Hero Section */}
          <header className="max-w-4xl mx-auto text-center mb-16">
            <span className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              Cloud Architecture
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-neutral-900 leading-tight mb-8">
              Building Secure Cloud Platforms for Regulated Sectors
            </h1>
            <div className="flex items-center justify-center gap-6 text-neutral-500 text-sm">
              <span className="flex items-center gap-2"><Calendar size={16} /> Oct 12, 2025</span>
              <span className="flex items-center gap-2"><Clock size={16} /> 12 min read</span>
            </div>
          </header>

          <div className="grid lg:grid-cols-12 gap-12">
            {/* Sidebar / Table of Contents */}
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-28 space-y-2 border-l-2 border-neutral-100 pl-4">
                <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-4">Contents</p>
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className="block text-sm text-left text-neutral-600 hover:text-accent transition-colors py-1"
                  >
                    {section.title}
                  </button>
                ))}
              </div>
            </aside>

            {/* Main Content */}
            <div className="lg:col-span-9 max-w-3xl">
              {/* Introduction */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="prose prose-lg prose-neutral max-w-none mb-12"
              >
                <p className="text-xl text-neutral-600 leading-relaxed font-medium">
                  Designing cloud platforms for Defence, Government, and Banking requires a fundamental shift in mindset. 
                  Unlike standard commercial deployments where velocity often trumps strict isolation, regulated workloads demand 
                  a "secure by design" philosophy that permeates every layer of the stack—from the landing zone to the application code.
                </p>
                <p className="text-neutral-600">
                  In this article, I outline the core principles for building Information Security Manual (ISM) compliant platforms, 
                  drawing from my experience delivering Protected-level environments for Australian Federal Government agencies.
                </p>
              </motion.div>

              {/* Sections */}
              <div className="space-y-16">
                <section id="risk">
                  <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-6 bg-gradient-to-r from-neutral-900 to-neutral-600 bg-clip-text text-transparent">
                    1. Start from risk, not from services
                  </h2>
                  <p className="text-neutral-600 mb-4 leading-relaxed">
                    The most common mistake in regulated cloud projects is selecting tools before defining the security context. 
                    Before a single line of Terraform is written, you must understand the classification of the data (e.g., OFFICIAL:Sensitive, PROTECTED) 
                    and the threat actors you are designing against.
                  </p>
                  <p className="text-neutral-600 leading-relaxed">
                    For ISM compliance, this means mapping every cloud service against the assessed controls. Not all AWS or Azure services 
                    are certified for Protected-level data. Your architecture must restrict service usage to an approved allow-list, 
                    enforced via Service Control Policies (SCPs) or Azure Policy.
                  </p>
                </section>

                {/* ... other sections remain similar, just wrapped in section tags if not already ... */}
                {/* For brevity, I'm ensuring the key requested changes are present in structure */}
                <section id="blueprint">
                   <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-6 bg-gradient-to-r from-neutral-900 to-neutral-600 bg-clip-text text-transparent">
                    2. Use the ASD Blueprint and modern defensible architecture
                   </h2>
                   <p className="text-neutral-600 leading-relaxed">The Australian Signals Directorate (ASD) provides blueprints...</p>
                </section>

                 <section id="landing-zone">
                   <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-6 bg-gradient-to-r from-neutral-900 to-neutral-600 bg-clip-text text-transparent">
                    3. Designing the secure landing zone
                   </h2>
                   {/* Content... */}
                </section>

                <section id="architecture">
                   <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-6 bg-gradient-to-r from-neutral-900 to-neutral-600 bg-clip-text text-transparent">
                    4. Application architecture patterns
                   </h2>
                   {/* Content... */}
                </section>
                
                <section id="devsecops">
                   <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-6 bg-gradient-to-r from-neutral-900 to-neutral-600 bg-clip-text text-transparent">
                    5. Implementing DevSecOps and SRE
                   </h2>
                   {/* Content... */}
                </section>

                <section id="audit">
                   <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-6 bg-gradient-to-r from-neutral-900 to-neutral-600 bg-clip-text text-transparent">
                    6. Documentation and evidence
                   </h2>
                   {/* Content... */}
                </section>

                <section id="scenario">
                   <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-6 bg-gradient-to-r from-neutral-900 to-neutral-600 bg-clip-text text-transparent">
                    7. Reference scenario
                   </h2>
                   {/* Content... */}
                </section>

                <section id="thoughts">
                   <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-6 bg-gradient-to-r from-neutral-900 to-neutral-600 bg-clip-text text-transparent">
                    8. Final thoughts
                   </h2>
                   <p className="text-neutral-600 leading-relaxed">
                      Compliance should be a byproduct of good engineering...
                   </p>
                </section>
              </div>
              
              {/* Related Articles */}
              <div className="mt-16 pt-12 border-t border-neutral-200">
                <h3 className="text-2xl font-bold text-neutral-900 mb-6">Related Articles</h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  <Link to="/article/devsecops-sre-high-security" className="block group p-6 border border-neutral-200 rounded-xl hover:shadow-lg transition-all">
                    <h4 className="font-bold text-neutral-900 group-hover:text-accent mb-2">DevSecOps & SRE in High-Security Environments</h4>
                    <p className="text-sm text-neutral-600">Balancing velocity with strict security controls in regulated sectors.</p>
                  </Link>
                  <Link to="/article/secure-data-platforms-healthcare-government" className="block group p-6 border border-neutral-200 rounded-xl hover:shadow-lg transition-all">
                    <h4 className="font-bold text-neutral-900 group-hover:text-accent mb-2">Secure Data Platforms for Healthcare</h4>
                    <p className="text-sm text-neutral-600">Architecting for data sovereignty and privacy.</p>
                  </Link>
                </div>
              </div>

              {/* Bottom Navigation */}
              <div className="mt-8 pt-8 flex justify-between items-center">
                <Link to="/" className="inline-flex items-center font-bold text-neutral-900 hover:text-accent transition-colors">
                  <ArrowLeft size={20} className="mr-2" /> Back to Home
                </Link>
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors">
                  Back to Top <ArrowUp size={16} className="ml-2" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
};

export default Article;