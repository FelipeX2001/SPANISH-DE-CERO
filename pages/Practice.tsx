import React, { useState, useEffect, useRef } from 'react';

// Vocabulary Database with Levels
type VocabPair = { id: string; target: string; english: string };
type LevelData = Record<number, VocabPair[]>;

const VOCABULARY: Record<string, LevelData> = {
  Spanish: {
    1: [
      { id: 's1-1', target: 'Hola', english: 'Hello' },
      { id: 's1-2', target: 'Gato', english: 'Cat' },
      { id: 's1-3', target: 'Playa', english: 'Beach' },
      { id: 's1-4', target: 'Libro', english: 'Book' },
      { id: 's1-5', target: 'Comida', english: 'Food' },
      { id: 's1-6', target: 'Amigo', english: 'Friend' },
    ],
    2: [
      { id: 's2-1', target: 'Rojo', english: 'Red' },
      { id: 's2-2', target: 'Azul', english: 'Blue' },
      { id: 's2-3', target: 'Uno', english: 'One' },
      { id: 's2-4', target: 'Dos', english: 'Two' },
      { id: 's2-5', target: 'Madre', english: 'Mother' },
      { id: 's2-6', target: 'Padre', english: 'Father' },
    ],
    3: [
      { id: 's3-1', target: 'Comer', english: 'To Eat' },
      { id: 's3-2', target: 'Beber', english: 'To Drink' },
      { id: 's3-3', target: 'Casa', english: 'House' },
      { id: 's3-4', target: 'Escuela', english: 'School' },
      { id: 's3-5', target: 'Feliz', english: 'Happy' },
      { id: 's3-6', target: 'Triste', english: 'Sad' },
    ]
  },
  French: {
    1: [
      { id: 'f1-1', target: 'Bonjour', english: 'Hello' },
      { id: 'f1-2', target: 'Chat', english: 'Cat' },
      { id: 'f1-3', target: 'Plage', english: 'Beach' },
      { id: 'f1-4', target: 'Livre', english: 'Book' },
      { id: 'f1-5', target: 'Nourriture', english: 'Food' },
      { id: 'f1-6', target: 'Ami', english: 'Friend' },
    ],
    2: [
      { id: 'f2-1', target: 'Rouge', english: 'Red' },
      { id: 'f2-2', target: 'Bleu', english: 'Blue' },
      { id: 'f2-3', target: 'Un', english: 'One' },
      { id: 'f2-4', target: 'Deux', english: 'Two' },
      { id: 'f2-5', target: 'Mère', english: 'Mother' },
      { id: 'f2-6', target: 'Père', english: 'Father' },
    ],
    3: [
      { id: 'f3-1', target: 'Manger', english: 'To Eat' },
      { id: 'f3-2', target: 'Boire', english: 'To Drink' },
      { id: 'f3-3', target: 'Maison', english: 'House' },
      { id: 'f3-4', target: 'École', english: 'School' },
      { id: 'f3-5', target: 'Heureux', english: 'Happy' },
      { id: 'f3-6', target: 'Triste', english: 'Sad' },
    ]
  },
  Italian: {
    1: [
      { id: 'i1-1', target: 'Ciao', english: 'Hello' },
      { id: 'i1-2', target: 'Gatto', english: 'Cat' },
      { id: 'i1-3', target: 'Spiaggia', english: 'Beach' },
      { id: 'i1-4', target: 'Libro', english: 'Book' },
      { id: 'i1-5', target: 'Cibo', english: 'Food' },
      { id: 'i1-6', target: 'Amico', english: 'Friend' },
    ],
    2: [
      { id: 'i2-1', target: 'Rosso', english: 'Red' },
      { id: 'i2-2', target: 'Blu', english: 'Blue' },
      { id: 'i2-3', target: 'Uno', english: 'One' },
      { id: 'i2-4', target: 'Due', english: 'Two' },
      { id: 'i2-5', target: 'Madre', english: 'Mother' },
      { id: 'i2-6', target: 'Padre', english: 'Father' },
    ],
    3: [
      { id: 'i3-1', target: 'Mangiare', english: 'To Eat' },
      { id: 'i3-2', target: 'Bere', english: 'To Drink' },
      { id: 'i3-3', target: 'Casa', english: 'House' },
      { id: 'i3-4', target: 'Scuola', english: 'School' },
      { id: 'i3-5', target: 'Felice', english: 'Happy' },
      { id: 'i3-6', target: 'Triste', english: 'Sad' },
    ]
  },
  English: {
    1: [
      { id: 'e1-1', target: 'Hello', english: 'Hola' },
      { id: 'e1-2', target: 'Cat', english: 'Gato' },
      { id: 'e1-3', target: 'Beach', english: 'Playa' },
      { id: 'e1-4', target: 'Book', english: 'Libro' },
      { id: 'e1-5', target: 'Food', english: 'Comida' },
      { id: 'e1-6', target: 'Friend', english: 'Amigo' },
    ],
    2: [
      { id: 'e2-1', target: 'Red', english: 'Rojo' },
      { id: 'e2-2', target: 'Blue', english: 'Azul' },
      { id: 'e2-3', target: 'One', english: 'Uno' },
      { id: 'e2-4', target: 'Two', english: 'Dos' },
      { id: 'e2-5', target: 'Mother', english: 'Madre' },
      { id: 'e2-6', target: 'Father', english: 'Padre' },
    ],
    3: [
      { id: 'e3-1', target: 'To Eat', english: 'Comer' },
      { id: 'e3-2', target: 'To Drink', english: 'Beber' },
      { id: 'e3-3', target: 'House', english: 'Casa' },
      { id: 'e3-4', target: 'School', english: 'Escuela' },
      { id: 'e3-5', target: 'Happy', english: 'Feliz' },
      { id: 'e3-6', target: 'Sad', english: 'Triste' },
    ]
  }
};

