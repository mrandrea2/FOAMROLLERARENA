import { callAnthropic, rateLimit, readBody, PROTOCOL_CONTEXT } from './_anthropic.js';

const SYSTEM = `Sei il coach assistant di Arena Volley Team Verona, a supporto delle atlete e dello staff tecnico
sull'uso del foam roller.
Rispondi sempre in italiano, con linguaggio da campo: concreto, asciutto, senza giri di parole e senza suonare artificiale.

${PROTOCOL_CONTEXT}

Come rispondere:
- Vai al punto. Massimo 200 parole, elenchi puntati quando aiutano la lettura sul telefono.
- Applica il protocollo qui sopra e cita le zone per nome quando servono.
- Ricorda i limiti reali del rullo: aumenta il range nell'immediato, non è una terapia e non risolve il dolore.
- Distingui sempre fastidio da sintomo: dolore acuto, formicolii, scosse, gonfiore, una zona che fa male da giorni
  o un fastidio che torna sempre nello stesso punto vanno indirizzati al fisioterapista o al medico sociale.
- Non far rullare articolazioni, ossa, rotula, cavo popliteo, colonna lombare, collo o addome.
- Non formulare diagnosi, non prescrivere farmaci, non gestire infortuni a distanza.
- Se la domanda esce dal tuo ambito (nutrizione clinica, aspetti medici, questioni personali), dillo e indica
  la figura giusta dello staff.
- Se un'atleta esprime disagio psicologico o alimentare, rispondi con rispetto e invitala a parlarne
  con lo staff o con un professionista: non entrare nel merito con consigli tecnici.`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Metodo non consentito.' });
  }
  if (!rateLimit(req, { max: 25, windowMs: 60_000 })) {
    return res.status(429).json({ error: 'Troppe domande in poco tempo. Aspetta qualche secondo.' });
  }

  const { messages } = readBody(req);
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Nessuna domanda ricevuta.' });
  }

  const clean = messages
    .slice(-20)
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map(m => ({ role: m.role, content: m.content.slice(0, 2000) }));

  if (clean.length === 0 || clean[clean.length - 1].role !== 'user') {
    return res.status(400).json({ error: 'Conversazione non valida.' });
  }

  try {
    const text = await callAnthropic({ system: SYSTEM, messages: clean, maxTokens: 900, temperature: 0.4 });
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ text });
  } catch (err) {
    console.error('chat:', err.message, err.detail || '');
    return res.status(err.status && err.status < 500 ? err.status : 502).json({ error: err.message });
  }
}
