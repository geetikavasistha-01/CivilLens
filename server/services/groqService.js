import Groq from 'groq-sdk';

const getClient = () => {
  if (!process.env.GROQ_API_KEY) throw new Error('GROQ_API_KEY not set');
  return new Groq({ apiKey: process.env.GROQ_API_KEY });
};

export const analyzeDocument = async (text) => {
  const client = getClient();
  const response = await client.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [
      {
        role: 'system',
        content: `You are a civic document analyst. Return ONLY valid JSON with no markdown fences. Use this exact structure:
{
  "summary": "3-4 sentence executive summary",
  "keyPoints": ["finding 1", "finding 2", "finding 3", "finding 4", "finding 5"],
  "entities": [{"name": "...", "type": "ORGANIZATION|PERSON|LOCATION|DATE|MONEY|POLICY"}],
  "sentiment": "POSITIVE|NEGATIVE|NEUTRAL",
  "category": "Budget|Policy|Infrastructure|Education|Healthcare|Environment|Other",
  "chartData": {
    "budgetAllocation": [{"category": "label", "amount": 0, "percentage": 0}],
    "timeline": [{"year": "2024", "event": "description", "value": 0}],
    "keyMetrics": [{"metric": "label", "value": 0, "unit": "billion|million|percent|count"}],
    "distribution": [{"name": "label", "value": 0}],
    "trends": [{"month": "Jan 2024", "value": 0}]
  },
  "wordFrequency": [{"word": "education", "count": 0}],
  "riskFactors": ["risk 1", "risk 2"],
  "recommendations": ["recommendation 1", "recommendation 2"]
}
Extract real numbers from the document wherever possible.`
      },
      {
        role: 'user',
        content: `Analyze this civic document:\n\n${text.slice(0, 7000)}` 
      }
    ],
    temperature: 0.2,
    max_tokens: 2000,
  });

  let raw = response.choices[0].message.content.trim();
  if (raw.startsWith('```')) {
    raw = raw.replace(/```json|```/g, '').trim();
  }
  return JSON.parse(raw);
};

export const answerQuestion = async (text, question) => {
  const client = getClient();
  const response = await client.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [
      {
        role: 'system',
        content: `Answer questions based ONLY on this document. Be specific and cite numbers.\n\nDocument:\n${text.slice(0, 7000)}` 
      },
      { role: 'user', content: question }
    ],
    temperature: 0.3,
    max_tokens: 600,
  });
  return response.choices[0].message.content;
};
