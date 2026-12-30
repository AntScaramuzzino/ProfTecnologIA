"use client";

/**
 * MCPageClient — orchestratore client-side del template MC refactored (v2)
 *
 * Struttura:
 *  ┌─────────────────────────────────────────────────────┐
 *  │  MCNavigator (5 tab sticky)                         │
 *  │  ┌────────────────────────────────────────────────┐ │
 *  │  │  INNESCA  │  ESPLORA  │  OSSERVA  │  ...       │ │
 *  │  └────────────────────────────────────────────────┘ │
 *  │  <pannello attivo>                                   │
 *  │                                                      │
 *  │  [dopo i 5 tab] APPENDICE — sempre visibile          │
 *  └─────────────────────────────────────────────────────┘
 *
 * P0.1 — MCNavigator 5 tab
 * P0.2 — AccordionSection in ESPLORA (sottosezioni ### collassabili)
 * P0.3 — LevelTabs in SPERIMENTA (BASE / INTERMEDIO / AVANZATO)
 * P0.4 — CalloutBox (@@CALLOUT: → semanticamente colorati)
 * P0.5 — RubricaDrawer (estrae tabella rubrica da AGISCI a runtime)
 */

import { useMemo, useCallback, useState, useEffect } from "react";
import { useProgress } from "@/lib/useProgress";
import { getDioramiSoli, getEsplorazioni, type EsplorazioneImmersiva } from "@/lib/esplorazioni";
import EsplorazioneEmbed from "@/components/mc/EsplorazioneEmbed";
import DioramaCard from "@/components/mc/DioramaCard";
import { useBadgeUnlock, type SdgEntry } from "@/lib/useBadgeUnlock";
import BadgeUnlockToast from "@/components/mc/BadgeUnlockToast";
import { MCNavigator, type NavigatorTab } from "@/components/mc/MCNavigator";
import { AccordionSection, type AccordionItem } from "@/components/mc/AccordionSection";
import { LevelTabs, type DigCompLevel } from "@/components/mc/LevelTabs";
import ChecklistWidget from "@/components/mc/ChecklistWidget";
import ProcessWidget from "@/components/mc/ProcessWidget";
import { CalloutBoxFromText } from "@/components/mc/CalloutBox";
import { RubricaDrawer } from "@/components/mc/RubricaDrawer";
import AudioPlayer from "@/components/mc/AudioPlayer";
import FlippedVideos from "@/components/mc/FlippedVideos";
import QuizWidget from "@/components/mc/QuizWidget";
import FlashcardDeck from "@/components/mc/FlashcardDeck";
import VideoGallery from "@/components/mc/VideoGallery";
import MCVisual from "@/components/MCVisual";
import { countEsploraInfographics, getEsploraInfographics, getOsservaInfographics } from "@/lib/infografiche-placement";
import MCImageCarousel from "@/components/mc/MCImageCarousel";
import { cx } from "@/lib/ui";
import { ResourcesPanel, type ResourcesSummary } from "@/components/mc/ResourcesPanel";
import ProfessioneCard from "@/components/mc/ProfessioneCard";
import GeoGebraAngleBisectorEmbed from "@/components/mc/GeoGebraAngleBisectorEmbed";
import GeoGebraConstructionEmbed from "@/components/mc/GeoGebraConstructionEmbed";
import { COSTRUZIONI_GEOGEBRA } from "@/lib/geogebra-costruzioni";
import GeoGebraPerpendicularEmbed from "@/components/mc/GeoGebraPerpendicularEmbed";
import GeoGebraOrthographicProjectionEmbed from "@/components/mc/GeoGebraOrthographicProjectionEmbed";
import ProiezioniCallout from "@/components/mc/ProiezioniCallout";
import AssonometrieCallout from "@/components/mc/AssonometrieCallout";
import LabInterattivoEmbed from "@/components/mc/LabInterattivoEmbed";
import GiocoScheda from "@/components/mc/GiocoScheda";
import SchedaRimando from "@/components/mc/SchedaRimando";
import OfficinaMotiviEmbed from "@/components/mc/OfficinaMotiviEmbed";
import { MC_OFFICINA } from "@/lib/officina-motivi";
import MCRailToggle from "@/components/mc/MCRailToggle";
import { getEscapeRoom, getLaboratorio, labCover } from "@/lib/laboratori";
import type { Gioco } from "@/lib/giochi";
import type { MCTextContent, VisualAsset, VideoItem, QuizQuestion, FlashcardItem, MicrolearningInteractives, EsploraImage } from "@/lib/content-loader";
import type { MC } from "@/lib/mc-loader";

// ── Tipi ────────────────────────────────────────────────────────────────────

interface MCPageClientProps {
  mc: MC;
  areaHex?: string;
  text: MCTextContent | null;
  hookAudioSrc: string | null;
  hookTranscript: string | null;
  quizData: QuizQuestion[] | null;
  flashcards: FlashcardItem[];
  videoPlaylist: VideoItem[];
  visuals: VisualAsset[];
  microlearningData?: MicrolearningInteractives | null;
  /** Slide della presentazione (deck NotebookLM → immagini) per il carosello in apertura di ESPLORA */
  deckSlides?: VisualAsset[];
  /** Immagini illustrative per singolo paragrafo di ESPLORA (Canva AI) */
  esploraImages?: EsploraImage[];
  /** Indice SDG di tutte le MC — usato per rilevare badge appena sbloccati */
  sdgIndex?: SdgEntry[];
  /** Giochi della MC (lib/giochi.ts), mostrati nel tab GIOCA; filtrati dal server per non portare tutto il catalogo nel browser */
  giochi?: Gioco[];
}

// ── Mapping sezione MD → tab ID ──────────────────────────────────────────────

const ZONE_TABS: NavigatorTab[] = [
  { id: "INNESCA",      label: "INNESCA" },
  { id: "ESPLORA",      label: "ESPLORA" },
  { id: "OSSERVA",      label: "OSSERVA" },
  { id: "SPERIMENTA",   label: "SPERIMENTA" },
  { id: "AGISCI",       label: "AGISCI" },
  { id: "GIOCA",        label: "GIOCA" },
  { id: "RIPASSA",      label: "RIPASSA" },
  { id: "PROFESSIONE",  label: "PROFESSIONI" },
  { id: "CLIL",         label: "CLIL" },
];

function sectionToTabId(title: string): string | null {
  const t = title.toUpperCase();
  if (/INNESCA/.test(t))    return "INNESCA";
  if (/ESPLORA/.test(t))    return "ESPLORA";
  if (/OSSERVA/.test(t))    return "OSSERVA";
  if (/SPERIMENTA/.test(t)) return "SPERIMENTA";
  if (/AGISCI/.test(t))     return "AGISCI";
  return null;
}

type GeoGebraConstructionConfig = {
  activity: string;
  title: string;
  iframeTitle: string;
};

