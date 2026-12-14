import React, { useState } from 'react';
import { SweetItem } from '../data/sweetsData';
import { X, Sparkles, Clock, MapPin, Heart, Gift, ShoppingBag, Check, ShieldCheck, Flame, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SweetArtwork } from './SweetArtwork';

interface SweetDetailModalProps {
  sweet: SweetItem | null;
  onClose: () => void;
  onAddToCart: (sweet: SweetItem, portion: '250g' | '500g' | '1kg') => void;
  onAddToBox: (sweet: SweetItem) => void;
}

export const SweetDetailModal: React.FC<SweetDetailModalProps> = ({
  sweet,
  onClose,
  onAddToCart,
  onAddToBox
}) => {
  const [selectedPortion, setSelectedPortion] = useState<'250g' | '500g' | '1kg'>('500g');
  const [addedNotice, setAddedNotice] = useState(false);

  if (!sweet) return null;

  const currentPrice =
    selectedPortion === '250g' ? sweet.price250g :
    selectedPortion === '500g' ? sweet.price500g :
    sweet.price1kg;

  const handleAdd = () => {
    onAddToCart(sweet, selectedPortion);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-stone-950/70 backdrop-blur-xs">
        
        {/* Backdrop click */}
        <div className="fixed inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-xl bg-white rounded-3xl border border-stone-200 shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
        >
          {/* Header Banner with SweetArtwork Visual */}
          <div className={`p-5 sm:p-6 bg-gradient-to-br ${sweet.colorTheme.bgFrom} ${sweet.colorTheme.bgTo} border-b border-stone-200/80 relative`}>
            
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-stone-700 shadow-xs cursor-pointer transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Split Header: Visual + Titles */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
              
              {/* Recognizable Sweet Visual */}
              <div className="p-2 rounded-2xl bg-white/90 border border-amber-900/10 shadow-sm shrink-0">
                <SweetArtwork sweetId={sweet.id} size="md" />
              </div>

              <div className="space-y-1 text-center sm:text-left flex-1 min-w-0">
                <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-semibold text-amber-900 uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{sweet.origin.split('&')[0]}</span>
                  {sweet.isMachilipatnamSpecial && (
                    <span className="bg-amber-900 text-amber-50 px-2 py-0.5 rounded text-[10px] shrink-0">
                      Machilipatnam Special
                    </span>
                  )}
                </div>

                <h2 className="text-2xl font-serif font-bold text-stone-900">
                  {sweet.nameEn}
                </h2>
                <p className="text-base font-serif font-semibold text-amber-900">
                  {sweet.nameTe}
                </p>

                {/* Short, crisp tagline */}
                <p className="text-xs text-stone-700 pt-1 leading-relaxed">
                  {sweet.tagline}
                </p>
              </div>

            </div>

            {/* Quick Unboxed Metrics */}
            <div className="mt-4 pt-3 border-t border-black/10 flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-stone-600">
              <span><strong>Texture:</strong> {sweet.texture}</span>
              <span aria-hidden="true">·</span>
              <span><strong>Sweetness:</strong> {sweet.sweetnessLevel}</span>
              <span aria-hidden="true">·</span>
              <span><strong>Shelf Life:</strong> {sweet.shelfLifeDays} Days</span>
            </div>
          </div>

          {/* Modal Scrollable Body (Crisp & Concise) */}
          <div className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1 text-stone-700 text-xs sm:text-sm">
            
            {/* Short 1-sentence craft note */}
            <div className="p-3 bg-amber-50/70 rounded-xl border border-amber-900/10 text-xs text-stone-700 leading-relaxed">
              <strong className="text-amber-950 font-serif">Fresh Preparation: </strong>
              {sweet.description.length > 140 ? `${sweet.description.substring(0, 140)}...` : sweet.description}
            </div>

            {/* Key Ingredients */}
            <div>
              <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-stone-500 mb-1.5">
                Key Ingredients:
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {sweet.ingredients.map((ing, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-md bg-stone-100 text-stone-800 text-xs font-medium">
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Delivery & Best Enjoyed Note */}
            <div className="p-3 bg-[#faf7f2] rounded-xl border border-stone-200 text-xs space-y-1 text-stone-600">
              <div className="flex items-center gap-1.5 font-semibold text-stone-800">
                <Truck className="w-3.5 h-3.5 text-emerald-700" />
                <span>All-India Fresh Delivery in 1 - 3 Days</span>
              </div>
              <p className="text-[11px] text-stone-500">
                Best enjoyed: {sweet.bestServed}
              </p>
            </div>

          </div>

          {/* Modal Footer / Purchase Options */}
          <div className="p-4 sm:p-5 bg-stone-50 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            
            {/* Portion Picker */}
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-stone-500">Portion:</span>
                <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-stone-200">
                  {(['250g', '500g', '1kg'] as const).map(p => (
                    <button
                      key={p}
                      onClick={() => setSelectedPortion(p)}
                      className={`px-2 py-0.5 text-xs rounded transition-colors cursor-pointer ${
                        selectedPortion === p
                          ? 'bg-amber-900 text-white font-bold'
                          : 'text-stone-700 hover:text-stone-950'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-serif font-bold text-amber-950 font-mono">
                  ₹{currentPrice}
                </span>
                <span className="text-xs text-stone-500">({selectedPortion} fresh pack)</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  onAddToBox(sweet);
                  onClose();
                }}
                className="px-3.5 py-2.5 rounded-xl border border-amber-900/30 text-amber-950 bg-white hover:bg-amber-50 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors active:scale-95"
              >
                <Gift className="w-4 h-4 text-amber-800" />
                <span>To Sweet Box</span>
              </button>

              <button
                onClick={handleAdd}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm transition-all active:scale-95 ${
                  addedNotice
                    ? 'bg-emerald-700 text-white'
                    : 'bg-amber-900 text-white hover:bg-amber-950'
                }`}
              >
                {addedNotice ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-200" />
                    <span>Added!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-amber-200" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>
            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
