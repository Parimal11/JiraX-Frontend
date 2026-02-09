
import React, { useState } from 'react';
import { Camera, Upload, Loader2, Sparkles, X, ChevronRight, AlertTriangle } from 'lucide-react';
import { analyzeVisualBug } from '../services/geminiService';

const VisualPage = () => {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setAnalyzing(true);
    try {
      const analysis = await analyzeVisualBug(image);
      setResult(analysis);
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white">Visual Bug Analyzer</h1>
          <p className="text-zinc-500 mt-2 text-lg">Upload a UI screenshot and let Gemini Vision detect inconsistencies and bugs.</p>
        </div>
        <div className="flex gap-2">
           <div className="flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
              <Camera size={12} /> Live Capture
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className={`relative border-2 border-dashed rounded-3xl transition-all h-[400px] overflow-hidden flex flex-col items-center justify-center p-4 bg-zinc-900/30 ${
            image ? 'border-zinc-800' : 'border-zinc-800 hover:border-blue-500/50 group cursor-pointer'
          }`}>
            {!image ? (
              <>
                <input
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer z-10"
                  onChange={handleFileChange}
                  accept="image/*"
                />
                <div className="w-16 h-16 bg-zinc-800 rounded-2xl flex items-center justify-center text-zinc-500 group-hover:bg-blue-600/10 group-hover:text-blue-400 transition-all mb-4">
                  <Upload size={32} />
                </div>
                <p className="text-zinc-400 font-medium">Click or drag image to upload</p>
                <p className="text-zinc-600 text-xs mt-2">PNG, JPG, or WEBP up to 10MB</p>
              </>
            ) : (
              <div className="relative w-full h-full">
                <img src={image} className="w-full h-full object-contain" alt="Upload" />
                <button 
                  onClick={() => setImage(null)}
                  className="absolute top-4 right-4 p-2 bg-black/60 backdrop-blur-md rounded-full text-white hover:bg-red-500 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            )}
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!image || analyzing}
            className="relative z-50w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-2xl font-black text-lg shadow-xl shadow-blue-900/20 transition-all flex items-center justify-center gap-3"
          >
            {analyzing ? <Loader2 size={24} className="animate-spin" /> : <Sparkles size={24} />}
            <span>{analyzing ? 'Analyzing Pixels...' : 'Run Vision Diagnosis'}</span>
          </button>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex-1 bg-zinc-900/30 border border-zinc-800 rounded-3xl p-8 backdrop-blur-sm">
             <div className="flex items-center gap-3 text-zinc-400 text-sm font-bold uppercase tracking-widest mb-6">
                <ChevronRight size={16} />
                Diagnosis Report
             </div>
             
             {analyzing ? (
               <div className="space-y-4 animate-pulse">
                  <div className="h-4 bg-zinc-800 rounded w-3/4"></div>
                  <div className="h-4 bg-zinc-800 rounded w-full"></div>
                  <div className="h-4 bg-zinc-800 rounded w-5/6"></div>
                  <div className="h-32 bg-zinc-800/50 rounded-2xl w-full mt-8"></div>
               </div>
             ) : result ? (
               <div className="space-y-6">
                  <div className="flex items-start gap-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-2xl">
                     <div className="p-2 bg-blue-600 rounded-lg text-white">
                        <AlertTriangle size={20} />
                     </div>
                     <div>
                        <h4 className="text-blue-400 font-bold">Issue Detected</h4>
                        <p className="text-zinc-400 text-sm mt-1">Based on visual analysis of your UI components.</p>
                     </div>
                  </div>
                  <div className="prose prose-invert prose-sm max-w-none">
                     <p className="text-zinc-300 leading-relaxed whitespace-pre-wrap">{result}</p>
                  </div>
               </div>
             ) : (
               <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center mb-4">
                     <Info size={24} />
                  </div>
                  <p className="text-zinc-500 text-sm">Upload a screenshot and start the diagnosis to see the report here.</p>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Info = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
);

export default VisualPage;
