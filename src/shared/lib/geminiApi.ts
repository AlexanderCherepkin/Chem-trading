/**
 * Gemini API Bridge for Intelligence Enrichment.
 * This service handles communication with Google's Generative AI.
 */

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY; // Requires user to add this to .env
const MODEL = 'gemini-1.5-flash';

export interface EnrichmentResult {
    sentiment: 'positive' | 'neutral' | 'negative';
    ai_label: 'Price Impact' | 'Logistics Alert' | 'Market Pulse';
    ai_summary: string;
    relevance_score: number;
    location?: {
        name: string;
        lat: number;
        lng: number;
    };
}

export async function analyzeNewsWithAI(title: string, content: string): Promise<EnrichmentResult | null> {
    if (!API_KEY) {
        console.warn('GEMINI_API_KEY missing. AI enrichment will use local heuristics.');
        return null;
    }

    const prompt = `
        Analyze the following news item about chemical trading and logistics:
        Title: ${title}
        Content: ${content}
        
        Return a JSON object with:
        - sentiment: "positive", "neutral", or "negative"
        - ai_label: one of ["Price Impact", "Logistics Alert", "Market Pulse"]
        - ai_summary: a concise executive summary (max 120 chars) in Russian
        - relevance_score: integer 0-100
        - location: { name: "City, Country", lat: number, lng: number }
        
        Return ONLY valid JSON.
    `;

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        if (!response.ok) throw new Error('Gemini API call failed');

        const data = await response.json();
        const textResponse = data.candidates[0].content.parts[0].text;

        // Basic JSON extraction
        const jsonMatch = textResponse.match(/\{.*\}/s);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }
        return null;
    } catch (error) {
        console.error('AI Analysis failed:', error);
        return null;
    }
}
