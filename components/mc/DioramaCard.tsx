import { dioramaAnteprima, dioramaSrc, type EsplorazioneImmersiva } from "@/lib/esplorazioni";

/** Riquadro della scheda OSSERVA per un diorama 3D senza esplorazione: anteprima e collegamento alla pagina intera */
export default function DioramaCard({ diorama }: { diorama: EsplorazioneImmersiva }) {
  const titleId = `diorama-${diorama.slug}`;
  return (
    <section aria-labelledby={titleId} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm sm:flex">
      {/* L'immagine ripete il link con il nome */}
      <a href={dioramaSrc(diorama.slug)} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="block sm:w-1/2 sm:shrink-0">
        <img
          src={dioramaAnteprima(diorama.slug)}
          alt=""
          width={640}
          height={360}
          loading="lazy"
          decoding="async"
          className="aspect-video h-full w-full object-cover"
        />
      </a>
      <div className="flex flex-col gap-2 p-4 sm:p-5">
        <p className="text-xs font-black uppercase tracking-widest text-teal-800">Diorama 3D</p>
        <h2 id={titleId} className="text-xl font-black tracking-tight text-slate-950">
          {diorama.titolo}
        </h2>
        <p className="text-sm leading-6 text-slate-700">
          {diorama.descrizione} {diorama.scene} zone, un esperimento e la visita guidata con la voce.
        </p>
        <a
          href={dioramaSrc(diorama.slug)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950"
        >
          Apri il diorama ↗
        </a>
      </div>
    </section>
  );
}
