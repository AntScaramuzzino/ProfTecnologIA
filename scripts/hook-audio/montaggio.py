#!/usr/bin/env python3
"""Monta gli hook audio registrati a blocchi e li pubblica nel sito.

Uso: python3 scripts/hook-audio/montaggio.py <cartella con gli audio>

Cerca in tutta la cartella i file MC-XXX-N-NN_b1 ... _b5 (.wav, .mp3, .flac, .m4a, .ogg).
Per ogni MC completa: toglie il silenzio in testa e in coda a ogni blocco, li unisce con una
pausa di 0,7 s, uniforma il volume, salva public/assets/audio/<MC>_hook-audio.mp3,
calcola i tempi della trascrizione (inizio dei blocchi esatto, paragrafi dai silenzi),
aggiorna la durata nel JSON della MC e toglie il marcatore AUDIO-DA-REGISTRARE.
"""
import sys, os, re, glob, subprocess, tempfile
sys.path.insert(0, os.path.dirname(__file__))
from comune import *

PAUSA = 0.7
sorgente = sys.argv[1]
trovati = {}
for f in glob.glob(os.path.join(sorgente, "**", "*"), recursive=True):
    m = re.match(r"^(MC-[A-Z]{3}-\d-\d{2})_b(\d)\.(wav|mp3|flac|m4a|ogg)$", os.path.basename(f), re.I)
    if m:
        trovati.setdefault(m.group(1).upper(), {})[int(m.group(2))] = f


def ff(*a):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *a], capture_output=True, text=True)
    if r.returncode:
        raise RuntimeError(r.stderr[-400:])


fatte, incomplete = [], []
for mc in sorted(trovati):
    blocchi = leggi_blocchi(mc)
    if sorted(trovati[mc]) != list(range(1, len(blocchi) + 1)):
        incomplete.append(f"{mc} (blocchi presenti: {sorted(trovati[mc])})")
        continue
    with tempfile.TemporaryDirectory() as tmp:
        pezzi, confini, t = [], [], 0.0
        for n in range(1, len(blocchi) + 1):
            p = os.path.join(tmp, f"b{n}.wav")
            taglio = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05"
            ff("-i", trovati[mc][n], "-af", f"{taglio},areverse,{taglio},areverse", "-ar", "44100", "-ac", "1", p)
            d = durata(p)
            confini.append((t, t + d))
            t += d + PAUSA
            pezzi.append(p)
        sil = os.path.join(tmp, "sil.wav")
        ff("-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", str(PAUSA), sil)
        lista = os.path.join(tmp, "lista.txt")
        with open(lista, "w") as f:
            for i, p in enumerate(pezzi):
                f.write(f"file '{p}'\n")
                if i < len(pezzi) - 1:
                    f.write(f"file '{sil}'\n")
        unito = os.path.join(tmp, "unito.wav")
        ff("-f", "concat", "-safe", "0", "-i", lista, "-c", "copy", unito)
        finale = os.path.join(AUDIO, f"{mc}_hook-audio.mp3")
        # volume uniforme: guadagno costante verso -16 LUFS (non altera la durata)
        mis = subprocess.run(["ffmpeg", "-hide_banner", "-i", unito, "-af", "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json",
                              "-f", "null", "-"], capture_output=True, text=True).stderr
        i_mis = re.search(r'"input_i"\s*:\s*"(-?[\d.]+)"', mis)
        tp = re.search(r'"input_tp"\s*:\s*"(-?[\d.]+)"', mis)
        guadagno = 0.0
        if i_mis and tp:
            guadagno = min(-16 - float(i_mis.group(1)), -1.5 - float(tp.group(1)))
        ff("-i", unito, "-af", f"volume={guadagno:.2f}dB", "-ac", "1", "-ar", "44100", "-b:a", "64k", finale)
        scala = durata(finale) / durata(unito)
        out = []
        for (a, b), (_, ps) in zip(confini, blocchi):
            tempi = allinea(unito, ps, a, b)
            tempi[0] = round(a, 2)
            out.append([(round(x * scala, 2), p) for x, p in zip(tempi, ps)])
        tot = durata(finale)
        scrivi_cue(mc, out, tot, "blocchi esatti, paragrafi dai silenzi")
        aggiorna_durata(mc, tot)
        script = os.path.join(TRASCRIZIONI, f"{mc}_hook-script.md")
        s = open(script, encoding="utf-8").read()
        s2 = re.sub(r"^<!--[^\n]*" + MARCATORE + r"[^\n]*-->\n", "", s, flags=re.M)
        if s2 != s:
            open(script, "w", encoding="utf-8").write(s2)
        parole = sum(len(p.split()) for _, ps in blocchi for p in ps)
        fatte.append(f"{mc}: {tot:.0f} s, {parole / tot * 60:.0f} parole al minuto")
print(f"Montate {len(fatte)} MC")
for r in fatte:
    print("  ", r)
if incomplete:
    print("Incomplete, non toccate:")
    for r in incomplete:
        print("  ", r)
print("Poi: npm run generate (aggiorna public/mc-data.json) e build.")