function getGeoGebraConstruction(title: string): GeoGebraConstructionConfig | null {
  // Costruzioni 9+ : definite nel registro lib/geogebra-costruzioni.ts (tavole.js)
  const numero = Number(title.match(/Costruzione\s+(\d+)\b/i)?.[1] ?? 0);
  if (numero >= 9) {
    const c = COSTRUZIONI_GEOGEBRA.find((x) => x.numero === numero && !x.href);
    return c
      ? { activity: c.slug, title: c.titolo, iframeTitle: `Animazione GeoGebra: ${c.titolo.toLowerCase()}` }
      : null;
  }
  const constructions: Array<[RegExp, GeoGebraConstructionConfig]> = [
    [
      /Costruzione\s+3\b/i,
      {
        activity: "divisione-segmento",
        title: "Dividi un segmento in 5 parti uguali",
        iframeTitle: "Animazione GeoGebra: divisione di un segmento in cinque parti uguali",
      },
    ],
    [
      /Costruzione\s+4\b/i,
      {
        activity: "perpendicolare-punto-esterno",
        title: "Costruisci la perpendicolare da un punto esterno",
        iframeTitle: "Animazione GeoGebra: perpendicolare da un punto esterno a una retta",
      },
    ],
    [
      /Costruzione\s+5\b/i,
      {
        activity: "triangolo-equilatero",
        title: "Costruisci il triangolo equilatero dato il lato",
        iframeTitle: "Animazione GeoGebra: triangolo equilatero dato il lato",
      },
    ],
    [
      /Costruzione\s+6\b/i,
      {
        activity: "esagono-inscritto",
        title: "Costruisci l’esagono regolare inscritto",
        iframeTitle: "Animazione GeoGebra: esagono regolare inscritto in una circonferenza",
      },
    ],
    [
      /Costruzione\s+7\b/i,
      {
        activity: "quadrato-dato-lato",
        title: "Costruisci il quadrato dato il lato",
        iframeTitle: "Animazione GeoGebra: quadrato dato il lato",
      },
    ],
    [
      /Costruzione\s+8\b/i,
      {
        activity: "pentagono-inscritto",
        title: "Costruisci il pentagono regolare inscritto",
        iframeTitle: "Animazione GeoGebra: pentagono regolare inscritto in una circonferenza",
      },
    ],
  ];

  return constructions.find(([pattern]) => pattern.test(title))?.[1] ?? null;
}

// ── Splitta il body di SPERIMENTA in 3 livelli ───────────────────────────────

