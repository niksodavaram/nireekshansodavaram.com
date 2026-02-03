import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Eye } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      category: "Web App",
      image: "https://images.unsplash.com/photo-1680016661694-1cd3faf31c3a",
      tags: ["React", "Node.js", "Stripe"],
      description: "A full-featured online store with cart functionality and secure payments."
    },
    {
      id: 2,
      title: "Mobile Banking App",
      category: "Mobile",
      image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f",
      tags: ["UX Design", "Figma", "Prototyping"],
      description: "User-centric design for a modern fintech banking application."
    },
    {
      id: 3,
      title: "SaaS Dashboard",
      category: "Dashboard",
      image: "https://images.unsplash.com/photo-1524221629551-6dd14def5ffd",
      tags: ["Vue.js", "Tailwind", "Analytics"],
      description: "Comprehensive analytics dashboard for SaaS business metrics."
    },
    {
      id: 4,
      title: "Travel Booking Site",
      category: "Web Design",
      image: "https://images.unsplash.com/photo-1629752187687-3d3c7ea3a21b",
      tags: ["UI/UX", "HTML/CSS", "Responsive"],
      description: "Immersive travel booking experience with virtual tours."
    },
    {
      id: 5,
      title: "Fitness App",
      category: "Mobile App",
      image: "https://images.unsplash.com/photo-1575195662509-43c05a6b0b1f",
      tags: ["React Native", "HealthKit", "iOS"],
      description: "Personal workout tracker and nutrition planner mobile application."
    },
    {
      id: 6,
      title: "Social Network",
      category: "Web App",
      image: "https://images.unsplash.com/photo-1687006067259-6de13ca3875e",
      tags: ["Next.js", "Supabase", "Real-time"],
      description: "Community platform for designers to share and collaborate on work."
    }
  ];

  const handleViewProject = (title) => {
    toast({
      title: `Viewing ${title}`,
      description: "Redirecting to project details...",
    });
  };

  return (
    <section id="portfolio" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold tracking-wider uppercase text-sm">My Works</span>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mt-2 mb-4">My Portfolio</h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button 
                    onClick={() => handleViewProject(project.title)}
                    className="px-6 py-2 bg-accent text-gray-900 rounded-full font-semibold transform scale-75 group-hover:scale-100 transition-transform duration-300 flex items-center gap-2"
                  >
                    View Project
                    <ExternalLink size={16} />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-accent uppercase tracking-wide">{project.category}</span>
                </div>
                <h3 className="text-xl font-bold font-heading mb-2 text-gray-800 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded border border-gray-200">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;