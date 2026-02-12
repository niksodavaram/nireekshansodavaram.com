import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronRight, FileText } from 'lucide-react';

const Hero = () => {
  const titles = ["Principal Systems Architect", "Silicon-to-Cloud Infrastructure Lead", "Hardware-Software Orchestration Expert", "Mission-Critical Reliability (SRE) Lead", "Sovereign Capability & Regulated Industry Specialist", "API & Middleware Architect | Hardware Abstraction Expert", "Embedded Systems & RTL Engineer", ];
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex(prev => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = id => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header id="home" className="relative h-screen min-h-[700px] flex items-center overflow-hidden bg-neutral-900">
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover opacity-40" 
          poster="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
          aria-hidden="true"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-data-traveling-through-a-futuristic-tunnel-1234-large.mp4" type="video/mp4" />
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
            alt="Futuristic data tunnel abstract background representing cloud infrastructure" 
            className="w-full h-full object-cover" 
            loading="lazy"
            width="1920"
            height="1080"
          />
        </video>
        <div className="absolute inset-0 bg-neutral-900/60 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-900 via-neutral-900/80 to-transparent"></div>
      </div>

      <div className="container-custom relative z-10 grid lg:grid-cols-2 gap-12 items-center h-full pt-20">
        {/* Left Content */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="text-white space-y-8">
          <div>
            <span className="inline-block py-1 px-3 rounded-full bg-accent/20 text-accent text-sm font-semibold tracking-wide border border-accent/20 mb-4">
              Hi there! 👋
            </span>
            <h1 className="text-5xl lg:text-7xl font-bold font-heading leading-tight tracking-tight">
              I'm Dr. Nireekshan Sodavaram
            </h1>
          </div>

          <div className="h-16 flex items-center">
            <AnimatePresence mode="wait">
              <motion.span 
                key={titleIndex} 
                initial={{ y: 20, opacity: 0 }} 
                animate={{ y: 0, opacity: 1 }} 
                exit={{ y: -20, opacity: 0 }} 
                transition={{ duration: 0.3 }} 
                className="text-2xl lg:text-3xl font-medium text-accent block"
              >
                {titles[titleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="text-gray-300 text-lg leading-relaxed max-w-xl">
          I architect the entire data journey. Whether it’s designing low-latency FPGA signal chains for Defence or migrating legacy healthcare systems to secure, automated cloud platforms (AWS & Azure), I deliver 99.9%+ reliability for mission-critical infrastructure. Through NovaStack, I provide the "Silicon-to-Cloud" expertise required by modern scale-ups and regulated industries.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button onClick={() => scrollTo('about')} className="btn-primary">
              More about me
              <ArrowRight size={18} className="ml-2" />
            </button>
            <button onClick={() => scrollTo('case-studies')} className="px-8 py-3 rounded-xl text-sm font-medium border border-white/30 text-white hover:bg-white/10 transition-colors flex items-center">
              View case studies
              <ChevronRight size={18} className="ml-2" />
            </button>
          </div>
        </motion.div>

        {/* Right Content - Portrait Card */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="hidden lg:block relative">
          <div className="relative z-10 bg-white/5 backdrop-blur-lg border border-white/10 p-4 rounded-2xl transform rotate-3 hover:rotate-0 transition-all duration-500 shadow-2xl">
            <div className="rounded-xl overflow-hidden aspect-[3/4] relative">
              <img 
                src="https://horizons-cdn.hostinger.com/d30fad63-7fdc-4312-9101-ce02b3aaea0a/whatsapp-image-2026-01-25-at-13.21.42-kWOTX.jpeg" 
                alt="Dr. Nireekshan Sodavaram - Principal Cloud Architect and Consultant" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                width="600"
                height="800"
                loading="eager"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-white font-heading font-bold text-xl">Dr. Nireekshan Sodavaram</p>
                <p className="text-accent text-sm">Principal Consultant</p>
              </div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -left-8 top-12 bg-white text-neutral-900 p-4 rounded-xl shadow-xl border border-neutral-100 animate-pulse">
              <div className="flex items-center gap-3">
                <div className="bg-accent/10 p-2 rounded-lg text-accent">
                  <FileText size={20} />
                </div>
                <div>
                  <p className="text-xs text-neutral-500 font-semibold uppercase">Clearance</p>
                  <p className="font-bold text-sm">NV1 Active</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/30 rounded-full blur-[100px]"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/20 rounded-full blur-[100px]"></div>
        </motion.div>
      </div>
    </header>
  );
};
export default Hero;