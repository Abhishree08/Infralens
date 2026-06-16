import React from 'react';
import { Globe, AtSign, Briefcase, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#1f2226] text-[#9ca3af] py-12 px-6 md:px-16 font-sans text-sm">
      {/* Top Grid Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-[#2e3238] pb-10">
        
        {/* Brand Column */}
        <div className="space-y-5">
          <div className="flex items-center space-x-3">
            {/* Logo Icon */}
            <div className="bg-[#2563eb] p-2 rounded-md text-white flex items-center justify-center">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 12h3v8h6v-6h2v6h6v-8h3L12 2z" /> {/* Placeholder geometric shape */}
              </svg>
            </div>
            <span className="text-white font-semibold text-xl tracking-tight">InfraLens</span>
          </div>
          
          <p className="text-[#9ca3af] leading-relaxed text-sm">
            The definitive cognitive enterprise engine for project lifecycle management. 
            We provide deep-tissue visibility into infrastructure workflows, enabling 
            data-driven governance and systematic performance scaling for global organizations.
          </p>
          
          {/* Social Icons */}
          <div className="flex space-x-3 pt-2">
            <button className="p-2.5 bg-[#2e3238] hover:bg-[#3e444d] text-white rounded-lg transition-colors">
              <Globe size={18} />
            </button>
            <button className="p-2.5 bg-[#2e3238] hover:bg-[#3e444d] text-white rounded-lg transition-colors">
              <AtSign size={18} />
            </button>
            <button className="p-2.5 bg-[#2e3238] hover:bg-[#3e444d] text-white rounded-lg transition-colors">
              <Briefcase size={18} />
            </button>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="space-y-4 md:pl-8">
          <h3 className="text-xs font-bold tracking-wider text-white uppercase">Quick Links</h3>
          <ul className="space-y-3">
            <li><a href="#home" className="hover:text-white text-[15px] transition-colors">Home</a></li>
            <li><a href="#project" className="hover:text-white text-[15px] transition-colors">Project</a></li>
            <li><a href="#alert" className="hover:text-white text-[15px] transition-colors">Alert</a></li>
            <li><a href="#dashboard" className="hover:text-white text-[15px] transition-colors">Dashboard</a></li>
          </ul>
        </div>

        {/* Contact Us Column */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold tracking-wider text-white uppercase">Contact Us</h3>
          <ul className="space-y-3 text-[15px]">
            <li className="flex items-center space-x-3">
              <Phone size={16} className="text-[#9ca3af]" />
              <span className="hover:text-white cursor-pointer">+1 (888) 555-0192</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={16} className="text-[#9ca3af]" />
              <a href="mailto:support@infralens.com" className="hover:text-white">support@infralens.com</a>
            </li>
            <li className="flex items-start space-x-3">
              <MapPin size={16} className="text-[#9ca3af] mt-1 flex-shrink-0" />
              <span className="leading-relaxed">
                1200 Innovation Way, Suite 400<br />
                Silicon Valley, CA 94025<br />
                United States
              </span>
            </li>
          </ul>
        </div>

        {/* Enterprise Column */}
        <div className="space-y-4 flex flex-col items-start">
          <h3 className="text-xs font-bold tracking-wider text-white uppercase">Enterprise</h3>
          <button className="w-full bg-[#1d4ed8] hover:bg-[#1e40af] text-white font-semibold py-2.5 px-5 rounded-md text-sm transition-colors shadow-sm">
            Request Demo
          </button>
          <span className="text-xs italic text-[#6b7280] pt-1">SOC2 Type II Certified</span>
        </div>

      </div>

      {/* Bottom Legal Section */}
      <div className="max-w-7xl mx-auto pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-[#6b7280]">
        <div className="mb-4 md:mb-0">
          © 2024 InfraLens. All rights reserved. Precise Engineering, Systemic Trust.
        </div>
        <div className="flex space-x-6 font-semibold text-[#9ca3af]">
          <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#cookies" className="hover:text-white transition-colors">Cookie Settings</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;