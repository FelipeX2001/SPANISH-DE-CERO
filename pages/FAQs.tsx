import React, { useState } from 'react';
import { FAQS, FAQ_INTRO } from '../constants';

const FAQs: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-brand-light py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-brand-black mb-8 text-center">
          Frequently Asked <span className="text-brand-red">Questions</span>
        </h1>

        {FAQ_INTRO.length > 0 && (
          <div className="mb-12 text-gray-600 text-lg leading-relaxed space-y-4 text-center">
            {FAQ_INTRO.map((text, index) => (
              <p key={index} dangerouslySetInnerHTML={{ __html: text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
            ))}
          </div>
        )}

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md"
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => toggleFaq(index)}
              >
                <span className="text-lg font-semibold text-brand-black pr-8">
                  {faq.question}
                </span>
                <span className={`transform transition-transform duration-300 text-brand-red ${openIndex === index ? 'rotate-180' : ''}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-[32rem] opacity-100 pb-6' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="text-gray-600">
                  {faq.type === 'list' && Array.isArray(faq.answer) ? (
                    <div className="space-y-3">
                       <p className="font-medium text-brand-blue" dangerouslySetInnerHTML={{ __html: faq.answer[0].replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}></p>
                       <ul className="list-disc pl-5 space-y-2">
                         {faq.answer.slice(1).map((item, i) => (
                           <li key={i}>{item}</li>
                         ))}
                       </ul>
                    </div>
                  ) : (
                    <p>{faq.answer}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQs;