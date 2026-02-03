import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const ArticleCard = ({ post, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border border-neutral-100 flex flex-col justify-between h-full"
    >
      <div>
        <div className="flex items-center text-xs text-neutral-500 mb-4 gap-4">
          <span>{post.date}</span>
          <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
        </div>
        
        {post.link ? (
          <Link to={post.link}>
            <h3 className="text-2xl font-bold font-heading text-neutral-900 mb-4 hover:text-accent transition-colors cursor-pointer">
              {post.title}
            </h3>
          </Link>
        ) : (
          <h3 className="text-2xl font-bold font-heading text-neutral-900 mb-4 text-neutral-900">
            {post.title}
          </h3>
        )}
        
        <p className="text-neutral-600 mb-6 line-clamp-3">{post.excerpt}</p>
      </div>
      
      {post.link ? (
        <Link to={post.link} className="inline-flex items-center font-bold text-accent hover:text-accent/80 transition-colors mt-auto">
          Read more <ArrowRight size={16} className="ml-2" />
        </Link>
      ) : (
        <span className="inline-flex items-center font-bold text-neutral-400 mt-auto cursor-not-allowed">
          Coming soon
        </span>
      )}
    </motion.div>
  );
};

export default ArticleCard;