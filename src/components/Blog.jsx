import React from 'react';
import { motion } from 'framer-motion';
import ArticleCard from './ArticleCard';

const Blog = () => {
  const posts = [
    {
      title: "Building Secure Cloud Platforms for Regulated Sectors",
      excerpt: "A deep dive into ISM compliance and architectural patterns for Defence and Government workloads. Learn about defensible architecture, zero-trust microservices, and automated guardrails.",
      date: "Oct 12, 2025",
      readTime: "12 min read",
      link: "/article/building-secure-cloud-platforms"
    },
    {
      title: "DevSecOps & SRE in High-Security Environments",
      excerpt: "Balancing velocity with strict security controls: pipeline automation, guardrails as code, and the cultural shift required for true DevSecOps.",
      date: "Jul 04, 2025",
      readTime: "7 min read",
      link: "/article/devsecops-sre-high-security"
    },
    {
      title: "Secure Data Platforms for Healthcare & Government",
      excerpt: "Ensuring data sovereignty and privacy while enabling advanced analytics and ML capabilities. Addressing the unique challenges of health data protection.",
      date: "Aug 15, 2025",
      readTime: "15 min read",
      link: "/article/secure-data-platforms-healthcare-government"
    },
    {
      title: "Monolith-to-Microservices: A Practical Migration Strategy",
      excerpt: "Lessons learned from strangler fig implementations in large-scale banking environments. How to deconstruct legacy systems without disrupting business operations.",
      date: "Sep 28, 2025",
      readTime: "6 min read",
      // No link for placeholder items
    }
  ];

  return (
    <section id="insights" className="section-padding bg-neutral-50">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-bold tracking-wider uppercase text-sm">Thought Leadership</span>
          <h2 className="text-4xl font-bold font-heading mt-2 text-neutral-900">Insights & Articles</h2>
          <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6"></div>
          <p className="mt-6 text-lg text-neutral-600">
            Sharing expertise on cloud architecture, security compliance, and digital transformation in regulated industries.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {posts.map((post, idx) => (
            <ArticleCard key={idx} post={post} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;