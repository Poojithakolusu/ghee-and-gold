import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';
import { SWEETS_DATA } from './src/data/sweetsData.ts';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '1mb' }));

interface CatalogSummaryItem {
  id: string;
  nameEn: string;
  nameTe: string;
  category: string;
  origin: string;
  sweetnessLevel: string;
  texture: string;
  dietary: string[];
  occasions: string[];
  price250g: number;
  price500g: number;
  price1kg: number;
  isMachilipatnamSpecial: boolean;
}

const CATALOG_FOR_AI: CatalogSummaryItem[] = SWEETS_DATA.map((s) => ({
  id: s.id,
  nameEn: s.nameEn,
  nameTe: s.nameTe,
  category: s.category,
  origin: s.origin,
  sweetnessLevel: s.sweetnessLevel,
  texture: s.texture,
  dietary: s.dietary,
  occasions: s.occasions,
  price250g: s.price250g,
  price500g: s.price500g,
  price1kg: s.price1kg,
  isMachilipatnamSpecial: Boolean(s.isMachilipatnamSpecial),
}));

interface GeminiRecommendedItem {
  sweetId: string;
  portion: '250g' | '500g' | '1kg';
  itemNoteEn: string;
  itemNoteTe: string;
}

interface GeminiBoxPayload {
  boxTitleEn: string;
  boxTitleTe: string;
  pairingRationaleEn: string;
  pairingRationaleTe: string;
  giftMessageEn: string;
  giftMessageTe: string;
  items: GeminiRecommendedItem[];
}

function getTargetBudgetRange(budget: string): string {
  if (budget === '500') return 'around ₹450 to ₹650 (mostly 250g packs of 3 sweets plus ₹60 keepsake box)';
  if (budget === '1000') return 'around ₹850 to ₹1,150 (3 to 4 sweets using 250g or 500g packs plus ₹60 keepsake box)';
  return 'around ₹1,800 to ₹2,600 (4 premium sweets using 500g or 1kg packs plus ₹60 keepsake box)';
}

