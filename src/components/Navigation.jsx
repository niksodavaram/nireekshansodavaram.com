import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAdmin } from '@/context/AdminContext';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAdmin();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Home', href: '/#home' },
    { name: 'About me', href: '/#about' },
    { name: 'Case studies', href: '/#case-studies' },
    { name: 'Services', href: '/#services' },
    { name: 'Licenses', href: '/#licenses' },
    { name: 'Research & Publications', href: '/research-publications' },
    { name: 'Insights', href: '/#insights' },
    { name: 'Contact', href: '/#contact' },
  ];

  if (isAuthenticated) {
    links.push({ name: 'Admin Dashboard', href: '/admin' });
  }

  const handleNavClick = (e, href) => {
    // If it's a hash link
    if (href.startsWith('/#')) {
      e.preventDefault();
      setIsMobileMenuOpen(false);
      const hash = href.replace('/', '');
      
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
          }
        }, 100);
      } else {
        const element = document.querySelector(hash);
        if (element) {
          const offset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    } else if (href === '/admin') {
       e.preventDefault();
       setIsMobileMenuOpen(false);
       navigate('/admin');
    } else if (href === '/research-publications') {
       // Allow default behavior for full page navigation
       setIsMobileMenuOpen(false);
    } else {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b border-transparent",
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-neutral-100 py-3" : "bg-white/50 backdrop-blur-sm py-5"
      )}
      role="navigation"
      aria-label="Main Navigation"
    >
      <div className="container-custom flex items-center justify-between">
        <Link 
          to="/" 
          onClick={(e) => handleNavClick(e, '/#home')}
          className="text-2xl font-bold font-heading text-neutral-900 flex items-center gap-2"
          aria-label="NovaStack Home"
        >
          NovaStack<span className="text-accent">.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-6">
          {links.map((link) => (
            link.href.startsWith('/') && !link.href.startsWith('/#') ? (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-sm font-medium transition-colors relative group",
                  location.pathname === link.href ? "text-accent font-bold" : "text-neutral-600 hover:text-accent"
                )}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={cn(
                  "text-sm font-medium transition-colors relative group",
                  link.href === '/admin' ? "text-accent font-bold" : "text-neutral-600 hover:text-accent"
                )}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
              </a>
            )
          ))}
          <a
            href="/#contact"
            onClick={(e) => handleNavClick(e, '/#contact')}
            className="px-5 py-2.5 bg-accent text-white text-sm font-semibold rounded-lg hover:bg-accent/90 transition-colors shadow-lg shadow-accent/20"
          >
            Hire Dr. Sodavaram
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 text-neutral-800 hover:text-accent transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-white border-t border-neutral-100 shadow-xl lg:hidden"
            >
              <div className="flex flex-col p-6 space-y-4">
                {links.map((link) => (
                  link.href.startsWith('/') && !link.href.startsWith('/#') ? (
                    <Link
                      key={link.name}
                      to={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "text-lg font-medium transition-colors py-2 border-b border-neutral-50 last:border-0",
                        location.pathname === link.href ? "text-accent font-bold" : "text-neutral-800 hover:text-accent"
                      )}
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={cn(
                        "text-lg font-medium transition-colors py-2 border-b border-neutral-50 last:border-0",
                        link.href === '/admin' ? "text-accent font-bold" : "text-neutral-800 hover:text-accent"
                      )}
                    >
                      {link.name}
                    </a>
                  )
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navigation;