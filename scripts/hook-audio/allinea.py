#!/usr/bin/env python3
"""Calcola i tempi della trascrizione sugli hook audio già presenti nel sito.

Uso: python3 scripts/hook-audio/allinea.py [MC-XXX-N-NN ...]   (senza argomenti: tutti)

Per ogni MC scrive data/transcripts/<MC>_hook-cues.json (inizio di ogni paragrafo) e
aggiorna la durata reale nel JSON della MC. I tempi sono stimati dai silenzi dell'audio:
il lettore li ignora se la durata del file audio non coincide più con quella registrata qui.
"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from comune import *

for mc in (sys.argv[1:] or elenco_mc()):
    file = os.path.join(AUDIO, f"{mc}_hook-audio.mp3")
    if da_registrare(mc):
        if os.path.exists(file):
            aggiorna_durata(mc, durata(file))
        print(mc, "saltata: audio da registrare")
        continue
    if not os.path.exists(file):
        print(mc, "saltata: manca l'audio")
        continue
    blocchi = leggi_blocchi(mc)
    piatti = [p for _, ps in blocchi for p in ps]
    tempi = allinea(file, piatti)
    tot = durata(file)
    out, k = [], 0
    for _, ps in blocchi:
        out.append([(tempi[k + n], p) for n, p in enumerate(ps)])
        k += len(ps)
    scrivi_cue(mc, out, tot, "stimato dai silenzi")
    aggiorna_durata(mc, tot)
    print(mc, f"{len(piatti)} paragrafi, {tot:.0f} s")
