import Link from "next/link";
import { getGiochiPerMC } from "@/lib/giochi";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Rimando ai giochi della sezione /giochi legati a questa MC (nessuno: non mostra nulla). */
export default function GiocoCallout({ mcId, className = "" }: { mcId: string; className?: string }) {
  const giochi = getGiochiPerMC(mcId);
  if (giochi.length === 0) return null;
  return (
    <>
      {giochi.map((g) => (
        <aside key={g.slug} className={`rounded-xl border-2 border-amber-200 bg-amber-50 p-4 ${className}`} aria-label={`Gioco: ${g.titolo}`}>
          <p className="text-xs font-black uppercase tracking-widest text-amber-800">Gioco · {g.meccanica}</p>
          <p className="mt-1 text-lg font-black text-slate-950">{g.titolo}</p>
          <p className="mt-1 text-sm leading-6 text-slate-800">{g.pitch}</p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm font-bold">
            <a href={`${BASE}/embeds/giochi/${g.file}`} target="_blank" rel="noopener noreferrer" className="rounded-full bg-amber-600 px-4 py-2 text-white hover:bg-amber-700">
              Gioca
            </a>
            <Link href={`/giochi/${g.slug}`} className="rounded-full border border-amber-300 bg-white px-4 py-2 text-slate-800 hover:bg-amber-100">
              Scheda e guida
            </Link>
          </div>
        </aside>
      ))}
    </>
  );
}
