import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Layers, Shield, Database, Globe, Server, Lock } from 'lucide-react';
import SEO from './SEO';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState('All');

  const projects = [
    {
      title: "NAB Cash Error Recording System",
      sector: "Banking",
      description: "Designed and implemented a mission-critical error tracking system for National Australia Bank (NAB). The system monitors, reconciles, and reports cash discrepancies across the entire branch network, significantly reducing financial operational risk and improving audit compliance.",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1000",
      technologies: ["Java", "J2EE", "Oracle DB", "Spring Framework", "JSP"],
      links: {
        github: "#",
        demo: "#"
      },
      featured: true
    },
    {
      title: "Secure Government Cloud Landing Zone",
      sector: "Government",
      description: "Architected and deployed an ISM-compliant AWS landing zone for a federal government agency. Achieved PROTECTED security classification through automated compliance guardrails, centralized logging, and strict network segmentation.",
      image: "https://images.unsplash.com/photo-1558494949-ef526b0042a0?auto=format&fit=crop&q=80&w=1000",
      technologies: ["AWS", "Terraform", "Python", "Ansible", "Splunk"],
      links: {
        github: "https://github.com/niksodavaram",
        demo: "#"
      },
      featured: true
    },
    {
      title: "Defence Intelligence Data Platform",
      sector: "Defence",
      description: "Built a high-security big data analytics platform for processing sensitive intelligence data. Implemented air-gapped architecture with strict data flow controls and role-based access management (RBAC).",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000",
      technologies: ["Azure", "Databricks", "Kubernetes", "Apache Spark", "Scala"],
      links: {
        github: "#",
        demo: "#"
      },
      featured: false
    },
    {
      title: "Multi-Cloud Migration Platform",
      sector: "Fintech",
      description: "Led the migration of critical financial trading systems from on-premise data centers to a hybrid cloud architecture (AWS & Azure). Ensured zero downtime during transition and 99.999% availability post-migration.",
      image: "https://images.unsplash.com/photo-1665919094860-73692af7bf69?auto=format&fit=crop&q=80&w=1000",
      technologies: ["AWS", "Azure", "OpenStack", "Terraform", "Docker"],
      links: {
        github: "#",
        demo: "#"
      },
      featured: true
    },
    {
      title: "Healthcare Identity Management System",
      sector: "Healthcare",
      description: "Developed a centralized Identity and Access Management (IAM) solution for a major hospital network. Integrated legacy clinical systems with modern cloud authentication standards (OIDC/SAML) to improve security and user experience.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000",
      technologies: ["Okta", "Azure AD", "OAuth2", "Node.js", "React"],
      links: {
        github: "#",
        demo: "#"
      },
      featured: false
    },
    {
      title: "Energy Grid IoT Security Monitoring",
      sector: "Energy",
      description: "Implemented real-time security monitoring for critical infrastructure IoT devices. The solution detects anomalies and potential cyber-attacks on power grid SCADA systems using machine learning models.",
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=1000",
      technologies: ["AWS IoT", "Lambda", "Python", "Kinesis", "Elasticsearch"],
      links: {
        github: "#",
        demo: "#"
      },
      featured: false
    }
  ];

  const filters = ['All', 'Banking', 'Government', 'Defence', 'Healthcare', 'Energy', 'Fintech'];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.sector === activeFilter);

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": projects.map((p, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "SoftwareSourceCode",
        "name": p.title,
        "description": p.description,
        "programmingLanguage": p.technologies
      }
    }))
  };

  return (
    <>
      <SEO schemas={[projectSchema]} title="Featured Projects" />
      <section id="projects" ref={ref} className="py-24 bg-neutral-50 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-100/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-purple-100/30 rounded-full blur-3xl pointer-events-none" />

        <div className="container-custom relative z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-accent font-bold tracking-wider uppercase text-sm flex items-center justify-center gap-2"
            >
              <Layers size={16} /> Portfolio Highlights
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-5xl font-bold font-heading mt-3 text-neutral-900"
            >
              Featured Projects
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, width: 0 }}
              animate={isInView ? { opacity: 1, width: "80px" } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="h-1.5 bg-accent rounded-full mx-auto mt-6" 
            />
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-neutral-500 mt-6 text-lg leading-relaxed"
            >
              A selection of mission-critical systems and secure cloud architectures delivered for enterprise and government clients.
            </motion.p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((filter, index) => (
              <motion.button
                key={filter}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.3, delay: 0.4 + (index * 0.05) }}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                  activeFilter === filter 
                    ? 'bg-accent text-white shadow-lg shadow-accent/25 scale-105' 
                    : 'bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200'
                }`}
              >
                {filter}
              </motion.button>
            ))}
          </div>

          {/* Projects Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode='popLayout'>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-white rounded-2xl overflow-hidden border border-neutral-100 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col h-full"
                >
                  {/* Image Section */}
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                      <span className="bg-accent/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                        {project.sector === 'Defence' ? <Shield size={12} /> : 
                         project.sector === 'Banking' ? <Lock size={12} /> :
                         <Database size={12} />}
                        {project.sector}
                      </span>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-neutral-900 mb-3 group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-neutral-500 text-sm mb-6 flex-grow leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.slice(0, 4).map((tech, i) => (
                        <span key={i} className="text-xs font-medium text-neutral-600 bg-neutral-100 px-2.5 py-1 rounded-md border border-neutral-200">
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="text-xs font-medium text-neutral-400 bg-neutral-50 px-2 py-1 rounded-md">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-4 border-t border-neutral-100 mt-auto">
                      <a 
                        href={project.links.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-neutral-200 text-neutral-600 text-sm font-bold hover:bg-neutral-50 hover:text-accent hover:border-accent/30 transition-all"
                      >
                        <Github size={16} /> Code
                      </a>
                      <a 
                        href={project.links.demo} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-neutral-900 text-white text-sm font-bold hover:bg-accent transition-colors shadow-md hover:shadow-lg"
                      >
                        <ExternalLink size={16} /> Details
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neutral-100 mb-4">
                <Database className="text-neutral-400" size={32} />
              </div>
              <p className="text-neutral-500 font-medium">No projects found for {activeFilter} sector.</p>
              <button 
                onClick={() => setActiveFilter('All')}
                className="mt-4 text-accent font-bold text-sm hover:underline"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Projects;