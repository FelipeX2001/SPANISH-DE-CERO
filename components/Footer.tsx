import React from 'react';
import { BRAND_INFO } from '../constants';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black text-white py-12 border-t-4 border-brand-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <img 
              src={BRAND_INFO.logoUrl} 
              alt="Spanish de Cero" 
              className="h-20 w-auto mb-4 bg-white rounded-full p-1"
            />
            <p className="text-gray-400 text-sm text-center md:text-left max-w-xs">
              Transform your future by learning a language with professional coaching and personalized support.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-bold text-brand-yellow mb-4 uppercase tracking-wider">Navigation</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/" className="hover:text-brand-red transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-brand-red transition-colors">About Me</Link></li>
              <li><Link to="/reviews" className="hover:text-brand-red transition-colors">Reviews</Link></li>
              <li><Link to="/faqs" className="hover:text-brand-red transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-bold text-brand-yellow mb-4 uppercase tracking-wider">Contact & Social</h3>
            <div className="space-y-3 text-sm text-gray-300 flex flex-col items-center md:items-start">
              <p className="flex items-center gap-2">
                <span>📧</span> {BRAND_INFO.email}
              </p>
              <p className="flex items-center gap-2">
                <span>📱</span> {BRAND_INFO.phone}
              </p>
              
              <div className="flex items-center gap-4 mt-4">
                {/* Instagram */}
                <a 
                  href={BRAND_INFO.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-400 hover:text-brand-red transition-colors"
                  aria-label="Instagram"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                
                {/* Facebook */}
                <a 
                  href={BRAND_INFO.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-400 hover:text-blue-500 transition-colors"
                  aria-label="Facebook"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>

                {/* LinkedIn */}
                <a 
                  href={BRAND_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>

                {/* YouTube */}
                <a 
                  href={BRAND_INFO.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-400 hover:text-red-500 transition-colors"
                  aria-label="YouTube"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.
          </p>
          <p className="text-xs text-gray-600 mt-2 font-mono">
             Miss Mariana Vignola – {BRAND_INFO.phoneFormatted}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;