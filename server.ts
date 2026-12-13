import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Initialize Google GenAI server-side client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || 'dummy_key',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API Routes
app.post('/api/generate', async (req, res) => {
  try {
    const { sourceType, sourceContent, targetPlatform, tone, language } = req.body;

    if (!sourceContent) {
      return res.status(400).json({ error: 'Source content is required.' });
    }

    const systemInstruction = `You are an expert viral content strategist, growth hacker, and world-class copywriter. Your task is to repurpose long-form input into high-converting, viral-ready content tailored for ${targetPlatform || 'TikTok / Reels'}, in ${language || 'English'}, using a ${tone || 'Engaging & Bold'} tone.
Return valid JSON matching this schema:
{
  "title": "Catchy headline for the content",
  "viralScore": 94,
  "hooks": ["Hook 1 (0-3s)", "Hook 2 (0-3s)", "Hook 3 (0-3s)"],
  "mainScript": "Detailed script / body text optimized for engagement and retention",
  "callToAction": "Clear CTA for engagement and monetization",
  "hashtags": ["#tag1", "#tag2", "#tag3"],
  "estimatedReach": "50K - 200K impressions"
}`;

    const prompt = `Source Type: ${sourceType || 'Text / Article'}
Content:
"""
${sourceContent}
"""
Generate the viral repurposing kit now in JSON format.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
      }
    });

    const text = response.text || '{}';
    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      data = { rawText: text };
    }

    res.json({ success: true, result: data });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to generate AI content. Please verify your API key in Settings > Secrets.' 
    });
  }
});

app.post('/api/checkout', (req, res) => {
  const { planId, paymentMethod, email } = req.body;
  // Simulate payment processing
  setTimeout(() => {
    res.json({
      success: true,
      transactionId: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
      planId,
      paymentMethod: paymentMethod || 'Card',
      email: email || 'user@example.com',
      timestamp: new Date().toISOString(),
      message: 'Payment processed successfully! Your Pro subscription is now active.'
    });
  }, 800);
});

// Setup Vite middleware for development or serve static files for production
async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

setupServer();
