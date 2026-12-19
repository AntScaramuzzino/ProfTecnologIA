# Hook audio (scheda INNESCA)

Ogni MC ha un audio di apertura (`public/assets/audio/<MC>_hook-audio.mp3`) e il suo script
(`data/transcripts/<MC>_hook-script.md`, cinque blocchi). Il lettore (`components/mc/AudioPlayer.tsx`)
mostra la trascrizione ed evidenzia la frase in lettura usando `data/transcripts/<MC>_hook-cues.json`.

| Comando | Che cosa fa |
|---|---|
| `python3 scripts/hook-audio/prepara_testi.py <cartella>` | Testi per la voce clonata: un file per blocco, più `COPIONE.md` e `LEGGIMI.txt` |
| `python3 scripts/hook-audio/montaggio.py <cartella audio>` | Unisce i blocchi registrati, uniforma il volume, pubblica l'mp3, calcola i tempi, aggiorna la durata nel JSON della MC |
| `python3 scripts/hook-audio/allinea.py [MC ...]` | Ricalcola i tempi su un audio già presente (da rifare se si cambia lo script o l'mp3) |

Dopo `montaggio.py` o `allinea.py`: `npm run generate` e build.

Regole:

- I tempi valgono solo per l'audio su cui sono stati calcolati: il file dei tempi registra la durata e il
  lettore li ignora se l'mp3 è cambiato (differenza oltre 1,5 s). In quel caso resta il testo, senza evidenziazione.
- Uno script con il commento `AUDIO-DA-REGISTRARE` non viene mostrato come trascrizione, perché l'audio
  online non gli corrisponde ancora. `montaggio.py` toglie il commento quando arriva l'audio nuovo.
- Servono `ffmpeg` e `ffprobe`.
