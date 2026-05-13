import React from 'react';
import { BRAND_INFO } from '../constants';

const TrialCard: React.FC = () => {
  const handleBooking = () => {
    // Format number: remove + and spaces
    const cleanNumber = BRAND_INFO.phone.replace(/[^0-9]/g, '');
    const message = encodeURIComponent("Hello! I'm interested in booking a trial lesson.");
    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-white/75 backdrop-blur-md border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.12)] rounded-2xl p-8 max-w-md mx-auto transform transition-transform hover:scale-105 duration-300 relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-red via-brand-yellow to-brand-red"></div>
        
        <h2 className="text-2xl font-bold text-brand-black mb-4 text-center">
          Book your FREE trial lesson today
        </h2>
        
        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-center space-x-2 text-gray-800">
            <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.013 6.17 1.242 8.42 3.468 2.253 2.228 3.497 5.191 3.492 8.369-.006 6.557-5.346 11.896-11.906 11.896-2.002-.002-3.968-.52-5.709-1.504L0 24h.057zM12.061 3.361c-5.452.002-9.888 4.437-9.886 9.89.001 1.743.463 3.447 1.343 4.966l.096.166-1.424 5.201 5.344-1.401.16.095c1.613.957 3.447 1.464 5.313 1.465h.005c5.453-.001 9.89-4.439 9.89-9.894-.002-2.643-1.033-5.129-2.909-6.999-1.874-1.868-4.364-2.895-7.01-2.894l-.922.005z"/></svg>
            <span className="font-bold text-2xl">{BRAND_INFO.phone}</span>
          </div>
          <div className="flex items-center justify-center space-x-2 text-gray-800">
            <svg className="w-5 h-5 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            <span className="font-semibold text-sm">{BRAND_INFO.email}</span>
          </div>
          <p className="text-center text-brand-black/80 italic font-medium">
            Learn from anywhere in the world
          </p>
        </div>

        <div className="text-center mb-6">
          <p className="text-xl text-brand-black uppercase tracking-wide font-bold mb-1">FROM {BRAND_INFO.bookingPrice}</p>
        </div>

        <button 
          className="w-full bg-brand-red hover:bg-red-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-red-500/30 transition-all duration-300 transform hover:-translate-y-1"
          onClick={handleBooking}
        >
          Book Your Trial Lesson
        </button>
    </div>
  );
};

export default TrialCard;