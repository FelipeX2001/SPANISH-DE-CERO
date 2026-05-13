import React from 'react';
import { REVIEWS } from '../constants';

const Reviews: React.FC = () => {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h1 className="text-4xl font-extrabold text-brand-black mb-8">
            Real Stories of <span className="text-brand-red">Growth</span> and <span className="text-brand-yellow">Success</span>
          </h1>
          <div className="text-lg text-gray-600 mb-6 leading-relaxed space-y-4">
            <p className="text-brand-blue font-medium">
              Dive into their narratives to discover how personalized instruction, patience, and a supportive learning environment have empowered them to reach their language goals and beyond.
            </p>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-brand-light rounded-3xl p-8 shadow-sm border border-gray-100 relative overflow-hidden flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-brand-yellow/20 rounded-full blur-2xl"></div>
              
              <div className="relative z-10 flex flex-col flex-grow">
                <div className="mb-6 border-b border-gray-200 pb-4">
                  <div className="flex items-center gap-4 mb-3">
                    {review.imageUrl ? (
                      <img 
                        src={review.imageUrl} 
                        alt={review.name} 
                        className="w-16 h-16 rounded-full object-cover border-2 border-brand-red shadow-sm"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-2xl border-2 border-brand-red">
                        {review.icon || '👤'}
                      </div>
                    )}
                    <div>
                      <h2 className="text-lg font-bold text-brand-black leading-tight">
                        {review.name}, <span className="font-normal text-gray-600">{review.role}</span>
                      </h2>
                      <p className="text-brand-red font-medium uppercase tracking-wide text-xs mt-1">{review.location}</p>
                    </div>
                  </div>
                  <p className="text-lg italic text-brand-blue font-serif">"{review.subtitle}"</p>
                </div>

                <div className="space-y-4 text-gray-700 leading-relaxed text-base">
                  {review.content.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;