# Arena Volley Team Verona · Foam roller 2026/27

Web app del protocollo di automassaggio con foam roller delle squadre di Arena Volley Team Verona.
Creato da **Andrea Bertelli**.

Contiene le 10 zone del protocollo, il timer guidato con cambi lato, le sei regole, le sedute corte
pre-allenamento, la sintesi delle evidenze, la bibliografia e un coach assistant basato su Claude.

---

## 1. La chiave API non va nel codice

Tutto ciò che sta in `index.html`, `app.js` o `styles.css` viene scaricato dal browser di chiunque apra il sito:
una chiave incollata lì è pubblica.

Qui la chiave vive **solo** nelle variabili d'ambiente di Vercel. Il browser chiama `/api/chat` e `/api/routine`,
che girano sul server e parlano loro con l'API Anthropic.

```
Browser  ──►  /api/chat (Vercel)  ──►  api.anthropic.com
                    ▲
              ANTHROPIC_API_KEY (solo qui)
```

---

## 2. Pubblicare su GitHub

```bash
git init
git add .
git commit -m "Protocollo foam roller AVT Verona 2026/27"
git branch -M main
git remote add origin https://github.com/TUO-UTENTE/arena-foam-roller.git
git push -u origin main
```

`.gitignore` esclude già `.env` e `.env.local`.

---

## 3. Deploy su Vercel

1. [vercel.com/new](https://vercel.com/new) e importa il repository.
2. Framework Preset: **Other**. Nessun comando di build.
3. Prima di *Deploy*, in **Environment Variables**:

   | Name | Value | Environments |
   |---|---|---|
   | `ANTHROPIC_API_KEY` | la tua chiave `sk-ant-…` | Production, Preview, Development |
   | `ANTHROPIC_MODEL` | `claude-sonnet-5` (facoltativa) | Production, Preview, Development |

4. **Deploy**. Se aggiungi la chiave dopo il primo deploy, fai un **Redeploy**.

Puoi usare la stessa chiave dell'app di stretching: sono due progetti Vercel distinti, ognuno con la propria
variabile d'ambiente.

---

## 4. Sviluppo in locale

```bash
npm i -g vercel
cp .env.example .env.local     # e inserisci la tua chiave
vercel dev
```

---

## 5. Struttura

```
├── index.html              markup delle 8 sezioni
├── styles.css              stile brand navy/oro, touch target, stampa
├── app.js                  dati, timer a fasi, figure SVG, chiamate alle API
├── api/
│   ├── _anthropic.js       client Anthropic + contesto del protocollo + rate limit
│   ├── chat.js             POST /api/chat      → coach assistant
│   └── routine.js          POST /api/routine   → seduta personalizzata in JSON
├── manifest.webmanifest    installabile su iPhone e Android
├── sw.js                   cache offline della shell
└── vercel.json             header di sicurezza e durata funzioni
```

---

## 6. Come è organizzata l'app

Si apre direttamente sulla schermata di lavoro.

**Prima si esegue**
1. **Protocollo** — protocollo completo in evidenza, sotto le sedute brevi (alto volume di salto, battuta e attacco,
   difesa e rapidità, sala pesi, giorno di scarico). Poi il player con timer, cambi lato e avanzamento.
2. **10 zone** — schede con figure, muscoli target e cue.
3. **Coach AI** — chat e generatore di sedute.

**Poi si approfondisce**

4. Sei regole · 5. Quando e quanto · 6. Scienza · 7. Bibliografia · 8. Panoramica.

### Comandi del player

- **Punto denso**: ferma il conteggio della zona e parte un blocco di 25 secondi da tenere fermi, respirando.
- **Lato rigido**: inserisce al volo una serie in più sul lato che si sta trattando.
- Wake Lock, guida vocale italiana con annuncio della zona e del cambio lato, segnali audio.

---

## 7. Le sedute e le loro durate

Le durate sono calcolate dai dati, non scritte a mano: se cambi un tempo si aggiornano ovunque.

| Seduta | Zone | Tempo per zona | Durata |
|---|---|---|---|
| Protocollo completo | 10 | tempi di scheda (40-45") | 14:27 |
| Giorno di scarico | 10 | 60" | 20:12 |
| Alto volume di salto | 3 | 25" | 2:50 |
| Battuta e attacco | 3 | 25" | 2:21 |
| Difesa e rapidità | 3 | 25" | 2:50 |
| Sala pesi | 3 | 30" | 2:46 |

**Nota**: il documento originale indica 8-12 minuti, ma la somma dei tempi delle 10 zone su entrambi i lati
dà circa 13 minuti di lavoro effettivo. Se vuoi rientrare negli 8-12 dichiarati, le strade sono due:
abbassare i tempi di scheda (per esempio 30" al posto di 40-45") oppure trattare il protocollo completo come
un menu da cui selezionare le zone della giornata. Basta modificare `EXERCISES` o `SESSIONS` in `app.js`.

---

## 8. Modifiche rapide

- **Zone**: array `EXERCISES` in cima ad `app.js`. La durata `hold` alimenta timer e schede.
- **Composizione delle sedute**: oggetto `SESSIONS`; `seconds` sovrascrive i tempi di scheda quando il momento lo richiede.
- **Bibliografia**: array `BIBLIO`; `tag` decide il filtro, `url` può essere `null` se non c'è un link diretto.
- **Comportamento del coach**: `SYSTEM` in `api/chat.js` e `api/routine.js`, più `PROTOCOL_CONTEXT` in
  `api/_anthropic.js`, che è la fonte unica del protocollo.

## 9. Bibliografia

I quattro riferimenti del PDF sono stati verificati sui portali degli editori e in due casi corretti:

- **Konrad et al. 2022** è uscito su *Sports Medicine* 52(10):2523-2535, non su *Sports Medicine Open*.
- Il lavoro su *Journal of Bodywork and Movement Therapies* 2020 è di **Hendricks et al.**; Wilke et al. 2020
  è invece la meta-analisi su *Sports Medicine* 50(2):387-402. In app compaiono entrambi, attribuiti correttamente.
- Al posto di Behm et al. EJAP 2021, che non ho trovato in tema di foam rolling, sono citati due lavori
  del gruppo di Behm sul confronto rullo/stretching (Konrad et al. 2021 e 2022).
