
import React, { useEffect, useState } from 'react';
import { Supplement } from '../types';
import { Icons } from './Icons';

interface ProductModalProps {
  product: Supplement;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  const getIcon = () => {
      const cat = product.category.toLowerCase();
      if (cat.includes('sonno')) return <Icons.Moon className="w-8 h-8 text-indigo-300" />;
      if (cat.includes('energia')) return <Icons.Zap className="w-8 h-8 text-amber-200" />;
      if (cat.includes('focus')) return <Icons.Activity className="w-8 h-8 text-emerald-300" />;
      return <Icons.Leaf className="w-8 h-8 text-teal-300" />;
  };

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center px-4 transition-all duration-500 ${isVisible ? 'bg-black/60 backdrop-blur-md' : 'bg-black/0 pointer-events-none'}`} onClick={handleClose}>
      <div 
        className={`relative w-full max-w-3xl bg-[#09090b] border border-white/10 rounded-[32px] shadow-2xl overflow-hidden transition-all duration-500 cubic-bezier(0.32, 0.72, 0, 1) transform ${isVisible ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-10'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative background gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-aura-accent/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/2" />
        
        {/* Close Button */}
        <button 
          onClick={handleClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all z-20 border border-white/5 group"
        >
          <Icons.X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
        </button>

        <div className="flex flex-col md:flex-row h-full max-h-[85vh]">
          
          {/* Left: Product Identity */}
          <div className="w-full md:w-5/12 p-8 md:p-10 border-b md:border-b-0 md:border-r border-white/5 bg-gradient-to-b from-white/[0.02] to-transparent relative overflow-hidden flex flex-col justify-between">
            <div>
               <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-white/5 to-black border border-white/10 flex items-center justify-center shadow-lg mb-8">
                 {getIcon()}
               </div>
               <span className="inline-block text-[10px] font-bold tracking-[0.2em] text-aura-accent uppercase mb-4 opacity-80">
                 {product.category}
               </span>
               <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">{product.name}</h2>
               <div className="flex gap-1 mb-6">
                 {[1,2,3,4,5].map((s) => (
                   <div key={s} className={`h-1 flex-1 rounded-full ${s <= Math.floor(product.rating) ? 'bg-white' : 'bg-white/10'}`}></div>
                 ))}
               </div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-white/[0.03] p-4 rounded-xl border border-white/5 backdrop-blur-sm">
                 <div className="flex items-center gap-2 mb-1 text-xs text-gray-500 font-bold uppercase tracking-wider">
                   <Icons.CheckCircle className="w-3 h-3 text-aura-accent" />
                   Match IA
                 </div>
                 <p className="text-xs text-gray-300 italic leading-relaxed">"{product.matchReason}"</p>
              </div>
            </div>
          </div>

          {/* Right: Technical Details - Scrollable */}
          <div className="w-full md:w-7/12 p-8 md:p-10 overflow-y-auto custom-scrollbar">
             
             {/* Description */}
             <div className="mb-10">
               <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                 Panoramica
               </h3>
               <p className="text-gray-400 leading-relaxed font-light text-sm md:text-base">
                 {product.description}
               </p>
             </div>

             {/* The Protocol Box */}
             <div className="bg-[#121214] border border-white/10 rounded-2xl p-6 mb-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-aura-accent"></div>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center gap-2 mb-2 text-aura-dim">
                       <Icons.Beaker className="w-4 h-4" />
                       <span className="text-[10px] uppercase tracking-widest font-bold">Dosaggio</span>
                    </div>
                    <p className="text-lg font-medium text-white">{product.dosage}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2 text-aura-dim">
                       <Icons.Clock className="w-4 h-4" />
                       <span className="text-[10px] uppercase tracking-widest font-bold">Timing</span>
                    </div>
                    <p className="text-lg font-medium text-white leading-tight">{product.usageTiming}</p>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-white/5">
                   <p className="text-xs text-gray-500 font-medium flex items-center gap-2">
                     <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                     Frequenza: <span className="text-gray-300">{product.frequency}</span>
                   </p>
                </div>
             </div>

             {/* Scientific Fact */}
             {product.scientificFact && (
               <div className="mb-10">
                 <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                   <Icons.Dna className="w-4 h-4 text-indigo-400" />
                   Meccanismo Scientifico
                 </h3>
                 <p className="text-sm text-gray-400 pl-4 border-l border-white/10 italic">
                   {product.scientificFact}
                 </p>
               </div>
             )}

             {/* Benefits Tags */}
             <div>
               <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">
                 Benefici Clinici
               </h3>
               <div className="flex flex-wrap gap-2">
                 {product.benefits.map((benefit, i) => (
                   <span key={i} className="px-4 py-2 rounded-lg bg-white/[0.03] border border-white/5 text-xs text-gray-300 hover:border-aura-accent/30 hover:text-white transition-colors cursor-default">
                     {benefit}
                   </span>
                 ))}
               </div>
             </div>

          </div>
        </div>
      </div>
    </div>
  );
};