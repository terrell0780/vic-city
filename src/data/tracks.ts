export type Track = {
  id: string;
  title: string;
  artist: string;
  bpm: number;
  baseFreq: number;
  color: string;
};

export const tracks: Track[] = [
  { id: "esq-1", title: "Mr. Esquimalt", artist: "Mr. Esq", bpm: 92, baseFreq: 110, color: "#f97316" },
  { id: "esq-2", title: "Rich Problems", artist: "Mr. Esq", bpm: 96, baseFreq: 98, color: "#fb923c" },
  { id: "milz-1", title: "Island Royalty", artist: "Mr. Milz", bpm: 88, baseFreq: 130, color: "#38bdf8" },
  { id: "milz-2", title: "Harbour Lights", artist: "Mr. Milz", bpm: 84, baseFreq: 122, color: "#22d3ee" },
  { id: "brix-1", title: "Johnson St. Shuffle", artist: "Benny Brix", bpm: 100, baseFreq: 104, color: "#facc15" },
  { id: "brix-2", title: "Vic City Anthem", artist: "Benny Brix", bpm: 94, baseFreq: 116, color: "#fbbf24" },
];
