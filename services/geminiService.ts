import { GoogleGenAI, Type } from "@google/genai";
import { Supplement } from "../types";

// Safety check for process environment to prevent browser crashes
const apiKey = (typeof process !== 'undefined' && process.env) ? process.env.API_KEY : undefined;

// Dati di fallback aggiornati (Senza prezzi)
const MOCK_RESULTS: Supplement[] = [
  {
    id: "m1",
    name: "NeuroFocus Pro",
    category: "Cognitivo",
    description: "Formula nootropica pura a base di Criniera di Leone (Lion's Mane) per la massima concentrazione.",
    benefits: ["Focus Immediato", "Memoria", "Chiarezza Mentale"],
    matchReason: "Hai richiesto concentrazione: la Criniera di Leone stimola il fattore di crescita nervoso (NGF).",
    rating: 4.8,
    dosage: "2 Capsule (1000mg)",
    usageTiming: "Al mattino a stomaco vuoto",
    frequency: "Giornaliero",
    scientificFact: "Studi clinici mostrano un aumento della plasticità neurale dopo 4 settimane di utilizzo costante."
  },
  {
    id: "m2",
    name: "Magnesio DeepSleep",
    category: "Sonno e Recupero",
    description: "Magnesio Bisglicinato puro ad alto assorbimento per calmare mente e muscoli.",
    benefits: ["Sonno Profondo", "Rilassamento", "Recupero Muscolare"],
    matchReason: "Il Magnesio Bisglicinato riduce l'eccitabilità del sistema nervoso centrale senza sedare.",
    rating: 4.9,
    dosage: "3 Capsule (450mg)",
    usageTiming: "45 minuti prima di coricarsi",
    frequency: "Ogni sera",
    scientificFact: "La forma bisglicinata attraversa la barriera emato-encefalica più efficacemente di altre forme di magnesio."
  },
  {
    id: "m3",
    name: "Vitality CoQ10",
    category: "Energia",
    description: "Coenzima Q10 puro ad alto dosaggio per riattivare la produzione di energia mitocondriale.",
    benefits: ["Energia Costante", "Cuore Sano", "Anti-fatica"],
    matchReason: "Il CoQ10 agisce direttamente sui mitocondri, le centrali energetiche delle cellule.",
    rating: 4.7,
    dosage: "1 Softgel (200mg)",
    usageTiming: "Durante il pranzo (richiede grassi)",
    frequency: "Giornaliero",
    scientificFact: "I livelli naturali di CoQ10 iniziano a declinare rapidamente dopo i 25 anni di età."
  }
];

export const searchSupplements = async (query: string): Promise<Supplement[]> => {
  if (!query) return [];

  // Gestione senza API Key
  if (!apiKey) {
    console.warn("No API_KEY found. Using mock data.");
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes("dorm") || lowerQuery.includes("sonno") || lowerQuery.includes("notte") || lowerQuery.includes("insonn")) {
      return [MOCK_RESULTS[1]];
    }
    if (lowerQuery.includes("focus") || lowerQuery.includes("stud") || lowerQuery.includes("lavor") || lowerQuery.includes("testa")) {
      return [MOCK_RESULTS[0]];
    }
    if (lowerQuery.includes("stanc") || lowerQuery.includes("energ") || lowerQuery.includes("caric")) {
      return [MOCK_RESULTS[2]];
    }
    
    return [MOCK_RESULTS[2]];
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Sei un esperto bio-hacker "single-bullet".
      
      Analizza la richiesta dell'utente: "${query}".

      OBIETTIVO:
      Identifica UN SOLO integratore specifico (ingrediente attivo principale) che risolve il problema alla radice.
      NON INCLUDERE PREZZI O INFORMAZIONI COMMERCIALI. SOLO SCIENZA.

      OUTPUT JSON SCHEMA COMPLETO:
      Devi fornire anche dosaggio preciso, timing e frequenza.
      
      REGOLE:
      - Restituisci un array JSON contenente 1 solo oggetto.
      - Sii specifico su "dosage" (es. quanti mg) e "usageTiming" (es. quando prenderlo).
      - "scientificFact" deve essere una curiosità breve ma tecnica sul meccanismo d'azione.

      Genera JSON puro.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Nome prodotto (Inglese)" },
              category: { type: Type.STRING, description: "Categoria funzionale" },
              description: { type: Type.STRING, description: "Descrizione prodotto" },
              benefits: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 benefici" },
              matchReason: { type: Type.STRING, description: "Perché questo ingrediente?" },
              rating: { type: Type.NUMBER },
              dosage: { type: Type.STRING, description: "Es. 2 Capsule (500mg)" },
              usageTiming: { type: Type.STRING, description: "Es. 30 min prima di dormire" },
              frequency: { type: Type.STRING, description: "Es. Ogni sera" },
              scientificFact: { type: Type.STRING, description: "Fatto scientifico breve" }
            },
            required: ["name", "category", "description", "benefits", "matchReason", "rating", "dosage", "usageTiming", "frequency"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [MOCK_RESULTS[0]];

    const parsed = JSON.parse(text);
    const results = Array.isArray(parsed) ? parsed : [parsed];
    
    const singleResult = results.slice(0, 1).map((item: any, index: number) => ({
      ...item,
      id: `ai-${Date.now()}-${index}`,
    }));

    return singleResult;

  } catch (error) {
    console.error("Gemini Search Error:", error);
    return [MOCK_RESULTS[0]];
  }
};