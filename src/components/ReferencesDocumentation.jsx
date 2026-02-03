import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Code, ExternalLink, FileText, Database, ChevronDown, ChevronUp } from 'lucide-react';

// Individual Card Component to handle state for expandable cards
const DocCard = ({ doc, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isMultiLink = !!doc.links && doc.links.length > 0;

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { delay: index * 0.1 }
    }
  };

  // Shared content for the card header
  const CardHeaderContent = () => (
    <div className="flex items-start gap-6 relative z-10">
      <div className={`p-4 rounded-lg bg-gradient-to-br ${doc.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-300 shrink-0`}>
        {doc.icon}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400 group-hover:text-white transition-colors">
            {doc.type}
          </span>
          {isMultiLink ? (
             <div className="bg-white/5 p-1 rounded-full transition-colors group-hover:bg-white/10">
               {isExpanded ? <ChevronUp className="w-5 h-5 text-accent" /> : <ChevronDown className="w-5 h-5 text-gray-500 group-hover:text-accent" />}
             </div>
          ) : (
             <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-accent transition-colors" />
          )}
        </div>
        
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent transition-colors truncate">
          {doc.title}
        </h3>
        
        <p className="text-gray-400 leading-relaxed text-sm">
          {doc.description}
        </p>
      </div>
    </div>
  );

  // Render Multi-Link Expandable Card
  if (isMultiLink) {
    return (
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={cardVariants}
        className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 transition-all duration-300 hover:shadow-2xl"
      >
        <div 
          className="p-6 cursor-pointer" 
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {/* Gradient Border/Glow effect on hover */}
          <div className={`absolute inset-0 bg-gradient-to-br ${doc.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}></div>
          <CardHeaderContent />
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="border-t border-white/10 bg-black/20"
            >
              <div className="p-4 space-y-1">
                {doc.links.map((subLink, idx) => (
                  <a
                    key={idx}
                    href={subLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 text-sm text-gray-300 hover:text-white group/link transition-all duration-200"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink className="w-4 h-4 text-gray-500 group-hover/link:text-accent shrink-0" />
                    <span className="truncate">{subLink.name}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  }

  // Render Single-Link Card
  return (
    <motion.a
      href={doc.link}
      target="_blank"
      rel="noopener noreferrer"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={cardVariants}
      className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl overflow-hidden block"
    >
      {/* Gradient Border/Glow effect on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${doc.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
      <CardHeaderContent />
    </motion.a>
  );
};

const ReferencesDocumentation = () => {
  const docs = [
    {
      title: "Cash Error Recording System (CERS) – Architecture Documentation",
      description: "National Australia Bank • 2024 • Confidential details redacted for portfolio. Covers CERS architecture, C4 Level 2 diagrams, network topology, component interactions, and microservices patterns.",
      icon: <Database className="w-8 h-8" />,
      link: "https://novastack.atlassian.net/wiki/external/ZmQyZmJhZDZlMjhiNDgxYTk0YWVlMTlkZDhjZGMwM2U",
      type: "Architecture",
      color: "from-blue-500 to-cyan-400"
    },
    {
      title: "CERS (Cash Error Recording System) API Specification",
      description: "OpenAPI 3.0 specification for National Australia Bank's CERS backend microservices. Includes OAuth2 authentication, RESTful endpoints, data models, and integration patterns. Sanitised for portfolio.",
      icon: <Code className="w-8 h-8" />,
      link: "https://app.swaggerhub.com/apis-docs/NKUMAR9/cers-cash-error-recording-system-api/1.1.0",
      type: "API Reference",
      color: "from-emerald-500 to-teal-400"
    },
    {
      title: "CERS API Integration Guide & Security Framework",
      description: "National Australia Bank • Integration guide for CERS API consumers, covering authentication patterns, security controls, IAM policies, and compliance frameworks (ISM, PSPF, AUSTRAC). Sanitised for portfolio.",
      icon: <FileText className="w-8 h-8" />,
      link: "https://novastack.atlassian.net/wiki/external/MjIyYzQ2M2RkOWIwNGI5ZWE5ZGQ2MzdiODUxMWQxNDg",
      type: "Governance",
      color: "from-purple-500 to-indigo-400"
    },
    {
      title: "CERS Operational Runbooks Collection",
      description: "Comprehensive operational runbooks for NAB's CERS platform, covering deployment procedures, incident response, disaster recovery, monitoring, and troubleshooting. Sanitised for portfolio.",
      icon: <BookOpen className="w-8 h-8" />,
      // Using 'links' property allows creating an expandable card with multiple sub-items
      links: [
        {
          name: "CERS – Production and Non‑Prod Deployment Runbook",
          url: "https://novastack.atlassian.net/wiki/external/OGNlZjc3ZjQxOWMxNGYwNjliMzFkNjJhZmE4Zjg2Nzk"
        },
        {
          name: "CERS – Application Incident Runbook",
          url: "https://novastack.atlassian.net/wiki/external/NDU5YzI0NDdjMzc1NGUyZDk3ZTgxNGNlZjAzYzhhYmU"
        },
        {
          name: "CERS – Database Incident Runbook",
          url: "https://novastack.atlassian.net/wiki/external/ZDI4ZmRlZjViOTBhNGMwMTg4YzhlNzc0ODBiN2ZmZTc"
        },
        {
          name: "CERS – DR Scenario Runbook",
          url: "https://novastack.atlassian.net/wiki/external/OGJmMzQwOTEzYWFiNDBiMWIxYWQyYjM5ZGEyMzllOTI"
        },
        {
          name: "CERS – Security/Compliance Incident Runbook",
          url: "https://novastack.atlassian.net/wiki/external/NjU3YTYyODhkYzAzNDNhYWFlYWM5NDVmMjdhNWU4MGY"
        },
      ],
      type: "Operational Runbooks • Confluence",
      color: "from-orange-500 to-red-400"
    },
    {
      title: "NovaHealth InteropHub – Cloud Migration Handbook",
      description: "NovaStack B2B Healthcare Project • Comprehensive cloud migration guide covering legacy system assessment, target architecture, data migration strategies, security controls, and deployment runbooks for healthcare interoperability platform. Sanitised for portfolio.",
      icon: <Database className="w-8 h-8" />,
      link: "https://novastack.atlassian.net/wiki/external/YjdlMjY1MzYzNzIzNGIzNzhmMzkzZDhiMWMyYzk1ZTM",
      type: "Architecture",
      color: "from-orange-500 to-amber-400"
    },
    {    
      title: "NovaHealth InteropHub Clinical API Specification",
      description: "OpenAPI 3.0 specification for NovaStack's healthcare interoperability platform. Includes OAuth2/OIDC authentication, FHIR-compliant endpoints, clinical data models, and secure integration patterns. Sanitised for portfolio.",
      icon: <Code className="w-8 h-8" />,
      link: "https://app.swaggerhub.com/apis-docs/NKUMAR9/novahealth-interophub-clinical-api/1.0.1",
      type: "API Reference • OpenAPI 3.0",
      color: "from-emerald-500 to-teal-400"
    }
  ];

  return (
    <section className="py-20 bg-neutral-900 relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[80px] pointer-events-none translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-accent font-bold tracking-wider uppercase text-sm">Resources</span>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mt-2 text-white">Documentation & Standards</h2>
          <p className="text-gray-400 mt-4 text-lg text-justify">
            Production documentation artifacts I've authored for Banking, Defence, and Federal Government projects, sanitised for portfolio showcase.
          </p>
            <ul className="text-gray-400 mt-6 text-base space-y-2 text-left max-w-2xl mx-auto list-disc list-inside">
              <li>Architecture decision records (ADRs)</li>
              <li>Cloud migration runbooks</li>
              <li>API integration guides (OpenAPI 3.0)</li>
              <li>Compliance & audit documentation</li>
            </ul>

          <p className="text-gray-400 mt-6 text-base leading-relaxed text-justify">
            These examples demonstrate enterprise-grade technical writing, standardised documentation practices, and effective knowledge transfer across regulated sectors.
          </p>
          <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {docs.map((doc, index) => (
            <DocCard key={index} doc={doc} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReferencesDocumentation;