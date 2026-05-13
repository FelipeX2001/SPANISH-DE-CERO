import React from 'react';

interface Book {
  id: string;
  title: string;
  description: string;
  coverUrl: string;
  pdfUrl: string;
  pages: number;
}

const BOOKS: Book[] = [
  {
    id: 'italian-15-min',
    title: '15-Minute Italian',
    description: "Learn Italian in just 15 minutes a day with this revolutionary language learning system, now with a free app. Practicing your language skills is quick, easy, and fun with 15-Minute Italian. There's no homework. Instead, use the visual guide and the free app to test yourself as you learn. Perfect your pronunciation by listening to native speakers, and learn from real-life examples that cover every holiday and business situation. Each full-color course book has themed chapters and common everyday scenarios, a menu guide, and translation dictionaries. Whether you're just starting to learn Italian or you want to brush up, there's no easier way to learn.",
    coverUrl: 'https://storage.googleapis.com/ai-studio-bucket-212404626118-us-west1/WEBS/spanish-de-cero/italian_15_minutes.webp',
    pdfUrl: 'https://storage.googleapis.com/ai-studio-bucket-212404626118-us-west1/WEBS/spanish-de-cero/15-Minute%20Italian%20by%20DK.pdf',
    pages: 163
  }
];

const Ebooks: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-light py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-black mb-4">
            Digital <span className="text-brand-red">Library</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Expand your knowledge with our curated collection of language learning resources and e-books.
          </p>
        </div>

        {/* Books List */}
        <div className="space-y-12">
          {BOOKS.map((book) => (
            <div 
              key={book.id} 
              className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col md:flex-row transition-all duration-300 hover:shadow-2xl"
            >
              {/* Cover Image */}
              <div className="md:w-1/3 lg:w-1/4 bg-gray-50 flex items-center justify-center p-8 relative overflow-hidden group">
                 <div className="absolute inset-0 bg-brand-yellow/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                 <img 
                   src={book.coverUrl} 
                   alt={book.title} 
                   className="w-full max-w-[200px] shadow-[0_20px_50px_rgba(0,0,0,0.3)] transform transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2"
                 />
              </div>

              {/* Content */}
              <div className="md:w-2/3 lg:w-3/4 p-8 md:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="bg-brand-blue/10 text-brand-blue px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                       E-Book
                    </span>
                    <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                       </svg>
                       {book.pages} Pages
                    </span>
                  </div>
                  
                  <h2 className="text-3xl font-bold text-brand-black mb-4">{book.title}</h2>
                  <p className="text-gray-600 leading-relaxed text-lg mb-8">
                    {book.description}
                  </p>
                </div>

                <div>
                   <a 
                     href={book.pdfUrl}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-red-500/30 transition-all duration-300 transform hover:-translate-y-1"
                   >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download PDF
                   </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Ebooks;