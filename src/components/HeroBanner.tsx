import React, { useState } from 'react';
import { Gift, ArrowDown, ShieldCheck, MapPin, Truck, Sparkles, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { AppLanguage, UI_COPY } from '../data/translations';
import heroPlatterImg from '../assets/images/hero_andhra_platter_1797229080984.jpg';
import gheeClassicsImg from '../assets/images/ghee_classics_collection_1797229081492.jpg';
import dryfruitAssortmentImg from '../assets/images/dryfruit_festival_assortment_1797229081426.jpg';

interface HeroBannerProps {
  onOpenBoxBuilder: () => void;
  onOpenAIConcierge: () => void;
  sweetsCount: number;
  language: AppLanguage;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onOpenBoxBuilder,
  onOpenAIConcierge,
  sweetsCount,
  language,
}) => {
  const t = UI_COPY[language].hero;
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-[#fbf8f2] via-[#faf3e8] to-[#faf7f2] pt-8 pb-14 border-b border-amber-900/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Brand & Primary Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            {/* Unboxed Clean Delivery Metadata */}
            <div className="flex items-center gap-2 text-xs text-amber-900 font-medium flex-wrap">
              <Truck className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{t.deliveryPill}</span>
            </div>

            <div className="space-y-3">
              <div className="text-amber-800 font-serif text-xs sm:text-sm tracking-wide flex items-center gap-2 font-semibold">
                <MapPin className="w-4 h-4 text-amber-700 shrink-0" />
                <span>{t.kicker}</span>
              </div>

              <h1
                className="text-4xl sm:text-5xl lg:text-[3.25rem] font-serif font-bold text-stone-900 tracking-tight leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {t.title}
                <span className="block text-xl sm:text-2xl lg:text-[1.7rem] font-medium text-amber-900 mt-2 font-serif">
                  {t.subtitle}
                </span>
              </h1>

              <p className="text-stone-700 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
                {t.description}
              </p>
            </div>

            {/* CTAs: Explore Menu, Create Your Own Sweet Box, AI Gift Box Recommender */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 px-5 py-3 bg-amber-900 text-amber-50 rounded-xl font-semibold text-sm hover:bg-amber-950 transition-all shadow-sm active:scale-95 whitespace-nowrap"
              >
                <span>
                  {language === 'en' ? `Explore ${sweetsCount} Sweets` : t.exploreCta}
                </span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenBoxBuilder}
                className="inline-flex items-center gap-2 px-4 py-3 bg-white text-amber-950 border border-amber-900/25 rounded-xl font-semibold text-sm hover:bg-amber-50 transition-all shadow-2xs cursor-pointer active:scale-95 whitespace-nowrap"
              >
                <Gift className="w-4 h-4 text-amber-700" />
                <span>{t.boxCta}</span>
              </button>

              <button
                type="button"
                onClick={onOpenAIConcierge}
                className="inline-flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-[#2c1d13] to-[#4a301e] text-amber-100 border border-amber-700/40 rounded-xl font-semibold text-sm hover:from-[#3a2619] hover:to-[#5a3b25] transition-all shadow-sm cursor-pointer active:scale-95 whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>{t.aiCta}</span>
              </button>
            </div>

            {/* Clean Unboxed Trust Line */}
            <div className="pt-2 flex flex-wrap items-center gap-y-2 gap-x-3 text-xs text-stone-600 font-medium">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{t.trust1}</span>
              </span>
              <span aria-hidden="true" className="text-amber-700/40">·</span>
              <span>{t.trust2}</span>
              <span aria-hidden="true" className="text-amber-700/40">·</span>
              <span className="text-amber-900 font-semibold">{t.trust3}</span>
            </div>
          </div>

          {/* Right Column: High-Fidelity Artisanal Photography Showcase */}
          <div className="lg:col-span-5 flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl bg-white border border-amber-900/15 shadow-md overflow-hidden flex flex-col h-full"
            >
              {/* Primary 4:3 Editorial Photo */}
              <div className="relative aspect-[4/3] w-full bg-gradient-to-br from-amber-100 to-amber-200/70 overflow-hidden">
                {!heroImgFailed ? (
                  <img
                    src={heroPlatterImg}
                    alt="Traditional Andhra sweets platter with Bandar Laddu, Pootharekulu, Kaju Katli and Gulab Jamun"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-amber-900 to-amber-950 text-amber-100">
                    <Gift className="w-10 h-10 text-amber-300 mb-2" />
                    <span className="font-serif font-bold text-lg">{t.showcaseHeader}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />
                <div className="absolute bottom-3.5 left-4 right-4 text-white flex items-end justify-between gap-2">
                  <div>
                    <span className="font-serif font-bold text-base sm:text-lg block leading-tight">
                      {t.showcaseHeader}
                    </span>
                    <span className="text-[11px] text-amber-200/90 block mt-0.5">
                      {t.showcaseSub}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono font-semibold text-amber-200 shrink-0 tabular-nums">
                    1–3 Days
                  </span>
                </div>
              </div>

              {/* Dual Curated Collection Thumbnails */}
              <div className="p-4 bg-[#fdfaf5] space-y-3 flex-1 flex flex-col justify-between">
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="#menu"
                    className="group rounded-xl overflow-hidden border border-stone-200/90 bg-white hover:border-amber-400 transition-colors"
                  >
                    <div className="aspect-[4/3] w-full bg-amber-50 overflow-hidden">
                      <img
                        src={gheeClassicsImg}
                        alt="Pure cow ghee Mysore Pak and traditional Ariselu"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-2.5">
                      <span className="font-serif font-bold text-xs text-stone-900 block truncate">
                        {t.featuredCard1Title}
                      </span>
                      <span className="text-[11px] text-stone-500 block truncate">
                        {t.featuredCard1Sub}
                      </span>
                    </div>
                  </a>

                  <a
                    href="#menu"
                    className="group rounded-xl overflow-hidden border border-stone-200/90 bg-white hover:border-amber-400 transition-colors"
                  >
                    <div className="aspect-[4/3] w-full bg-amber-50 overflow-hidden">
                      <img
                        src={dryfruitAssortmentImg}
                        alt="Dry fruit Kaju Katli, Kalakand and Dry Fruit Laddu"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-2.5">
                      <span className="font-serif font-bold text-xs text-stone-900 block truncate">
                        {t.featuredCard2Title}
                      </span>
                      <span className="text-[11px] text-stone-500 block truncate">
                        {t.featuredCard2Sub}
                      </span>
                    </div>
                  </a>
                </div>

                {/* Kitchen Email Contact */}
                <div className="pt-2.5 border-t border-amber-900/10 flex items-center justify-between text-xs gap-2">
                  <span className="text-stone-600">{t.hotlineLabel}:</span>
                  <a
                    href="mailto:poojithakolusu6@gmail.com?subject=Order%20Inquiry%20-%20Ghee%20%26%20Gold"
                    className="font-semibold text-amber-950 hover:underline flex items-center gap-1.5 truncate"
                  >
                    <Mail className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span className="truncate">poojithakolusu6@gmail.com</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
