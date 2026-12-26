import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import { AREA_META } from "@/lib/mc-loader";
import { GIOCHI, getGioco, giocoCodice, giocoCopertina, giocoPdf, giocoSrc } from "@/lib/giochi";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GIOCHI.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = getGioco(slug);
  if (!g) return {};
  return {
    title: `${g.titolo} — Giochi · Book ProfTecnologIA`,
    alternates: { canonical: `/giochi/${g.slug}/` },
    description: `Gioco per la ${g.classe}ª su ${g.mcTitolo} (${g.mcId}). ${g.pitch}`,
  };
}

function Titolo({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
      {children}
    </h2>
  );
}

export default async function GiocoPage({ params }: Props) {
  const { slug } = await params;
  const g = getGioco(slug);
  if (!g) notFound();
  const area = AREA_META[g.area];
  const pdf = giocoPdf(g);
  const codice = giocoCodice(g);

  return (
    <div className="min-h-screen bg-[#f7f8f5] text-slate-900">
      <Breadcrumb
        items={[
          { label: "Book ProfTecnologIA", href: "/" },
          { label: "Giochi", href: "/giochi", color: "#B45309" },
          { label: g.titolo },
        ]}
      />
      <article className="mx-auto max-w-screen-lg px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* ── Scheda ─────────────────────────────────────────── */}
        <header className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="flex flex-wrap gap-x-2 text-xs font-bold uppercase tracking-wider" style={{ color: area?.hex }}>
              <span>Gioco</span>
              <span aria-hidden="true">·</span>
              <span>{area?.label}</span>
              <span aria-hidden="true">·</span>
              <span>Classe {g.classe}ª</span>
            </p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">{g.titolo}</h1>
            <p className="mt-4 text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">{g.pitch}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`${BASE}${giocoSrc(g)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-amber-600 px-6 py-3 text-base font-bold text-white transition hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                Gioca ora
              </a>
              {pdf && (
                <a
                  href={`${BASE}${pdf}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-slate-300 bg-white px-6 py-3 text-base font-bold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                >
                  Scheda e materiali (PDF)
                </a>
              )}
              {codice && (
                <a
                  href={`${BASE}${codice}`}
                  download
                  className="rounded-full border border-slate-300 bg-white px-6 py-3 text-base font-bold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                >
                  Scarica il codice
                </a>
              )}
              <a href="#guida" className="px-2 py-3 text-base font-bold text-amber-800 underline underline-offset-4">
                Guida per il docente
              </a>
            </div>
          </div>
          <a href={`${BASE}${giocoSrc(g)}`} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="block overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
            <img src={`${BASE}${giocoCopertina(g)}`} alt="" width={960} height={540} className="aspect-video w-full object-cover" />
          </a>
        </header>

        <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-white p-4">
            <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Micro-competenza</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">
              <Link href={`/mc/${g.mcId}`} className="underline underline-offset-4 hover:text-amber-800">
                {g.mcId}
              </Link>
              <br />
              {g.mcTitolo}
            </dd>
          </div>
          <div className="bg-white p-4">
            <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Meccanica</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">{g.meccanica}</dd>
          </div>
          <div className="bg-white p-4">
            <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Giocatori</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">{[...new Set(g.modalita.map((m) => m.chi))].join(" · ")}</dd>
          </div>
          <div className="bg-white p-4">
            <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Durata</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">{[...new Set(g.modalita.map((m) => m.durata))].join(" · ")}</dd>
          </div>
        </dl>

        <section className="mt-10" aria-labelledby="impari">
          <Titolo id="impari">Che cosa si impara</Titolo>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {g.impari.map((x) => (
              <li key={x} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3 text-sm leading-6 text-slate-800">
                <span aria-hidden="true" className="mt-2 h-2 w-2 flex-none rounded-full bg-amber-500" />
                <span>{x.charAt(0).toUpperCase() + x.slice(1)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="modalita">
          <Titolo id="modalita">Modi di gioco</Titolo>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {g.modalita.map((m) => (
              <div key={m.nome} className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="font-bold text-slate-950">{m.nome}</h3>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-amber-800">
                  {m.chi} · {m.durata}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">{m.descrizione}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Guida d'uso ────────────────────────────────────── */}
        <section className="mt-12 rounded-2xl border-2 border-amber-200 bg-amber-50/50 p-5 sm:p-8" aria-labelledby="guida">
          <p className="font-mono text-xs font-black uppercase tracking-widest text-amber-800">Guida d&apos;uso</p>
          <Titolo id="guida">Come si gioca e come usarlo in classe</Titolo>

          <h3 className="mt-6 text-lg font-bold text-slate-950">Come si gioca da soli</h3>
          <ol className="mt-3 space-y-3">
            {g.comeSiGioca.map((passo, i) => (
              <li key={i} className="flex gap-3 text-sm leading-6 text-slate-800 sm:text-base sm:leading-7">
                <span aria-hidden="true" className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-amber-600 text-sm font-black text-white">
                  {i + 1}
                </span>
                <span>{passo}</span>
              </li>
            ))}
          </ol>
          {g.comandi && <p className="mt-3 text-sm text-slate-600">{g.comandi}</p>}

          <h3 className="mt-8 text-lg font-bold text-slate-950">In classe</h3>
          <div className="mt-3 grid gap-4 md:grid-cols-3">
            {g.inClasse.map((f) => (
              <div key={f.fase} className="rounded-xl bg-white p-4 ring-1 ring-amber-200">
                <p className="text-xs font-black uppercase tracking-widest text-amber-800">{f.fase}</p>
                <p className="mt-2 text-sm leading-6 text-slate-800">{f.testo}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-lg font-bold text-slate-950">Materiali</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-800">
                {g.materiali.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              {pdf && (
                <p className="mt-3 text-sm">
                  <a href={`${BASE}${pdf}`} target="_blank" rel="noopener noreferrer" className="font-bold text-amber-800 underline underline-offset-4">
                    Scarica scheda e materiali da stampare (PDF)
                  </a>
                </p>
              )}
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-950">Che cosa osservare</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-800">
                {g.osservare.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>

          <h3 className="mt-8 text-lg font-bold text-slate-950">Consigli</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-800">
            {g.consigli.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>

        <nav className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-sm font-bold" aria-label="Altri collegamenti">
          <Link href="/giochi" className="text-slate-700 hover:text-amber-800">
            ← Tutti i giochi
          </Link>
          <Link href={`/mc/${g.mcId}`} className="text-amber-800 underline underline-offset-4">
            Studia la MC {g.mcId} →
          </Link>
        </nav>
      </article>
    </div>
  );
}
