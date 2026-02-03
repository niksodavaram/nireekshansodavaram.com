import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from './SEO';

const ArticleSecureDataPlatforms = () => {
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
    { id: "context", title: "The Context: Health Data & Privacy" },
    { id: "frameworks", title: "Compliance Frameworks" },
    { id: "architecture", title: "Architectural Patterns" },
    { id: "sovereignty", title: "Data Sovereignty & Residency" },
    { id: "encryption", title: "Encryption & Key Management" },
    { id: "access", title: "Granular Access Control" },
    { id: "analytics", title: "Secure Analytics & ML" },
    { id: "conclusion", title: "Conclusion" },
  ];

  return (
    <>
      <SEO 
        title="Secure Data Platforms for Healthcare & Government"
        description="Architecting for data sovereignty and privacy while enabling advanced analytics. Addressing challenges of health data protection."
        keywords="healthcare data platform, data sovereignty, privacy, encryption, government cloud"
        type="article"
      />
      <article className="bg-white min-h-screen pt-24 pb-16">
        <div className="container-custom">
           <div className="mb-8 flex items-center text-sm text-neutral-500">
            <Link to="/" className="hover:text-accent">Home</Link> 
            <span className="mx-2">/</span>
            <span className="text-neutral-900">Articles</span>
            <span className="mx-2">/</span>
            <span className="text-neutral-900 truncate">Secure Data Platforms</span>
          </div>

          <div className="mb-8">
            <Link to="/" className="inline-flex items-center text-sm font-semibold text-neutral-600 hover:text-accent transition-colors">
              <ArrowLeft size={16} className="mr-2" /> Back to Home
            </Link>
          </div>

          <header className="max-w-4xl mx-auto text-center mb-16">
            <span className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              Data Architecture
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-neutral-900 leading-tight mb-8">
              Secure Data Platforms for Healthcare & Government
            </h1>
            <div className="flex items-center justify-center gap-6 text-neutral-500 text-sm">
              <span className="flex items-center gap-2"><Calendar size={16} /> Aug 15, 2025</span>
              <span className="flex items-center gap-2"><Clock size={16} /> 15 min read</span>
            </div>
          </header>

          <div className="grid lg:grid-cols-12 gap-12">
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

            <div className="lg:col-span-9 max-w-3xl">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="prose prose-lg prose-neutral max-w-none mb-12"
              >
                <p className="text-xl text-neutral-600 leading-relaxed font-medium">
                  In the digital age, data is the lifeblood of healthcare innovation and effective government service delivery. However, the sensitivity of this data—personal health records (PHI), biometric data, and citizen identifiers—demands an architecture that prioritizes security and privacy above all else.
                </p>
              </motion.div>

              <div className="space-y-16">
                {sections.map(sec => (
                    <section key={sec.id} id={sec.id}>
                       <h2 className="text-3xl font-bold font-heading text-neutral-900 mb-6 bg-gradient-to-r from-neutral-900 to-neutral-600 bg-clip-text text-transparent">
                        {sec.title}
                       </h2>
                       <p className="text-neutral-600 mb-4">Content for {sec.title}...</p>
                    </section>
                ))}
              </div>

               {/* Related Articles */}
              <div className="mt-16 pt-12 border-t border-neutral-200">
                <h3 className="text-2xl font-bold text-neutral-900 mb-6">Related Articles</h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  <Link to="/article/building-secure-cloud-platforms" className="block group p-6 border border-neutral-200 rounded-xl hover:shadow-lg transition-all">
                    <h4 className="font-bold text-neutral-900 group-hover:text-accent mb-2">Building Secure Cloud Platforms</h4>
                    <p className="text-sm text-neutral-600">ISM compliance and patterns for regulated workloads.</p>
                  </Link>
                  <Link to="/article/devsecops-sre-high-security" className="block group p-6 border border-neutral-200 rounded-xl hover:shadow-lg transition-all">
                    <h4 className="font-bold text-neutral-900 group-hover:text-accent mb-2">DevSecOps in High-Security</h4>
                    <p className="text-sm text-neutral-600">Automating security gates in CI/CD.</p>
                  </Link>
                </div>
              </div>

              <div className="mt-16 pt-8 border-t border-neutral-100 flex justify-between items-center">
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

export default ArticleSecureDataPlatforms;