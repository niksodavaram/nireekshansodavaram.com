import React from 'react';
import { Github, Linkedin, Twitter, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-50 border-t border-neutral-200 pt-16 pb-8" role="contentinfo">
      <div className="container-custom">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <a href="/" className="text-2xl font-bold font-heading text-neutral-900 flex items-center gap-2 mb-4">
              NovaStack<span className="text-accent">.</span>
            </a>
            <p className="text-neutral-600 max-w-sm">
              Empowering regulated & Civilian industries with secure, scalable, and compliant cloud architectures. 
              Dr. Nireekshan Sodavaram & NovaStack Technologies.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-neutral-900 mb-4">Navigation</h4>
            <nav>
              <ul className="space-y-2 text-sm text-neutral-600">
                <li><a href="/#about" className="hover:text-accent transition-colors">About</a></li>
                <li><a href="/#case-studies" className="hover:text-accent transition-colors">Case Studies</a></li>
                <li><a href="/#services" className="hover:text-accent transition-colors">Services</a></li>
                <li><a href="/#insights" className="hover:text-accent transition-colors">Insights</a></li>
              </ul>
            </nav>
          </div>

          {/* Socials */}
          <div>
            <h4 className="font-bold text-neutral-900 mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/in/nireekshan-sodavaram-phd-651525151/"
                 target="_blank"
                 rel="noreferrer"
                 aria-label="LinkedIn Profile"
                 className="w-10 h-10 bg-white shadow-sm border border-neutral-100 rounded-lg flex items-center justify-center text-neutral-600 hover:text-white hover:bg-accent hover:border-accent transition-all">
                <Linkedin size={20} />
              </a>
              <a href="https://github.com/niksodavaram/"
                 target="_blank"
                 rel="noreferrer"
                 aria-label="GitHub Profile"
                 className="w-10 h-10 bg-white shadow-sm border border-neutral-100 rounded-lg flex items-center justify-center text-neutral-600 hover:text-white hover:bg-accent hover:border-accent transition-all">
                <Github size={20} />
              </a>
              <a href="#" 
                 aria-label="Twitter Profile"
                 className="w-10 h-10 bg-white shadow-sm border border-neutral-100 rounded-lg flex items-center justify-center text-neutral-600 hover:text-white hover:bg-accent hover:border-accent transition-all">
                <Twitter size={20} />
              </a>
            </div>
            <div className="mt-4">
               <a href="/admin-login" className="text-xs text-neutral-400 hover:text-neutral-600">Admin Login</a>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 text-sm">
            &copy; 2025 NovaStack Technologies. All rights reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="flex items-center text-sm font-semibold text-neutral-900 hover:text-accent transition-colors"
            aria-label="Scroll to top"
          >
            Back to top <ArrowUp size={16} className="ml-1" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;