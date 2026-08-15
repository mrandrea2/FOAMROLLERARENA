/**
 * Helper condiviso per le funzioni serverless.
 * La chiave API vive SOLO qui, lato server, letta da process.env.
 * Non deve mai comparire nel codice del browser.
 */

const API_URL = 'https://api.anthropic.com/v1/messages';
const DEFAULT_MODEL = process.env.ANTHROPIC_MODEL || 'claude-sonnet-5';

/** Contesto del protocollo, iniettato lato server: il client non può modificarlo. */
export const PROTOCOL_CONTEXT = `
Protocollo foam roller di Arena Volley Team Verona, stagione 2026/27, creato da Andrea Bertelli
(preparatore fisico, psicologo e biologo nutrizionista). Esercizi di automassaggio, 8-12 minuti.

Quando e quanto:
- Prima dell'allenamento: 3-4 zone del distretto che si allena, 20-30" per zona, ritmo scorrevole e pressione media.
- Prima della sala pesi: dorsale, quadricipiti, glutei, 30" per zona, poi subito mobilità attiva e serie di avvicinamento.
- Fine allenamento: protocollo completo, 40-45" per zona, pressione più alta, si può sostare sui punti densi.
- Giorni di scarico o a casa: tutto con calma, 60" per zona. È qui che si accumulano gli effetti nel tempo.

Le sei regole:
1. Si respira e si va piano: circa un passaggio ogni due secondi. Rullare veloce non serve a niente se non a farsi male.
2. Sul punto denso ci si ferma 20-30 secondi e si respira, invece di continuare ad andare avanti e indietro.
3. Mai su articolazioni, ossa o zone di dolore acuto: non si passa su rotula, cavo popliteo, colonna lombare,
   collo, addome. Il rullo lavora sui muscoli.
4. Fastidio sì, dolore no. Se stringi i denti o trattieni il respiro stai spingendo troppo: si scarica peso
   appoggiando l'altra gamba o le mani.
5. Prima il lato rigido, con una serie in più.
6. Non è un rimedio per il dolore. Se una zona fa male da giorni, o se il fastidio torna sempre nello stesso punto,
   il rullo non è la risposta: si segnala allo staff.

Le 10 zone del protocollo: 1) dorsale toracico 45"; 2) gran dorsale 40" per lato; 3) pettorale con pallina 40" per lato;
4) gluteo e piriforme 45" per lato; 5) quadricipite 45" per lato; 6) laterale coscia e TFL 40" per lato;
7) adduttori 40" per lato; 8) ischiocrurali 45" per lato; 9) polpaccio 40" per lato; 10) pianta del piede con pallina 40" per lato.

Versioni corte pre-allenamento (circa 4 minuti, 20-30" per zona):
- Alto volume di salto: quadricipite, ischiocrurali, gluteo.
- Battuta e attacco: dorsale toracico, gran dorsale, pettorale.
- Difesa e rapidità: polpaccio, pianta del piede, laterale coscia.
- Sala pesi: dorsale, quadricipite, gluteo, poi knee-to-wall e serie di avvicinamento.

Cosa dice la letteratura:
- Una singola seduta aumenta l'escursione articolare con effetto ampio e non peggiora forza, salto o agilità:
  per questo si può usare anche prima dell'allenamento.
- L'effetto sul range è specifico per distretto: rullare ischiocrurali e quadricipiti migliora l'escursione articolare,
  mentre lavorare sui polpacci non migliora la dorsiflessione di caviglia. Il polpaccio si rulla per la sensazione,
  non per guadagnare gradi.
- Per guadagni stabili di mobilità servono programmi oltre le quattro settimane: la singola seduta dà un effetto
  acuto che non si accumula da solo.
- Sul dolore muscolare post-allenamento gli effetti ci sono ma sono modesti e in buona parte legati alla percezione:
  il rullo accelera il recupero di tono e rigidità rispetto al riposo passivo, senza vantaggi chiari sul dolore.
`.trim();

export async function callAnthropic({ system, messages, maxTokens = 1200, temperature = 0.4 }) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    const err = new Error('Chiave API non configurata sul server.');
    err.status = 500;
    throw err;
  }

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: DEFAULT_MODEL,
      max_tokens: maxTokens,
      temperature,
      system,
      messages
    })
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    const err = new Error(res.status === 401
      ? 'Chiave API non valida.'
      : res.status === 429
        ? 'Troppe richieste, riprova tra qualche secondo.'
        : 'Il servizio non ha risposto correttamente.');
    err.status = res.status;
    err.detail = detail.slice(0, 500);
    throw err;
  }

  const data = await res.json();
  return (data.content || [])
    .filter(b => b.type === 'text')
    .map(b => b.text)
    .join('\n')
    .trim();
}

/** Rate limit best-effort per istanza serverless: argina gli abusi banali. */
const hits = new Map();
export function rateLimit(req, { max = 20, windowMs = 60_000 } = {}) {
  const ip = (req.headers['x-forwarded-for'] || 'anon').split(',')[0].trim();
  const now = Date.now();
  const rec = hits.get(ip);
  if (!rec || now > rec.reset) {
    hits.set(ip, { count: 1, reset: now + windowMs });
    return true;
  }
  rec.count++;
  return rec.count <= max;
}

export function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
  return {};
}
