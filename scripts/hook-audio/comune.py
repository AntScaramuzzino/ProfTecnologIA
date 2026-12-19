"""Funzioni comuni per gli hook audio: lettura degli script e allineamento testo-audio."""
import json, re, subprocess, glob, os

RADICE = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
TRASCRIZIONI = os.path.join(RADICE, "data", "transcripts")
AUDIO = os.path.join(RADICE, "public", "assets", "audio")


def elenco_mc():
    return sorted(os.path.basename(f)[:11] for f in glob.glob(os.path.join(TRASCRIZIONI, "MC-*_hook-script.md")))


def leggi_blocchi(mc):
    """Restituisce [(titolo_blocco, [paragrafi])] dalla sezione ## SCRIPT."""
    raw = open(os.path.join(TRASCRIZIONI, f"{mc}_hook-script.md"), encoding="utf-8").read()
    m = re.search(r"^##\s*SCRIPT\s*\n([\s\S]*?)(?=^##\s|\Z)", raw, re.M | re.I)
    testo = m.group(1) if m else raw
    blocchi, corrente = [], None
    for riga in testo.splitlines():
        r = riga.strip()
        t = re.match(r"^\*\*\[BLOCCO\s*(\d+)\s*[—-]\s*([^·\]]+)", r)
        if t:
            corrente = (t.group(2).strip().capitalize(), [])
            blocchi.append(corrente)
            continue
        if not r or re.match(r"^-{3,}$", r) or r.startswith("#") or r.startswith("```"):
            continue
        if re.match(r"^\*\*\S[^*\n]+:\*\*", r):
            continue
        r = re.sub(r"\[(PAUSA|ENFASI)[^\]]*\]", "", r)
        r = re.sub(r"\*{1,2}([^*\n]+)\*{1,2}", r"\1", r)
        r = re.sub(r"\s+", " ", r).strip()
        r = re.sub(r"\s*[—–-]$", "", r)
        if not r:
            continue
        if corrente is None:
            corrente = ("", [])
            blocchi.append(corrente)
        corrente[1].append(r)
    return [b for b in blocchi if b[1]]


def peso(testo):
    """Stima della durata relativa di un paragrafo: lettere, cifre (lette per esteso) e pause di punteggiatura."""
    lettere = len(re.findall(r"[A-Za-zÀ-ÿ]", testo))
    cifre = len(re.findall(r"\d", testo)) * 5
    pause = len(re.findall(r"[.,;:!?…]", testo)) * 4
    return lettere + cifre + pause


def durata(file):
    o = subprocess.run(["ffprobe", "-v", "0", "-show_entries", "format=duration", "-of", "csv=p=0", file],
                       capture_output=True, text=True).stdout
    return float(o.strip())


def silenzi(file, soglia="-35dB", minimo=0.22):
    err = subprocess.run(["ffmpeg", "-hide_banner", "-i", file, "-af", f"silencedetect=noise={soglia}:d={minimo}",
                          "-f", "null", "-"], capture_output=True, text=True).stderr
    inizi = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", err)]
    fini = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)]
    return list(zip(inizi, fini))


