import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Loader2, Filter, GraduationCap } from 'lucide-react';
import PublicationCard from './PublicationCard';
import { getPublications } from '@/lib/supabaseClient';
import SEO from './SEO';

const ResearchPublications = ({ standalone = false }) => {
  const [publications, setPublications] = useState([]);
  const [filteredPubs, setFilteredPubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetchPublications();
  }, []);

  useEffect(() => {
    if (filter === 'All') {
      setFilteredPubs(publications);
    } else {
      setFilteredPubs(publications.filter(pub => pub.type === filter));
    }
  }, [filter, publications]);

  const fetchPublications = async () => {
    try {
      const data = await getPublications();
      setPublications(data);
      setFilteredPubs(data);
    } catch (error) {
      console.error("Failed to fetch publications", error);
    } finally {
      setLoading(false);
    }
  };

  const filters = ['All', 'PhD Thesis', 'Publication', 'Book'];

  const Content = () => (
    <section id="research" className={`${standalone ? 'pt-32 pb-20 min-h-screen' : 'py-20'} bg-neutral-50 relative overflow-hidden`}>
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent"></div>
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container-custom relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-accent font-bold tracking-wider uppercase text-sm flex items-center justify-center gap-2">
            <GraduationCap size={16} /> Academic Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mt-2 text-neutral-900">Research & Publications</h2>
          <p className="text-gray-500 mt-4 text-lg">
            Contributions to the field of Cloud Security, Distributed Systems, and Advanced Computing through academic research and literature.
          </p>
          <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6"></div>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 border ${
                filter === f 
                  ? 'bg-accent text-white border-accent shadow-lg shadow-accent/25' 
                  : 'bg-white text-neutral-600 border-neutral-200 hover:border-accent hover:text-accent'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-accent w-10 h-10" />
          </div>
        ) : filteredPubs.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredPubs.map((pub, index) => (
                <PublicationCard key={pub.id || index} publication={pub} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-16 border-2 border-dashed border-neutral-200 rounded-xl bg-neutral-50/50">
            <div className="bg-neutral-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-neutral-300" />
            </div>
            <h3 className="text-lg font-bold text-neutral-700">No publications found</h3>
            <p className="text-neutral-500 text-sm mt-1">Try adjusting the filters or check back later.</p>
          </div>
        )}
      </div>
    </section>
  );

  if (standalone) {
    return (
      <>
        <SEO 
          title="Research & Publications"
          description="Academic publications, PhD thesis, and books by Dr. Nireekshan Sodavaram in Cloud Security and Distributed Systems."
        />
        <Content />
      </>
    );
  }

  return <Content />;
};

export default ResearchPublications;