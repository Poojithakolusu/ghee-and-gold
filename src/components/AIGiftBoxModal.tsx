import React, { useState } from 'react';
import { X, Sparkles, Gift, Check, Loader2, RefreshCw, AlertCircle, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SweetItem } from '../data/sweetsData';
import { AppLanguage, UI_COPY } from '../data/translations';
import { BoxSweetSlot, CustomSweetBox } from '../types';
import { SweetArtwork } from './SweetArtwork';

interface AIGiftBoxModalProps {
  isOpen: boolean;
  onClose: () => void;
  sweets: SweetItem[];
  language: AppLanguage;
  onAddBoxToCart: (box: CustomSweetBox) => void;
  onOpenCart: () => void;
}

interface RecommendedAPIItem {
  sweetId: string;
  portion: '250g' | '500g' | '1kg';
  portionGrams: number;
  price: number;
  itemNoteEn: string;
  itemNoteTe: string;
}

interface RecommendationResult {
  boxTitleEn: string;
  boxTitleTe: string;
  pairingRationaleEn: string;
  pairingRationaleTe: string;
  giftMessageEn: string;
  giftMessageTe: string;
  packagingPrice: number;
  sweetsSubtotal: number;
  totalPrice: number;
  totalGrams: number;
  items: RecommendedAPIItem[];
}

const OCCASIONS = [
  { id: 'Wedding', labelEn: 'Wedding', labelTe: 'పెళ్లి / శుభకార్యం' },
  { id: 'Festival / Diwali', labelEn: 'Festival / Diwali', labelTe: 'పండుగ / దీపావళి' },
  { id: 'Birthday', labelEn: 'Birthday', labelTe: 'పుట్టినరోజు' },
  { id: 'Corporate Gift', labelEn: 'Corporate Gift', labelTe: 'కార్పొరేట్ గిఫ్ట్' },
  { id: 'Healthy / Low-Sugar', labelEn: 'Healthy / Low-Sugar', labelTe: 'హెల్తీ / తక్కువ చక్కెర' },
];

const BUDGETS = [
  { id: '500', labelEn: '₹500', subEn: 'Petite Assortment' },
  { id: '1000', labelEn: '₹1,000', subEn: 'Signature Gift Box' },
  { id: '2000+', labelEn: '₹2,000+', subEn: 'Grand Celebration' },
];

const TASTE_PREFERENCES = [
  { id: 'Pure Ghee Classics', labelEn: 'Pure Ghee Classics', labelTe: 'స్వచ్ఛమైన నెయ్యి స్వీట్స్' },
  { id: 'Dry Fruit Rich', labelEn: 'Dry Fruit Rich', labelTe: 'డ్రై ఫ్రూట్స్ & కాజు' },
  { id: 'Crispy & Light', labelEn: 'Crispy & Light', labelTe: 'క్రిస్పీ & లైట్' },
  {
    id: 'Andhra Specials (Bandar Halwa & Putarekulu)',
    labelEn: 'Andhra Specials (Bandar & Putarekulu)',
    labelTe: 'ఆంధ్రా స్పెషల్స్ (బందరు & పూతరేకులు)',
  },
];

