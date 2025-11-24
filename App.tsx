
import React, { useState, useEffect } from 'react';
import { BlurBlob } from './components/BlurBlob';
import { SearchBar } from './components/SearchBar';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { Icons } from './components/Icons';
import { Toast } from './components/Toast';
import { Supplement } from './types';

function App() {
  const [results, setResults] = useState<Supplement[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Supplement | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector('input')?.focus();
      }
      if (e.key === 'Escape' && selectedProduct) {
        setSelectedProduct(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProduct]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      showToast("Sezione in arrivo a breve");
    }
  };

  const handleSearchResults = (data: Supplement[]) => {
    setResults(data);
    setIsSearching(false);
    setHasSearched(true);
  };

  const handleSearchStart = () => {
    setIsSearching(true);
    setResults([]);
    setSelectedProduct(null);
  };

  const handleClear = () => {
    setHasSearched(false);
    setResults([]);
    setIsSearching(false);
    setSelectedProduct(null);
  };

  return (
    <div className="relative min-h-screen w-full selection:bg-aura-accent/30 selection:text-white">
      <BlurBlob />
      
      {/* Toast Notification */}
      {toastMsg && <Toast message={toastMsg} onClose={() => setToastMsg(null)} />}

      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300 bg-aura-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center relative overflow-hidden">
               <div className="absolute inset-0 bg-aura-accent opacity-0 group-hover:opacity-20 transition-opacity"></div>
               <span className="font-bold text-black text-lg">A</span>
            </div>
            <span className="font-bold text-lg tracking-tight text-white group-hover:text-aura-accent transition-colors">Aura</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-xs font-medium uppercase tracking-widest text-gray-400">
            <button onClick={() => scrollToSection('science')} className="hover:text-white transition-colors">La Scienza</button>
            <button onClick={() => scrollToSection('process')} className="hover:text-white transition-colors">Il Processo</button>
            <button onClick={() => showToast("La sezione 'Chi Siamo' è in aggiornamento")} className="hover:text-white transition-colors">Chi siamo</button>
          </nav>

          <button 
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:bg-white text-xs font-bold uppercase hover:text-black transition-all"
            onClick={() => showToast("Login Area Riservata in arrivo")}
          >
            Area Membri
          </button>
        </div>
      </header>

      <main className="relative z-10 w-full pt-32 pb-20 flex flex-col items-center min-h-screen">
        
        {/* Search / Hero Section */}
        <section className={`w-full max-w-7xl mx-auto px-6 flex flex-col items-center transition-all duration-700 ${hasSearched ? 'min-h-[60vh]' : 'min-h-[80vh] justify-center'}`}>
          
          <div className={`text-center transition-all duration-700 max-w-3xl mx-auto ${hasSearched ? 'opacity-0 h-0 overflow-hidden mb-0' : 'opacity-100 mb-12'}`}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 animate-fade-in-down">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-aura-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-aura-accent"></span>
              </span>
              <span className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em]">AI Bio-Intelligence</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-8 leading-[0.9]">
              Sintonizza <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 via-white to-gray-400 animate-gradient-x">la tua biologia.</span>
            </h1>
            
            <p className="text-lg text-gray-400 mx-auto leading-relaxed font-light max-w-lg">
              Precisione assoluta. Analizziamo i tuoi sintomi per isolare l'unico precursore molecolare di cui hai bisogno.
            </p>
          </div>

          <div className="w-full">
            <SearchBar 
              onResults={handleSearchResults} 
              onSearchStart={handleSearchStart}
              onClear={handleClear}
            />
          </div>

          {/* Loader */}
          {isSearching && (
             <div className="mt-24 flex flex-col items-center justify-center animate-fade-in">
               <div className="relative">
                 <div className="w-20 h-20 border-t-2 border-aura-accent rounded-full animate-spin blur-sm absolute inset-0"></div>
                 <div className="w-20 h-20 border-t-2 border-white rounded-full animate-spin"></div>
               </div>
               <p className="text-gray-400 mt-8 text-sm uppercase tracking-widest animate-pulse">Analisi Neuro-Semantica...</p>
             </div>
          )}

          {/* Results */}
          {hasSearched && !isSearching && results.length > 0 && (
            <div className="w-full mt-16 animate-fade-in-up flex flex-col items-center">
              <div className="flex flex-col items-center justify-center mb-10 text-center">
                <span className="text-aura-accent text-xs font-bold uppercase tracking-widest mb-2">Risultato Ottimale</span>
                <h2 className="text-3xl font-bold text-white">Il Protocollo Identificato</h2>
              </div>
              
              <div className="w-full max-w-[500px]">
                {results.map((product, index) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    index={index} 
                    onSelect={setSelectedProduct}
                  />
                ))}
              </div>
              
              <button 
                onClick={handleClear}
                className="mt-16 text-xs text-gray-500 hover:text-white uppercase tracking-widest border-b border-transparent hover:border-aura-accent transition-all pb-1"
              >
                Inizia Nuova Analisi
              </button>
            </div>
          )}
        </section>

        {/* Science Section (Landing Content) */}
        {!hasSearched && !isSearching && (
          <>
            <section id="science" className="w-full max-w-7xl mx-auto px-6 py-32 border-t border-white/5 mt-20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                 <div>
                    <h3 className="text-aura-accent text-xs font-bold uppercase tracking-widest mb-4">La Tecnologia</h3>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Oltre l'integrazione standard.</h2>
                    <p className="text-gray-400 leading-relaxed mb-8 font-light text-lg">
                      La maggior parte degli integratori sono cocktail casuali sottodosati. Aura utilizza l'AI generativa per mappare i tuoi sintomi specifici sui pathway metabolici, identificando la singola molecola "chiave" che sblocca il tuo potenziale.
                    </p>
                    <button onClick={() => showToast("Whitepaper scientifico in download...")} className="group flex items-center gap-2 text-white font-medium hover:text-aura-accent transition-colors">
                      <span>Leggi il Whitepaper</span>
                      <Icons.ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                 </div>
                 <div className="grid grid-cols-2 gap-4 opacity-80">
                    <div className="bg-white/[0.03] p-6 rounded-2xl border border-white/5 backdrop-blur-sm transform translate-y-8">
                      <Icons.Dna className="w-8 h-8 text-indigo-400 mb-4" />
                      <h4 className="text-white font-bold mb-2">Analisi Genetica</h4>
                      <p className="text-sm text-gray-500">Correlazione sintomi-molecola basata su 10k+ paper clinici.</p>
                    </div>
                    <div className="bg-white/[0.03] p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
                      <Icons.Beaker className="w-8 h-8 text-emerald-400 mb-4" />
                      <h4 className="text-white font-bold mb-2">Purezza Assoluta</h4>
                      <p className="text-sm text-gray-500">Solo principi attivi titolati. Zero eccipienti inutili.</p>
                    </div>
                 </div>
              </div>
            </section>

            <section id="process" className="w-full bg-white/[0.02] border-y border-white/5 py-32">
              <div className="max-w-7xl mx-auto px-6 text-center">
                <span className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-4 block">Come Funziona</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-16">Dal sintomo alla soluzione in 3 step</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                  {/* Connector Line */}
                  <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                  
                  {[
                    { step: "01", title: "Input Semantico", desc: "Descrivi il tuo stato psicofisico attuale in linguaggio naturale." },
                    { step: "02", title: "Elaborazione AI", desc: "Il modello confronta i tuoi dati con database farmacologici in tempo reale." },
                    { step: "03", title: "Match Molecolare", desc: "Ricevi una scheda tecnica con dosaggio, timing e meccanismo d'azione." }
                  ].map((item, i) => (
                    <div key={i} className="relative z-10 flex flex-col items-center group cursor-default">
                      <div className="w-24 h-24 rounded-full bg-[#0A0A0B] border border-white/10 flex items-center justify-center mb-6 group-hover:border-aura-accent/50 transition-colors shadow-2xl">
                        <span className="text-2xl font-bold text-gray-700 group-hover:text-white transition-colors">{item.step}</span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                      <p className="text-sm text-gray-500 max-w-xs leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}

      <footer className="w-full border-t border-white/5 py-12 bg-[#050505] relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-gray-600">
            &copy; 2024 Aura Health Inc. <br/>
            Engineered for longevity.
          </p>
          <div className="flex gap-6 text-xs text-gray-500 uppercase tracking-wider font-medium">
            <button onClick={() => showToast("Privacy Policy standard")} className="hover:text-white transition-colors">Privacy</button>
            <button onClick={() => showToast("Termini di Servizio standard")} className="hover:text-white transition-colors">Termini</button>
            <button onClick={() => showToast("Contattaci a support@aura.ai")} className="hover:text-white transition-colors">Supporto</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;