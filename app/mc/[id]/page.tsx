import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import MCCard from "@/components/MCCard";
import AreaIcon from "@/components/AreaIcon";
import MCVisual from "@/components/MCVisual";
import Breadcrumb from "@/components/Breadcrumb";
import { MCPageClient } from "@/components/mc/MCPageClient";
import MCRailToggle from "@/components/mc/MCRailToggle";
import { AREA_META, getAllMCs, getMCById, getPrerequisiteChain } from "@/lib/mc-loader";
import {
  getMCTextContent,
  getVisualAssets,
  getMCHookAudio,
  getMCHookTranscript,
  getMCQuizData,
  getMCFlashcards,
  getVideoPlaylist,
  getMCMicrolearningInteractives,
  getMCDeckSlides,
  getMCEsploraImages,
} from "@/lib/content-loader";
import { getGiochiPerMC } from "@/lib/giochi";
import { areaAccent, cx, levelBadge } from "@/lib/ui";
import { getSdgBadge, normalizeSdgList } from "@/lib/sdg-badges";
import { OG_IMAGE, jsonLdHtml, mcSchema } from "@/lib/seo";

interface Props {
  params: Promise<{ id: string }>;
}

const ASSISTENTE_URL = "https://chatgpt.com/g/g-r8SUrcWtt-proftecnologia";

