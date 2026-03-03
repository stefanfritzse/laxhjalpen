import React, { useRef } from 'react';
import { Camera, Image as ImageIcon } from 'lucide-react';

interface Props {
  onUpload: (file: File) => void;
}

export function UploadScreen({ onUpload }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center max-w-md mx-auto mt-12">
      <div className="w-24 h-24 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <Camera className="w-10 h-10" />
      </div>
      <h2 className="text-2xl font-bold mb-3 text-slate-800">Dags att träna!</h2>
      <p className="text-slate-500 mb-8 leading-relaxed">
        Ta en bild på din begreppsläxa eller ladda upp en befintlig bild för att starta förhöret.
      </p>
      
      <input 
        type="file" 
        accept="image/*" 
        capture="environment"
        className="hidden" 
        ref={fileInputRef}
        onChange={handleFileChange}
      />
      
      <div className="flex flex-col gap-3">
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-4 rounded-xl font-semibold transition-colors w-full text-lg shadow-sm"
        >
          <Camera className="w-5 h-5" />
          Ta bild / Välj bild
        </button>
      </div>
    </div>
  );
}
