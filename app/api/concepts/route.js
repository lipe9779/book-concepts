import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { title, apiKey } = await request.json();

    if (!title || !title.trim()) {
      return NextResponse.json({ error: 'Titolo del libro mancante.' }, { status: 400 });
    }

    const finalApiKey = apiKey?.trim() || process.env.GEMINI_API_KEY;

    if (!finalApiKey) {
      return NextResponse.json({ error: 'API Key mancante.' }, { status: 400 });
    }

    const ai = new GoogleGenAI({ apiKey: finalApiKey });

    const prompt = `Analizza il libro intitolato "${title}". 
Estrai i 5 concetti chiave o le 5 lezioni più importanti dal libro.
Restituisci i risultati rigorosamente in lingua ITALIANA.
Il formato della risposta DEVE essere un JSON valido con questa struttura esatta:
{
  "concepts": [
    {
      "title": "Titolo del concetto (breve)",
      "description": "Descrizione approfondita ma concisa del concetto e di come viene esplorato nel libro."
    }
  ]
}
Non includere markdown markdown come \`\`\`json, restituisci solo il JSON puro.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
          responseMimeType: 'application/json',
      }
    });

    let data;
    try {
      const text = response.text;
      data = JSON.parse(text);
    } catch (parseError) {
      console.error('Failed to parse Gemini response:', parseError);
      return NextResponse.json({ error: "Errore nel parsing della risposta dell'AI." }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('API Route Error:', error);
    
    let errorMessage = "Si è verificato un errore durante la comunicazione con l'Intelligenza Artificiale. Riprova tra poco.";
    
    if (error.message && error.message.includes('503')) {
        errorMessage = 'Il servizio di Google Gemini è momentaneamente sovraccarico (Alta domanda). Per favore, riprova tra qualche minuto.';
    } else if (error.message && error.message.includes('API key not valid')) {
        errorMessage = 'La chiave API di Google Gemini fornita non è valida.';
    }

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
