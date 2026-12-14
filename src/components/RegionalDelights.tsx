import React, { useState } from 'react';
import { SweetItem } from '../data/sweetsData';
import { AppLanguage } from '../data/translations';
import { MapPin, Sparkles, Plus, Eye, ArrowRight, ShieldCheck, Gift, ShoppingBag, ArrowLeft, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SweetArtwork } from './SweetArtwork';

export interface RegionalZone {
  id: 'south' | 'north' | 'east' | 'west' | 'deccan';
  nameEn: string;
  nameTe: string;
  tagline: string;
  historicalContext: string;
  signatureIngredients: string[];
  iconSymbol: string;
  heroGradient: string;
  borderAccent: string;
  sweetIds: string[];
}

export const REGIONAL_ZONES: RegionalZone[] = [
  {
    id: 'south',
    nameEn: 'South Indian & Telugu Heartland',
    nameTe: 'ఆంధ్రా & దక్షిణ భారతదేశ రుచులు',
    tagline: 'Pure cow ghee, coastal coconut, organic bellam (jaggery), and stone-pounded textures',
    historicalContext: 'Heirloom recipes from Machilipatnam, East Godavari deltas, and royal Mysore.',
    signatureIngredients: ['Pure Cow Ghee', 'Organic Bellam (Jaggery)', 'Urad Dal & Besan', 'Fresh Coconut'],
    iconSymbol: '🪔',
    heroGradient: 'from-amber-900/10 via-amber-700/10 to-orange-800/10',
    borderAccent: 'border-amber-700',
    sweetIds: [
      'nethi-bandar-burfi', 'bellam-chalimidi', 'kova-billalu', 'ghee-madata-kajalu', 'nethi-bellam-boondi',
      'pootharekulu', 'bandar-laddu', 'sunnundalu', 'ariselu',
      'bobbatlu', 'kaja', 'mysore-pak', 'milk-mysore-pak', 'palakova',
      'rava-laddu', 'kajjikayalu', 'kobbari-boorelu', 'payasam',
      'sanna-poosa', 'jantikalu', 'special-mixture', 'ribbon-pakodi', 'kara-boondi'
    ]
  },
  {
    id: 'north',
    nameEn: 'North Indian & Awadhi Classics',
    nameTe: 'ఉత్తర భారతదేశ సాంప్రదాయ స్వీట్స్',
    tagline: 'Slow-simmered milk mawa, kesar syrups, and aromatic green cardamom',
    historicalContext: 'Centuries-old festive sweets from Varanasi, Mathura, and Delhi.',
    signatureIngredients: ['Fresh Khoya (Mawa)', 'Kashmiri Kesar', 'Green Cardamom', 'Pure Desi Ghee'],
    iconSymbol: '👑',
    heroGradient: 'from-rose-900/10 via-amber-800/10 to-yellow-800/10',
    borderAccent: 'border-rose-700',
    sweetIds: ['gulab-jamun', 'jalebi', 'besan-laddu', 'gajar-ka-halwa', 'soan-papdi', 'peda', 'malpua']
  },
  {
    id: 'east',
    nameEn: 'East Indian & Royal Bengali',
    nameTe: 'తూర్పు భారతదేశ & బెంగాలీ స్వీట్స్',
    tagline: 'Spongy fresh cow milk chhena soaked in light sugar syrup and nolen gur',
    historicalContext: 'Artisanal chhena confection of Kolkata and ancient temple bhog of Puri.',
    signatureIngredients: ['Fresh Cow Milk Chhena', 'Nolen Gur (Date Jaggery)', 'Pistachio Flakes'],
    iconSymbol: '🌊',
    heroGradient: 'from-amber-600/10 via-yellow-500/10 to-amber-700/10',
    borderAccent: 'border-amber-600',
    sweetIds: ['rasgulla', 'rasmalai', 'sandesh', 'cham-cham']
  },
  {
    id: 'west',
    nameEn: 'West Indian & Rajasthani Treats',
    nameTe: 'పశ్చిమ భారతదేశ & రాజస్థానీ స్వీట్స్',
    tagline: 'Honeycomb ghee lattices, royal cashew fudges, and hung-curd desserts',
    historicalContext: 'Royal court treats of Jaipur, Alwar, and traditional Maharashtra.',
    signatureIngredients: ['Goa Cashews (W240)', 'Pure Ghee', 'Strained Curd', 'Silver Vark'],
    iconSymbol: '🏰',
    heroGradient: 'from-yellow-700/10 via-amber-600/10 to-orange-700/10',
    borderAccent: 'border-yellow-700',
    sweetIds: ['kaju-katli', 'ghevar', 'kalakand', 'shrikhand', 'modak']
  },
  {
    id: 'deccan',
    nameEn: 'Deccan & Nizami Delicacies',
    nameTe: 'హైదరాబాదీ నిజామీ & డెక్కన్ స్వీట్స్',
    tagline: 'Ghee-fried crisp bread, whole dry fruits, and rich dates',
    historicalContext: 'Celebrated desserts from the royal Dastarkhwan of Hyderabad.',
    signatureIngredients: ['Medjool Dates', 'Dry Figs (Anjeer)', 'California Almonds', 'Malai Rabri'],
    iconSymbol: '✨',
    heroGradient: 'from-amber-800/10 via-stone-800/10 to-orange-900/10',
    borderAccent: 'border-stone-700',
    sweetIds: ['double-ka-meetha', 'dry-fruit-laddu', 'motichoor-laddu']
  }
];

