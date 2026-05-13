import React from 'react';
import { ABOUT_SECTIONS, BRAND_INFO } from '../constants';

const About: React.FC = () => {
  // Helper function to render text with **bold** parsing
  const renderText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="text-brand-black font-extrabold bg-brand-yellow/20 px-1 rounded-sm">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  const instagramAccounts = [
    { handle: '@spanishdecero', url: 'https://www.instagram.com/spanishdecero/' },
    { handle: '@marianalanguagecoach', url: 'https://www.instagram.com/marianalanguagecoach/' },
    { handle: '@italianfromzero', url: 'https://www.instagram.com/italianfromzero/' },
    { handle: '@french.from.o', url: 'https://www.instagram.com/french.from.o/' }
  ];

  return (
    <div className="min-h-screen bg-brand-light py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          
          {/* Header Image/Video Placeholder */}
          <div className="h-64 bg-brand-black relative flex items-center justify-center overflow-hidden">
             <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
             {/* Abstract blob decoration */}
             <div className="absolute -top-10 -right-10 w-48 h-48 bg-brand-red rounded-full mix-blend-multiply filter blur-2xl opacity-50"></div>
             <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand-blue rounded-full mix-blend-multiply filter blur-2xl opacity-50"></div>
             
             <h1 className="relative z-10 text-4xl md:text-5xl font-bold text-white tracking-wide drop-shadow-md">
               About <span className="text-brand-yellow">Me</span>
             </h1>
          </div>

          <div className="p-6 md:p-12">
            
            {/* Video Section */}
            <div className="mb-14 rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-black transform -translate-y-8 md:-translate-y-0">
              <video 
                controls 
                className="w-full h-auto max-h-[500px] object-cover mx-auto"
              >
                <source src="https://storage.googleapis.com/ai-studio-bucket-212404626118-us-west1/WEBS/spanish-de-cero/532994cf-3c95-4232-9bed-a5c1c6229b89.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            <div className="space-y-12">
              {ABOUT_SECTIONS.map((section, index) => (
                <div key={index} className={`relative ${index % 2 !== 0 ? 'bg-brand-light/50 p-6 rounded-2xl' : ''}`}>
                   {section.title && (
                     <div className="mb-4">
                        <h2 className="inline-block text-2xl font-bold text-brand-black border-b-4 border-brand-yellow pb-1">
                          {section.title}
                        </h2>
                     </div>
                   )}
                   
                   <div className="text-gray-700 text-lg leading-relaxed space-y-4 font-light">
                     {section.content.map((paragraph, pIndex) => (
                       <p key={pIndex} className={paragraph.startsWith('—') ? "font-handwriting text-2xl text-brand-red mt-4" : ""}>
                         {renderText(paragraph)}
                       </p>
                     ))}
                   </div>
                </div>
              ))}
              
              {/* Additional Contact Info & Socials */}
              <div className="mt-16 border-t border-gray-100 pt-10 text-center">
                <h3 className="text-2xl font-bold text-brand-black mb-2">Polyglot Coach Online</h3>
                <p className="text-gray-600 text-lg flex items-center justify-center gap-2 mb-8">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-red" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  Based in Liverpool, the UK
                </p>

                <div className="flex flex-wrap justify-center gap-3">
                  {instagramAccounts.map((account) => (
                    <a 
                      key={account.handle}
                      href={account.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-brand-black hover:text-brand-red hover:border-brand-red hover:shadow-md transition-all duration-300"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                      </svg>
                      <span className="font-medium text-sm md:text-base">{account.handle}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-12 flex justify-center flex-col items-center">
                 <img 
                   src={BRAND_INFO.logoUrl}
                   alt="Signature Logo"
                   className="h-24 w-auto opacity-90 hover:scale-105 transition-transform duration-500 mb-4"
                 />
                 <button 
                  onClick={() => window.location.href = `mailto:${BRAND_INFO.email}`}
                  className="bg-brand-red text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl hover:bg-red-700 transition-all transform hover:-translate-y-1"
                 >
                   Get in Touch
                 </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;