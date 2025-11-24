
export interface Supplement {
  id: string;
  name: string;
  category: string;
  description: string;
  benefits: string[];
  matchReason?: string; // Why the AI chose this
  imageUrl?: string;
  rating: number;
  // New detailed fields
  dosage: string;        // e.g., "2 Capsule (400mg)"
  usageTiming: string;   // e.g., "30 minuti prima di dormire"
  frequency: string;     // e.g., "Ogni sera"
  scientificFact?: string; // Extra scientific tidbit
}

export interface SearchState {
  query: string;
  isSearching: boolean;
  results: Supplement[];
  error?: string;
  hasSearched: boolean;
}

export enum SearchMode {
  IDLE = 'IDLE',
  FOCUSED = 'FOCUSED',
  SEARCHING = 'SEARCHING',
  RESULTS = 'RESULTS'
}
