/** Trascrizione dell'hook audio: blocchi di paragrafi, con l'istante d'inizio quando è noto. */
export interface HookParagrafo {
  testo: string;
  /** secondi dall'inizio dell'audio; assente se i tempi non sono stati calcolati */
  t?: number;
}

export interface HookTranscript {
  blocchi: HookParagrafo[][];
  /** durata (s) dell'audio su cui sono stati calcolati i tempi: se il file cambia, i tempi si ignorano */
  durata?: number;
}
