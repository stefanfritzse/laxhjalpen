import React, { useState } from 'react';
import { UploadScreen } from './components/UploadScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { ConceptPair, Answer } from './types';
import { extractHomework } from './services/gemini';
import { Loader2 } from 'lucide-react';

type Step = 'upload' | 'loading' | 'quiz' | 'results';

export default function App() {
  const [step, setStep] = useState<Step>('upload');
  const [pairs, setPairs] = useState<ConceptPair[]>([]);
  const [answers, setAnswers] = useState<Answer[]>([]);

  const handleImageUpload = async (file: File) => {
    setStep('loading');
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64data = reader.result as string;
        const extractedPairs = await extractHomework(base64data, file.type);
        if (extractedPairs && extractedPairs.length > 0) {
          setPairs(extractedPairs);
          setStep('quiz');
        } else {
          alert("Kunde inte hitta några begrepp i bilden. Försök igen med en tydligare bild.");
          setStep('upload');
        }
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error(error);
      alert("Ett fel uppstod vid tolkning av bilden.");
      setStep('upload');
    }
  };

  const handleQuizComplete = (quizAnswers: Answer[]) => {
    setAnswers(quizAnswers);
    setStep('results');
  };

  const handleRestart = () => {
    setPairs([]);
    setAnswers([]);
    setStep('upload');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100">
      <header className="bg-white shadow-sm border-b border-slate-100 py-5 px-6 sticky top-0 z-10">
        <h1 className="text-2xl font-extrabold text-indigo-600 text-center tracking-tight">LäxHjälpen</h1>
      </header>
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {step === 'upload' && <UploadScreen onUpload={handleImageUpload} />}
        
        {step === 'loading' && (
          <div className="flex flex-col items-center justify-center py-32">
            <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
              <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Läser in din läxa...</h2>
            <p className="text-slate-500">Detta tar bara några sekunder</p>
          </div>
        )}
        
        {step === 'quiz' && (
          <QuizScreen pairs={pairs} onComplete={handleQuizComplete} />
        )}
        
        {step === 'results' && (
          <ResultsScreen answers={answers} onRestart={handleRestart} />
        )}
      </main>
    </div>
  );
}