interface RegionalDelightsProps {
  sweets: SweetItem[];
  onSelectSweet: (sweet: SweetItem) => void;
  onAddToCart: (sweet: SweetItem, portion: '250g' | '500g' | '1kg') => void;
  onAddToBox: (sweet: SweetItem) => void;
  selectedRegionId?: string;
  onBackToMain?: () => void;
  language?: AppLanguage;
}

export const RegionalDelights: React.FC<RegionalDelightsProps> = ({
  sweets,
  onSelectSweet,
  onAddToCart,
  onAddToBox,
  selectedRegionId = 'south',
  onBackToMain,
  language = 'en',
}) => {
  const [activeRegion, setActiveRegion] = useState<string>(selectedRegionId);
  const [portionSelections, setPortionSelections] = useState<Record<string, '250g' | '500g' | '1kg'>>({});

  const currentZone = REGIONAL_ZONES.find(z => z.id === activeRegion) || REGIONAL_ZONES[0];
  const zoneSweets = sweets.filter(sweet => currentZone.sweetIds.includes(sweet.id));

  const handlePortionChange = (sweetId: string, portion: '250g' | '500g' | '1kg') => {
    setPortionSelections(prev => ({ ...prev, [sweetId]: portion }));
  };

  const getPriceForPortion = (sweet: SweetItem, portion: '250g' | '500g' | '1kg') => {
    if (portion === '250g') return sweet.price250g;
    if (portion === '500g') return sweet.price500g;
    return sweet.price1kg;
  };

  return (
    <section id="regional-delights" className="py-12 bg-[#faf7f2] border-b border-amber-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation / Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-800 mb-1">
              <MapPin className="w-4 h-4 text-amber-700" />
              <span>{language === 'te' ? 'ప్రాంతీయ స్వీట్స్ కలెక్షన్' : 'Regional Sweets Collection'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900">
              {language === 'te' ? 'భారతదేశ ప్రాంతీయ రుచులు' : 'Regional Delights of India'}
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-1 max-w-2xl">
              {language === 'te'
                ? 'మచిలీపట్నంలో తాజాగా తయారుచేసి భారతదేశం అంతటా 1–3 రోజుల్లో డెలివరీ చేస్తాము.'
                : 'Explore authentic regional specialties. Prepared in Machilipatnam and delivered across India within 1–3 days.'}
            </p>
          </div>

          {onBackToMain && (
            <button
              onClick={onBackToMain}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900 hover:text-amber-950 px-3 py-2 bg-amber-100/70 rounded-lg cursor-pointer transition-colors self-start sm:self-auto"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Menu</span>
            </button>
          )}
        </div>

        {/* Region Landing Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 mb-8">
          {REGIONAL_ZONES.map(zone => {
            const isActive = zone.id === activeRegion;
            return (
              <button
                key={zone.id}
                onClick={() => setActiveRegion(zone.id)}
                className={`p-3.5 rounded-xl text-left transition-all border cursor-pointer ${
                  isActive
                    ? 'bg-amber-900 text-amber-50 border-amber-900 shadow-md ring-1 ring-amber-800'
                    : 'bg-white text-stone-800 border-stone-200 hover:border-amber-400 hover:bg-amber-50/50'
                }`}
              >
                <div className="text-xl mb-1">{zone.iconSymbol}</div>
                <div className="font-serif font-bold text-sm tracking-tight leading-tight">
                  {zone.nameEn.split('&')[0]}
                </div>
                <div className={`text-[11px] truncate mt-0.5 ${isActive ? 'text-amber-200' : 'text-stone-500'}`}>
                  {zone.nameTe.split('&')[0]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Dedicated Region Landing Header Banner */}
        <div className={`rounded-2xl p-5 sm:p-7 bg-gradient-to-r ${currentZone.heroGradient} border ${currentZone.borderAccent} mb-8 shadow-sm relative overflow-hidden`}>
          <div className="max-w-3xl space-y-2 relative z-10">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-900">
              <span className="text-xl">{currentZone.iconSymbol}</span>
              <span>{currentZone.nameTe}</span>
            </div>
            
            <h3 className="text-2xl font-serif font-bold text-stone-900">
              {currentZone.nameEn}
            </h3>
            
            <p className="text-stone-700 text-xs sm:text-sm leading-relaxed">
              {currentZone.tagline} · <span className="text-stone-500 italic">{currentZone.historicalContext}</span>
            </p>

            {/* Signature Ingredients tags */}
            <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-700">
              <span className="font-semibold text-amber-950">Key Ingredients:</span>
              {currentZone.signatureIngredients.map((ing, idx) => (
                <span key={idx} className="flex items-center gap-2">
                  <span>{ing}</span>
                  {idx < currentZone.signatureIngredients.length - 1 && (
                    <span aria-hidden="true" className="text-stone-400">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Curated Sweets Grid for this Region */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {zoneSweets.map((sweet) => {
            const selectedPortion = portionSelections[sweet.id] || '500g';
            const price = getPriceForPortion(sweet, selectedPortion);

            return (
              <motion.div
                key={sweet.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow group"
              >
                {/* Visual Card Header */}
                <div className={`p-4 sm:p-5 bg-gradient-to-br ${sweet.colorTheme.bgFrom} ${sweet.colorTheme.bgTo} border-b border-stone-100 relative`}>
                  <div className="flex items-start justify-between gap-3">
                    
                    <div className="flex-1 min-w-0 pr-2">
                      <span className="text-[11px] font-semibold text-amber-900 uppercase tracking-wider block">
                        {sweet.origin.split(',')[0]}
                      </span>
                      <h4
                        onClick={() => onSelectSweet(sweet)}
                        className="font-serif font-bold text-lg text-stone-900 group-hover:text-amber-900 transition-colors mt-0.5 cursor-pointer hover:underline"
                        title="Click to view sweet picture and details"
                      >
                        {language === 'te' ? sweet.nameTe : sweet.nameEn}
                      </h4>
                      <p
                        onClick={() => onSelectSweet(sweet)}
                        className="text-xs font-semibold text-amber-800 font-telugu cursor-pointer hover:underline"
                        title="Click to view sweet picture and details"
                      >
                        {language === 'te' ? sweet.nameEn : sweet.nameTe}
                      </p>
                    </div>

                    {/* Recognizable Sweet Visual Image */}
                    <div
                      onClick={() => onSelectSweet(sweet)}
                      className="p-1 rounded-xl bg-white/90 hover:bg-white border border-amber-900/10 shadow-2xs shrink-0 cursor-pointer transition-transform group-hover:scale-105"
                      title="Click to view full picture & details"
                    >
                      <SweetArtwork sweetId={sweet.id} size="sm" />
                    </div>

                  </div>

                  <p className="text-xs text-stone-600 mt-2 line-clamp-2 leading-relaxed">
                    {sweet.tagline}
                  </p>

                  {/* Clean unboxed metadata */}
                  <div className="mt-3 pt-2 border-t border-black/5 flex items-center gap-2 text-[11px] text-stone-500">
                    <span>{sweet.texture}</span>
                    <span aria-hidden="true">·</span>
                    <span>Sweetness: {sweet.sweetnessLevel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sweet.shelfLifeDays}d shelf life</span>
                  </div>
                </div>

                {/* Card Body & Actions */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                  {/* Ingredients Preview */}
                  <div className="text-xs text-stone-600">
                    <span className="font-medium text-stone-800">Ingredients: </span>
                    <span>{sweet.ingredients.slice(0, 3).join(', ')}</span>
                  </div>

                  {/* Portion Selection Controls */}
                  <div className="space-y-2 pt-2 border-t border-stone-100">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-stone-500 font-medium">Select Portion:</span>
                      <div className="flex items-center gap-1 bg-stone-100 p-0.5 rounded-md">
                        {(['250g', '500g', '1kg'] as const).map(portion => (
                          <button
                            key={portion}
                            onClick={() => handlePortionChange(sweet.id, portion)}
                            className={`px-2 py-0.5 text-xs rounded transition-colors cursor-pointer ${
                              selectedPortion === portion
                                ? 'bg-white text-stone-900 font-bold shadow-2xs'
                                : 'text-stone-600 hover:text-stone-900'
                            }`}
                          >
                            {portion}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div>
                        <span className="text-xs text-stone-500">Price ({selectedPortion}):</span>
                        <div className="text-xl font-serif font-bold text-amber-950 font-mono tabular-nums">
                          ₹{price}
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onAddToBox(sweet)}
                          className="px-2.5 py-2 rounded-lg bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-200 text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors active:scale-95"
                          title="Add to custom sweet gift box"
                        >
                          <Gift className="w-3.5 h-3.5 text-amber-700" />
                          <span className="hidden sm:inline">To Box</span>
                        </button>

                        <button
                          onClick={() => onAddToCart(sweet, selectedPortion)}
                          className="px-3.5 py-2 rounded-lg bg-amber-900 text-white hover:bg-amber-950 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-2xs transition-all active:scale-95"
                        >
                          <ShoppingBag className="w-3.5 h-3.5 text-amber-200" />
                          <span>Add to Bag</span>
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
