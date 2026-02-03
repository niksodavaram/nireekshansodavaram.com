import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Tag, Calendar, Briefcase, User, CheckCircle, ArrowRight } from 'lucide-react';

const CaseStudies = () => {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const projects = [
    {
      id: 1,
      title: "NAB Cash Error Recording System (CERS) & CardSwipe Microservices Platform Migration",
      sector: "Banking",
      period: "APR 2023 - Sep 2024",
      client: "National Australia Bank (NAB)",
      role: "Senior Analyst Engineer - Systems and Integration",
      description: "Led architecture and migration of legacy monolithic transaction processing systems...",
      keyActivities: ["Architected infrastructure-as-code..."],
      achievements: ["Reduced manual deployment errors..."],
      tags: ["Java Spring Boot", "AWS EKS", "Terraform"]
    },
    // ... (rest of the projects kept as is)
  ];

  return (
    <section id="case-studies" className="section-padding bg-neutral-50 relative">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-b from-accent/5 to-transparent rounded-bl-full pointer-events-none"></div>

      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-bold tracking-wider uppercase text-sm">Portfolio</span>
          <h2 className="text-4xl font-bold font-heading mt-2 text-neutral-900">Featured Projects</h2>
          <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6"></div>
          <p className="mt-6 text-lg text-neutral-600">
            A selection of mission-critical engagements delivering tangible value across secure and regulated industries.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              onClick={() => toggleExpand(project.id)}
              className={`bg-white rounded-xl overflow-hidden cursor-pointer border border-neutral-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] ${expandedId === project.id ? 'ring-2 ring-accent' : ''}`}
            >
              <div className="p-8">
                 {/* ... content ... */}
                 <div className="flex justify-between items-start mb-4">
                  <span className={`inline-block px-3 py-1 text-xs font-bold uppercase rounded-full tracking-wide 
                    ${project.sector === 'Defence' ? 'bg-red-100 text-red-700' : 
                      project.sector === 'Banking' ? 'bg-blue-100 text-blue-700' : 
                      'bg-accent/10 text-accent-700'}`}>
                    {project.sector}
                  </span>
                  {expandedId === project.id ? <ChevronUp className="text-accent" /> : <ChevronDown className="text-neutral-400" />}
                </div>

                <h3 className="text-xl font-bold text-neutral-900 mb-3">{project.title}</h3>
                
                <AnimatePresence>
                  {expandedId === project.id ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-neutral-600 overflow-hidden"
                    >
                      <div className="pt-4 pb-2 space-y-6">
                        <p className="text-neutral-600 leading-relaxed">{project.description}</p>
                        {/* Details... */}
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex items-start gap-3 p-3 bg-neutral-50 rounded-lg border border-neutral-100">
                            <div className="mt-0.5 text-accent"><Calendar size={18} /></div>
                            <div>
                              <span className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-0.5">Period</span>
                              <span className="text-sm font-semibold text-neutral-900">{project.period}</span>
                            </div>
                          </div>
                          {/* ... other details ... */}
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <p className="text-neutral-500 line-clamp-2 mb-4">{project.description}</p>
                  )}
                </AnimatePresence>

                 <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-neutral-100">
                  {project.tags && project.tags.map((tag, idx) => (
                    <span key={idx} className="flex items-center text-xs font-medium text-neutral-500 bg-neutral-100 px-2 py-1 rounded hover:bg-neutral-200 transition-colors">
                      <Tag size={10} className="mr-1 opacity-50" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;