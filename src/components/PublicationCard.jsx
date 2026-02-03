import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FileText, Book, ExternalLink, Calendar, Users, Quote } from 'lucide-react';

const PublicationCard = ({ publication, index }) => {
  const getTypeIcon = (type) => {
    switch (type) {
      case 'PhD Thesis': return <BookOpen size={16} />;
      case 'Book': return <Book size={16} />;
      default: return <FileText size={16} />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'PhD Thesis': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Book': return 'bg-amber-100 text-amber-700 border-amber-200';
      default: return 'bg-blue-100 text-blue-700 border-blue-200';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="bg-white rounded-xl border border-neutral-100 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col h-full group overflow-hidden"
    >
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <span className={`text-xs font-bold px-3 py-1.5 rounded-full border flex items-center gap-2 ${getTypeColor(publication.type)}`}>
            {getTypeIcon(publication.type)} {publication.type}
          </span>
          {publication.citationCount > 0 && (
            <span className="text-xs font-bold text-neutral-500 flex items-center bg-neutral-100 px-2 py-1 rounded-md" title="Citations">
              <Quote size={12} className="mr-1 text-accent" /> {publication.citationCount}
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-neutral-900 mb-3 group-hover:text-accent transition-colors line-clamp-2">
          {publication.title}
        </h3>
        
        <div className="flex items-center text-xs text-neutral-500 mb-3">
          <Calendar size={14} className="mr-2 text-neutral-400" />
          <span>{new Date(publication.publicationDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long' })}</span>
          <span className="mx-2">•</span>
          <span className="font-medium text-neutral-700">{publication.journalConferencePublisher}</span>
        </div>

        <div className="flex items-start text-xs text-neutral-500 mb-4">
          <Users size={14} className="mr-2 mt-0.5 text-neutral-400 flex-shrink-0" />
          <p className="line-clamp-2">{Array.isArray(publication.authors) ? publication.authors.join(', ') : publication.authors}</p>
        </div>
        
        {publication.abstract && (
          <p className="text-sm text-neutral-600 line-clamp-3 mb-4 flex-grow">
            {publication.abstract}
          </p>
        )}

        {publication.keywords && publication.keywords.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-auto">
            {(Array.isArray(publication.keywords) ? publication.keywords : []).slice(0, 3).map((keyword, i) => (
              <span key={i} className="text-[10px] uppercase tracking-wider font-semibold text-neutral-500 bg-neutral-50 px-2 py-1 rounded border border-neutral-100">
                {keyword}
              </span>
            ))}
          </div>
        )}
      </div>
      
      {(publication.publicationLink || publication.doi) && (
        <a 
          href={publication.publicationLink || `https://doi.org/${publication.doi}`}
          target="_blank" 
          rel="noopener noreferrer"
          className="block w-full py-3 px-6 bg-gradient-to-r from-neutral-50 to-neutral-100 border-t border-neutral-100 text-xs font-bold text-neutral-600 uppercase tracking-wider hover:text-accent transition-colors flex items-center justify-between group/link"
        >
          View Publication
          <ExternalLink size={14} className="group-hover/link:translate-x-1 transition-transform" />
        </a>
      )}
    </motion.div>
  );
};

export default PublicationCard;