import Link from "next/link";
import type { Gioco } from "@/lib/giochi";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Scheda di un gioco nel tab GIOCA della MC: copertina, modi di gioco, regole in breve e collegamenti. */
export default function GiocoScheda({ gioco: g }: { gioco: Gioco }) {
  const src = `${BASE}/embeds/giochi/${g.file}`;
  const titoloId = `gioco-${g.slug}`;
  return (
    <article aria-labelledby={titoloId} className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm">
      <div className="xl:grid xl:grid-cols-2">
      {/* La copertina è un secondo accesso al gioco: il pulsante con il nome è sotto */}
      <a href={src} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="block bg-slate-100 xl:self-start xl:rounded-br-2xl xl:overflow-hidden">
        <img src={`${BASE}/assets/giochi/${g.copertina}`} alt="" width={960} height={540} className="aspect-video w-full object-cover" />
      </a>
      <div className="p-4 pb-0 sm:p-6 sm:pb-0">
        <p className="text-sm font-bold text-amber-800">{g.meccanica}</p>
        <h2 id={titoloId} className="mt-1 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
          {g.titolo}
        </h2>
        <p className="mt-2 max-w-prose text-base leading-7 text-slate-800">{g.pitch}</p>

        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm font-bold">
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Gioca ora a ${g.titolo}, si apre in una nuova scheda`}
            className="rounded-full bg-amber-700 px-6 py-3 text-base text-white hover:bg-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
          >
            Gioca ora
          </a>
          <Link href={`/giochi/${g.slug}`} className="rounded-full border border-slate-300 bg-white px-5 py-3 text-slate-800 hover:bg-slate-50">
            Scheda e guida per il docente
          </Link>
          {g.pdf && (
            <a
              href={`${BASE}/embeds/giochi/${g.pdf}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 py-3 text-amber-800 underline underline-offset-4"
            >
              Materiali da stampare (PDF)
            </a>
          )}
        </div>
      </div>
      </div>

      <div className="p-4 sm:p-6">
        <h3 className=" text-base font-black text-slate-950">Modi di gioco</h3>
        <ul className="mt-2 divide-y divide-slate-200 border-y border-slate-200">
          {g.modalita.map((m) => (
            <li key={m.nome} className="py-3 text-sm leading-6 text-slate-700 sm:grid sm:grid-cols-[13rem_1fr] sm:gap-4">
              <p>
                <span className="block font-bold text-slate-950">{m.nome}</span>
                <span className="text-slate-600">
                  {m.chi}, {m.durata}
                </span>
              </p>
              <p>{m.descrizione}</p>
            </li>
          ))}
        </ul>

        <details className="mt-4">
          <summary className="cursor-pointer py-2 text-base font-black text-slate-950">Come si gioca</summary>
          <ol className="mt-1 list-decimal space-y-2 pl-6 text-sm leading-6 text-slate-800 marker:font-bold marker:text-amber-800">
            {g.comeSiGioca.map((passo) => (
              <li key={passo}>{passo}</li>
            ))}
          </ol>
        </details>
        <details>
          <summary className="cursor-pointer py-2 text-base font-black text-slate-950">Che cosa si impara</summary>
          <ul className="mt-1 list-disc space-y-2 pl-6 text-sm leading-6 text-slate-800 marker:text-amber-700">
            {g.impari.map((x) => (
              <li key={x}>{x.charAt(0).toUpperCase() + x.slice(1)}</li>
            ))}
          </ul>
        </details>
      </div>
    </article>
  );
}
