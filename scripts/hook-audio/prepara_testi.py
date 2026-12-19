#!/usr/bin/env python3
"""Prepara i testi degli hook da leggere con la voce clonata (VoiceStudio).

Uso: python3 scripts/hook-audio/prepara_testi.py <cartella di uscita> [MC ...]

Crea <uscita>/<MC>/<MC>_b1.txt ... _b5.txt (un file per blocco), COPIONE.md e LEGGIMI.txt.
Gli audio vanno salvati con lo stesso nome del testo (MC-ALI-2-01_b1.wav, oppure .mp3/.flac)
e poi montati con montaggio.py.
"""
import sys, os, re
sys.path.insert(0, os.path.dirname(__file__))
from comune import *

uscita = sys.argv[1]
scelte = sys.argv[2:] or elenco_mc()


def per_la_voce(t):
    t = t.replace("%", " per cento").replace("CO₂", "CO2").replace("₂", "2")
    t = re.sub(r"\s+", " ", t).replace(" .", ".").replace(" ,", ",")
    return t.strip()


RISCHI = re.compile(r"\b[A-Z]{2,}\b|\S*[/&]\S*|\d+[.,]\d+|\b\d{4,}\b|\b\d+[A-Za-z]+\b")
copione, clip, parole = ["# Copione degli hook audio\n"], 0, 0
for mc in scelte:
    blocchi = leggi_blocchi(mc)
    os.makedirs(os.path.join(uscita, mc), exist_ok=True)
    titolo = re.search(r'\*\*Titolo:\*\*\s*"?([^"\n]+)', open(os.path.join(TRASCRIZIONI, f"{mc}_hook-script.md"), encoding="utf-8").read())
    copione.append(f"\n## {mc} — {titolo.group(1).strip() if titolo else ''}\n")
    for n, (nome, ps) in enumerate(blocchi, 1):
        testo = "\n".join(per_la_voce(p) for p in ps)
        with open(os.path.join(uscita, mc, f"{mc}_b{n}.txt"), "w", encoding="utf-8") as f:
            f.write(testo + "\n")
        clip += 1
        parole += len(testo.split())
        rischi = sorted(set(RISCHI.findall(testo)))
        copione.append(f"\n**{mc}_b{n}** ({nome})\n\n" + testo.replace("\n", "\n\n") + "\n")
        if rischi:
            copione.append("\n*Da controllare all'ascolto:* " + ", ".join(rischi) + "\n")
open(os.path.join(uscita, "COPIONE.md"), "w", encoding="utf-8").write("".join(copione))
open(os.path.join(uscita, "LEGGIMI.txt"), "w", encoding="utf-8").write(f"""HOOK AUDIO — testi per la voce clonata (VoiceStudio, profilo «Antonio Scaramuzzino»)

{len(scelte)} hook, {clip} clip, {parole} parole in tutto: circa {round(parole / 150)} minuti di audio a 150 parole al minuto.

COME FARE
1. Ogni cartella è una MC e contiene cinque testi, uno per blocco: MC-ALI-2-01_b1.txt ... _b5.txt.
2. Genera un audio per ogni testo e salvalo CON LO STESSO NOME del testo:
   MC-ALI-2-01_b1.wav (vanno bene anche .mp3 e .flac). La cartella non conta, conta il nome.
3. Ogni riga del testo è una frase a sé: tra una riga e l'altra serve una pausa breve.
   Velocità naturale, da racconto: l'obiettivo è circa 2 minuti per hook (150 parole al minuto).
4. Manda la cartella con gli audio (o uno zip). Il montaggio unisce i cinque blocchi, uniforma
   il volume, aggiorna il sito e sincronizza la trascrizione sul nuovo audio.

Si può procedere a gruppi: il montaggio lavora solo le MC che hanno tutti e cinque i blocchi.

DA CONTROLLARE ALL'ASCOLTO
In COPIONE.md, sotto ogni clip, sono elencate le parole che una voce sintetica può leggere
male: sigle (CO2, CPU, UNESCO), numeri con i decimali o le migliaia (1.500, 23,5), nomi
stranieri. Se una viene letta male, riscrivila nel testo come si pronuncia e rigenera la clip.
""")
print(f"{len(scelte)} hook, {clip} clip, {parole} parole → {uscita}")
