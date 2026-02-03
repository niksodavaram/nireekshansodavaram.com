import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Loader2 } from 'lucide-react';
import CertificateCard from './CertificateCard';
import { getCertificates } from '@/lib/supabaseClient';
import SEO from './SEO';

const LicensesCertifications = ({ standalone = false }) => {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    try {
      const data = await getCertificates();
      // Sort: Active first, then by issue date desc
      const sorted = data.sort((a, b) => {
         const aIsActive = !a.expiryDate || new Date(a.expiryDate) > new Date();
         const bIsActive = !b.expiryDate || new Date(b.expiryDate) > new Date();
         if (aIsActive && !bIsActive) return -1;
         if (!aIsActive && bIsActive) return 1;
         return new Date(b.issueDate) - new Date(a.issueDate);
      });
      setCerts(sorted);
    } catch (error) {
      console.error("Failed to fetch certificates", error);
    } finally {
      setLoading(false);
    }
  };

  const Content = () => (
    <section id="licenses" className={`${standalone ? 'pt-24 min-h-screen' : 'py-20'} bg-neutral-50 relative overflow-hidden`}>
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent"></div>
      
      <div className="container-custom relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-accent font-bold tracking-wider uppercase text-sm">Credentials</span>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mt-2 text-neutral-900">Licenses & Certifications</h2>
          <p className="text-gray-500 mt-4 text-lg">
            Professional qualifications and continuous learning in Cloud, Security, and Architecture.
          </p>
          <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6"></div>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-accent w-8 h-8" />
          </div>
        ) : certs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {certs.map((cert, index) => (
              <CertificateCard key={cert.id || index} cert={cert} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border-2 border-dashed border-neutral-200 rounded-xl bg-neutral-50/50">
            <Award className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
            <p className="text-neutral-500 font-medium">No certifications listed yet.</p>
          </div>
        )}
      </div>
    </section>
  );

  if (standalone) {
    return (
      <>
        <SEO 
          title="Licenses & Certifications"
          description="Professional certifications including AWS, Azure, and Security qualifications held by Dr. Nireekshan Sodavaram."
        />
        <Content />
      </>
    );
  }

  return <Content />;
};

export default LicensesCertifications;