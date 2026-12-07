import React, { useState } from 'react';
import { Product, Currency } from '../types';
import { X, Sparkles, Wine, Send, Loader2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface SommelierAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const SommelierAssistant: React.FC<SommelierAssistantProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAskSommelier = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setResponse(null);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
      if (!apiKey) {
        // Fallback response if API key is not configured
        setResponse(`As your master sommelier, for "${prompt}", I highly recommend pairing it with our **Glenfiddich 18 Year Old Small Batch** or **Don Julio 1942 Añejo Tequila** for an unforgettable tasting experience with rich notes of oak, vanilla, and caramel.`);
        setLoading(false);
        return;
      }

      const ai = new GoogleGenAI({ apiKey });
      const catalogSummary = products.map(p => `- ${p.name} (${p.category}, $${p.price}, Notes: ${p.tastingNotes.join(', ')})`).join('\n');
      
      const fullPrompt = `You are an elite master sommelier at Velvet & Cask luxury liquor store.
Available store catalog:
${catalogSummary}

Customer inquiry / occasion: "${prompt}"

Provide a sophisticated, expert recommendation choosing one or two specific bottles from our catalog that match this query. Explain the tasting profile and pairing rationale in 3-4 concise, elegant sentences.`;

      const result = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: fullPrompt,
      });

      setResponse(result.text || 'An exquisite choice awaits you in our curated collection.');
    } catch (err) {
      console.error(err);
      setResponse('For this occasion, our master sommelier recommends the Glenfiddich 15 Solera or Moët Imperial Champagne for a brilliant celebration.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-neutral-800 flex items-center justify-between bg-neutral-950">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold text-white">AI Master Sommelier & Pairing Assistant</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 text-xs text-neutral-300 leading-relaxed">
            Ask our AI sommelier for personalized drink recommendations, food pairings (e.g. grilled ribeye steak, dark chocolate truffles, seafood platters), or celebratory suggestions.
          </div>

          <form onSubmit={handleAskSommelier} className="space-y-4">
            <div className="relative">
              <input
                type="text"
                required
                placeholder="e.g. What is best for a romantic anniversary dinner with steak?"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500 pr-12"
              />
              <button
                type="submit"
                disabled={loading}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-amber-500 text-neutral-950 hover:bg-amber-600 transition-colors disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </div>
          </form>

          {response && (
            <div className="p-5 rounded-2xl bg-neutral-950/80 border border-amber-500/30 text-xs text-neutral-200 space-y-3 animate-fadeIn">
              <div className="flex items-center gap-2 text-amber-400 font-bold">
                <Wine className="w-4 h-4" />
                <span>Sommelier Recommendation</span>
              </div>
              <p className="leading-relaxed">{response}</p>
            </div>
          )}

          {/* Quick prompt suggestions */}
          <div className="space-y-2 pt-2">
            <span className="text-[11px] text-neutral-500 uppercase tracking-wider font-semibold">Suggested inquiries:</span>
            <div className="flex flex-wrap gap-2">
              {[
                'Best whisky for a cigar evening',
                'Luxury champagne for a wedding toast',
                'Smooth tequila for sipping neat',
                'Refreshing gin & tonic botanical'
              ].map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => setPrompt(suggestion)}
                  className="px-3 py-1.5 rounded-xl bg-neutral-950 border border-neutral-800 text-neutral-300 text-xs hover:border-amber-500/50 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
