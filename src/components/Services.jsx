import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Lock, Server, BarChart, Settings, ShieldAlert } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Cloud size={32} />,
      title: "Cloud Strategy & Architecture",
      desc: "Architecting scalable, resilient platforms for regulated sectors (Defence, Government, Banking). Specializing in multi-cloud strategies."
    },
    {
      icon: <Server size={32} />,
      title: "Legacy Modernisation",
      desc: "Transforming monolithic applications to cloud-native microservices using Java Spring Boot, Kubernetes, and event-driven patterns."
    },
    {
      icon: <Settings size={32} />,
      title: "DevOps & SRE",
      desc: "Implementing CI/CD pipelines, observability suites, and incident response automation to enhance delivery velocity and reliability."
    },
    {
      icon: <ShieldAlert size={32} />,
      title: "Security & Compliance",
      desc: "Designing security-first architectures compliant with CDR, ISM, PSFP, Essential 8, and privacy regulations."
    },
    {
      icon: <BarChart size={32} />,
      title: "IoT & Systems Integration",
      desc: "End-to-end integration of FPGA/IoT edge devices with cloud platforms for real-time telemetry and analytics."
    },
    {
      icon: <Lock size={32} />,
      title: "AI Tools & Automation",
      desc: "Deploying secure LLMs, RAG architectures, and AI agents with strict safety guardrails for enterprise environments."
    }
  ];

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-bold tracking-wider uppercase text-sm">Capabilities</span>
          <h2 className="text-4xl font-bold font-heading mt-2 text-neutral-900">Expertise & Services</h2>
          <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-2xl bg-white border border-neutral-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-neutral-50 text-accent flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold font-heading text-neutral-900 mb-4">{service.title}</h3>
              <p className="text-neutral-600 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;