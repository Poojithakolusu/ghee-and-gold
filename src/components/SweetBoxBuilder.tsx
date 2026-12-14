import React, { useState, useEffect } from 'react';
import { Gift, Plus, Minus, Trash2, Check, Sparkles, ArrowRight, X, ShoppingBag, Box } from 'lucide-react';
import { SweetItem } from '../data/sweetsData';
import { AppLanguage, UI_COPY } from '../data/translations';
import { BoxSweetSlot, CustomSweetBox } from '../types';
import { motion } from 'motion/react';
import { SweetArtwork } from './SweetArtwork';

interface SweetBoxBuilderProps {
  sweets: SweetItem[];
  onAddBoxToCart: (box: CustomSweetBox) => void;
  onDirectCheckout: (box: CustomSweetBox) => void;
  onClose?: () => void;
  language: AppLanguage;
  externalSweetRequest?: { sweet: SweetItem; seq: number } | null;
}

interface BoxTemplate {
  type: 'mini' | 'royal' | 'grand';
  title: string;
  titleTe: string;
  capacityGrams: number;
  maxSlots: number;
  packagingPrice: number;
  boxMaterial: string;
  badge: string;
}

const BOX_TEMPLATES: BoxTemplate[] = [
  {
    type: 'mini',
    title: 'Festive Mini Box',
    titleTe: 'మినీ పండుగ బాక్స్',
    capacityGrams: 1000,
    maxSlots: 4,
    packagingPrice: 40,
    boxMaterial: 'Artisanal Gold Leaf Keepsake Box',
    badge: '4 Varieties',
  },
  {
    type: 'royal',
    title: 'Royal Heritage Box',
    titleTe: 'రాయల్ హెరిటేజ్ బాక్స్',
    capacityGrams: 1500,
    maxSlots: 6,
    packagingPrice: 60,
    boxMaterial: 'Premium Embossed Velvet-Finish Keepsake',
    badge: 'Bestseller · 6 Varieties',
  },
  {
    type: 'grand',
    title: 'Grand Celebration Hamper',
    titleTe: 'గ్రాండ్ సెలబ్రేషన్ బాక్స్',
    capacityGrams: 2500,
    maxSlots: 8,
    packagingPrice: 90,
    boxMaterial: 'Royal Brass-Trim Wooden Finish Box',
    badge: 'Weddings · 8 Varieties',
  },
];

const WEIGHT_TIERS = [
  { grams: 250, label: '250g' },
  { grams: 500, label: '500g' },
  { grams: 1000, label: '1kg' },
] as const;

function getTierPrice(sweet: SweetItem, grams: number): number {
  if (grams === 1000) return sweet.price1kg;
  if (grams === 500) return sweet.price500g;
  return sweet.price250g;
}