function splitSperimentaByLevel(body: string): {
  /** Testo prima del primo livello (avvisi, note di sicurezza), senza il richiamo alla rubrica */
  intro: string;
  levels: { level: DigCompLevel; title: string; body: string }[];
} {
  // Pattern: @@SUBHEAD: ● BASE — ... ; in alcune MC i pallini mancano (@@SUBHEAD:BASE — ...)
  const levelPattern = /(?:@@SUBHEAD:|(?:^|\n)#{2,3}[ \t]*)[●\s]*((?:BASE|INTERMEDIO|AVANZATO)(?=[ \t]*(?:[—–:-]|\n|$))[^\n]*)/g;
  const matches: { index: number; end: number; level: DigCompLevel; title: string }[] = [];
  let m: RegExpExecArray | null;
  while ((m = levelPattern.exec(body)) !== null) {
    const title = m[1].trim();
    const level: DigCompLevel = title.startsWith("AVANZATO") ? "A" : title.startsWith("INTERMEDIO") ? "I" : "F";
    matches.push({ index: m.index, end: levelPattern.lastIndex, level, title });
  }
  if (matches.length === 0) return { intro: "", levels: [{ level: "F", title: "Attività", body }] };

  const intro = body
    .slice(0, matches[0].index)
    .split("\n")
    .filter((l) => !/rubrica|criteri/i.test(l) && !/^\s*-{3,}\s*$/.test(l))
    .join("\n")
    .trim();

  return {
    intro,
    levels: matches.map((match, i) => ({
      level: match.level,
      title: match.title.replace(/^(?:BASE|INTERMEDIO|AVANZATO)[\s—–:-]*/, ""),
      body: body.slice(match.end, matches[i + 1]?.index ?? body.length).trim(),
    })),
  };
}

// ── Immagine illustrativa per paragrafo di ESPLORA (match sul titolo ###) ─────

function normalizeParagraphTitle(t: string): string {
  return t
    .toLowerCase()
    .replace(/[*_`]/g, "")
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function findEsploraImage(images: EsploraImage[], title: string): EsploraImage | undefined {
  if (images.length === 0) return undefined;
  const key = normalizeParagraphTitle(title);
  return images.find((img) => normalizeParagraphTitle(img.paragrafo) === key);
}

// ── Infografiche: in OSSERVA se ne mostra una sola, la versione più recente ────
function isInfografica(v: VisualAsset): boolean {
  return v.label === "Infografica";
}
function bestInfografica(visuals: VisualAsset[]): VisualAsset | undefined {
  const ver = (src: string) => Number(src.match(/_v(\d+)\.\w+$/)?.[1] ?? 0);
  const fmt = (src: string) => (/\.svg$/i.test(src) ? 1 : 0);
  return visuals
    .filter(isInfografica)
    .sort((a, b) => ver(b.src) - ver(a.src) || fmt(a.src) - fmt(b.src) || a.src.localeCompare(b.src))[0];
}

// ── Splitta il body di ESPLORA in sottosezioni ###  ──────────────────────────

function splitEsploraIntoAccordion(body: string): { id: string; title: string; body: string }[] {
  // Divide su @@SUBHEAD: (già normalizzato da cleanMarkdownForReading)
  // Se il testo si apre con il nucleo "In breve", il suo titolo va riconosciuto come sottosezione
  const source = /^@@SUBHEAD:\W*in breve/i.test(body) ? `\n${body}` : body;
  const parts = source.split(/\n@@SUBHEAD:([^\n]+)\n/);
  if (parts.length <= 1) return [{ id: "esplora-0", title: "Leggi", body }];

  const result: { id: string; title: string; body: string }[] = [];
  // parts[0] = testo prima del primo @@SUBHEAD (può essere vuoto)
  if (parts[0].trim()) {
    result.push({ id: "esplora-intro", title: "Introduzione", body: parts[0].trim() });
  }
  for (let i = 1; i < parts.length; i += 2) {
    const title = parts[i]?.trim() ?? "";
    const content = parts[i + 1]?.trim() ?? "";
    if (title && content) {
      result.push({ id: `esplora-${i}`, title, body: content });
    }
  }
  return result.length > 0 ? result : [{ id: "esplora-0", title: "Leggi", body }];
}

// ── Estrae la sezione "Professione del Futuro" dal body di OSSERVA ───────────
// Restituisce il testo completo (legacy), i blocchi per singola professione
// (split sui titoli **in grassetto**) e il body senza la sezione.

interface ProfessioneBlock {
  title: string;
  text: string;
}

function extractProfessioneSection(body: string): {
  professioneText: string;
  professioneBlocks: ProfessioneBlock[];
  bodyWithout: string;
} {
  // Cerca @@SUBHEAD: che contiene "chi lavora", "professione", "2030", "futuro"
  const pattern = /\n@@SUBHEAD:([^\n]*(chi lavora|professione|2030|futuro)[^\n]*)\n([\s\S]*?)(?=\n@@SUBHEAD:|\n---|\s*$)/i;
  const match = body.match(pattern);
  if (!match) return { professioneText: "", professioneBlocks: [], bodyWithout: body };

  const fullMatch = match[0];
  const content = match[3];
  const professioneText = match[1].trim() + "\n" + content.trim(); // titolo + corpo (legacy)

  // Un blocco per ogni '**Titolo professione**' su riga propria
  const titleRe = /^\*\*([^*\n]+)\*\*[ \t]*$/gm;
  const marks: { title: string; start: number; end: number }[] = [];
  let m: RegExpExecArray | null;
  while ((m = titleRe.exec(content)) !== null) {
    marks.push({ title: m[1].trim(), start: m.index, end: titleRe.lastIndex });
  }
  const professioneBlocks: ProfessioneBlock[] = marks.map((mark, i) => ({
    title: mark.title,
    text: content
      .slice(mark.end, i + 1 < marks.length ? marks[i + 1].start : undefined)
      .trim(),
  }));

  const bodyWithout = body.replace(fullMatch, "\n").replace(/\n{3,}/g, "\n\n").trim();
  return { professioneText, professioneBlocks, bodyWithout };
}

// ── Estrae il body grezzo di AGISCI per il RubricaDrawer ────────────────────

function getAgisciRawBody(text: MCTextContent | null): string {
  if (!text) return "";
  const section = text.sections.find((s) => /AGISCI/i.test(s.title));
  return section?.body ?? "";
}

// ── Rimuove la sezione Rubrica dal body AGISCI (già esposta dal RubricaDrawer) ──

function stripRubricaFromBody(body: string): string {
  // Rimuove: heading "Rubrica di valutazione" + tabella Markdown che segue
  return body
    // Rimuove la riga heading della rubrica (es: "### 📋 Rubrica di valutazione")
    .replace(/\n?(?:#{1,4}\s*)?📋\s*Rubrica[^\n]*\n?/gi, "\n")
    // Rimuove il blocco tabella Markdown (righe che iniziano con |)
    .replace(/\n(\|[^\n]+\n)+/g, "\n")
    .trim();
}

// ── Renderer inline Markdown (bold/italic/evidenziatore) — senza dipendenze ──
// ==testo== → tratto di evidenziatore giallo sui concetti chiave (usato in ESPLORA).
// Il contenuto evidenziato può contenere grassetti (reso in modo ricorsivo) e segni = singoli (formule).

function renderInline(value: string): React.ReactNode {
  const nodes: React.ReactNode[] = [];
  const pattern = /(==(?:[^=\n]|=(?!=))+?==|\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(value)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(value.slice(lastIndex, match.index).replace(/\*+/g, ""));
    }
    const token = match[0];
    if (token.startsWith("==")) {
      nodes.push(
        <mark key={match.index} className="evidenziatore">{renderInline(token.slice(2, -2))}</mark>,
      );
    } else {
      const strong = token.startsWith("**");
      const text = strong ? token.slice(2, -2) : token.slice(1, -1);
      nodes.push(
        strong
          ? <strong key={match.index} className="font-black text-slate-950">{text}</strong>
          : <em key={match.index} className="text-slate-800">{text}</em>,
      );
    }
    lastIndex = match.index + token.length;
  }
  if (lastIndex < value.length) nodes.push(value.slice(lastIndex).replace(/\*+/g, ""));
  return nodes;
}

// ── ReadableBodyInTab — renderer semplificato del body dentro i pannelli ─────

function ReadableBodyInTab({ body, compact = false }: { body: string; compact?: boolean }) {
  const blocks = body.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);

  return (
    <div className="reading-flow min-w-0 overflow-hidden text-slate-700">
      {blocks.map((block, idx) => {
        // Callout
        if (block.startsWith("@@CALLOUT:") || block.includes("\n@@CALLOUT:")) {
          const text = block.replace(/@@CALLOUT:/g, "").trim();
          return (
            <CalloutBoxFromText
              key={idx}
              text={text}
              renderInline={renderInline}
            />
          );
        }
        // Codice
        if (block.startsWith("@@CODE:")) {
          return <pre key={idx}><code>{block.replace(/^@@CODE:/, "").trim()}</code></pre>;
        }
        // Subhead — già consumati come titoli accordion in ESPLORA; qui passthrough
        if (block.startsWith("@@SUBHEAD:")) {
          return (
            <h3 key={idx} className="mt-6 text-lg font-black text-slate-950 first:mt-0">
              {renderInline(block.replace(/^@@SUBHEAD:/, "").trim())}
            </h3>
          );
        }

        // Tabella Markdown inline
        if (isTableBlock(block)) {
          return <ReadableTable key={idx} block={block} />;
        }

        // Bullet list (• )
        const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
        if (lines.length > 1 && lines.every((l) => l.startsWith("• "))) {
          return (
            <ul key={idx} className="mt-4 list-disc space-y-2 pl-6 marker:text-brand-700">
              {lines.map((l, li) => <li key={li}>{renderInline(l.replace(/^•\s+/, ""))}</li>)}
            </ul>
          );
        }
        // Ordered list
        if (lines.length > 1 && lines.every((l) => /^\d+\.\s+/.test(l))) {
          return (
            <ol key={idx} className="mt-4 list-decimal space-y-2 pl-6 marker:font-bold marker:text-brand-700">
              {lines.map((l, li) => <li key={li}>{renderInline(l.replace(/^\d+\.\s+/, ""))}</li>)}
            </ol>
          );
        }

        return (
          <p key={idx} className="whitespace-pre-line">
            {renderInline(block)}
          </p>
        );
      })}
    </div>
  );
}

// ── isTableBlock / ReadableTable (copie ridotte dalla page originale) ─────────

function isTableBlock(block: string): boolean {
  const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
  if (lines.length < 2) return false;
  return lines[0].startsWith("|") && lines.some((l) => /^\|?[\s:-]+\|[\s|:-]+$/.test(l));
}

function ReadableTable({ block }: { block: string }) {
  const allLines = block.split("\n").map((l) => l.trim()).filter(Boolean);
  const dataLines = allLines.filter(
    (l) => l.startsWith("|") && !/^\|?[\s:-]+\|[\s|:-]+$/.test(l),
  );
  const rows = dataLines.map((line) =>
    line.split("|").map((c) => c.replace(/\*{1,2}([^*]+)\*{1,2}/g, "$1").trim()).filter((c) => c !== ""),
  );
  const [head, ...body] = rows;
  if (!head) return null;
  return (
    <div className="my-6 overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-left text-sm leading-6">
          <thead className="bg-slate-100 text-slate-900">
            <tr>
              {head.map((cell, i) => (
                <th key={i} className="border-b border-slate-200 px-3 py-2.5 font-black whitespace-nowrap sm:px-4 sm:py-3">
                  {renderInline(cell)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {body.map((row, ri) => (
              <tr key={ri} className="odd:bg-white even:bg-slate-50">
                {row.map((cell, ci) => (
                  <td key={`${ri}-${ci}`} className="border-b border-slate-100 px-3 py-2.5 align-top text-slate-700 sm:px-4 sm:py-3">
                    {renderInline(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── ZonePanel — render di ogni singola zona ───────────────────────────────────

function ZonePanel({
  tabId,
  section,
  mc,
  hookAudioSrc,
  hookTranscript,
  videoPlaylist,
  visuals,
  agisciRawBody,
  areaHex,
  resourcesSummary,
  onNavigate,
  availableZones,
  text,
  quizData,
  flashcards,
  microlearningData,
  deckSlides = [],
  esploraImages = [],
  professioneText,
  professioneBlocks = [],
  appendiceSection,
  onQuizComplete,
  onLabResult,
  onExplorationScene,
  explorationSeen = null,
  giochi = [],
}: {
  tabId: string;
  section: { title: string; body: string } | undefined;
  mc: MC;
  hookAudioSrc: string | null;
  hookTranscript: string | null;
  videoPlaylist: VideoItem[];
  visuals: VisualAsset[];
  agisciRawBody: string;
  areaHex?: string;
  /** P1.3 — risorse aggregate per ResourcesPanel in INNESCA */
  resourcesSummary?: ResourcesSummary;
  /** P1.3 — naviga programmaticamente ad altra zona */
  onNavigate?: (zoneId: string) => void;
  /** Zone presenti nel navigator di questa MC */
  availableZones?: string[];
  text?: MCTextContent | null;
  quizData?: QuizQuestion[] | null;
  flashcards?: FlashcardItem[];
  microlearningData?: MicrolearningInteractives | null;
  /** Slide della presentazione (deck NotebookLM → immagini) mostrate in apertura di ESPLORA */
  deckSlides?: VisualAsset[];
  /** Immagini illustrative per singolo paragrafo di ESPLORA (Canva AI) */
  esploraImages?: EsploraImage[];
  /** Testo narrativo "Professione del Futuro" estratto dal body OSSERVA (legacy, sezione intera) */
  professioneText?: string;
  /** Blocchi narrativi per singola professione (titolo → testo) estratti da OSSERVA */
  professioneBlocks?: ProfessioneBlock[];
  /** Sezione APPENDICE — mostrata solo dentro il tab CLIL */
  appendiceSection?: { title: string; body: string } | null;
  /** Callback al termine del quiz — forwarded a useProgress.recordQuizResult */
  onQuizComplete?: (score: number, total: number, level: "F" | "I" | "A") => void;
  /** Verifica di fine livello del laboratorio interattivo — forwarded a useProgress.recordLabResult */
  onLabResult?: (level: "F" | "I" | "A", score: number, total: number) => void;
  /** Scena raggiunta in un'esplorazione immersiva — forwarded a useProgress.recordExplorationScene */
  onExplorationScene?: (esplorazione: EsplorazioneImmersiva, scena: string) => void;
  /** Scene già visitate dallo studente, per slug dell'esplorazione; null finché i progressi non sono stati letti */
  explorationSeen?: Record<string, string[]> | null;
  /** Giochi della MC, per i tab GIOCA e SPERIMENTA */
  giochi?: Gioco[];
}) {
  // ── GIOCA — gioco della MC ed escape room, non dipende dal Markdown ───────
  if (tabId === "GIOCA") {
    const escape = getEscapeRoom(mc.id);
    return (
      <div className="space-y-10 px-4 py-6 sm:px-6">
        {giochi.map((g) => (
          <GiocoScheda key={g.slug} gioco={g} />
        ))}
        {escape && (
          <section aria-labelledby="gioca-escape-room">
            <p id="gioca-escape-room" className="text-xs font-black uppercase tracking-widest text-slate-500">
              🔐 {giochi.length > 0 ? "E poi l’escape room" : "Escape room"}
            </p>
            <LabInterattivoEmbed mcId={mc.id} kind="escape" />
          </section>
        )}
      </div>
    );
  }

  // ── RIPASSA — non dipende da sezione MD, render sempre ───────────────────
  if (tabId === "RIPASSA") {
    // Seleziona la migliore sketchnote: preferisce playground-densa, poi ripassa-sketchnote base
    const sketchnoteAssets = visuals.filter((v) => v.label === "Ripassa");
    const bestSketchnote =
      sketchnoteAssets.find((v) => v.src.includes("playground-densa")) ??
      sketchnoteAssets[0] ??
      null;

    return (
      <div className="space-y-8 px-4 py-6 sm:px-6">

        {/* Sketchnote di ripasso — visual sintetica degli elementi chiave */}
        {bestSketchnote && (
          <div>
            <p className="mb-3 text-xs font-black uppercase tracking-widest text-slate-500">
              🖊️ Sketchnote di ripasso
            </p>
            <MCVisual asset={bestSketchnote} alt={`Sketchnote di ripasso — ${mc.titolo}`} zoomable />
          </div>
        )}

        {/* Process — passi chiave del concetto */}
        {microlearningData?.process && (
          <div>
            <p className="mb-3 text-xs font-black uppercase tracking-widest text-slate-500">
              🔄 Processo
            </p>
            <ProcessWidget
              titolo={microlearningData.process.titolo}
              steps={microlearningData.process.steps}
              areaHex={areaHex}
            />
          </div>
        )}

        {/* Checklist — attività di verifica pratica */}
        {microlearningData?.checklist && (
          <div>
            <p className="mb-3 text-xs font-black uppercase tracking-widest text-slate-500">
              ✅ Checklist
            </p>
            <ChecklistWidget
              titolo={microlearningData.checklist.titolo}
              istruzione={microlearningData.checklist.istruzione}
              voci={microlearningData.checklist.voci}
              areaHex={areaHex}
            />
          </div>
        )}

        {/* Quiz interattivo */}
        {quizData && quizData.length > 0 && (
          <div>
            <p className="mb-3 text-xs font-black uppercase tracking-widest text-slate-500">
              🎯 Quiz di autovalutazione
            </p>
            <QuizWidget
              mcId={mc.id}
              livello={mc.outputApp.livelloDigComp === "H" ? "A" : mc.outputApp.livelloDigComp as "F" | "I" | "A"}
              quizData={quizData}
              onComplete={onQuizComplete}
            />
          </div>
        )}

        {/* Flashcard deck */}
        {flashcards && flashcards.length > 0 && (
          <div>
            <p className="mb-3 text-xs font-black uppercase tracking-widest text-slate-500">
              🃏 Flashcard
            </p>
            <FlashcardDeck cards={flashcards} mcTitolo={mc.titolo} />
          </div>
        )}

        {!bestSketchnote && !microlearningData && (!quizData || quizData.length === 0) && (!flashcards || flashcards.length === 0) && (
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-8 text-center">
            <p className="text-sm text-slate-500">Contenuti di ripasso in arrivo.</p>
          </div>
        )}
      </div>
    );
  }

  // ── PROFESSIONI DEL FUTURO — tab dedicato dopo RIPASSA ─────────────────
  if (tabId === "PROFESSIONE") {
    // Usa professioni_future (array) se presente, altrimenti fallback su professione_futura
    const profList = mc.professioni_future?.length
      ? mc.professioni_future
      : mc.professione_futura?.titolo
        ? [mc.professione_futura as { titolo: string; orizzonte?: string; descrizione_breve?: string; competenze_chiave?: string[] }]
        : [];

    if (profList.length === 0) {
      return (
        <div className="px-4 py-6 sm:px-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-8 text-center">
            <p className="text-sm text-slate-500">Dati professione non disponibili.</p>
          </div>
        </div>
      );
    }

    return (
      <div className="px-4 py-6 sm:px-6 space-y-2">
        {/* Intro header */}
        <div className="mb-2">
          <p className="text-xs font-black uppercase tracking-widest text-slate-500">
            🚀 Professioni del Futuro — orizzonte 2030
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {profList.length > 1
              ? `${profList.length} ruoli professionali collegati a questa micro-competenza`
              : "Ruolo professionale collegato a questa micro-competenza"}
          </p>
        </div>

        {profList.map((prof, idx) => {
          // Abbina il blocco narrativo alla professione per titolo (case/spazi-insensitive)
          const norm = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();
          const block = professioneBlocks.find((b) => norm(b.title) === norm(prof.titolo));
          // Fallback per la prima card: primo blocco disponibile o testo legacy
          const fallback = idx === 0 ? (professioneBlocks[0]?.text ?? professioneText ?? "") : "";
          return (
            <ProfessioneCard
              key={idx}
              professione={prof}
              professioneText={block?.text ?? fallback}
              mcId={mc.id}
              areaHex={areaHex}
              imageIndex={idx}
            />
          );
        })}
      </div>
    );
  }

  // ── CLIL — AppendiceTech in English (vocabulario + Appendice MD) ──────────
  if (tabId === "CLIL") {
    const terms = mc.clil_termini ?? [];
    return (
      <div className="px-4 py-6 sm:px-6 space-y-8">
        {/* Vocabolario CLIL */}
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-black tracking-tight text-slate-900">
              📎 Tech Vocabulary
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Key technical terms for this unit — Italian · English · IPA pronunciation.
            </p>
          </div>

          {terms.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {terms.map((t, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
                >
                  {/* Fascia colore area */}
                  <div
                    className="h-1.5 w-full"
                    style={{ backgroundColor: areaHex ?? "#94a3b8" }}
                  />
                  <div className="p-4">
                    {/* Italiano */}
                    <p className="mb-0.5 text-xs font-black uppercase tracking-widest text-slate-500">
                      IT
                    </p>
                    <p className="text-sm font-semibold text-slate-600">{t.italiano}</p>

                    {/* English + IPA */}
                    <div className="mt-3 border-t border-slate-100 pt-3">
                      <p className="mb-0.5 text-xs font-black uppercase tracking-widest text-slate-500">
                        EN
                      </p>
                      <p
                        className="text-lg font-black leading-tight"
                        style={{ color: areaHex ?? "#1e293b" }}
                      >
                        {t.inglese}
                      </p>
                      {t.pronuncia_ipa && (
                        <p className="mt-1 font-mono text-xs text-slate-500">
                          {t.pronuncia_ipa}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-8 text-center">
              <p className="text-sm text-slate-500">No CLIL terms available for this unit.</p>
            </div>
          )}
        </div>

        {/* AppendiceTech in English — solo qui dentro il tab CLIL */}
        {appendiceSection && (
          <div className="border-t border-slate-200 pt-6">
            <div className="mb-4 flex items-center gap-2">
              <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-black uppercase tracking-wider text-slate-600">
                📖 AppendiceTech in English
              </span>
              <span className="text-sm font-semibold text-slate-500">
                {appendiceSection.title.replace(/APPENDICE\s*[—-]?\s*/i, "")}
              </span>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-5">
              <ReadableBodyInTab body={appendiceSection.body} />
            </div>
          </div>
        )}
      </div>
    );
  }

  if (!section) {
    return (
      <div className="px-4 py-10 text-center text-slate-500 sm:px-6">
        <p className="text-sm">Contenuto non ancora disponibile.</p>
      </div>
    );
  }

  const body = section.body;

  // ── INNESCA ──────────────────────────────────────────────────────────────
  if (tabId === "INNESCA") {
    const hookTitle = mc.hook_audio?.titolo ?? `Hook audio — ${mc.titolo}`;
    const domanda = mc.hook_audio?.domanda_avvio;
    const flippedVideos = videoPlaylist.slice(0, 3);

    return (
      <div className="space-y-5 px-4 py-6 sm:px-6">
        {hookAudioSrc && (
          <AudioPlayer
            src={hookAudioSrc}
            titolo={hookTitle}
            durata={mc.hook_audio?.durata_min}
            transcript={hookTranscript ?? undefined}
          />
        )}
        {domanda && (
          <p className="rounded-xl border border-yellow-300 bg-yellow-50 px-4 py-3 text-base font-bold leading-snug text-yellow-900 sm:text-lg">
            💬 {domanda}
          </p>
        )}
        <ReadableBodyInTab body={body} />
        {/* Prima la sfida, poi il testo: il laboratorio segue subito l'aggancio */}
        {getLaboratorio(mc.id) && (
          <section aria-label="Prima prova, poi leggi" className="rounded-xl border-2 border-brand-300 bg-brand-50/60 p-4">
            <p className="text-xs font-black uppercase tracking-widest text-brand-800">🎮 Prima prova, poi leggi</p>
            <p className="mt-1 mb-4 text-sm leading-6 text-brand-950">
              Entra nel laboratorio prima di studiare. Se ti blocchi, la risposta è nella scheda ESPLORA: vai a cercarla e torna qui.
            </p>
            <LabInterattivoEmbed mcId={mc.id} onResult={onLabResult} />
          </section>
        )}
        {flippedVideos.length > 0 && <FlippedVideos videos={flippedVideos} />}
        {/* P1.3 — Resources Panel */}
        {resourcesSummary && (
          <ResourcesPanel
            summary={resourcesSummary}
            onNavigate={onNavigate}
            availableZones={availableZones}
            areaHex={areaHex}
            className="mt-2"
          />
        )}
      </div>
    );
  }

  // ── ESPLORA — AccordionSection ────────────────────────────────────────────
  if (tabId === "ESPLORA") {
    const accordionItems = splitEsploraIntoAccordion(body);
    // Il primo paragrafo ### confluisce in "Introduzione": gli assegniamo la prima
    // immagine del manifest se nessun'altra sezione l'ha già agganciata per titolo.
    const introFallbackImage =
      esploraImages[0] &&
      !accordionItems.some((a) => findEsploraImage(esploraImages, a.title) === esploraImages[0])
        ? esploraImages[0]
        : undefined;
    // Formato a due strati: la sottosezione "In breve" è il nucleo, sempre aperto;
    // tutte le altre diventano approfondimenti chiusi ("Per chi vuole di più").
    const nucleo = accordionItems.find((a) => /^\W*in breve/i.test(a.title));
    const approfondimenti = nucleo ? accordionItems.filter((a) => a !== nucleo) : accordionItems;
    const items: AccordionItem[] = approfondimenti.map((ai) => {
      const hasPerpendicularLab =
        mc.id === "MC-DIS-1-01" &&
        /Costruzione\s+1\b/i.test(ai.title) &&
        /Perpendicolare\s+a\s+una\s+retta/i.test(ai.title);
      const hasAngleBisectorLab =
        mc.id === "MC-DIS-1-01" &&
        /Costruzione\s+2\b/i.test(ai.title) &&
        /Bisettrice\s+di\s+un\s+angolo/i.test(ai.title);
      const geogebraConstruction = getGeoGebraConstruction(ai.title);
      const paragraphImage =
        findEsploraImage(esploraImages, ai.title) ??
        (ai.id === "esplora-intro" || (nucleo && ai === approfondimenti[0]) ? introFallbackImage : undefined);
      // Infografiche di processo assegnate a questo paragrafo (lib/infografiche-placement.ts).
      // La prima sottosezione arriva come "Introduzione" con il titolo reale in testa al body.
      const placementTitle =
        ai.id === "esplora-intro"
          ? ai.body.match(/^@@SUBHEAD:([^\n]+)/)?.[1] ?? ai.title
          : ai.title;
      const sectionInfographics = getEsploraInfographics(mc.id, placementTitle, visuals);

      return {
        id: ai.id,
        title: ai.title,
        children: (
          <>
            {hasPerpendicularLab && (
              <GeoGebraPerpendicularEmbed className="mb-6" />
            )}
            {hasAngleBisectorLab && (
              <GeoGebraAngleBisectorEmbed className="mb-6" />
            )}
            {mc.id === "MC-DIS-1-01" && geogebraConstruction && (
              <GeoGebraConstructionEmbed
                activity={geogebraConstruction.activity}
                title={geogebraConstruction.title}
                iframeTitle={geogebraConstruction.iframeTitle}
                className="mb-6"
              />
            )}
            {paragraphImage?.video && (
              <figure className="mb-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
{paragraphImage.video.youtube ? (
                  <div className="relative aspect-video w-full">
                    <iframe
                      className="absolute inset-0 h-full w-full"
                      src={`https://www.youtube-nocookie.com/embed/${paragraphImage.video.youtube}?rel=0&cc_lang_pref=it&hl=it`}
                      title={paragraphImage.video.titolo}
                      loading="lazy"
                      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </div>
                ) : (
                                <video
                  controls
                  playsInline
                  preload="none"
                  poster={paragraphImage.video.poster}
                  className="aspect-video w-full"
                  aria-label={paragraphImage.video.titolo}
                >
                  <source src={paragraphImage.video.src} type="video/mp4" />
                  {paragraphImage.video.sottotitoli && (
                    <track kind="captions" src={paragraphImage.video.sottotitoli} srcLang="it" label="Italiano" />
                  )}
                </video>
                )}
                <figcaption className="bg-slate-50 px-3 py-1.5 text-xs leading-snug text-slate-500">
                  <span className="font-semibold text-slate-700">Video: {paragraphImage.video.titolo}</span>
                  {paragraphImage.video.durata && <> · {paragraphImage.video.durata}</>}
                  {paragraphImage.video.nota && <> · {paragraphImage.video.nota}</>}
                  {(paragraphImage.video.sottotitoli || paragraphImage.video.youtube) && <> Sottotitoli attivabili dal lettore (CC).</>}
                </figcaption>
              </figure>
            )}
            {paragraphImage && (
              <figure className="mb-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                <img
                  src={paragraphImage.src}
                  alt={paragraphImage.alt}
                  className="aspect-video w-full object-cover"
                  loading="lazy"
                />
                <figcaption className="px-3 py-1.5 text-xs leading-snug text-slate-500">
                  {paragraphImage.fonte === "schema"
                    ? "Schema didattico (disegno vettoriale, non generato con IA)"
                    : "Immagine illustrativa generata con IA (Canva)"}
                </figcaption>
              </figure>
            )}
            <ReadableBodyInTab body={ai.body} />
            {sectionInfographics.map((asset) => (
              <MCVisual
                key={asset.src}
                asset={asset}
                alt={`Infografica — ${ai.title}`}
                className="mt-6"
                zoomable
              />
            ))}
          </>
        ),
      };
    });

    // Galleria: solo immagini che non compaiono altrove nella pagina. Esclude la copertina
    // (in cima alla pagina), sketchnote (→ RIPASSA), infografiche (→ OSSERVA o paragrafo ESPLORA), compito (→ AGISCI);
    // le immagini della professione non arrivano qui (→ PROFESSIONI).
    const galleriaAssets = visuals.filter(
      (v, i) => i > 0 && v.label !== "Ripassa" && v.label !== "Compito di Realtà" && !isInfografica(v),
    );

    // Immagini dei paragrafi già mostrate nel testo: non si ripetono in galleria
    const shownInText = new Set(
      accordionItems
        .map((ai) => findEsploraImage(esploraImages, ai.title) ?? (ai.id === "esplora-intro" ? introFallbackImage : undefined))
        .filter(Boolean),
    );
    const galleriaConEsplora: VisualAsset[] = [
      ...galleriaAssets,
      ...esploraImages.filter((img) => !shownInText.has(img)).map((img) => ({
        kind: img.fonte === "schema" ? ("diagram" as const) : ("generated" as const),
        label: img.paragrafo,
        src: img.src,
        prompt: img.fonte === "schema" ? undefined : img.prompt,
        didascalia: img.didascalia,
      })),
    ];

    return (
      <div className="px-4 py-4 sm:px-6">
        {/* Presentazione — deck NotebookLM come carosello di slide, in apertura di ESPLORA */}
        {deckSlides.length > 0 && (
          <div className="mb-8">
            <p className="mb-3 text-xs font-black uppercase tracking-widest text-slate-500">
              📽️ Presentazione — esplora con le slide
            </p>
            <MCImageCarousel visuals={deckSlides} mcTitolo={mc.titolo} />
          </div>
        )}
        {nucleo && (
          <section aria-label="In breve" className="mb-8 rounded-xl border-l-4 bg-white px-1 py-1 sm:px-4" style={{ borderColor: areaHex }}>
            <h3 className="text-xl font-black tracking-tight text-slate-950">🎯 In breve: quello che devi sapere</h3>
            <ReadableBodyInTab body={nucleo.body} />
          </section>
        )}
        {nucleo && items.length > 0 && (
          <p className="mb-2 text-xs font-black uppercase tracking-widest text-slate-500">
            🔎 Per chi vuole di più — approfondimenti
          </p>
        )}
        <AccordionSection items={items} defaultFirstOpen={!nucleo} areaHex={areaHex} />
        {/* Galleria visuale — solo immagini non mostrate altrove nella pagina */}
        {galleriaConEsplora.length > 0 && (
          <div className="mt-8">
            <p className="mb-4 text-xs font-black uppercase tracking-wide text-slate-500">Galleria visuale</p>
            <MCImageCarousel visuals={galleriaConEsplora} mcTitolo={mc.titolo} />
          </div>
        )}
      </div>
    );
  }

  // ── OSSERVA ───────────────────────────────────────────────────────────────
  if (tabId === "OSSERVA") {
    // Infografiche del processo produttivo — osservare come funziona nella realtà
    // MC configurate in lib/infografiche-placement.ts: solo quelle assegnate a OSSERVA;
    // le altre: una sola infografica, la versione più recente
    const best = bestInfografica(visuals);
    const processoAssets = getOsservaInfographics(mc.id, visuals) ?? (best ? [best] : []);
    // Esplorazioni immersive collegate alla MC (lib/esplorazioni.ts): in cima, si osserva l'impianto prima di leggerne
    const esplorazioni = getEsplorazioni(mc.id);

    return (
      <div className="px-4 py-6 sm:px-6 space-y-8">
        {esplorazioni.map((e) => (
          <EsplorazioneEmbed
            key={e.slug}
            esplorazione={e}
            viste={explorationSeen ? (explorationSeen[e.slug] ?? []) : null}
            onScene={onExplorationScene}
          />
        ))}
        {getDioramiSoli(mc.id).map((d) => (
          <DioramaCard key={d.slug} diorama={d} />
        ))}

        {/* Infografica del processo — in cima, prima del testo */}
        {processoAssets.length > 0 && (
          <div>
            <p className="mb-3 text-xs font-black uppercase tracking-widest text-slate-500">
              🏭 Il processo in dettaglio
            </p>
            {processoAssets.map((asset, i) => (
              <MCVisual key={i} asset={asset} alt={`Processo — ${mc.titolo}`} className={i > 0 ? "mt-4" : ""} zoomable />
            ))}
          </div>
        )}

        {/* Il body arriva già senza la sezione Professione (estratta in MCPageClient) */}
        <ReadableBodyInTab body={body} />

        {/* Gallery video YouTube — 9 video */}
        {videoPlaylist.length > 3 && (
          <div>
            <VideoGallery videos={videoPlaylist.slice(3, 12)} mcTitolo={mc.titolo} />
          </div>
        )}
      </div>
    );
  }

  // ── SPERIMENTA — LevelTabs ────────────────────────────────────────────────
  if (tabId === "SPERIMENTA") {
    const { intro, levels } = splitSperimentaByLevel(body);
    const mcLevel = mc.outputApp.livelloDigComp === "H" ? "A" : (mc.outputApp.livelloDigComp as DigCompLevel);
    const dotsMap: Record<DigCompLevel, string> = { F: "●", I: "●●", A: "●●●" };
    const lab = getLaboratorio(mc.id);
    const hasStrumenti = mc.id === MC_OFFICINA || ["MC-DIS-2-01", "MC-DIS-2-02", "MC-DIS-3-01"].includes(mc.id);

    const levelTabs = levels.map((ls) => ({
      level: ls.level,
      label: LEVEL_LABEL[ls.level],
      dots: dotsMap[ls.level],
      children: (
        <>
          <h3 className="mb-4 text-lg font-black leading-snug text-slate-950 sm:text-xl">{ls.title}</h3>
          <ReadableBodyInTab body={ls.body} compact />
        </>
      ),
    }));

    return (
      <div className="space-y-10 px-4 py-6 sm:px-6">
        {/* 1. Le attività: sono il cuore della zona e vengono per prime */}
        <section aria-labelledby="sperimenta-attivita">
          <h2 id="sperimenta-attivita" className="text-xl font-black tracking-tight text-slate-950">
            {levelTabs.length > 1 ? "Scegli il tuo livello" : "Attività"}
          </h2>
          <p className="mb-4 mt-1 text-sm leading-6 text-slate-600">
            Prima di iniziare leggi la rubrica: dice come sarà valutato il lavoro.
            {onNavigate && (
              <>
                {" "}
                <button type="button" onClick={() => onNavigate("AGISCI")} className="font-bold text-slate-800 underline underline-offset-2">
                  Vai alla rubrica in AGISCI
                </button>
              </>
            )}
          </p>
          {intro && (
            <div className="mb-4">
              <ReadableBodyInTab body={intro} compact />
            </div>
          )}
          {levelTabs.length > 1 ? (
            <LevelTabs tabs={levelTabs} defaultLevel={mcLevel} />
          ) : (
            <ReadableBodyInTab body={body} compact />
          )}
        </section>

        {/* 2. Gli strumenti di disegno, solo nelle MC che li hanno */}
        {hasStrumenti && (
          <section aria-labelledby="sperimenta-strumenti">
            <h2 id="sperimenta-strumenti" className="mb-4 text-xl font-black tracking-tight text-slate-950">
              Strumenti per disegnare
            </h2>
            {mc.id === MC_OFFICINA && <OfficinaMotiviEmbed />}
            {mc.id === "MC-DIS-2-01" && <ProiezioniCallout className="mb-6" />}
            {(mc.id === "MC-DIS-2-02" || mc.id === "MC-DIS-3-01") && <AssonometrieCallout />}
            {mc.id === "MC-DIS-2-01" && <GeoGebraOrthographicProjectionEmbed />}
          </section>
        )}

        {/* 3. Laboratorio e gioco: due schede con immagine che portano alla loro zona */}
        {onNavigate && (lab || giochi.length > 0) && (
          <section aria-labelledby="sperimenta-schermo">
            <h2 id="sperimenta-schermo" className="mb-4 text-xl font-black tracking-tight text-slate-950">
              Continua sullo schermo
            </h2>
            <div className={cx("grid gap-4 sm:grid-cols-2", giochi.length > 1 && "xl:grid-cols-3")}>
              {giochi.map((gioco) => (
                <SchedaRimando
                  key={gioco.slug}
                  tipo={`Gioco · ${gioco.meccanica}`}
                  titolo={gioco.titolo}
                  testo={gioco.pitch}
                  immagine={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/assets/giochi/${gioco.copertina}`}
                  azione="Vai a GIOCA"
                  onClick={() => onNavigate("GIOCA")}
                />
              ))}
              {lab && (
                <SchedaRimando
                  tipo={`Laboratorio · ${lab.archetipo}`}
                  titolo={lab.titolo}
                  testo={lab.descrizione}
                  immagine={labCover(mc.id)?.src}
                  azione="Vai al laboratorio in INNESCA"
                  onClick={() => onNavigate("INNESCA")}
                />
              )}
            </div>
          </section>
        )}
      </div>
    );
  }

  // ── AGISCI ────────────────────────────────────────────────────────────────
  if (tabId === "AGISCI") {
    const bodyWithoutRubrica = stripRubricaFromBody(body);
    // Supporta sia un singolo compito_realta (stringa) sia l'array compiti_realta
    const compiti: string[] = mc.compiti_realta?.length
      ? mc.compiti_realta
      : mc.compito_realta
        ? [mc.compito_realta]
        : [];

    return (
      <div className="space-y-6 px-4 py-6 sm:px-6">

        {/* ── Compito/i di Realtà ─────────────────────────────────────────── */}
        {compiti.length > 0 && (
          <div>
            <p className="mb-3 text-xs font-black uppercase tracking-widest text-slate-500">
              🎯 {compiti.length > 1 ? "Compiti di Realtà" : "Compito di Realtà"}
            </p>
            <div className="space-y-3">
              {compiti.map((c, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-amber-200 bg-amber-50 p-4"
                  style={{ borderLeftColor: areaHex ?? "#f59e0b", borderLeftWidth: 4 }}
                >
                  {compiti.length > 1 && (
                    <p className="mb-1 text-xs font-black uppercase tracking-widest text-amber-500">
                      Compito {i + 1}
                    </p>
                  )}
                  <p className="text-sm font-bold leading-6 text-amber-950">{c}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Visual compito di realtà ─────────────────────────────────── */}
        {(() => {
          const compitoAsset = visuals.find((v) => v.label === "Compito di Realtà");
          return compitoAsset ? (
            <div>
              <MCVisual
                asset={compitoAsset}
                alt={`Scenario del compito di realtà — ${mc.titolo}`}
                zoomable
              />
            </div>
          ) : null;
        })()}

        {/* ── Differenziazione ────────────────────────────────────────────── */}
        {mc.note_didattiche && (
          <div>
            <p className="mb-3 text-xs font-black uppercase tracking-widest text-slate-500">
              ⚖️ Differenziazione
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                <p className="mb-1.5 text-xs font-black uppercase tracking-widest text-blue-600">
                  ● Base
                </p>
                <p className="text-sm leading-6 text-blue-900">{mc.note_didattiche.base}</p>
              </div>
              <div className="rounded-xl border border-orange-100 bg-orange-50 p-4">
                <p className="mb-1.5 text-xs font-black uppercase tracking-widest text-orange-600">
                  ●●● Avanzato
                </p>
                <p className="text-sm leading-6 text-orange-900">{mc.note_didattiche.avanzato}</p>
              </div>
            </div>
          </div>
        )}

        {/* ── Rubrica + corpo AGISCI dal markdown ─────────────────────────── */}
        <div>
          <div className="mb-6">
            <RubricaDrawer agisciBody={agisciRawBody} areaHex={areaHex} />
          </div>
          <ReadableBodyInTab body={bodyWithoutRubrica} />
        </div>
      </div>
    );
  }

  // Fallback
  return (
    <div className="px-4 py-6 sm:px-6">
      <ReadableBodyInTab body={body} />
    </div>
  );
}

const LEVEL_LABEL: Record<DigCompLevel, string> = {
  F: "Base",
  I: "Intermedio",
  A: "Avanzato",
};

// ── Componente principale ────────────────────────────────────────────────────

export function MCPageClient({
  mc,
  areaHex,
  text,
  hookAudioSrc,
  hookTranscript,
  quizData,
  flashcards,
  videoPlaylist,
  visuals,
  microlearningData,
  deckSlides = [],
  esploraImages = [],
  sdgIndex = [],
  giochi = [],
}: MCPageClientProps) {
  // Pre-computa la sezione APPENDICE (fuori dai 5 tab)
  const appendiceSection = useMemo(() => {
    if (!text) return null;
    return text.sections.find((s) => /APPENDICE/i.test(s.title)) ?? null;
  }, [text]);

  // Mappa le sezioni per tabId — esclude APPENDICE e NOTE DI EDITING
  const sectionMap = useMemo(() => {
    if (!text) return new Map<string, { title: string; body: string }>();
    const map = new Map<string, { title: string; body: string }>();
    for (const s of text.sections) {
      const tabId = sectionToTabId(s.title);
      if (!tabId) continue;
      // Alcune MC hanno due sezioni SPERIMENTA (la seconda è «SPERIMENTA — avanzato»): si leggono di seguito,
      // altrimenti la seconda cancellerebbe le attività sui tre livelli
      const prev = map.get(tabId);
      map.set(tabId, prev && tabId === "SPERIMENTA" ? { ...prev, body: `${prev.body}\n\n${s.body}` } : s);
    }
    return map;
  }, [text]);

  // Estrae il blocco "Professione del Futuro" da OSSERVA e lo rimuove dal body:
  // il blocco viene spostato nella sezione standalone sotto il navigator.
  const { professioneText, professioneBlocks, sectionMapClean } = useMemo(() => {
    const osserva = sectionMap.get("OSSERVA");
    const hasProf = !!(mc.professioni_future?.length || mc.professione_futura?.titolo);
    if (!osserva?.body || !hasProf) {
      return {
        professioneText: "",
        professioneBlocks: [] as ProfessioneBlock[],
        sectionMapClean: sectionMap,
      };
    }
    const extracted = extractProfessioneSection(osserva.body);
    const map = new Map(sectionMap);
    map.set("OSSERVA", { ...osserva, body: extracted.bodyWithout });
    return {
      professioneText: extracted.professioneText,
      professioneBlocks: extracted.professioneBlocks,
      sectionMapClean: map,
    };
  }, [sectionMap, mc.professioni_future, mc.professione_futura]);

  // Tab con contenuto MD + tab speciali (non dipendono dal Markdown)
  const availableTabs = ZONE_TABS.filter((tab) => {
    if (tab.id === "RIPASSA") return true;
    if (tab.id === "GIOCA") return giochi.length > 0 || !!getEscapeRoom(mc.id);
    if (tab.id === "PROFESSIONE") return !!(mc.professioni_future?.length || mc.professione_futura?.titolo);
    if (tab.id === "CLIL") return (mc.clil_termini?.length ?? 0) > 0 || !!appendiceSection;
    return sectionMapClean.has(tab.id);
  });
  const tabs = availableTabs.length > 0 ? availableTabs : ZONE_TABS;

  const agisciRawBody = getAgisciRawBody(text);
  const mcLevel = mc.outputApp.livelloDigComp === "H" ? "A" : (mc.outputApp.livelloDigComp as DigCompLevel);

  // ── Tracking progressi studente ──────────────────────────────────────────
  const { store, hydrated, markVisited, recordQuizResult, recordLabResult, recordExplorationScene } = useProgress();

  // ── Badge unlock detection ────────────────────────────────────────────────
  const { newlyUnlocked, clearUnlocked } = useBadgeUnlock(store, sdgIndex, hydrated);
  const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  // Segna la MC come visitata al primo caricamento
  useEffect(() => {
    markVisited(mc.id, mcLevel);
  }, [mc.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleQuizComplete = useCallback(
    (score: number, total: number, level: "F" | "I" | "A") => {
      recordQuizResult(mc.id, score, total, level);
    },
    [mc.id, recordQuizResult],
  );

  const handleLabResult = useCallback(
    (level: "F" | "I" | "A", score: number, total: number) => {
      recordLabResult(mc.id, level, score, total);
    },
    [mc.id, recordLabResult],
  );

  const handleExplorationScene = useCallback(
    (esplorazione: EsplorazioneImmersiva, scena: string) => {
      recordExplorationScene(esplorazione.mcId, esplorazione.slug, scena, mcLevel);
    },
    [recordExplorationScene, mcLevel],
  );

  // Scene già visitate dallo studente nelle esplorazioni: l'iframe le chiede all'avvio
  const explorationSeen = useMemo(
    () =>
      hydrated
        ? Object.fromEntries(Object.entries(store.esplorazioni ?? {}).map(([slug, p]) => [slug, p.scene]))
        : null,
    [hydrated, store.esplorazioni],
  );

  // Scroll al top ad ogni apertura di pagina MC
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [mc.id]);

  // P1.3 — stato navigazione condiviso per ResourcesPanel.onNavigate
  const [forcedTab, setForcedTab] = useState<string | null>(null);
  const navigateToTab = useCallback((tabId: string) => setForcedTab(tabId), []);

  // Collegamenti diretti a una scheda (es. /mc/MC-XXX/#ripassa): usati dai codici QR del libro in PDF
  useEffect(() => {
    const apply = () => {
      const h = window.location.hash.replace("#", "").toUpperCase();
      const id = h === "PROFESSIONI" ? "PROFESSIONE" : h === "QUIZ" ? "RIPASSA" : h === "GIOCO" || h === "GIOCHI" || h === "ESCAPE" ? "GIOCA" : h;
      if (ZONE_TABS.some((z) => z.id === id)) setForcedTab(id);
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, [mc.id]);

  // Contatori risorse per ResourcesPanel
  const resourcesSummary = useMemo<ResourcesSummary>(() => {
    const esploraBody = sectionMapClean.get("ESPLORA")?.body;
    const esploraParagraphs = esploraBody ? splitEsploraIntoAccordion(esploraBody) : [];
    const geogebraCount =
      (mc.id === "MC-DIS-1-01"
        ? esploraParagraphs.filter(
            (p) =>
              (/Costruzione\s+1\b/i.test(p.title) && /Perpendicolare\s+a\s+una\s+retta/i.test(p.title)) ||
              (/Costruzione\s+2\b/i.test(p.title) && /Bisettrice\s+di\s+un\s+angolo/i.test(p.title)) ||
              !!getGeoGebraConstruction(p.title),
          ).length
        : 0) + (mc.id === "MC-DIS-2-01" ? 1 : 0);
    const lab = getLaboratorio(mc.id);
    const esc = getEscapeRoom(mc.id);
    return {
      hasAudio: !!hookAudioSrc,
      videoCount: videoPlaylist.length,
      esploraParagraphCount: esploraParagraphs.length,
      esploraImageCount: esploraImages.filter((i) => i.fonte !== "schema").length,
      schemaCount: esploraImages.filter((i) => i.fonte === "schema").length,
      esploraVideoCount: esploraImages.filter((i) => !!i.video).length,
      deckSlideCount: deckSlides.length,
      geogebraCount,
      visualCount: visuals.filter(
        (v, i) => i > 0 && v.label !== "Ripassa" && v.label !== "Compito di Realtà" && !isInfografica(v),
      ).length,
      hasInfografica: (getOsservaInfographics(mc.id, visuals)?.length ?? (bestInfografica(visuals) ? 1 : 0)) > 0,
      esploraInfograficaCount: countEsploraInfographics(mc.id, visuals),
      laboratorio: lab ? { titolo: lab.titolo, archetipo: lab.archetipo } : null,
      escapeRoom: esc ? { titolo: esc.titolo } : null,
      giochi: giochi.map((g) => ({ titolo: g.titolo, meccanica: g.meccanica })),
      hasCompito: sectionMapClean.has("AGISCI"),
      microlearningCount: (microlearningData?.process ? 1 : 0) + (microlearningData?.checklist ? 1 : 0),
      quizCount: quizData ? quizData.length : 0,
      flashcardCount: flashcards.length,
      professioniCount: mc.professioni_future?.length || (mc.professione_futura?.titolo ? 1 : 0),
      clilCount: mc.clil_termini?.length ?? 0,
      hasAppendice: !!appendiceSection,
    };
  }, [hookAudioSrc, videoPlaylist, flashcards, quizData, visuals, deckSlides, esploraImages, microlearningData, sectionMapClean, appendiceSection, mc, giochi]);

  return (
    <div className="flex flex-col">
      {/* ── Badge unlock toast ── */}
      {newlyUnlocked && (
        <BadgeUnlockToast
          badge={newlyUnlocked}
          onClose={clearUnlocked}
          publicBasePath={publicBasePath}
        />
      )}

      {/* ── 5-zone navigator ── */}
      <MCNavigator
        tabs={tabs}
        areaHex={areaHex}
        forcedActiveId={forcedTab}
        onForcedTabConsumed={() => setForcedTab(null)}
        trailing={<MCRailToggle action="show" />}
      >
        {(activeId) => (
          <ZonePanel
            tabId={activeId}
            section={sectionMapClean.get(activeId)}
            mc={mc}
            hookAudioSrc={hookAudioSrc}
            hookTranscript={hookTranscript}
            videoPlaylist={videoPlaylist}
            visuals={visuals}
            agisciRawBody={agisciRawBody}
            areaHex={areaHex}
            resourcesSummary={resourcesSummary}
            onNavigate={navigateToTab}
            availableZones={tabs.map((t) => t.id)}
            text={text}
            quizData={quizData}
            flashcards={flashcards}
            microlearningData={microlearningData}
            deckSlides={deckSlides}
            esploraImages={esploraImages}
            professioneText={professioneText}
            professioneBlocks={professioneBlocks}
            appendiceSection={appendiceSection}
            onQuizComplete={handleQuizComplete}
            onLabResult={handleLabResult}
            onExplorationScene={handleExplorationScene}
            explorationSeen={explorationSeen}
            giochi={giochi}
          />
        )}
      </MCNavigator>
    </div>
  );
}
