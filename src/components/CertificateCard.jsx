import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Calendar, Award, CheckCircle, AlertCircle, Clock } from 'lucide-react';

const CertificateCard = ({ cert, index }) => {
  const isLifetime = !cert.expiryDate;
  const isExpired = !isLifetime && new Date(cert.expiryDate) < new Date();
  
  const getStatusConfig = () => {
    if (isExpired) return { 
      text: 'Expired', 
      color: 'bg-red-100 text-red-700 border-red-200',
      icon: <AlertCircle size={12} className="mr-1" />
    };
    if (isLifetime) return { 
      text: 'Lifetime', 
      color: 'bg-blue-100 text-blue-700 border-blue-200',
      icon: <Clock size={12} className="mr-1" />
    };
    return { 
      text: 'Active', 
      color: 'bg-green-100 text-green-700 border-green-200',
      icon: <CheckCircle size={12} className="mr-1" />
    };
  };

  const status = getStatusConfig();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="bg-white rounded-xl border border-neutral-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full group overflow-hidden"
    >
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-4">
          <div className="w-12 h-12 rounded-lg bg-neutral-50 border border-neutral-100 flex items-center justify-center p-2 text-neutral-400 group-hover:text-accent group-hover:bg-accent/5 transition-colors">
            {cert.badgeUrl ? (
              <img src={cert.badgeUrl} alt="Badge" className="w-full h-full object-contain" />
            ) : (
              <Award size={24} />
            )}
          </div>
          <span className={`text-xs font-bold px-2 py-1 rounded-full border flex items-center ${status.color}`}>
            {status.icon} {status.text}
          </span>
        </div>

        <h3 className="text-lg font-bold text-neutral-900 mb-2 group-hover:text-accent transition-colors line-clamp-2">
          {cert.name}
        </h3>
        
        <p className="text-sm text-neutral-500 font-medium mb-4">
          {cert.organization}
        </p>
        
        <div className="flex flex-col gap-1.5 mt-auto">
          <div className="flex items-center text-xs text-neutral-500">
            <Calendar size={12} className="mr-2 text-neutral-400" />
            <span>Issued: {new Date(cert.issueDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}</span>
          </div>
          {!isLifetime && (
            <div className="flex items-center text-xs text-neutral-500">
              <Clock size={12} className="mr-2 text-neutral-400" />
              <span>Expires: {new Date(cert.expiryDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}</span>
            </div>
          )}
        </div>
      </div>
      
      {cert.credentialUrl && (
        <a 
          href={cert.credentialUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="block w-full py-3 px-6 bg-neutral-50 border-t border-neutral-100 text-xs font-bold text-neutral-600 uppercase tracking-wider hover:bg-neutral-100 hover:text-accent transition-colors flex items-center justify-between"
        >
          View Credential
          <ExternalLink size={14} />
        </a>
      )}
    </motion.div>
  );
};

export default CertificateCard;