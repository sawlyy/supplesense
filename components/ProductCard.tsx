
import React from 'react';
import { Supplement } from '../types';
import { Icons } from './Icons';

interface ProductCardProps {
  product: Supplement;
  index: number;
  onSelect: (product: Supplement) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index, onSelect }) => {
  
  const getIcon = () => {
    const cat = product.category.toLowerCase();
    if (cat.includes('sonno') || cat.includes('sleep') || cat.includes('notte')) return <Icons.Moon className="w-6 h-6 text-indigo-300" />;
    if (cat.includes('energia') || cat.includes('energy') || cat.includes('presta')) return <Icons.Zap className="w-6 h-6 text-amber-200" />;
    if (cat.includes('cog') || cat.includes('focus') || cat.includes('mentale') || cat.includes('brain')) return <Icons.Activity className="w-6 h-6 text-emerald-300" />;
    return <Icons.Leaf className="w-6 h-6 text-teal-300" />;
  };

  return (
    <div 
      onClick={() => onSelect(product)}
      className="group relative w-full bg-gradient-to-b from-white/[0.08] to-transparent border border-white/[0.08] rounded-3xl p-1 cursor-pointer overflow-hidden transition-all duration-500 hover:border-aura-accent/30 hover:shadow-[0_0_50px_-10px_rgba(45,212,191,0.15)] hover:-translate-y-1 animate-fade-in-up"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
      
      <div className="bg-[#0A0A0B] rounded-[22px] p-6 h-full relative z-10">
        <div className="flex items-start gap-6">
          {/* Icon Box */}
          <div className="w-16 h-16 rounded-2xl bg-white/[0.03] flex items-center justify-center border border-white/[0.05] group-hover:bg-aura-accent/[0.05] group-hover:border-aura-accent/20 transition-all duration-300 shrink-0">
            {getIcon()}
          </div>

          {/* Header Info */}
          <div className="flex-grow min-w-0">
            <div className="flex justify-between items-start">
               <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-bold tracking-[0.2em] text-aura-dim uppercase border border-white/10 px-2 py-0.5 rounded-full">{product.category}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-aura-accent transition-colors tracking-tight truncate">{product.name}</h3>
               </div>
               <div className="flex items-center gap-1.5 bg-white/[0.03] px-3 py-1.5 rounded-full border border-white/[0.05]">
                  <Icons.Star className="w-3.5 h-3.5 text-white fill-white" />
                  <span className="text-xs font-semibold text-gray-200">{product.rating}</span>
               </div>
            </div>
            
            <p className="text-sm text-gray-400 mt-3 leading-relaxed line-clamp-2 font-light">
              {product.description}
            </p>
          </div>
        </div>
        
        {/* Footer Hint */}
        <div className="mt-6 pt-5 border-t border-white/[0.05] flex items-center justify-between">
           <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-full bg-aura-accent/10">
                <Icons.Sparkles className="w-3 h-3 text-aura-accent" />
              </div>
              <span className="text-xs text-aura-dim italic truncate max-w-[220px] group-hover:text-gray-300 transition-colors">
                "{product.matchReason}"
              </span>
           </div>
           
           <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-widest opacity-60 group-hover:opacity-100 group-hover:text-aura-accent transition-all">
             <span>Apri Scheda</span>
             <Icons.ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
           </div>
        </div>
      </div>
    </div>
  );
};