export const AIGiftBoxModal: React.FC<AIGiftBoxModalProps> = ({
  isOpen,
  onClose,
  sweets,
  language,
  onAddBoxToCart,
  onOpenCart,
}) => {
  const t = UI_COPY[language].aiModal;
  const [occasion, setOccasion] = useState<string>('Festival / Diwali');
  const [budget, setBudget] = useState<string>('1000');
  const [tastePreference, setTastePreference] = useState<string>('Andhra Specials (Bandar Halwa & Putarekulu)');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [customMessageEn, setCustomMessageEn] = useState('');
  const [customMessageTe, setCustomMessageTe] = useState('');

  if (!isOpen) return null;

  const sweetLookup = new Map(sweets.map((s) => [s.id, s]));

  const handleCurate = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/ai/recommend-box', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ occasion, budget, tastePreference, language }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not generate a recommendation right now.');
      }
      setResult(data as RecommendationResult);
      setCustomMessageEn(data.giftMessageEn || '');
      setCustomMessageTe(data.giftMessageTe || '');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong while contacting Gemini.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddRecommendedToCart = () => {
    if (!result) return;

    const slots: BoxSweetSlot[] = [];
    for (const item of result.items) {
      const sweet = sweetLookup.get(item.sweetId);
      if (!sweet) continue;
      slots.push({
        sweetId: sweet.id,
        sweet,
        portionGrams: item.portionGrams,
        quantityCount: 1,
        unitPrice: item.price,
      });
    }

    if (slots.length === 0) return;

    const bilingualMsg = [customMessageEn.trim(), customMessageTe.trim()].filter(Boolean).join(' · ');

    const newBox: CustomSweetBox = {
      id: `ai-box-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      boxName: language === 'te' ? `${result.boxTitleTe} (${result.boxTitleEn})` : result.boxTitleEn,
      boxType: budget === '2000+' ? 'grand' : budget === '1000' ? 'royal' : 'mini',
      capacityGrams: result.totalGrams,
      maxSlots: slots.length,
      items: slots,
      ribbonMessage: bilingualMsg || 'Warm Wishes from Ghee & Gold — Handcrafted in Bandar',
      boxBasePrice: result.packagingPrice,
      totalGrams: result.totalGrams,
      singleBoxPrice: result.totalPrice,
      boxQuantity: 1,
      totalPrice: result.totalPrice,
    };

    onAddBoxToCart(newBox);
    onClose();
    onOpenCart();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-stone-950/70 backdrop-blur-xs">
        <div className="fixed inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-3xl bg-[#fdfbf7] rounded-2xl border border-amber-900/20 shadow-2xl overflow-hidden z-10 my-6 max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="px-6 py-5 bg-gradient-to-r from-[#2c1d13] via-[#3b2618] to-[#2c1d13] text-amber-50 flex items-start justify-between gap-4 border-b border-amber-700/30">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-medium text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.badge}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-white">
                {t.title}
              </h2>
              <p className="text-xs sm:text-sm text-amber-100/80 max-w-xl leading-relaxed">
                {t.subtitle}
              </p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close AI Gift Box Recommender"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-amber-100 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1">
            {/* Step Controls */}
            <div className="space-y-5">
              {/* Occasion */}
              <div>
                <label className="block text-xs font-semibold text-stone-800 mb-2">
                  {t.occasionLabel}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {OCCASIONS.map((item) => {
                    const active = occasion === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setOccasion(item.id)}
                        className={`px-3 py-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                          active
                            ? 'bg-amber-900 text-white border-amber-900 shadow-xs'
                            : 'bg-white text-stone-700 border-stone-200 hover:border-amber-400 hover:bg-amber-50/40'
                        }`}
                      >
                        <span className="block text-xs font-semibold leading-tight">
                          {language === 'te' ? item.labelTe : item.labelEn}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Budget */}
              <div>
                <label className="block text-xs font-semibold text-stone-800 mb-2">
                  {t.budgetLabel}
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {BUDGETS.map((b) => {
                    const active = budget === b.id;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBudget(b.id)}
                        className={`px-3.5 py-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                          active
                            ? 'bg-amber-900 text-white border-amber-900 shadow-xs'
                            : 'bg-white text-stone-800 border-stone-200 hover:border-amber-400 hover:bg-amber-50/40'
                        }`}
                      >
                        <span className="block text-sm font-bold font-mono tabular-nums">
                          {b.labelEn}
                        </span>
                        <span className={`block text-[11px] ${active ? 'text-amber-200' : 'text-stone-500'}`}>
                          {b.subEn}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Taste Preference */}
              <div>
                <label className="block text-xs font-semibold text-stone-800 mb-2">
                  {t.tasteLabel}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {TASTE_PREFERENCES.map((pref) => {
                    const active = tastePreference === pref.id;
                    return (
                      <button
                        key={pref.id}
                        type="button"
                        onClick={() => setTastePreference(pref.id)}
                        className={`px-3.5 py-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                          active
                            ? 'bg-amber-900 text-white border-amber-900 shadow-xs'
                            : 'bg-white text-stone-800 border-stone-200 hover:border-amber-400 hover:bg-amber-50/40'
                        }`}
                      >
                        <span className="block text-xs font-semibold">
                          {language === 'te' ? pref.labelTe : pref.labelEn}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Generate CTA */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCurate}
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-800 via-amber-700 to-amber-800 hover:from-amber-900 hover:to-amber-900 text-white font-semibold text-sm rounded-xl shadow-sm transition-all cursor-pointer disabled:opacity-60 active:scale-98"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{t.curatingBtn}</span>
                    </>
                  ) : result ? (
                    <>
                      <RefreshCw className="w-4 h-4" />
                      <span>{t.regenerateBtn}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-amber-200" />
                      <span>{t.curateBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Error State */}
            {error && (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Unable to generate recommendation</p>
                  <p className="text-rose-700 mt-0.5">{error}</p>
                </div>
              </div>
            )}

            {/* Curated Output */}
            {result && !loading && (
              <div className="pt-5 border-t border-amber-900/15 space-y-5">
                {/* Curated Box Title & Summary */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-stone-900">
                      {result.boxTitleEn}
                    </h3>
                    <p className="text-sm font-telugu text-amber-900 font-medium">
                      {result.boxTitleTe}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="text-xs text-stone-500 block">
                      {result.items.length} Sweets · {result.totalGrams}g + Keepsake Box
                    </span>
                    <span className="text-2xl font-serif font-bold text-amber-950 font-mono tabular-nums">
                      ₹{result.totalPrice}
                    </span>
                  </div>
                </div>

                {/* Pairing Rationale */}
                <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-900/15 space-y-1.5">
                  <div className="text-xs font-semibold text-amber-950 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                    <span>{t.pairingHeading}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {language === 'te' ? result.pairingRationaleTe : result.pairingRationaleEn}
                  </p>
                </div>

                {/* Assortment Items */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {result.items.map((item) => {
                    const sweet = sweetLookup.get(item.sweetId);
                    if (!sweet) return null;
                    return (
                      <div
                        key={item.sweetId}
                        className="p-3.5 rounded-xl bg-white border border-stone-200 flex items-start gap-3"
                      >
                        <div className="p-1.5 rounded-xl bg-amber-50/60 border border-stone-100 shrink-0">
                          <SweetArtwork sweetId={sweet.id} size="sm" className="w-12 h-12" />
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h4 className="font-serif font-bold text-sm text-stone-900 truncate">
                                {sweet.nameEn}
                              </h4>
                              <p className="text-xs font-telugu text-amber-800 truncate">
                                {sweet.nameTe}
                              </p>
                            </div>
                            <span className="font-mono font-bold text-xs text-amber-950 tabular-nums shrink-0">
                              ₹{item.price}
                            </span>
                          </div>
                          <div className="text-[11px] text-stone-500">
                            {item.portion} · {language === 'te' ? item.itemNoteTe : item.itemNoteEn}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Customizable Bilingual Gift Card Message */}
                <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-stone-800">
                    <Gift className="w-4 h-4 text-amber-700" />
                    <span>{t.giftMsgHeading}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-stone-500 mb-1">
                        {t.giftMsgEnLabel}
                      </label>
                      <textarea
                        rows={2}
                        value={customMessageEn}
                        onChange={(e) => setCustomMessageEn(e.target.value)}
                        className="w-full px-3 py-2 text-xs border border-stone-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-700 bg-stone-50/50"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-stone-500 mb-1">
                        {t.giftMsgTeLabel}
                      </label>
                      <textarea
                        rows={2}
                        value={customMessageTe}
                        onChange={(e) => setCustomMessageTe(e.target.value)}
                        className="w-full px-3 py-2 text-xs border border-stone-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-700 bg-stone-50/50 font-telugu"
                      />
                    </div>
                  </div>
                </div>

                {/* Price Breakdown & 1-Click Add to Cart */}
                <div className="p-4 rounded-xl bg-amber-950 text-amber-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-0.5 text-xs">
                    <div className="text-amber-200/80">
                      {t.packagingLabel}: <span className="font-mono tabular-nums">₹{result.packagingPrice}</span>
                    </div>
                    <div className="text-base font-serif font-bold text-white flex items-center gap-2">
                      <span>{t.totalLabel}:</span>
                      <span className="font-mono text-amber-300 tabular-nums">₹{result.totalPrice}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddRecommendedToCart}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm rounded-xl transition-all cursor-pointer shadow-sm active:scale-98 whitespace-nowrap"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>{t.addBoxBtn}</span>
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