def allinea(file, paragrafi, inizio=0.0, fine=None):
    """Istante d'inizio di ogni paragrafo dentro [inizio, fine] di un file audio.

    Divide il parlato nei tratti separati dai silenzi e assegna a ogni paragrafo un gruppo
    di tratti consecutivi, in modo che la durata di ogni gruppo sia il più possibile
    proporzionale alla lunghezza del testo (programmazione dinamica)."""
    tot = durata(file)
    fine = tot if fine is None else fine
    sil = [(a, b) for a, b in silenzi(file) if b > inizio and a < fine]
    tratti, t = [], inizio
    for a, b in sil:
        if a - t > 0.05:
            tratti.append((t, a))
        t = max(t, b)
    if fine - t > 0.05:
        tratti.append((t, fine))
    P, N = len(paragrafi), len(tratti)
    if P == 0:
        return []
    if N < P:  # troppo pochi silenzi: ripartizione proporzionale
        pesi = [peso(p) for p in paragrafi]
        s, out, acc = sum(pesi), [], 0
        for w in pesi:
            out.append(round(inizio + (fine - inizio) * acc / s, 2))
            acc += w
        return out
    pesi = [max(peso(p), 1) for p in paragrafi]
    parlato = [b - a for a, b in tratti]
    cum = [0.0]
    for d in parlato:
        cum.append(cum[-1] + d)
    ritmo = cum[-1] / sum(pesi)
    pausa_prima = [0.0] + [tratti[i][0] - tratti[i - 1][1] for i in range(1, N)]
    INF = float("inf")
    costo = [[INF] * (N + 1) for _ in range(P + 1)]
    prec = [[0] * (N + 1) for _ in range(P + 1)]
    costo[0][0] = 0.0
    for i in range(1, P + 1):
        atteso = pesi[i - 1] * ritmo
        for j in range(i, N - (P - i) + 1):
            best, arg = INF, -1
            for k in range(i - 1, j):
                if costo[i - 1][k] == INF:
                    continue
                d = cum[j] - cum[k]
                c = costo[i - 1][k] + (d - atteso) ** 2 / atteso
                if k > 0:  # un confine di paragrafo cade di solito su una pausa lunga
                    c -= 0.6 * min(pausa_prima[k], 1.0)
                if c < best:
                    best, arg = c, k
            costo[i][j], prec[i][j] = best, arg
    confini, j = [], N
    for i in range(P, 0, -1):
        k = prec[i][j]
        confini.append(k)
        j = k
    confini.reverse()
    return [round(max(tratti[k][0] - 0.08, 0), 2) for k in confini]


MARCATORE = "AUDIO-DA-REGISTRARE"


def da_registrare(mc):
    return MARCATORE in open(os.path.join(TRASCRIZIONI, f"{mc}_hook-script.md"), encoding="utf-8").read()


def scrivi_cue(mc, blocchi_tempi, tot, metodo):
    """blocchi_tempi: [[(t, testo), ...], ...]"""
    dati = {
        "audio": f"{mc}_hook-audio.mp3",
        "durata": round(tot, 2),
        "metodo": metodo,
        "blocchi": [[{"t": t, "testo": x} for t, x in b] for b in blocchi_tempi],
    }
    with open(os.path.join(TRASCRIZIONI, f"{mc}_hook-cues.json"), "w", encoding="utf-8") as f:
        json.dump(dati, f, ensure_ascii=False, indent=1)
        f.write("\n")


def aggiorna_durata(mc, secondi):
    """Scrive la durata reale nel JSON della MC (campi di hook_audio), senza toccare il resto."""
    trovati = glob.glob(os.path.join(RADICE, "data", "mc", "**", f"{mc}.json"), recursive=True)
    if not trovati:
        return False
    file = trovati[0]
    s = open(file, encoding="utf-8").read()
    m = re.search(r'"hook_audio"\s*:\s*\{', s)
    if not m:
        return False
    i = m.end()
    prof, j = 1, i
    while prof and j < len(s):
        prof += {"{": 1, "}": -1}.get(s[j], 0)
        j += 1
    corpo = s[i:j - 1]
    minuti = round(secondi / 60, 1)
    minuti = int(minuti) if minuti == int(minuti) else minuti
    nuovo = re.sub(r'("durata_min"\s*:\s*)("[^"]*"|[\d.]+)', lambda x: f"{x.group(1)}{minuti}", corpo)
    for campo in ("durata_secondi", "durata_sec"):
        nuovo = re.sub(rf'("{campo}"\s*:\s*)[\d.]+', lambda x: f"{x.group(1)}{round(secondi)}", nuovo)
    if '"durata_min"' not in nuovo:
        rientro = re.match(r"\s*", corpo).group(0) or "\n    "
        nuovo = f'{rientro}"durata_min": {minuti},' + nuovo
    if nuovo != corpo:
        open(file, "w", encoding="utf-8").write(s[:i] + nuovo + s[j - 1:])
    return True
