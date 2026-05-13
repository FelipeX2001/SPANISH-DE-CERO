import React, { useEffect, useState } from 'react';
import { SERVICES, BRAND_INFO } from '../constants';
import TrialCard from '../components/TrialCard';

const IMAGES = [
  // Mexico
  "https://images.unsplash.com/photo-1512813195386-6cf811ad3542?q=80&w=2070&auto=format&fit=crop", 
  // Italy (Replaced previous Colombia image)
  "https://storage.googleapis.com/ai-studio-bucket-212404626118-us-west1/WEBS/spanish-de-cero/cibeles_spain.png",
  // Argentina
  "https://storage.googleapis.com/ai-studio-bucket-212404626118-us-west1/WEBS/spanish-de-cero/argentina_obelisco.png",
  // Spain
  "https://images.unsplash.com/photo-1543783207-ec64e4d95325?q=80&w=2070&auto=format&fit=crop"
];

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Slider */}
        {IMAGES.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0 bg-black/40 z-10"></div>
            <img 
              src={img} 
              alt={`Landscape ${index}`} 
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        {/* Content Overlay */}
        <div className="relative z-20 container mx-auto px-4 flex flex-col md:flex-row items-center justify-center md:justify-between h-full py-24 gap-10">
          
          <div className="text-center md:text-left text-white max-w-2xl">
             <img 
               src={BRAND_INFO.logoUrl} 
               alt="Spanish de Cero" 
               className="w-40 h-40 mx-auto md:mx-0 mb-6 drop-shadow-2xl"
             />
             <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 drop-shadow-lg">
              <span className="block text-brand-yellow">Spanish</span>
              <span className="block">de Cero</span>
             </h1>
             <p className="text-xl md:text-2xl font-bold text-gray-100 mb-8 max-w-lg drop-shadow-md mx-auto md:mx-0">
                Transform your future. Learn dynamically and achieve results in as little as 3 months.
             </p>
          </div>

          <div className="w-full max-w-md">
            <TrialCard />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-black mb-4">Our Services</h2>
            <div className="w-24 h-1 bg-brand-red mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div 
                key={service.id} 
                className="bg-brand-light rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group"
              >
                <div className="text-4xl mb-6 bg-white w-16 h-16 rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-brand-black mb-3 group-hover:text-brand-blue transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Spotify Podcast Embed Section */}
      <section className="py-16 bg-brand-light border-t border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-black mb-2 flex items-center justify-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-green-500">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141 4.439-1.38 9.838-.719 13.559 1.56.48.3.66.839.18 1.26zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
              </svg>
              Listen to the Podcast
            </h2>
            <p className="text-gray-600">Check out our latest episode on <span className="font-bold">Spanish de Cero</span></p>
          </div>
          
          <div className="rounded-xl overflow-hidden shadow-lg bg-white p-1">
             <iframe 
               style={{ borderRadius: '12px' }} 
               src="https://open.spotify.com/embed/episode/3HcNMcL2lbUOqO3ssCVXIH?utm_source=generator" 
               width="100%" 
               height="152" 
               frameBorder="0" 
               allowFullScreen 
               allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
               loading="lazy"
               title="Spanish de Cero Podcast Episode"
             ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}