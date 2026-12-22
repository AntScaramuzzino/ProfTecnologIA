/** Scheda con immagine che porta a un'altra zona della MC (es. da SPERIMENTA a GIOCA). */
export default function SchedaRimando({
  tipo,
  titolo,
  testo,
  immagine,
  azione,
  onClick,
}: {
  tipo: string;
  titolo: string;
  testo: string;
  immagine?: string;
  azione: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-sm transition hover:border-slate-400 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
    >
      {immagine && (
        <img src={immagine} alt="" width={640} height={360} loading="lazy" decoding="async" className="aspect-video w-full bg-slate-100 object-cover" />
      )}
      <span className="flex flex-1 flex-col p-4">
        <span className="text-xs font-bold text-slate-600">{tipo}</span>
        <span className="mt-1 text-lg font-black leading-snug text-slate-950">{titolo}</span>
        <span className="mt-1 line-clamp-3 text-sm leading-6 text-slate-700">{testo}</span>
        <span className="mt-auto pt-3 text-sm font-bold text-slate-900 underline underline-offset-4">{azione} →</span>
      </span>
    </button>
  );
}
