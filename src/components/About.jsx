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
    "Silicon-to-Cloud Orchestration (FPGA RTL, SDR Signal Chains, Vitis HLS, AWS F1 Acceleration)",
    "Mission-Critical Middleware & Distributed Systems (RTI DDS, Kafka, gRPC, Event-Driven Architecture)",
    "Full-Stack API & Backend Architecture (Secure Microservices, Apollo/BFF, REST, gRPC)",
    "Polyglot Database Strategy (RDBMS, Unstructured NoSQL, and High-Velocity Time-Series Data)",
    "Hardware Abstraction & API Design (Stashing complex FPGA/IoT logic behind modern software interfaces)",
    "OODA Loop & Common Operating Picture (COP) Design for Defence, Fintech & MedTech",
    "Sovereign Cloud & Infrastructure Engineering (Private OpenStack, AWS, Azure, Kubernetes, Terraform/IaC)",
    "Automated QA & Parity Testing (Java/Selenium, TypeScript, BDD-Gherkins for hardware-software validation)",
    "Business-Technical Liaison (Certified Scrum Master, BPMN process mapping, translating physics to business value)",
    "Security-First Compliance & DevSecOps (NV1 Cleared, ACCC/CDR, ISM, PSPF, Zero-Trust Frameworks)",
    "Automated R&D Velocity (Bazel Mono-repos, Jenkins/GitLab CI/CD, UVM/cocotb Verification)",
    "Technical Design Authority & Mentorship (Strategic Advisory for C-suite & Scale-up Founders)"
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
                Strategic Systems Leadership: From Silicon to Cloud
              </h2>
            </div>
            
            <div className="space-y-6 text-lg text-neutral-600 leading-relaxed">
              <p>
                With <span className="font-semibold text-neutral-900">15+ years of experience</span> in high-stakes system design and delivery, I serve as a <span className="font-semibold text-neutral-900">Lead Consultant and Technical Design Authority</span> for the most demanding environments. My expertise lies in bridging the "Innovation Gap"—taking fragmented sensor data and complex hardware constraints and transforming them into a unified <span className="font-semibold text-neutral-900">Common Operating Picture (COP)</span> for C-suite and Senior stakeholders.
              </p>
              <p>
                I specalise in the <span className="font-semibold text-neutral-900">OODAP Loop</span> (Observe, Orient, Decide and Act) of modern systems. By "stashing complex FPGA logic and RTL signal chains behind robust <span className="font-semibold text-neutral-900">gRPC/REST API Gateways</span>, I deliver seamless hardware-software integration that allows mission-critical software to move at the speed of the cloud without the friction of the physcial edge"
              </p>
              <p>
                Through <span className="font-semibold text-neutral-900">NovaStack Technologies</span> (My Australian consulting company), I lead B2B contract engagements for Defence, Fintech, Healthcare and other regulated industries. I don't just "moderanise" platforms; I architect sovereign Silicon-to-Cloud data paths using RTI DDS, Kafka, abd AWS/Azure/Private (Openstack) Cloud-—ensuring 99.9%+ reliability and strict compliance in NV1-cleared environments.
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
                <p className="text-neutral-600">PhD in Electronics & Computer Science<br/>and Engineering</p>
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