app.post('/api/ai/recommend-box', async (req: Request, res: Response) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error: 'Gemini API key is not configured on the server. Please set GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const { occasion, budget, tastePreference } = req.body as {
      occasion?: string;
      budget?: string;
      tastePreference?: string;
    };

    if (!occasion || !budget || !tastePreference) {
      res.status(400).json({
        error: 'Please select an occasion, budget, and taste preference.',
      });
      return;
    }

    const budgetGuidance = getTargetBudgetRange(String(budget));

    const systemInstruction = `You are the Master Mithai Concierge for Ghee & Gold — Handcrafted in Bandar (Machilipatnam, Andhra Pradesh, India).
Your job is to curate an authentic 3-to-4 item Indian sweet box exclusively from the provided 43-item catalog.
Rules:
1. Pick 3 or 4 DISTINCT sweetIds that exist verbatim in the catalog JSON. Never invent an ID.
2. Choose portion sizes strictly from "250g", "500g", or "1kg" so the total price (sum of item prices + ₹60 keepsake gift box) closely matches the target budget: ${budgetGuidance}.
3. If the taste preference asks for Andhra Specials, prioritize iconic Andhra/Machilipatnam sweets like bandar-laddu, pootharekulu, nethi-bandar-burfi, ghee-madata-kajalu, ariselu, sunnundalu, or bobbatlu.
4. If the occasion is Healthy / Low-Sugar, prioritize bellam (jaggery), mild sweetness, or dry fruit sweets without refined white sugar (e.g., dry-fruit-laddu, sunnundalu, bellam-chalimidi, pootharekulu, kaju-katli).
5. Write warm, appetizing pairing notes in concise English and natural Telugu.
6. Generate a heartfelt customizable gift card message in both English and natural Telugu tailored to the occasion.`;

    const prompt = `Curate a custom gift box for:
- Occasion: ${occasion}
- Budget Tier: ₹${budget} (${budgetGuidance})
- Taste Preference: ${tastePreference}

Available Catalog (JSON):
${JSON.stringify(CATALOG_FOR_AI)}`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            boxTitleEn: { type: Type.STRING, description: 'Curated box title in English (4-7 words)' },
            boxTitleTe: { type: Type.STRING, description: 'Curated box title in Telugu' },
            pairingRationaleEn: { type: Type.STRING, description: '2-sentence explanation in English of why these sweets pair well for the occasion and taste.' },
            pairingRationaleTe: { type: Type.STRING, description: '2-sentence explanation in natural Telugu of why these sweets pair well.' },
            giftMessageEn: { type: Type.STRING, description: 'Warm 1-2 sentence gift card message in English.' },
            giftMessageTe: { type: Type.STRING, description: 'Warm 1-2 sentence gift card message in Telugu.' },
            items: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  sweetId: { type: Type.STRING, description: 'Exact id from the catalog' },
                  portion: { type: Type.STRING, description: 'Must be 250g, 500g, or 1kg' },
                  itemNoteEn: { type: Type.STRING, description: 'Short 6-12 word reason this sweet fits the box in English' },
                  itemNoteTe: { type: Type.STRING, description: 'Short reason this sweet fits the box in Telugu' },
                },
                required: ['sweetId', 'portion', 'itemNoteEn', 'itemNoteTe'],
              },
            },
          },
          required: [
            'boxTitleEn',
            'boxTitleTe',
            'pairingRationaleEn',
            'pairingRationaleTe',
            'giftMessageEn',
            'giftMessageTe',
            'items',
          ],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      res.status(502).json({ error: 'Gemini returned an empty recommendation. Please try again.' });
      return;
    }

    const parsed = JSON.parse(rawText) as GeminiBoxPayload;
    const validMap = new Map(SWEETS_DATA.map((s) => [s.id, s]));
    const seenIds = new Set<string>();

    const curatedItems = (parsed.items || [])
      .filter((item) => {
        if (!item?.sweetId || seenIds.has(item.sweetId) || !validMap.has(item.sweetId)) {
          return false;
        }
        seenIds.add(item.sweetId);
        return true;
      })
      .slice(0, 4)
      .map((item) => {
        const sweet = validMap.get(item.sweetId)!;
        const normalizedPortion: '250g' | '500g' | '1kg' =
          item.portion === '1kg' ? '1kg' : item.portion === '500g' ? '500g' : '250g';
        const portionGrams = normalizedPortion === '1kg' ? 1000 : normalizedPortion === '500g' ? 500 : 250;
        const price =
          normalizedPortion === '1kg'
            ? sweet.price1kg
            : normalizedPortion === '500g'
              ? sweet.price500g
              : sweet.price250g;

        return {
          sweetId: sweet.id,
          portion: normalizedPortion,
          portionGrams,
          price,
          itemNoteEn: item.itemNoteEn,
          itemNoteTe: item.itemNoteTe,
        };
      });

    if (curatedItems.length === 0) {
      res.status(502).json({ error: 'Could not match curated sweets from catalog. Please retry.' });
      return;
    }

    const packagingPrice = 60;
    const sweetsSubtotal = curatedItems.reduce((sum, i) => sum + i.price, 0);
    const totalGrams = curatedItems.reduce((sum, i) => sum + i.portionGrams, 0);

    res.json({
      boxTitleEn: parsed.boxTitleEn,
      boxTitleTe: parsed.boxTitleTe,
      pairingRationaleEn: parsed.pairingRationaleEn,
      pairingRationaleTe: parsed.pairingRationaleTe,
      giftMessageEn: parsed.giftMessageEn,
      giftMessageTe: parsed.giftMessageTe,
      packagingPrice,
      sweetsSubtotal,
      totalPrice: sweetsSubtotal + packagingPrice,
      totalGrams,
      items: curatedItems,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to generate AI sweet box recommendation.';
    console.error('Gemini recommend-box error:', err);
    res.status(500).json({ error: message });
  }
});

app.post('/api/inquiries/partner', (req: Request, res: Response) => {
  const { inquiryType, name, businessOrEvent, email, city, estimatedBoxes, message } = req.body as {
    inquiryType?: string;
    name?: string;
    businessOrEvent?: string;
    email?: string;
    city?: string;
    estimatedBoxes?: string;
    message?: string;
  };

  if (!name?.trim() || !email?.trim() || !city?.trim()) {
    res.status(400).json({ error: 'Name, email address, and city are required.' });
    return;
  }

  const inquiryId = `GG-INQ-${Math.floor(10000 + Math.random() * 90000)}`;
  res.json({
    inquiryId,
    status: 'received',
    receivedAt: new Date().toISOString(),
    inquiryType: inquiryType || 'Bulk / Event Order',
    name: name.trim(),
    businessOrEvent: businessOrEvent?.trim() || '',
    email: email.trim(),
    city: city.trim(),
    estimatedBoxes: estimatedBoxes?.trim() || '',
    message: message?.trim() || '',
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ghee & Gold (Handcrafted in Bandar) server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
