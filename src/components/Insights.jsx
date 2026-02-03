import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';

const Insights = () => {
  const posts = [
    {
      title: "Building Secure Cloud Platforms for Regulated Sectors",
      excerpt: "A deep dive into ISM compliance and architectural patterns for Defence and Government workloads.",
      date: "Oct 12, 2025",
      readTime: "8 min read"
    },
    {
      title: "Monolith-to-Microservices: A Practical Migration Strategy",
      excerpt: "Lessons learned from strangler fig implementations in large-scale banking environments.",
      date: "Sep 28, 2025",
      readTime: "6 min read"
    },
    {
      title: "Secure Data Platforms for Healthcare & Government",
      excerpt: "Ensuring data sovereignty and privacy while enabling advanced analytics and ML capabilities.",
      date: "Aug 15, 2025",
      readTime: "5 min read"
    },
    {
      title: "DevSecOps & SRE in High-Security Environments",
      excerpt: "Balancing velocity with strict security controls: pipeline automation and guardrails.",
      date: "Jul 04, 2025",
      readTime: "7 min read"
    }
  ];

  return (
    <section id="insights" className="section-padding bg-neutral-50">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-bold tracking-wider uppercase text-sm">Thought Leadership</span>
          <h2 className="text-4xl font-bold font-heading mt-2 text-neutral-900">Insights & Articles</h2>
          <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {posts.map((post, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow border border-neutral-100 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center text-xs text-neutral-500 mb-4 gap-4">
                  <span>{post.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                </div>
                <h3 className="text-2xl font-bold font-heading text-neutral-900 mb-4 hover:text-accent transition-colors cursor-pointer">
                  {post.title}
                </h3>
                <p className="text-neutral-600 mb-6">{post.excerpt}</p>
              </div>
              <a href="#" className="inline-flex items-center font-bold text-accent hover:text-accent/80 transition-colors mt-auto">
                Read more <ArrowRight size={16} className="ml-2" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Insights;