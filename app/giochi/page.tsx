import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { AREA_META } from "@/lib/mc-loader";
import { GIOCHI, giocoCopertina, giocoSrc } from "@/lib/giochi";
import { GIOCHI_3D } from "@/lib/giochi-3d";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  alternates: { canonical: "/giochi/" },
  title: "Giochi — Book ProfTecnologIA",
  description:
    "Giochi didattici legati alle micro-competenze di Tecnologia: da soli sul dispositivo, in squadra alla LIM o in classe con le carte da stampare. Ogni gioco ha la sua scheda e la guida per il docente.",
};

export default function GiochiPage() {
  return (
    <div className="min-h-screen bg-[#f7f8f5] text-slate-900">
      <Breadcrumb
        items={[
          { label: "Book ProfTecnologIA", href: "/" },
          { label: "Giochi", color: "#B45309" },
        ]}
      />
      <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="font-mono text-xs font-black uppercase tracking-widest text-amber-800">Imparare giocando</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">Giochi</h1>
          <p className="mt-4 text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
            Ogni gioco porta una micro-competenza in una partita vera: non un quiz, ma regole da usare per vincere.
            Si gioca da soli sul dispositivo, in squadra alla LIM o in classe con le carte da stampare. Ogni scheda ha
            la guida d&apos;uso per il docente: che cosa si impara, materiali, come condurre la partita e che cosa
            osservare.
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Sono le prime versioni: se in classe qualcosa non funziona, scrivi a{" "}
            <a href="mailto:proftecnologia.it@gmail.com" className="font-bold text-amber-800 underline underline-offset-4">
              proftecnologia.it@gmail.com
            </a>
            .
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="https://www.proftecnologia.it/giochi/corso/ragazzi"
              className="inline-flex items-center rounded-full bg-amber-700 px-4 py-2 text-sm font-bold text-white hover:bg-amber-800"
            >
              Corso per studenti: diventa game designer
            </a>
            <a
              href="https://www.proftecnologia.it/giochi/corso/insegnanti"
              className="inline-flex items-center rounded-full border border-amber-700 px-4 py-2 text-sm font-bold text-amber-800 hover:bg-amber-50"
            >
              Corso per docenti
            </a>
          </div>
        </div>

        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {GIOCHI.map((g) => {
            const area = AREA_META[g.area];
            return (
              <li key={g.slug} className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
                <Link href={`/giochi/${g.slug}`} tabIndex={-1} aria-hidden="true" className="block overflow-hidden border-b border-slate-200 bg-slate-100">
                  <img
                    src={`${BASE}${giocoCopertina(g)}`}
                    alt=""
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    className="aspect-video w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex flex-wrap gap-x-2 text-xs font-bold uppercase tracking-wider" style={{ color: area?.hex }}>
                    <span>{g.mcId}</span>
                    <span aria-hidden="true">·</span>
                    <span>Classe {g.classe}ª</span>
                    <span aria-hidden="true">·</span>
                    <span>{g.meccanica}</span>
                  </p>
                  <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950">
                    <Link href={`/giochi/${g.slug}`} className="hover:underline underline-offset-4">
                      {g.titolo}
                    </Link>
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-slate-500">{g.mcTitolo}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-700">{g.pitch}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Modalità di gioco">
                    {g.modalita.map((m) => (
                      <li key={m.nome} className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900 ring-1 ring-amber-200">
                        {m.nome} · {m.durata}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <a
                      href={`${BASE}${giocoSrc(g)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-amber-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                    >
                      Gioca
                    </a>
                    <Link
                      href={`/giochi/${g.slug}`}
                      className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                    >
                      Scheda e guida
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <section id="giochi-3d" className="mt-14 scroll-mt-24" aria-labelledby="giochi-3d-titolo">
          <h2 id="giochi-3d-titolo" className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
            Giochi 3D
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700 sm:text-base sm:leading-7">
            Due simulazioni già finite, create con Google AI Studio e ospitate lì, fuori dal Book. Mentre si
            gioca non c&apos;è IA e non serve un account: serve solo la connessione. Meglio un computer o la LIM
            che un telefono.
          </p>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {GIOCHI_3D.map((g) => (
              <li key={g.slug} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <img
                  src={`${BASE}/assets/giochi/${g.copertina}`}
                  alt=""
                  width={960}
                  height={540}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full border-b border-slate-200 object-cover"
                />
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    {g.mcId ? `${g.mcId} · ${g.ambito}` : g.ambito}
                  </p>
                  <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-950">{g.titolo}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-700">{g.pitch}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-700">
                    <strong className="text-slate-900">In classe.</strong> {g.inClasse}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <a
                      href={g.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Gioca a ${g.titolo} (si apre in una nuova scheda)`}
                      className="rounded-full bg-amber-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                    >
                      Gioca ↗
                    </a>
                    {g.mcId && (
                      <Link
                        href={`/mc/${g.mcId}`}
                        className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                      >
                        Vai alla micro-competenza
                      </Link>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-3">
          <h2 className="text-xl font-black tracking-tight text-slate-950 lg:col-span-3">Come usarli</h2>
          <div>
            <h3 className="font-bold text-slate-900">Da soli</h3>
            <p className="mt-1 text-sm leading-6 text-slate-700">
              Dopo la lettura della MC, come allenamento. Il gioco si apre nel browser e non chiede account né
              registrazione. Una partita dura 10-20 minuti.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-slate-900">In squadra o alla LIM</h3>
            <p className="mt-1 text-sm leading-6 text-slate-700">
              La classe decide insieme e motiva ogni mossa. Il valore sta nella discussione: fermatevi sulle scelte
              sbagliate e chiedete perché.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Con le carte</h3>
            <p className="mt-1 text-sm leading-6 text-slate-700">
              Dove c&apos;è il PDF, stampate un mazzo per gruppo. Le regole per la classe e le soluzioni per il docente
              sono nello stesso file.
            </p>
          </div>
          <div className="lg:col-span-3">
            <h3 className="font-bold text-slate-900">Per capire se il gioco ha funzionato</h3>
            <p className="mt-1 text-sm leading-6 text-slate-700">
              Il{" "}
              <a href={`${BASE}/embeds/giochi/kit-valutazione-giochi.pdf`} target="_blank" rel="noopener noreferrer" className="font-bold text-amber-800 underline underline-offset-4">
                kit di valutazione (PDF)
              </a>{" "}
              ha cinque domande prima e dopo per ogni gioco, le chiavi e una scheda di osservazione per il docente.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