export const SweetBoxBuilder: React.FC<SweetBoxBuilderProps> = ({
  sweets,
  onAddBoxToCart,
  onDirectCheckout,
  onClose,
  language,
  externalSweetRequest,
}) => {
  const t = UI_COPY[language].boxBuilder;
  const [selectedTemplate, setSelectedTemplate] = useState<BoxTemplate>(BOX_TEMPLATES[1]);
  const [slots, setSlots] = useState<BoxSweetSlot[]>([]);
  const [boxQuantity, setBoxQuantity] = useState<number>(1);
  const [ribbonMessage, setRibbonMessage] = useState('With Best Wishes');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [addedNotice, setAddedNotice] = useState(false);
  const [limitNotice, setLimitNotice] = useState(false);

  const currentTotalGrams = slots.reduce((acc, slot) => acc + slot.portionGrams * slot.quantityCount, 0);
  const sweetsPrice = slots.reduce((acc, slot) => acc + slot.unitPrice * slot.quantityCount, 0);
  const singleBoxPrice = sweetsPrice + selectedTemplate.packagingPrice;
  const totalOrderPrice = singleBoxPrice * boxQuantity;
  const isBoxFull = slots.length >= selectedTemplate.maxSlots;

  const handleAddSweetToBox = (sweet: SweetItem) => {
    const existingIndex = slots.findIndex((s) => s.sweetId === sweet.id);
    if (existingIndex >= 0) {
      setSlots((prev) =>
        prev.map((s, idx) => (idx === existingIndex ? { ...s, quantityCount: s.quantityCount + 1 } : s))
      );
      return;
    }

    if (slots.length >= selectedTemplate.maxSlots) {
      setLimitNotice(true);
      setTimeout(() => setLimitNotice(false), 3000);
      return;
    }

    const newSlot: BoxSweetSlot = {
      sweetId: sweet.id,
      sweet,
      portionGrams: 250,
      quantityCount: 1,
      unitPrice: sweet.price250g,
    };
    setSlots((prev) => [...prev, newSlot]);
  };

  useEffect(() => {
    if (externalSweetRequest?.sweet) {
      handleAddSweetToBox(externalSweetRequest.sweet);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalSweetRequest?.seq]);

  const handleSelectWeightTier = (sweetId: string, grams: 250 | 500 | 1000) => {
    setSlots((prev) =>
      prev.map((slot) => {
        if (slot.sweetId !== sweetId) return slot;
        return {
          ...slot,
          portionGrams: grams,
          unitPrice: getTierPrice(slot.sweet, grams),
        };
      })
    );
  };

  const handleUpdateQuantity = (sweetId: string, delta: number) => {
    setSlots((prev) =>
      prev
        .map((slot) => {
          if (slot.sweetId !== sweetId) return slot;
          const newCount = slot.quantityCount + delta;
          return newCount > 0 ? { ...slot, quantityCount: newCount } : null;
        })
        .filter(Boolean) as BoxSweetSlot[]
    );
  };

  const handleRemoveSweet = (sweetId: string) => {
    setSlots((prev) => prev.filter((s) => s.sweetId !== sweetId));
  };

  const buildCurrentBoxObject = (): CustomSweetBox => ({
    id: `box-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    boxName: `${selectedTemplate.title} (${boxQuantity}×${currentTotalGrams}g)`,
    boxType: selectedTemplate.type,
    capacityGrams: selectedTemplate.capacityGrams,
    maxSlots: selectedTemplate.maxSlots,
    items: slots,
    ribbonMessage: ribbonMessage.trim() || 'With Best Wishes',
    boxBasePrice: selectedTemplate.packagingPrice,
    totalGrams: currentTotalGrams,
    singleBoxPrice,
    boxQuantity,
    totalPrice: totalOrderPrice,
  });

  const handleAddToCart = () => {
    if (slots.length === 0) return;
    onAddBoxToCart(buildCurrentBoxObject());
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2500);
  };

  const handleCheckout = () => {
    if (slots.length === 0) return;
    onDirectCheckout(buildCurrentBoxObject());
  };

  const filteredSweets = sweets.filter((sweet) => {
    const matchesCategory =
      activeCategoryFilter === 'all'
        ? true
        : activeCategoryFilter === 'andhra'
          ? sweet.category === 'andhra'
          : activeCategoryFilter === 'machilipatnam'
            ? Boolean(sweet.isMachilipatnamSpecial)
            : sweet.category === activeCategoryFilter;

    const matchesSearch =
      sweet.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sweet.nameTe.includes(searchQuery) ||
      sweet.origin.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="box-builder" className="py-12 bg-[#fdfbf7] border-b border-amber-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-800 mb-1">
              <Gift className="w-4 h-4 text-amber-700" />
              <span>{t.kicker}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900">
              {t.title}
            </h2>
            <p className="text-stone-700 text-sm sm:text-base mt-1 max-w-2xl">
              {t.subtitle}
            </p>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="self-start md:self-auto p-2 text-stone-500 hover:text-stone-900 rounded-lg border border-stone-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* How It Works Guide */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/80 border border-amber-800/20 mb-8">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-900 text-amber-100 flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="space-y-1.5 text-xs sm:text-sm text-stone-800">
              <h4 className="font-bold text-amber-950 font-serif text-sm sm:text-base">
                {t.howItWorksTitle}
              </h4>
              <p className="text-stone-700 leading-relaxed font-medium">
                {t.howItWorksIntro}
              </p>
              <ul className="space-y-1 text-stone-600 text-xs sm:text-[13px] list-disc list-inside">
                <li>
                  <strong>{t.bullet1Title}</strong> {t.bullet1Body}
                </li>
                <li>
                  <strong>{t.bullet2Title}</strong> {t.bullet2Body}
                </li>
                <li>
                  <strong>{t.bullet3Title}</strong> {t.bullet3Body}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Step 1: Choose Box Template Size */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {BOX_TEMPLATES.map((template) => {
            const isSelected = selectedTemplate.type === template.type;
            return (
              <button
                key={template.type}
                type="button"
                onClick={() => {
                  setSelectedTemplate(template);
                  if (slots.length > template.maxSlots) {
                    setSlots((prev) => prev.slice(0, template.maxSlots));
                  }
                }}
                className={`relative p-4 rounded-xl text-left transition-all border cursor-pointer ${
                  isSelected
                    ? 'bg-amber-50/90 border-amber-800 shadow-sm ring-1 ring-amber-800'
                    : 'bg-white border-stone-200 hover:border-amber-400/60'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-semibold text-amber-800 uppercase tracking-wider">
                      {template.badge}
                    </span>
                    <h3 className="font-serif font-bold text-stone-900 text-lg mt-0.5">
                      {language === 'te' ? template.titleTe : template.title}
                    </h3>
                    <p className="text-xs text-stone-500">
                      {language === 'te' ? template.title : template.titleTe}
                    </p>
                  </div>
                  <span className="text-xs font-mono font-bold text-amber-950 tabular-nums">
                    ₹{template.packagingPrice} pack
                  </span>
                </div>

                <div className="mt-3 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-600">
                  <span>Up to {template.maxSlots} sweets</span>
                  <span>250g / 500g / 1kg tiers</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main 2-Column Workstation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (7 cols): Virtual Box */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-amber-900/15 p-5 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-stone-200">
              <div>
                <h4 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2 flex-wrap">
                  <span>{language === 'te' ? selectedTemplate.titleTe : selectedTemplate.title}</span>
                  <span className="text-xs font-sans font-normal text-stone-500 tabular-nums">
                    ({slots.length}/{selectedTemplate.maxSlots} varieties)
                  </span>
                </h4>
                <p className="text-xs text-stone-500 mt-0.5">{selectedTemplate.boxMaterial}</p>
              </div>

              {slots.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSlots([])}
                  className="text-xs text-rose-700 hover:text-rose-900 font-medium flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t.clearBox}</span>
                </button>
              )}
            </div>

            {/* Weight & Price Progress */}
            <div className="py-4">
              <div className="flex justify-between text-xs font-medium text-stone-700 mb-1.5 tabular-nums">
                <span>
                  Box Weight: <strong className="text-amber-950 font-mono">{currentTotalGrams}g</strong>
                </span>
                <span className="text-stone-500">
                  Sweets Subtotal: <strong className="font-mono text-amber-950">₹{sweetsPrice}</strong>
                </span>
              </div>
              <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-amber-800 transition-all duration-300"
                  style={{ width: `${Math.min(100, (slots.length / selectedTemplate.maxSlots) * 100)}%` }}
                />
              </div>
            </div>

            {/* Visual Compartment Grid */}
            <div
              className={`grid gap-3 my-4 ${
                selectedTemplate.maxSlots === 4
                  ? 'grid-cols-1 sm:grid-cols-2'
                  : 'grid-cols-1 sm:grid-cols-2'
              }`}
            >
              {slots.map((slot) => (
                <motion.div
                  key={slot.sweetId}
                  layout
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="p-3.5 rounded-xl border border-amber-900/20 bg-amber-50/40 flex flex-col justify-between space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <SweetArtwork sweetId={slot.sweetId} size="sm" className="w-9 h-9 shrink-0" />
                      <div className="min-w-0">
                        <span className="font-serif font-bold text-sm text-amber-950 truncate block">
                          {language === 'te' ? slot.sweet.nameTe : slot.sweet.nameEn}
                        </span>
                        <span className="text-[11px] text-amber-800 font-telugu truncate block">
                          {language === 'te' ? slot.sweet.nameEn : slot.sweet.nameTe}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveSweet(slot.sweetId)}
                      className="text-stone-400 hover:text-rose-600 p-0.5 cursor-pointer shrink-0"
                      title="Remove from box"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Weight Tier Pills (250g, 500g, 1kg) */}
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-amber-900/10">
                    <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-stone-200">
                      {WEIGHT_TIERS.map((tier) => (
                        <button
                          key={tier.grams}
                          type="button"
                          onClick={() => handleSelectWeightTier(slot.sweetId, tier.grams)}
                          className={`px-2 py-0.5 text-[11px] rounded transition-colors cursor-pointer tabular-nums ${
                            slot.portionGrams === tier.grams
                              ? 'bg-amber-900 text-white font-bold'
                              : 'text-stone-600 hover:text-stone-900'
                          }`}
                        >
                          {tier.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 bg-white px-1.5 py-0.5 rounded border border-stone-200">
                        <button
                          type="button"
                          onClick={() => handleUpdateQuantity(slot.sweetId, -1)}
                          className="text-stone-600 hover:text-stone-900 p-0.5 cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono font-bold text-stone-900 text-xs px-1 tabular-nums">
                          {slot.quantityCount}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleUpdateQuantity(slot.sweetId, 1)}
                          className="text-stone-600 hover:text-stone-900 p-0.5 cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-mono font-bold text-amber-950 text-xs tabular-nums">
                        ₹{slot.unitPrice * slot.quantityCount}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Empty Slot Guide */}
              {slots.length === 0 && (
                <div className="sm:col-span-2 py-10 px-4 rounded-xl border-2 border-dashed border-stone-300 text-center space-y-1.5 bg-stone-50/40">
                  <Gift className="w-7 h-7 text-amber-700/60 mx-auto" />
                  <p className="text-xs sm:text-sm font-medium text-stone-700">{t.emptyBox}</p>
                </div>
              )}
            </div>

            {/* Number of Boxes */}
            <div className="mt-4 p-3.5 bg-stone-50 rounded-xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-stone-900 flex items-center gap-1.5">
                  <Box className="w-4 h-4 text-amber-800" />
                  <span>{t.boxQtyLabel}</span>
                </span>
                <p className="text-[11px] text-stone-500 mt-0.5">{t.boxQtySub}</p>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center border border-stone-300 rounded-lg overflow-hidden bg-white">
                  <button
                    type="button"
                    onClick={() => setBoxQuantity((prev) => Math.max(1, prev - 1))}
                    className="px-2.5 py-1.5 text-stone-600 hover:bg-stone-100 cursor-pointer font-bold"
                  >
                    -
                  </button>
                  <span className="px-3 font-mono font-bold text-stone-900 text-sm tabular-nums">
                    {boxQuantity} {boxQuantity === 1 ? 'Box' : 'Boxes'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setBoxQuantity((prev) => prev + 1)}
                    className="px-2.5 py-1.5 text-stone-600 hover:bg-stone-100 cursor-pointer font-bold"
                  >
                    +
                  </button>
                </div>

                <div className="flex gap-1">
                  {[2, 5, 10].map((qty) => (
                    <button
                      key={qty}
                      type="button"
                      onClick={() => setBoxQuantity(qty)}
                      className={`px-2 py-1 text-[11px] font-semibold rounded border cursor-pointer tabular-nums ${
                        boxQuantity === qty
                          ? 'bg-amber-900 text-white border-amber-900'
                          : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                      }`}
                    >
                      {qty}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Custom Ribbon Message */}
            <div className="mt-4 pt-4 border-t border-stone-200">
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">{t.ribbonLabel}</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={ribbonMessage}
                  onChange={(e) => setRibbonMessage(e.target.value)}
                  placeholder="e.g. Happy Diwali / Shubh Vivah"
                  className="flex-1 px-3 py-2 text-xs border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-700"
                />
                <button
                  type="button"
                  onClick={() => setRibbonMessage('Happy Diwali · దీపావళి శుభాకాంక్షలు')}
                  className="px-2.5 py-1 text-[11px] border border-stone-200 rounded text-stone-600 hover:bg-stone-50 whitespace-nowrap cursor-pointer"
                >
                  Diwali
                </button>
                <button
                  type="button"
                  onClick={() => setRibbonMessage('Wedding Blessings · శుభ వివాహం')}
                  className="px-2.5 py-1 text-[11px] border border-stone-200 rounded text-stone-600 hover:bg-stone-50 whitespace-nowrap cursor-pointer"
                >
                  Wedding
                </button>
              </div>
            </div>

            {/* Real-Time Box Price & Actions */}
            <div className="mt-6 pt-4 border-t border-stone-200 bg-stone-50/70 -mx-5 -mb-5 sm:-mx-6 sm:-mb-6 p-5 sm:p-6 rounded-b-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs text-stone-500">
                      Total ({boxQuantity} {boxQuantity === 1 ? 'Box' : 'Boxes'}):
                    </span>
                    <span className="text-2xl font-serif font-bold text-amber-950 font-mono tabular-nums">
                      ₹{totalOrderPrice}
                    </span>
                    {boxQuantity > 1 && (
                      <span className="text-xs text-stone-500 font-mono tabular-nums">
                        (₹{singleBoxPrice}/box)
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-stone-500 tabular-nums">
                    {slots.length} varieties · {currentTotalGrams}g per box · Machilipatnam Fresh Ghee Pack
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={slots.length === 0}
                    className={`px-4 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all whitespace-nowrap ${
                      slots.length > 0
                        ? 'bg-amber-100 text-amber-950 hover:bg-amber-200 active:scale-95'
                        : 'bg-stone-100 text-stone-400 cursor-not-allowed'
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4 text-amber-800" />
                    <span>{t.addToBagBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCheckout}
                    disabled={slots.length === 0}
                    className={`px-5 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-sm transition-all whitespace-nowrap ${
                      slots.length > 0
                        ? 'bg-amber-900 text-white hover:bg-amber-950 active:scale-95'
                        : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                    }`}
                  >
                    <span>{t.checkoutBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {addedNotice && (
                <div className="mt-3 p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    {boxQuantity}× {selectedTemplate.title} added to your bag!
                  </span>
                </div>
              )}

              {limitNotice && (
                <div className="mt-3 p-2.5 bg-amber-50 border border-amber-300 text-amber-900 rounded-lg text-xs">
                  This box holds up to {selectedTemplate.maxSlots} varieties. Choose a larger box size to add more.
                </div>
              )}
            </div>
          </div>

          {/* Right Column (5 cols): Quick Sweet Catalog Selector */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-stone-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-stone-100">
              <h4 className="font-serif font-bold text-stone-900 text-base">
                {t.catalogHeader}
              </h4>
              <span className="text-xs text-amber-800 font-medium tabular-nums">
                {filteredSweets.length} options
              </span>
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sweet (e.g. Bandar Laddu, Kaju, జామున్)..."
              className="w-full px-3 py-2 text-xs border border-stone-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-700"
            />

            <div className="flex gap-1 overflow-x-auto pb-1 text-xs">
              {[
                { id: 'all', label: 'All' },
                { id: 'andhra', label: 'Andhra' },
                { id: 'machilipatnam', label: 'Machilipatnam' },
                { id: 'royal', label: 'Dry Fruits' },
                { id: 'bengali', label: 'Bengali' },
                { id: 'north', label: 'Classics' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategoryFilter(cat.id)}
                  className={`px-2.5 py-1 rounded text-xs whitespace-nowrap cursor-pointer transition-colors ${
                    activeCategoryFilter === cat.id
                      ? 'bg-amber-900 text-white font-medium'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
              {filteredSweets.map((sweet) => {
                const inBox = slots.find((s) => s.sweetId === sweet.id);
                return (
                  <div
                    key={sweet.id}
                    className="p-2.5 rounded-lg border border-stone-200 hover:border-amber-400/80 bg-[#fffdfa] flex items-center justify-between gap-2.5 transition-colors"
                  >
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <SweetArtwork sweetId={sweet.id} size="sm" className="w-8 h-8 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-1.5 truncate">
                          <span className="font-serif font-bold text-xs text-stone-900 truncate">
                            {language === 'te' ? sweet.nameTe : sweet.nameEn}
                          </span>
                          <span className="text-[10px] text-amber-800 font-telugu truncate">
                            {language === 'te' ? sweet.nameEn : sweet.nameTe}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-stone-500 mt-0.5 tabular-nums">
                          <span>₹{sweet.price250g}/250g</span>
                          <span aria-hidden="true">·</span>
                          <span>₹{sweet.price500g}/500g</span>
                          <span aria-hidden="true">·</span>
                          <span>₹{sweet.price1kg}/1kg</span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddSweetToBox(sweet)}
                      disabled={isBoxFull && !inBox}
                      className={`px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        inBox
                          ? 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                          : isBoxFull
                            ? 'bg-stone-100 text-stone-400 cursor-not-allowed'
                            : 'bg-amber-900 text-white hover:bg-amber-950 active:scale-95'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{inBox ? `Add (${inBox.quantityCount})` : 'Add'}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
