import React from 'react';
import { Answer } from '../types';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';

interface Props {
  answers: Answer[];
  onRestart: () => void;
}

export function ResultsScreen({ answers, onRestart }: Props) {
  const correctCount = answers.filter(a => a.isCorrect).length;
  const totalCount = answers.length;
  const percentage = Math.round((correctCount / totalCount) * 100);

  return (
    <div className="space-y-8 max-w-2xl mx-auto mt-8">
      <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 text-center">
        <div className="inline-flex items-center justify-center w-28 h-28 rounded-full bg-indigo-50 mb-6 border-4 border-indigo-100">
          <span className="text-5xl font-extrabold text-indigo-600">{correctCount}/{totalCount}</span>
        </div>
        <h2 className="text-3xl font-bold mb-3 text-slate-800 tracking-tight">
          {percentage === 100 ? 'Perfekt!' : percentage >= 70 ? 'Bra jobbat!' : 'Kämpa på!'}
        </h2>
        <p className="text-slate-500 text-lg">Du hade {correctCount} rätt av {totalCount} möjliga.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <h3 className="font-bold text-lg text-slate-800">Sammanfattning</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {answers.map((answer, idx) => (
            <div key={idx} className="p-6 sm:p-8">
              <div className="flex items-start gap-5">
                <div className="mt-1">
                  {answer.isCorrect ? (
                    <CheckCircle2 className="w-7 h-7 text-emerald-500" />
                  ) : (
                    <XCircle className="w-7 h-7 text-rose-500" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-xl mb-4 text-slate-800">{answer.concept}</p>
                  
                  {!answer.isCorrect && (
                    <div className="mb-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-rose-600 mb-2">Ditt svar:</p>
                      <p className="text-slate-700 bg-rose-50 p-4 rounded-xl border border-rose-100 leading-relaxed">
                        {answer.selectedDefinition}
                      </p>
                    </div>
                  )}
                  
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-2">
                      {answer.isCorrect ? 'Rätt svar:' : 'Korrekt förklaring:'}
                    </p>
                    <p className="text-slate-700 bg-emerald-50 p-4 rounded-xl border border-emerald-100 leading-relaxed">
                      {answer.correctDefinition}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={onRestart}
        className="w-full flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-5 rounded-2xl transition-all text-lg shadow-sm active:scale-[0.98]"
      >
        <RotateCcw className="w-6 h-6" />
        Träna igen
      </button>
    </div>
  );
}
