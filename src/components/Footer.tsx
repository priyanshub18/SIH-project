import React from 'react';
import { Shield, Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  const resources = [
    { name: 'Documentation', href: '#' },
    { name: 'API Reference', href: '#' },
    { name: 'Support Center', href: '#' },
    { name: 'Community', href: '#' }
  ];

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub', color: 'hover:bg-gray-700' },
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:bg-blue-600' },
    { icon: Linkedin, href: '#', label: 'LinkedIn', color: 'hover:bg-blue-700' },
    { icon: Mail, href: 'mailto:team@resq.com', label: 'Email', color: 'hover:bg-red-600' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                <Shield className="h-10 w-10 text-blue-400" />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-teal-500 rounded-full animate-pulse"></div>
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
                ResQ
              </span>
            </div>
            <p className="text-slate-300 mb-6 leading-relaxed max-w-md">
              Revolutionizing disaster preparedness through innovative technology, 
              interactive learning, and community-driven safety solutions for a safer tomorrow.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className={`w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center ${social.color} transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl`}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-slate-300 hover:text-white transition-colors duration-200 hover:translate-x-1 transform block"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Resources</h3>
            <ul className="space-y-2">
              {resources.map((resource, index) => (
                <li key={index}>
                  <a
                    href={resource.href}
                    className="text-slate-300 hover:text-white transition-colors duration-200 hover:translate-x-1 transform block"
                  >
                    {resource.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-slate-400 mb-4 md:mb-0 flex items-center">
            <p>&copy; 2025 ResQ. All rights reserved.</p>
            <span className="mx-2">•</span>
            <p className="flex items-center">
              Made with <Heart className="w-4 h-4 mx-1 text-red-500" /> for safer communities
            </p>
          </div>
          <div className="flex space-x-6 text-slate-400">
            <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Cookies</a>
          </div>
        </div>

        {/* Hackathon Badge */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-900/50 to-teal-900/50 border border-blue-700/50 rounded-full text-sm text-blue-300 backdrop-blur-sm">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-3 animate-pulse"></span>
            Built for Smart India Hackathon 2025
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;