import React, { useEffect, useRef } from 'react';

const LanguageWidget: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    // Create the script element
    const script = document.createElement('script');
    script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.body.appendChild(script);

    // Define the global callback function
    (window as any).googleTranslateElementInit = () => {
      if ((window as any).google && (window as any).google.translate) {
        try {
          new (window as any).google.translate.TranslateElement(
            {
              pageLanguage: 'en',
              includedLanguages: 'en,es,fr,it,de',
              layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE,
              autoDisplay: false,
            },
            'google_translate_element'
          );
        } catch (error) {
          console.error("Error initializing Google Translate:", error);
        }
      }
    };
  }, []);

  // Use a stable container component that doesn't re-render its children
  // to avoid React conflicts with Google's DOM manipulation.
  return (
    <div className="fixed bottom-6 left-6 z-[9999]">
      <div className="relative bg-white border border-gray-200 shadow-xl rounded-full px-5 py-3 flex items-center gap-3 transition-transform hover:scale-105">
        
        {/* Blue Globe Icon - Matching the reference style */}
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="20" 
          height="20" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="#005AB7" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="flex-shrink-0"
        >
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>

        {/* Separator */}
        <div className="h-5 w-px bg-gray-300"></div>

        {/* Google Translate Container */}
        {/* We use a React.memo or simple div here. The id is crucial. */}
        <div 
           id="google_translate_element" 
           ref={containerRef}
           className="min-w-[120px]"
        ></div>
        
      </div>
    </div>
  );
};

// Memoize to prevent re-renders which cause the "Node.removeChild" crash
export default React.memo(LanguageWidget);