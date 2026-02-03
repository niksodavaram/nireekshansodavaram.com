import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Mail, Briefcase } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organisation: '',
    role: '',
    projectDetails: '',
    startDate: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.organisation) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);

    // Construct email parameters
    const subject = `Partnership Inquiry: ${formData.organisation} - ${formData.name}`;
    const body = `
Name: ${formData.name}
Email: ${formData.email}
Organisation: ${formData.organisation}
Role: ${formData.role}
Preferred Start Date: ${formData.startDate}

Project Details:
${formData.projectDetails}

---
Sent via NovaStack Technologies Contact Form
    `.trim();

    const mailtoUrl = `mailto:consulting@novastack.com.au?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Simulate processing delay for better UX
    setTimeout(() => {
      window.location.href = mailtoUrl;
      
      setLoading(false);
      toast({
        title: "Inquiry Prepared",
        description: "Opening your email client to send the inquiry to consulting@novastack.com.au",
      });
      
      setFormData({
        name: '',
        email: '',
        organisation: '',
        role: '',
        projectDetails: '',
        startDate: ''
      });
    }, 1000);
  };

  return (
    <section id="contact" className="section-padding bg-neutral-900 text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-bold tracking-wider uppercase text-sm">Partnership</span>
            <h2 className="text-4xl lg:text-5xl font-bold font-heading mt-4 mb-6">
              Engage NovaStack Technologies
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Partner with an independent principal consultant who combines strategic advice with hands‑on delivery for Defence, Government, Banking, and Healthcare.
              We provide specialized B2B consultancy services for Defence, Government, Banking, and Healthcare sectors.
              Let's discuss how we can accelerate your secure cloud initiatives.
            </p>

            <div className="space-y-6 mt-12">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-lg text-accent">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold">Headquarters</h4>
                  <p className="text-gray-400">Melbourne, VIC, Australia</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-lg text-accent">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold">Business Inquiries</h4>
                  <a href="mailto:consulting@novastack.com.au" className="text-gray-400 hover:text-white transition-colors">
                    consulting@novastack.com.au
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-lg text-accent">
                  <Briefcase size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold">Engagement Model</h4>
                  <p className="text-gray-400">B2B Contracting, Advisory, Consulting, Infrastructure Development, Project Delivery</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                    placeholder="Full Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                    placeholder="work@company.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Organisation *</label>
                  <input
                    type="text"
                    name="organisation"
                    value={formData.organisation}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                    placeholder="Company Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Role</label>
                  <input
                    type="text"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                    placeholder="Your Job Title"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Preferred Start Date</label>
                <input
                  type="text"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                  placeholder="e.g. ASAP, Q3 2026"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Project Details</label>
                <textarea
                  name="projectDetails"
                  value={formData.projectDetails}
                  onChange={handleChange}
                  rows="4"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
                  placeholder="Brief description of your requirements..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary h-14 text-lg font-bold mt-4"
              >
                {loading ? 'Preparing Email...' : 'Send Inquiry'}
                {!loading && <Send size={20} className="ml-2" />}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;