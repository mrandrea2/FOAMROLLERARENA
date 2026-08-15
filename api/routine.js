import { callAnthropic, rateLimit, readBody, PROTOCOL_CONTEXT } from './_anthropic.js';

const ROLES = ['Schiacciatrice / banda', 'Centrale', 'Opposto', 'Palleggiatrice', 'Libero'];
const CONTEXTS = ['Prima dell\'allenamento', 'Prima della sala pesi', 'Fine allenamento', 'Giorno di scarico o a casa'];
const MINUTES = [4, 8, 12];

const SYSTEM = `Sei il preparatore fisico di Arena Volley Team Verona e costruisci sedute di foam roller
per le atlete della prima squadra e del settore giovanile.

${PROTOCOL_CONTEXT}

Restituisci ESCLUSIVAMENTE un oggetto JSON valido, senza testo prima o dopo, senza blocchi di codice,
con questa struttura esatta:
{
  "routineTitle": string,
  "summary": string,
  "focusAreas": string[],
  "exercises": [{ "name": string, "durationSeconds": number, "targetMuscles": string, "instructions": string, "whyForRole": string }],
  "recoveryTips": string[]
}

Vincoli: tutto in italiano, linguaggio da campo e non artificiale; durate coerenti col momento della seduta
(20-30" prima dell'allenamento, 30" prima della sala pesi, 40-45" a fine allenamento, 60" nei giorni di scarico);
numero di zone coerente col tempo disponibile (4 minuti = 3-4 zone, 8 minuti = 6-7, 12 minuti = tutte e 10);
attingi in via prioritaria alle 10 zone del protocollo; prima dell'allenamento indica sempre di passare subito
a mobilità attiva e serie di avvicinamento; se le note segnalano dolore acuto, formicolii, gonfiore o una zona
che fa male da giorni, scrivilo chiaramente in "summary" e indirizza al fisioterapista invece di far rullare
quel distretto.`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Metodo non consentito.' });
  }
  if (!rateLimit(req, { max: 10, windowMs: 60_000 })) {
    return res.status(429).json({ error: 'Troppe schede richieste in poco tempo. Aspetta un attimo.' });
  }

  const body = readBody(req);
  const role = ROLES.includes(body.role) ? body.role : ROLES[0];
  const context = CONTEXTS.includes(body.context) ? body.context : CONTEXTS[2];
  const minutes = MINUTES.includes(Number(body.minutes)) ? Number(body.minutes) : 8;
  const fatigue = String(body.fatigue || '').slice(0, 300) || 'Affaticamento generale post allenamento';

  const userMsg = `Costruisci la seduta di foam roller per questa atleta:
- Ruolo: ${role}
- Note e zone affaticate: ${fatigue}
- Tempo disponibile: ${minutes} minuti
- Momento: ${context}`;

  try {
    const raw = await callAnthropic({
      system: SYSTEM,
      messages: [{ role: 'user', content: userMsg }],
      maxTokens: 2000,
      temperature: 0.5
    });

    const json = raw.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
    let data;
    try {
      data = JSON.parse(json);
    } catch {
      const match = json.match(/\{[\s\S]*\}/);
      if (!match) throw new Error('Risposta non leggibile.');
      data = JSON.parse(match[0]);
    }

    if (!Array.isArray(data.exercises) || data.exercises.length === 0) {
      throw new Error('Scheda incompleta.');
    }

    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json(data);
  } catch (err) {
    console.error('routine:', err.message, err.detail || '');
    return res.status(err.status && err.status < 500 ? err.status : 502).json({ error: err.message });
  }
}
