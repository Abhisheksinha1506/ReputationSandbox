import { personas, PersonaResponse, Persona } from './personas';

interface AnalysisResult {
  persona: Persona;
  response: PersonaResponse;
  error?: string;
}

export interface FullAnalysis {
  results: AnalysisResult[];
  compositeRiskScore: number;
  timestamp: string;
  message: string;
}

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

async function callPersonaAgent(
  persona: Persona,
  message: string
): Promise<AnalysisResult> {
  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: persona.systemPrompt,
          },
          {
            role: 'user',
            content: `Please analyze this message:\n\n"${message}"\n\nRemember to respond only in JSON format with reasoning, scores, and quote.`,
          },
        ],
        temperature: 0.7,
        max_tokens: 800,
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const data = await response.json();
    const content = data.choices[0].message.content;

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON found in response');
    }

    const parsed: PersonaResponse = JSON.parse(jsonMatch[0]);

    if (
      !parsed.scores ||
      typeof parsed.scores.tone !== 'number' ||
      typeof parsed.scores.trust !== 'number' ||
      typeof parsed.scores.clarity !== 'number' ||
      typeof parsed.scores.risk !== 'number' ||
      typeof parsed.scores.intent !== 'number'
    ) {
      throw new Error('Invalid score format');
    }

    return {
      persona,
      response: parsed,
    };
  } catch (error) {
    return {
      persona,
      response: {
        reasoning: 'Error analyzing message',
        scores: { tone: 5, trust: 5, clarity: 5, risk: 5, intent: 5 },
        quote: `Unable to analyze: ${error instanceof Error ? error.message : 'Unknown error'}`,
      },
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export async function analyzeMessage(message: string): Promise<FullAnalysis> {
  const startTime = Date.now();

  const results = await Promise.all(
    personas.map((persona) => callPersonaAgent(persona, message))
  );

  const compositeRiskScore =
    results.reduce((sum, result) => sum + result.response.scores.risk, 0) /
    results.length;

  console.log(`Analysis completed in ${Date.now() - startTime}ms`);

  return {
    results,
    compositeRiskScore: Math.round(compositeRiskScore * 10) / 10,
    timestamp: new Date().toISOString(),
    message,
  };
}
