import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, CheckCircle, Shield, Award, Users, Server, Loader2, AlertCircle } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { getCV, getCVUrl } from '@/lib/supabaseClient';

const About = () => {
  const [hasCV, setHasCV] = useState(false);
  const [cvName, setCvName] = useState(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    checkCVAvailability();
  }, []);

  const checkCVAvailability = async () => {
    try {
      const cv = await getCV();
      if (cv) {
        setHasCV(true);
        setCvName(cv.name);
      } else {
        setHasCV(false);
      }
    } catch (error) {
      console.error("Failed to check CV availability", error);
      setHasCV(false);
    }
  };

  const handleDownloadCV = async () => {
    if (!hasCV) {
      toast({
        title: "No CV Available",
        description: "A CV document is not currently available for download.",
        variant: "destructive"
      });
      return;
    }

    try {
      setDownloading(true);
      const url = getCVUrl(cvName);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = cvName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast({
        title: "Download Started",
        description: `Downloading ${cvName}`,
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Could not retrieve the file. Please try again later.",
        variant: "destructive"
      });
    } finally {
      setDownloading(false);
    }
  };

  const coreStrengths = [
    "Complex system design (AWS, Azure, multi-cloud)",
    "DevOps/DevSecOps/SRE Leadership",
    "Security-first compliance (CDR, ISM, PSFP)",
    "Cloud infrastructure engineering (AWS & Azure, Kubernetes, networking, identity, observability)",
    "Systems & API integration (Terraform/IaC, microservices, OpenAPI 3.0, FPGA/IoT, RTI DDS, Kafka/event streaming)",
    "Team mentoring & capability uplift"
  ];

  return (
    <section id="about" className="section-padding bg-white overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6">
              <span className="text-accent font-bold tracking-wider uppercase text-sm">About Me</span>
              <h2 className="text-4xl font-bold font-heading mt-2 text-neutral-900">
                Strategic Technology Leadership for Mission-Critical Systems
              </h2>
            </div>
            
            <div className="space-y-6 text-lg text-neutral-600 leading-relaxed">
              <p>
                With <span className="font-semibold text-neutral-900">15+ years of experience</span> in complex system design and delivery, I operate as a Lead Consultant and Trusted Advisor to C-suite and Senior stakeholders. My expertise lies in connecting the dots in fast‑moving fragmented environments – taking incomplete or scattered information, shaping a clear end‑to‑end architecture, and then leading the technical execution to deliver robust solutions on time.
              </p>
              <p>
                Through <span className="font-semibold text-neutral-900">NovaStack Technologies</span> (My Australian consulting company), I take on B2B contract engagements, helping Defence, Government, and other regulated organisations modernise their AWS and Azure platforms while maintaining strong security and compliance standards.
              </p>
            </div>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {coreStrengths.map((strength, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                  <span className="text-neutral-700 font-medium">{strength}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-neutral-100 flex flex-wrap gap-4 items-center">
              <button 
                onClick={handleDownloadCV}
                disabled={downloading || !hasCV}
                className="btn-primary shadow-xl shadow-accent/20 disabled:opacity-70 disabled:cursor-not-allowed min-w-[180px]"
                aria-label="Download CV PDF"
              >
                {downloading ? (
                  <>
                    <Loader2 size={18} className="ml-2 animate-spin" />
                    Downloading...
                  </>
                ) : (
                  <>
                    Download CV
                    <Download size={18} className="ml-2" />
                  </>
                )}
              </button>
              
              {!hasCV && (
                <span className="text-sm text-neutral-400 flex items-center gap-1">
                  <AlertCircle size={14} />
                  CV not currently available publicly
                </span>
              )}
            </div>
          </motion.div>

          {/* Right: Credentials Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div className="space-y-6 mt-12 sm:mt-0">
              <div className="bg-neutral-50 p-6 rounded-2xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                  <Shield size={24} />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">Security Clearance</h3>
                <p className="text-neutral-600">NV1 (Active)<br/>Australian Government</p>
              </div>

              <div className="bg-neutral-50 p-6 rounded-2xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-4">
                  <Award size={24} />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">Education</h3>
                <p className="text-neutral-600">PhD in Computer Science<br/>and Engineering</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-neutral-50 p-6 rounded-2xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-4">
                  <Server size={24} />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">Delivery</h3>
                <p className="text-neutral-600">Principal Consultant<br/>NovaStack Technologies</p>
              </div>

              <div className="bg-neutral-50 p-6 rounded-2xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-4">
                  <Users size={24} />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">Leadership</h3>
                <p className="text-neutral-600">Technical Mentoring<br/>& Capability Uplift</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;