export async function generateStaticParams() {
  return getAllMCs().map((mc) => ({ id: mc.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const mc = getMCById(id);
  if (!mc) return { title: "Book ProfTecnologIA" };
  const area = AREA_META[mc.area];
  const areaLabel = area?.label ?? mc.area;
  return {
    title: `Book ProfTecnologIA ${areaLabel} — ${mc.titolo}`,
    description: mc.descrizione,
    alternates: { canonical: `/mc/${mc.id}/` },
    openGraph: {
      title: `Book ProfTecnologIA ${areaLabel} — ${mc.titolo}`,
      description: mc.descrizione,
      url: `/mc/${mc.id}/`,
      type: "article",
      siteName: "Book ProfTecnologIA",
      locale: "it_IT",
      images: [OG_IMAGE],
    },
  };
}

export default async function MCPage({ params }: Props) {
  const { id } = await params;
  const mc = getMCById(id);
  if (!mc) notFound();

  const area = AREA_META[mc.area];
  const frameworkKeys = Object.entries(mc.frameworks)
    .filter(([, fw]) => fw)
    .map(([key]) => key);
  const visuals = getVisualAssets(mc.id);
  const primaryVisual = visuals[0] ?? null;
  const text = getMCTextContent(mc.id);
  const hookAudioSrc   = getMCHookAudio(mc.id);
  const hookTranscript = getMCHookTranscript(mc.id);
  const quizData             = getMCQuizData(mc.id);
  const flashcards           = getMCFlashcards(mc.id);
  const videoPlaylist        = getVideoPlaylist(mc.id);
  const microlearningData    = getMCMicrolearningInteractives(mc.id);
  const deckSlides           = getMCDeckSlides(mc.id);
  const esploraImages        = getMCEsploraImages(mc.id);
  const prereqs              = getPrerequisiteChain(mc.id);
  // SDG index per badge unlock detection (client)
  const sdgIndex = getAllMCs().map((m) => ({ id: m.id, sdg: normalizeSdgList(m.sdg) }));
  // Badge principale per chip SDG
  const sdgPrincipale = (mc as { sdg_principale?: number | string }).sdg_principale ?? normalizeSdgList(mc.sdg)[0] ?? null;
  const sdgBadge = getSdgBadge(sdgPrincipale);
  const related = getAllMCs()
    .filter((item) => item.area === mc.area && item.id !== mc.id)
    .slice(0, 3);
  const level = mc.outputApp.livelloDigComp;
  const areaBreadcrumbLabel = (area?.label ?? mc.area).toUpperCase();
  const areaHex = area?.hex;

  return (
    <main className="min-h-screen bg-[#f7f8f5] text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(mcSchema(mc))} />
      <Breadcrumb
        items={[
          { label: "Book ProfTecnologIA", href: "/" },
          { label: areaBreadcrumbLabel, href: `/area/${mc.area}`, area: mc.area, color: areaHex },
          { label: mc.id, color: areaHex },
        ]}
      />

      {/* ── Hero header ── */}
      <section className={cx("border-b", areaAccent[mc.area] ?? "bg-slate-50")}>
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:gap-8 sm:px-6 sm:py-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2 sm:mb-4">
              <span className="rounded-full bg-white/85 px-2.5 py-1 text-xs font-bold text-slate-800 shadow-sm sm:px-3 sm:text-sm">
                <AreaIcon area={mc.area} size={16} /> {area?.label}
              </span>
              <span className="rounded-full bg-white/85 px-2.5 py-1 font-mono text-xs font-bold text-slate-700 shadow-sm sm:px-3 sm:text-sm">
                {mc.id}
              </span>
              <span className={cx("rounded-full border px-2.5 py-1 text-xs font-bold sm:px-3 sm:text-sm", levelBadge[level])}>
                DigComp {level}
              </span>
              {sdgBadge && (
                <Link
                  href="/progressi"
                  className="flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-1 text-xs font-bold text-slate-700 shadow-sm hover:bg-white sm:px-3 sm:text-sm"
                  title={`Badge: ${sdgBadge.title}`}
                >
                  <img
                    src={`/assets/badges/sdg/${sdgBadge.assetSrc.split("/").pop()}`}
                    alt={sdgBadge.shortTitle}
                    width={16}
                    height={16}
                    className="h-4 w-4"
                  />
                  <span style={{ color: sdgBadge.accent }}>{sdgBadge.shortTitle}</span>
                </Link>
              )}
            </div>
            <h1 className="max-w-3xl text-2xl font-black leading-tight text-slate-950 sm:text-4xl md:text-5xl">
              {mc.titolo}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700 sm:mt-5 sm:text-lg sm:leading-9">
              {mc.descrizione}
            </p>
          </div>
          <MCVisual asset={primaryVisual} alt={`Visuale per ${mc.titolo}`} className="min-h-48 sm:min-h-72 lg:min-h-80" priority={true} />
        </div>
      </section>

      {/* ── Layout principale: MCPageClient (navigator + contenuto) + aside ── */}
      {/* Colonna laterale nascosta dall'utente: lo stato salvato va applicato prima del primo disegno
          (components/mc/MCRailToggle.tsx; regole in globals.css, «Pagina MC: colonna laterale») */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            'try{if(localStorage.getItem("proftec-mc-rail")==="off")document.documentElement.setAttribute("data-mc-rail","off")}catch(e){}',
        }}
      />
      <div className="mc-layout mx-auto grid max-w-7xl grid-cols-1 gap-0 px-0 sm:gap-6 sm:px-6 sm:pb-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-8">

        {/* Colonna sinistra: MCPageClient con navigator a 5 tab */}
        {/* [overflow:clip] instead of overflow-hidden: clips visually (preserves rounded corners)
            but does NOT create a scroll container, so the MCNavigator sticky tab bar
            (top-14) continues to stick relative to the viewport, not this div.
            overflow:hidden would trap sticky inside this container and cause the
            tab-panel's first element (AudioPlayer) to render partially cut off. */}
        <div className="min-w-0 [overflow:clip] rounded-lg border-0 bg-white sm:border sm:border-slate-200 sm:shadow-sm">
          <MCPageClient
            mc={mc}
            areaHex={areaHex}
            text={text}
            hookAudioSrc={hookAudioSrc}
            hookTranscript={hookTranscript}
            quizData={quizData}
            flashcards={flashcards}
            videoPlaylist={videoPlaylist}
            visuals={visuals}
            microlearningData={microlearningData}
            deckSlides={deckSlides}
            esploraImages={esploraImages}
            sdgIndex={sdgIndex}
            giochi={getGiochiPerMC(mc.id)}
          />
        </div>

        {/* Aside destra — compatta e sticky: segue lo scorrimento, così sulle pagine lunghe la colonna
            non resta vuota. Si può nascondere (MCRailToggle): il contenuto usa allora tutta la larghezza.
            top-[4.5rem] = SiteHeader sticky (≈56 px) + respiro; oltre l'altezza della finestra scorre al suo interno. */}
        <aside
          aria-label="Assistente AI e scheda della micro-competenza"
          className="mc-rail hidden min-w-0 space-y-4 lg:sticky lg:top-[4.5rem] lg:-mx-1 lg:block lg:max-h-[calc(100dvh-5.5rem)] lg:overflow-y-auto lg:overscroll-contain lg:px-1 lg:pb-1 lg:[scrollbar-width:thin]"
        >
          {/* mb-1.5 al posto dei 16 px di space-y-4: il pulsante resta vicino alla prima card */}
          <div className="mb-1.5 flex">
            <MCRailToggle action="hide" />
          </div>

          {/* QR Assistente AI */}
          <section className="overflow-hidden rounded-lg border border-brand-200 bg-white shadow-sm">
            <div
              className="flex items-center gap-2 border-b border-brand-100 px-4 py-2.5"
              style={{ backgroundColor: areaHex ? `${areaHex}18` : "#1E88E510" }}
            >
              <span className="text-base">🤖</span>
              <p className="text-sm font-black text-slate-700">Chiedi all&apos;Assistente AI</p>
            </div>
            <div className="flex flex-col items-center gap-2 px-4 py-3">
              <a
                href={ASSISTENTE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block transition-opacity hover:opacity-80"
                aria-label="Apri ProfTecnologIA su ChatGPT"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/qr-proftecnologia.webp"
                  alt="QR Code ProfTecnologIA Assistant"
                  width={124}
                  height={124}
                  className="rounded-lg"
                />
              </a>
              <div className="text-center">
                <p className="text-xs font-semibold text-slate-600">
                  Scansiona o clicca per aprire
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  ProfTecnologIA · GPT Assistant
                </p>
              </div>
              <a
                href={ASSISTENTE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-lg border border-brand-300 bg-brand-50 px-3 py-2 text-center text-xs font-black text-brand-800 transition-colors hover:bg-brand-100"
              >
                Apri l&apos;assistente →
              </a>
            </div>
          </section>

          {/* Card badge SDG */}
          {sdgBadge && (
            <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
              <div
                className="h-1 w-full"
                style={{ backgroundColor: sdgBadge.accent }}
              />
              <div className="flex items-center gap-3 px-4 py-3">
                <img
                  src={`/assets/badges/sdg/${sdgBadge.assetSrc.split("/").pop()}`}
                  alt={sdgBadge.shortTitle}
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0 rounded-lg"
                />
                <div className="min-w-0">
                  <p className="text-xs font-black uppercase tracking-widest" style={{ color: sdgBadge.accent }}>
                    {sdgBadge.shortTitle}
                  </p>
                  <p className="text-xs font-bold leading-tight text-slate-800">{sdgBadge.title}</p>
                  <Link
                    href="/progressi"
                    className="mt-0.5 block text-xs font-semibold text-slate-500 hover:text-brand-600 transition-colors"
                  >
                    Supera i quiz per sbloccarlo →
                  </Link>
                </div>
              </div>
            </section>
          )}

          {/* Prerequisiti — aperti, per rendere visibile il percorso */}
          {prereqs.length > 0 && (
            <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-black text-slate-500">Prerequisiti</p>
              <div className="mt-3 space-y-2">
                {prereqs.map((item) => (
                  <Link
                    key={item.id}
                    href={`/mc/${item.id}`}
                    className="block rounded-lg border border-slate-100 p-3 text-sm font-bold transition-colors hover:bg-slate-50"
                  >
                    <span className="font-mono text-xs text-slate-500">{item.id}</span>
                    <br />
                    {item.titolo}
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Scheda della micro-competenza: Framework, Tag e asset previsti, chiusi finché non servono
              (aperti porterebbero la colonna oltre l'altezza della finestra) */}
          <section
            aria-label="Scheda della micro-competenza"
            className="divide-y divide-slate-100 rounded-lg border border-slate-200 bg-white shadow-sm"
          >
            <details className="group">
              <summary className="flex cursor-pointer select-none items-center justify-between gap-2 px-4 py-3 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-slate-400">
                <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-sm font-black text-slate-600">Framework</span>
                  {frameworkKeys.map((key) => (
                    <span key={key} className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-bold text-slate-500">
                      {key}
                    </span>
                  ))}
                </span>
                <RailChevron />
              </summary>
              <div className="space-y-3 border-t border-slate-100 px-4 pb-4 pt-3">
                {Object.entries(mc.frameworks).map(([key, fw]) =>
                  fw ? (
                    <div key={key} className="rounded-lg bg-slate-50 p-3">
                      <div className="mb-1 font-mono text-xs font-black text-slate-500">{key}</div>
                      <p className="text-sm font-semibold leading-6 text-slate-800">{fw.traguardo ?? fw.ref}</p>
                      {fw.nota && <p className="mt-1 text-xs leading-5 text-slate-500">{fw.nota}</p>}
                    </div>
                  ) : null,
                )}
              </div>
            </details>

            {mc.tags?.length > 0 && (
              <details className="group">
                <summary className="flex cursor-pointer select-none items-center justify-between gap-2 px-4 py-3 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-slate-400">
                  <span className="text-sm font-black text-slate-600">
                    Tag <span className="font-semibold text-slate-500">({mc.tags.length})</span>
                  </span>
                  <RailChevron />
                </summary>
                <div className="flex flex-wrap gap-2 border-t border-slate-100 px-4 pb-4 pt-3">
                  {mc.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                      {tag}
                    </span>
                  ))}
                </div>
              </details>
            )}

            {/* Asset app previsti — info tecniche per l'autore */}
            <details className="group">
              <summary className="flex cursor-pointer select-none items-center justify-between gap-2 px-4 py-3 text-sm font-black text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-slate-400">
                <span>Asset app previsti</span>
                <RailChevron />
              </summary>
              <div className="space-y-3 border-t border-slate-100 px-4 pb-4 pt-3">
                <AssetBox title="Quiz" body={mc.outputApp.quiz} />
                <AssetBox title="Microlearning" body={mc.outputApp.microlearning} />
                <AssetBox title="Visual" body={mc.outputApp.visual} />
              </div>
            </details>
          </section>
        </aside>
      </div>

      {/* ── Panel in fondo: Assistente AI / Prerequisiti / Framework / Tag (P3.5) ── */}
      {/* Visibile dove l'aside destra non c'è: schermi < lg, e da desktop quando la colonna è stata nascosta
          (.mc-info-bottom in globals.css) */}
      <div className="mc-info-bottom block lg:hidden mx-auto max-w-7xl px-4 sm:px-6 pb-6 space-y-2">

        <a
          href={ASSISTENTE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 rounded-lg border border-brand-200 bg-white px-4 py-3 text-sm font-black text-slate-700 shadow-sm transition-colors hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <span>🤖 Chiedi all&apos;Assistente AI</span>
          <span className="shrink-0 text-xs font-bold text-brand-700">Apri →</span>
        </a>

        {prereqs.length > 0 && (
          <details className="group rounded-lg border border-slate-200 bg-white shadow-sm">
            <summary className="flex cursor-pointer select-none items-center justify-between px-4 py-3 text-sm font-black text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-slate-400">
              <span>📌 Prerequisiti ({prereqs.length})</span>
              <svg className="h-3.5 w-3.5 shrink-0 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <div className="border-t border-slate-100 px-4 pb-4 pt-3 space-y-2">
              {prereqs.map((item) => (
                <Link
                  key={item.id}
                  href={`/mc/${item.id}`}
                  className="block rounded-lg border border-slate-100 p-3 text-sm font-bold transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  <span className="font-mono text-xs text-slate-500">{item.id}</span>
                  <br />
                  {item.titolo}
                </Link>
              ))}
            </div>
          </details>
        )}

        <details className="group rounded-lg border border-slate-200 bg-white shadow-sm">
          <summary className="flex cursor-pointer select-none items-center justify-between px-4 py-3 text-sm font-black text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-slate-400">
            <span>🧩 Framework</span>
            <svg className="h-3.5 w-3.5 shrink-0 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <div className="border-t border-slate-100 px-4 pb-4 pt-3 space-y-2">
            {Object.entries(mc.frameworks).map(([key, fw]) =>
              fw ? (
                <div key={key} className="rounded-lg bg-slate-50 p-3">
                  <div className="mb-1 font-mono text-xs font-black text-slate-500">{key}</div>
                  <p className="text-sm font-semibold leading-6 text-slate-800">{fw.traguardo ?? fw.ref}</p>
                  {fw.nota && <p className="mt-1 text-xs leading-5 text-slate-500">{fw.nota}</p>}
                </div>
              ) : null,
            )}
          </div>
        </details>

        {mc.tags?.length > 0 && (
          <details className="group rounded-lg border border-slate-200 bg-white shadow-sm">
            <summary className="flex cursor-pointer select-none items-center justify-between px-4 py-3 text-sm font-black text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-slate-400">
              <span>🏷️ Tag</span>
              <svg className="h-3.5 w-3.5 shrink-0 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <div className="border-t border-slate-100 px-4 pb-4 pt-3">
              <div className="flex flex-wrap gap-2">
                {mc.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </details>
        )}
      </div>

      {/* ── Altre MC dell'area ── */}
      {related.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-10 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="mb-1 text-xs font-black uppercase tracking-widest text-slate-500">
                  <AreaIcon area={mc.area} size={14} /> {area?.label}
                </p>
                <h2 className="text-2xl font-black text-slate-900">Altre MC dell&apos;area</h2>
              </div>
              <Link
                href={`/area/${mc.area.toLowerCase()}`}
                className="rounded-full border border-brand-200 px-4 py-1.5 text-sm font-bold text-brand-700 hover:bg-brand-50"
              >
                Vedi tutte →
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {related.map((item) => <MCCard key={item.id} mc={item} />)}
            </div>
          </div>
        </section>
      )}

      {/* ── Footer trasparenza AI — Protocollo CARBLE-CDD ── */}
      <div className="border-t border-slate-100 bg-slate-50 px-4 py-3 sm:px-6">
        <p className="mx-auto max-w-7xl text-xs text-slate-500">
          🤖 Contenuto realizzato da{" "}
          <span className="font-semibold text-slate-500">Prof. Ing. Antonio Scaramuzzino</span>{" "}
          con il supporto di AI (Claude, GPT Image, edge-tts) · validato{" "}
          <Link href="/credits" className="underline hover:text-slate-700">
            Protocollo CARBLE-CDD v1.0
          </Link>{" "}
          · I video appartengono ai rispettivi autori YouTube.
        </p>
      </div>
    </main>
  );
}

function RailChevron() {
  return (
    <svg className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function AssetBox({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-lg border border-slate-100 bg-slate-50 p-3">
      <h3 className="text-sm font-black text-slate-900">{title}</h3>
      <p className="mt-1.5 text-xs leading-5 text-slate-600">{body}</p>
    </div>
  );
}