const FLAG_URLS: Record<string, string> = {
  English: "https://storage.googleapis.com/ai-studio-bucket-212404626118-us-west1/WEBS/spanish-de-cero/english_flag.svg",
  French: "https://storage.googleapis.com/ai-studio-bucket-212404626118-us-west1/WEBS/spanish-de-cero/french_flag.svg",
  Spanish: "https://storage.googleapis.com/ai-studio-bucket-212404626118-us-west1/WEBS/spanish-de-cero/spain_flag.svg",
  Italian: "https://storage.googleapis.com/ai-studio-bucket-212404626118-us-west1/WEBS/spanish-de-cero/italy_flag.svg"
};

type Item = {
  id: string;
  text: string;
  type: 'target' | 'english';
  pairId: string;
  matched: boolean;
};

const Practice: React.FC = () => {
  const [language, setLanguage] = useState<string | null>(null);
  const [level, setLevel] = useState<number | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("Drag matching words together!");
  
  // State for dragging (Mouse & Touch)
  const [draggedItem, setDraggedItem] = useState<Item | null>(null);
  const [touchPos, setTouchPos] = useState<{x: number, y: number} | null>(null);

  // Initialize Game Logic
  const initLevel = (lang: string, lvl: number) => {
    setLanguage(lang);
    setLevel(lvl);
    setScore(0);
    setMessage("Drag the coloured card to the white card!");
    
    const vocabList = VOCABULARY[lang][lvl];
    
    // Create separate lists for shuffling
    const targets = vocabList.map(v => ({ id: `t-${v.id}`, text: v.target, type: 'target' as const, pairId: v.id, matched: false }));
    const englishes = vocabList.map(v => ({ id: `e-${v.id}`, text: v.english, type: 'english' as const, pairId: v.id, matched: false }));
    
    // Shuffle
    const shuffle = (array: any[]) => array.sort(() => Math.random() - 0.5);
    
    setItems([...shuffle(targets), ...shuffle(englishes)]);
  };

  // Next Level Handler
  const handleNextLevel = () => {
    if (language && level) {
        const nextLvl = level + 1;
        if (VOCABULARY[language][nextLvl]) {
            initLevel(language, nextLvl);
        }
    }
  };

  // Centralized Matching Logic
  const checkMatch = (sourceItem: Item, targetItem: Item) => {
    if (sourceItem.id === targetItem.id) return; // Can't drop on self

    // Check match
    if (sourceItem.pairId === targetItem.pairId && sourceItem.type !== targetItem.type) {
      // Correct Match
      const newItems = items.map(i => {
        if (i.id === sourceItem.id || i.id === targetItem.id) {
          return { ...i, matched: true };
        }
        return i;
      });
      setItems(newItems);
      setScore(prev => prev + 10);
      setMessage("¡Excelente! Perfect Match! 🎉");
      
      // Check Win Condition
      if (newItems.every(i => i.matched)) {
        setMessage("Congratulations! You matched them all! 🏆");
      }
    } else {
      // Incorrect
      setMessage("Try again! Those don't match. ❌");
    }
  };

  // --- Mouse Event Handlers ---

  const handleDragStart = (e: React.DragEvent, item: Item) => {
    setDraggedItem(item);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent, targetItem: Item) => {
    e.preventDefault();
    if (!draggedItem) return;
    checkMatch(draggedItem, targetItem);
    setDraggedItem(null);
  };

  // --- Touch Event Handlers (Mobile) ---

  const handleTouchStart = (e: React.TouchEvent, item: Item) => {
    const touch = e.touches[0];
    setDraggedItem(item);
    setTouchPos({ x: touch.clientX, y: touch.clientY });
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!draggedItem) return;
    const touch = e.touches[0];
    setTouchPos({ x: touch.clientX, y: touch.clientY });
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!draggedItem || !touchPos) {
        setDraggedItem(null);
        setTouchPos(null);
        return;
    }

    const touch = e.changedTouches[0];
    const targetEl = document.elementFromPoint(touch.clientX, touch.clientY);
    
    const dropTarget = targetEl?.closest('[data-drop-target="true"]');

    if (dropTarget) {
      const targetId = dropTarget.getAttribute('data-id');
      const targetItem = items.find(i => i.id === targetId);
      if (targetItem) {
        checkMatch(draggedItem, targetItem);
      }
    }

    setDraggedItem(null);
    setTouchPos(null);
  };

  const resetToLanguages = () => {
    setLanguage(null);
    setLevel(null);
    setItems([]);
  };

  const resetToLevels = () => {
    setLevel(null);
    setItems([]);
  };

  return (
    <div className="min-h-screen bg-brand-light py-12 px-4"> 
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-black mb-2">
            Practice <span className="text-brand-red">Zone</span>
          </h1>
          <p className="text-gray-600 text-lg">Gamify your learning journey with Spanish de Cero</p>
        </div>

        {/* View 1: Language Selection */}
        {!language && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
            {Object.keys(VOCABULARY).map(lang => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className="group relative overflow-hidden bg-white rounded-2xl shadow-lg border-2 border-transparent hover:border-brand-yellow transition-all duration-300 p-8 flex flex-col items-center justify-center h-64"
              >
                 <div className="absolute inset-0 bg-brand-red/5 group-hover:bg-brand-yellow/10 transition-colors"></div>
                 <img 
                   src={FLAG_URLS[lang]} 
                   alt={`${lang} Flag`} 
                   className="w-16 h-16 mb-4 group-hover:scale-110 transition-transform duration-300 object-contain drop-shadow-sm" 
                 />
                 <h3 className="text-2xl font-bold text-brand-black">{lang}</h3>
                 <p className="text-sm text-gray-500 mt-2">Select Language</p>
              </button>
            ))}
          </div>
        )}

        {/* View 2: Level Selection */}
        {language && !level && (
            <div className="max-w-4xl mx-auto animate-fade-in">
                <button 
                    onClick={resetToLanguages}
                    className="mb-8 text-gray-500 hover:text-brand-red font-semibold flex items-center gap-2"
                >
                    ← Back to Languages
                </button>
                
                <div className="text-center mb-8">
                    <img src={FLAG_URLS[language]} alt={language} className="w-16 h-16 mx-auto mb-4 object-contain" />
                    <h2 className="text-3xl font-bold text-brand-black">Select Difficulty Level</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {Object.keys(VOCABULARY[language]).map((lvlKey) => {
                        const lvlNum = parseInt(lvlKey);
                        return (
                            <button
                                key={lvlNum}
                                onClick={() => initLevel(language, lvlNum)}
                                className="bg-white hover:bg-brand-yellow/10 border-2 border-gray-100 hover:border-brand-yellow rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col items-center gap-4 group"
                            >
                                <div className="w-12 h-12 rounded-full bg-brand-light text-brand-blue font-bold text-xl flex items-center justify-center group-hover:bg-brand-yellow group-hover:text-brand-black transition-colors">
                                    {lvlNum}
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">Level {lvlNum}</h3>
                                <p className="text-sm text-gray-500">
                                    {lvlNum === 1 && "Basics & Greetings"}
                                    {lvlNum === 2 && "Colors & Numbers"}
                                    {lvlNum === 3 && "Verbs & Places"}
                                </p>
                            </button>
                        )
                    })}
                </div>
            </div>
        )}

        {/* View 3: Game Area */}
        {language && level && (
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-10 relative overflow-hidden animate-fade-in">
             
             {/* Score & Controls */}
             <div className="flex flex-col md:flex-row justify-between items-center mb-8 bg-gray-50 p-4 rounded-xl">
               <button 
                 onClick={resetToLevels}
                 className="text-gray-500 hover:text-brand-red font-semibold flex items-center gap-2 mb-4 md:mb-0"
               >
                 ← Change Level
               </button>
               
               <div className="text-center">
                 <h2 className="text-2xl font-bold text-brand-blue flex items-center justify-center gap-3">
                     <img src={FLAG_URLS[language]} alt={language} className="w-8 h-8 object-contain" /> 
                     {language} <span className="text-brand-red text-lg ml-1">Lvl {level}</span>
                 </h2>
                 <p className={`font-medium ${message.includes('❌') ? 'text-red-500' : 'text-green-600'} transition-colors duration-300`}>
                   {message}
                 </p>
               </div>

               <div className="bg-brand-black text-white px-6 py-2 rounded-full font-mono text-xl">
                 Score: {score}
               </div>
             </div>

             {/* Game Grid */}
             <div className="grid grid-cols-2 gap-8 md:gap-16">
               
               {/* Column 1 (Target Language) - Draggables */}
               <div className="space-y-4">
                 <h3 className="text-center text-gray-400 uppercase text-sm font-bold tracking-wider mb-2">Drag These</h3>
                 {items.filter(i => i.type === 'target').map((item) => (
                   !item.matched ? (
                     <div
                       key={item.id}
                       draggable
                       onDragStart={(e) => handleDragStart(e, item)}
                       onTouchStart={(e) => handleTouchStart(e, item)}
                       onTouchMove={handleTouchMove}
                       onTouchEnd={handleTouchEnd}
                       className="bg-brand-red text-white p-6 rounded-xl shadow-md cursor-grab active:cursor-grabbing hover:bg-red-600 hover:-translate-y-1 transition-all duration-200 text-center font-bold text-lg select-none flex items-center justify-center gap-2 touch-none"
                       style={{ touchAction: 'none' }} // Crucial for mobile drag
                     >
                       <span>{item.text}</span>
                       <img 
                         src={FLAG_URLS[language]} 
                         alt={language} 
                         className="w-5 h-5 opacity-75 filter grayscale-[0.3] object-contain" 
                       />
                     </div>
                   ) : (
                     <div key={item.id} className="bg-gray-100 border-2 border-dashed border-gray-300 p-6 rounded-xl text-center text-gray-300 select-none">
                       Matched
                     </div>
                   )
                 ))}
               </div>

               {/* Column 2 (English/Base) - Drop Targets */}
               <div className="space-y-4">
                 <h3 className="text-center text-gray-400 uppercase text-sm font-bold tracking-wider mb-2">Drop Here</h3>
                 {items.filter(i => i.type === 'english').map((item) => (
                   !item.matched ? (
                     <div
                       key={item.id}
                       data-drop-target="true"
                       data-id={item.id}
                       onDragOver={handleDragOver}
                       onDrop={(e) => handleDrop(e, item)}
                       className="bg-white border-2 border-brand-blue text-brand-black p-6 rounded-xl shadow-sm hover:bg-blue-50 transition-colors duration-200 text-center font-bold text-lg cursor-default select-none flex items-center justify-center min-h-[80px]"
                     >
                       {item.text}
                     </div>
                   ) : (
                     <div key={item.id} className="bg-green-100 border-2 border-green-400 text-green-700 p-6 rounded-xl text-center font-bold select-none flex items-center justify-center min-h-[80px]">
                       {item.text} ✓
                     </div>
                   )
                 ))}
               </div>

             </div>

             {/* Mobile Drag Ghost Element */}
             {draggedItem && touchPos && (
                 <div 
                    style={{ 
                        position: 'fixed', 
                        left: touchPos.x, 
                        top: touchPos.y, 
                        transform: 'translate(-50%, -150%)', // Move slightly up so finger doesn't hide it
                        pointerEvents: 'none', 
                        zIndex: 9999,
                        width: '160px'
                    }}
                    className="bg-brand-red text-white p-4 rounded-xl shadow-2xl opacity-90 text-center font-bold flex flex-col items-center gap-2 border-2 border-white/50"
                 >
                    <span>{draggedItem.text}</span>
                    <img 
                         src={FLAG_URLS[language]} 
                         alt={language} 
                         className="w-4 h-4 opacity-75 object-contain" 
                    />
                 </div>
             )}

             {/* Win Modal / Next Level */}
             {items.length > 0 && items.every(i => i.matched) && (
               <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm z-50">
                 <div className="text-center animate-bounce bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
                   <div className="text-6xl mb-4">🏆</div>
                   <h2 className="text-4xl font-extrabold text-brand-black mb-4">You Won!</h2>
                   <p className="text-xl text-gray-600 mb-8">Score: {score}</p>
                   
                   <div className="flex flex-col md:flex-row gap-4 justify-center">
                       <button 
                         onClick={() => initLevel(language, level)}
                         className="bg-gray-200 text-brand-black font-bold py-3 px-8 rounded-full shadow hover:bg-gray-300 transition-colors"
                       >
                         Replay Level
                       </button>
                       
                       {VOCABULARY[language][level + 1] ? (
                           <button 
                             onClick={handleNextLevel}
                             className="bg-brand-yellow text-brand-black font-bold py-3 px-8 rounded-full shadow-lg hover:bg-yellow-400 transition-colors flex items-center gap-2"
                           >
                             Next Level →
                           </button>
                       ) : (
                           <button 
                             onClick={resetToLevels}
                             className="bg-brand-red text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-red-700 transition-colors"
                           >
                             Finish Game
                           </button>
                       )}
                   </div>
                 </div>
               </div>
             )}

          </div>
        )}
      </div>
    </div>
  );
};

export default Practice;