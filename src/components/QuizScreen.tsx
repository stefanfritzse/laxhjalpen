import React, { useState, useMemo } from 'react';
import { ConceptPair, Answer } from '../types';

interface Props {
  pairs: ConceptPair[];
  onComplete: (answers: Answer[]) => void;
}

// Fisher-Yates shuffle
function shuffle<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export function QuizScreen({ pairs, onComplete }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedDef, setSelectedDef] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);

  // Randomize concepts order once
  const shuffledConcepts = useMemo(() => shuffle(pairs), [pairs]);
  
  // Randomize definitions order once
  const shuffledDefinitions = useMemo(() => shuffle(pairs.map(p => p.definition)), [pairs]);

  const currentConcept = shuffledConcepts[currentIndex];

  const handleSelect = () => {
    if (!selectedDef) return;

    const isCorrect = selectedDef === currentConcept.definition;
    const newAnswer: Answer = {
      concept: currentConcept.concept,
      correctDefinition: currentConcept.definition,
      selectedDefinition: selectedDef,
      isCorrect
    };

    const newAnswers = [...answers, newAnswer];
    
    if (currentIndex < shuffledConcepts.length - 1) {
      setAnswers(newAnswers);
      setCurrentIndex(currentIndex + 1);
      setSelectedDef(null);
    } else {
      onComplete(newAnswers);
    }
  };

  return (
    <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-sm border border-slate-100 max-w-2xl mx-auto mt-8">
      <div className="mb-8 flex justify-between items-center text-sm font-medium text-slate-500">
        <span>Fråga {currentIndex + 1} av {shuffledConcepts.length}</span>
        <div className="w-32 h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-500 transition-all duration-500 ease-out"
            style={{ width: `${((currentIndex) / shuffledConcepts.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="text-center mb-10">
        <h2 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-3">Begrepp</h2>
        <p className="text-3xl sm:text-5xl font-extrabold text-slate-800 tracking-tight">{currentConcept.concept}</p>
      </div>

      <div className="space-y-3 mb-10">
        {shuffledDefinitions.map((def, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedDef(def)}
            className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 ${
              selectedDef === def 
                ? 'border-indigo-600 bg-indigo-50 text-indigo-900 shadow-sm' 
                : 'border-slate-100 hover:border-indigo-300 hover:bg-slate-50 text-slate-700'
            }`}
          >
            <span className="text-lg leading-relaxed">{def}</span>
          </button>
        ))}
      </div>

      <button
        onClick={handleSelect}
        disabled={!selectedDef}
        className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-bold py-5 rounded-2xl transition-all text-lg shadow-sm active:scale-[0.98]"
      >
        Välj
      </button>
    </div>
  );
}
