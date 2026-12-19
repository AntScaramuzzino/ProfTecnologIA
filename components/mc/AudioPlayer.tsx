"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { HookTranscript } from "@/lib/hook-transcript";

interface AudioPlayerProps {
  src: string;
  titolo: string;
  durata?: number;             // minuti stimati
  transcript?: HookTranscript; // trascrizione (CARBLE-CDD criterio L), con i tempi quando ci sono
}

const VELOCITA = [1, 1.25, 1.5, 0.75];
const CHIAVE_VELOCITA = "hook-audio:velocita";
const CHIAVE_TRASCRIZIONE = "hook-audio:trascrizione";

function leggi(chiave: string): string | null {
  try { return window.localStorage.getItem(chiave); } catch { return null; }
}
function scrivi(chiave: string, valore: string) {
  try { window.localStorage.setItem(chiave, valore); } catch { /* memoria non disponibile */ }
}

function fmt(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) sec = 0;
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function fmtVelocita(v: number) {
  return `${v.toString().replace(".", ",")}×`;
}

export default function AudioPlayer({ src, titolo, durata, transcript }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const pannelloRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [current, setCurrent] = useState(0);   // secondi
  const [duration, setDuration] = useState(0); // secondi
  const [loaded, setLoaded] = useState(false);
  const [errore, setErrore] = useState(false);
  const [velocita, setVelocita] = useState(1);

  // Paragrafi in fila, con il blocco di appartenenza
  const paragrafi = useMemo(
    () => (transcript?.blocchi ?? []).flatMap((b, bi) => b.map((p, pi) => ({ ...p, primoDelBlocco: pi === 0 && bi > 0 }))),
    [transcript],
  );

  // I tempi valgono solo se sono stati calcolati su questo stesso file audio
  const sincronizzata = useMemo(() => {
    if (!loaded || paragrafi.length === 0) return false;
    if (!paragrafi.every((p) => typeof p.t === "number")) return false;
    if (typeof transcript?.durata === "number" && Math.abs(transcript.durata - duration) > 1.5) return false;
    return true;
  }, [loaded, paragrafi, transcript, duration]);

  const attivo = useMemo(() => {
    if (!sincronizzata || (!playing && current === 0)) return -1;
    let i = -1;
    for (let k = 0; k < paragrafi.length; k++) {
      if ((paragrafi[k].t as number) <= current + 0.05) i = k; else break;
    }
    return i;
  }, [sincronizzata, paragrafi, current, playing]);

  // Preferenze ricordate sul dispositivo
  useEffect(() => {
    const v = Number(leggi(CHIAVE_VELOCITA));
    if (VELOCITA.includes(v)) setVelocita(v);
    if (leggi(CHIAVE_TRASCRIZIONE) === "1") setShowTranscript(true);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.playbackRate = velocita;
  }, [velocita, loaded]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onLoaded = () => { setDuration(audio.duration); setLoaded(true); };
    const onTime = () => setCurrent(audio.currentTime);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => { setPlaying(false); audio.currentTime = 0; setCurrent(0); };
    const onError = () => { setErrore(true); setPlaying(false); };

    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);
    if (audio.readyState >= 1) onLoaded();
    return () => {
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
    };
  }, []);

  // Il paragrafo in lettura resta visibile dentro il riquadro (senza spostare la pagina)
  useEffect(() => {
    const pannello = pannelloRef.current;
    if (!pannello || attivo < 0 || !playing) return;
    const el = pannello.querySelector<HTMLElement>(`[data-par="${attivo}"]`);
    if (!el) return;
    const sopra = el.offsetTop; // il riquadro è `relative`: offsetTop è già riferito a lui
    const visibile = sopra >= pannello.scrollTop && sopra + el.offsetHeight <= pannello.scrollTop + pannello.clientHeight;
    if (visibile) return;
    const ridotto = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    pannello.scrollTo({ top: Math.max(sopra - pannello.clientHeight / 3, 0), behavior: ridotto ? "auto" : "smooth" });
  }, [attivo, playing]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }, []);

  function vaiA(sec: number, avvia = false) {
    const audio = audioRef.current;
    if (!audio) return;
    const max = Number.isFinite(audio.duration) ? audio.duration : sec;
    audio.currentTime = Math.min(Math.max(sec, 0), max);
    setCurrent(audio.currentTime);
    if (avvia && audio.paused) audio.play().catch(() => setPlaying(false));
  }

  function cambiaVelocita() {
    const prossima = VELOCITA[(VELOCITA.indexOf(velocita) + 1) % VELOCITA.length];
    setVelocita(prossima);
    scrivi(CHIAVE_VELOCITA, String(prossima));
  }

  function toggleTranscript() {
    const apri = !showTranscript;
    setShowTranscript(apri);
    scrivi(CHIAVE_TRASCRIZIONE, apri ? "1" : "0");
  }

  const pulsanteSalto =
    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-orange-700 transition hover:bg-orange-100 active:scale-95 disabled:opacity-40";

  return (
    <div className="mt-3 rounded-xl border border-orange-200 bg-orange-50 p-4 sm:mt-4">
      <audio ref={audioRef} src={src} preload="metadata" />

      {/* Intestazione */}
      <div className="mb-3 flex items-start gap-3">
        <span className="mt-0.5 text-xl" aria-hidden="true">🎙️</span>
        <div className="min-w-0">
          <p className="text-xs font-black uppercase tracking-wide text-orange-700">
            Hook audio
          </p>
          <p className="text-sm font-bold leading-snug text-slate-800 sm:text-base">{titolo}</p>
          {durata && !loaded && !errore && (
            <p className="text-xs text-slate-600">~{durata} min</p>
          )}
        </div>
      </div>

      {errore ? (
        <p role="alert" className="rounded-lg bg-white px-3 py-2 text-sm text-slate-700">
          L&apos;audio non si riesce a caricare.{paragrafi.length > 0 ? " Puoi leggere il testo qui sotto." : ""}
        </p>
      ) : (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
          <button type="button" onClick={() => vaiA(current - 10)} disabled={!loaded} className={pulsanteSalto} aria-label="Indietro di 10 secondi">
            −10
          </button>
          <button
            type="button"
            onClick={togglePlay}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-600 text-white shadow-sm transition hover:bg-orange-700 active:scale-95"
            aria-label={playing ? "Pausa" : "Ascolta"}
          >
            {playing ? (
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                <rect x="5" y="4" width="3" height="12" rx="1" />
                <rect x="12" y="4" width="3" height="12" rx="1" />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 translate-x-0.5" aria-hidden="true">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
            )}
          </button>
          <button type="button" onClick={() => vaiA(current + 10)} disabled={!loaded} className={pulsanteSalto} aria-label="Avanti di 10 secondi">
            +10
          </button>

          {/* Barra di avanzamento: si usa anche da tastiera */}
          <div className="order-last flex min-w-0 basis-full flex-col gap-1 sm:order-none sm:flex-1 sm:basis-0">
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={1}
              value={Math.min(current, duration || 0)}
              onChange={(e) => vaiA(Number(e.target.value))}
              disabled={!loaded}
              aria-label="Posizione nell'audio"
              aria-valuetext={`${fmt(current)} di ${fmt(duration)}`}
              className="h-2 w-full cursor-pointer accent-orange-600"
            />
            <div className="flex justify-between text-xs tabular-nums text-slate-600">
              <span>{fmt(current)}</span>
              <span>{loaded ? fmt(duration) : durata ? `~${durata} min` : ""}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={cambiaVelocita}
            className="ml-auto h-9 shrink-0 rounded-full border border-orange-300 bg-white px-3 text-xs font-bold tabular-nums text-orange-700 transition hover:bg-orange-100 sm:ml-0"
            aria-label={`Velocità ${fmtVelocita(velocita)}: cambia`}
          >
            {fmtVelocita(velocita)}
          </button>
        </div>
      )}

      {/* Trascrizione — accessibilità (CARBLE-CDD criterio L) */}
      {paragrafi.length > 0 && (
        <div className="mt-3 border-t border-orange-200 pt-3">
          {!errore && (
            <button
              type="button"
              onClick={toggleTranscript}
              className="flex w-full items-center justify-between gap-3 text-left text-sm font-semibold text-orange-700 hover:text-orange-900"
              aria-expanded={showTranscript}
            >
              <span>
                📄 {showTranscript ? "Nascondi il testo" : sincronizzata ? "Leggi mentre ascolti" : "Leggi la trascrizione"}
              </span>
              <span aria-hidden="true">{showTranscript ? "▲" : "▼"}</span>
            </button>
          )}
          {(showTranscript || errore) && (
            <div
              ref={pannelloRef}
              className="relative mt-3 max-h-80 overflow-y-auto rounded-lg bg-white p-3 text-[15px] leading-7 text-slate-800 shadow-inner sm:p-4 sm:text-base sm:leading-8"
            >
              {sincronizzata && (
                <p className="mb-2 text-xs text-slate-500">Tocca una frase per ascoltare da lì.</p>
              )}
              {paragrafi.map((p, i) => {
                const stacco = p.primoDelBlocco ? "mt-4" : "";
                if (!sincronizzata) {
                  return (
                    <p key={i} data-par={i} className={`px-2 py-0.5 ${stacco}`}>
                      {p.testo}
                    </p>
                  );
                }
                const eAttivo = i === attivo;
                return (
                  <button
                    key={i}
                    type="button"
                    data-par={i}
                    onClick={() => vaiA(p.t as number, true)}
                    aria-current={eAttivo ? "true" : undefined}
                    className={`block w-full rounded-md border-l-4 px-2 py-0.5 text-left transition-colors ${stacco} ${
                      eAttivo
                        ? "border-orange-500 bg-yellow-100 font-semibold text-slate-900"
                        : "border-transparent hover:bg-orange-50"
                    }`}
                  >
                    {p.testo}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
