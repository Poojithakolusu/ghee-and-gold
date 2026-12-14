import React, { useState, useMemo } from 'react';
import { SweetItem, CATEGORIES } from '../data/sweetsData';
import { AppLanguage, UI_COPY } from '../data/translations';
import { Search, Gift, ShoppingBag, Eye, Check, Truck } from 'lucide-react';
import { motion } from 'motion/react';
import { SweetArtwork } from './SweetArtwork';

interface SweetsMenuProps {
  sweets: SweetItem[];
  onSelectSweet: (sweet: SweetItem) => void;
  onAddToCart: (sweet: SweetItem, portion: '250g' | '500g' | '1kg') => void;
  onAddToBox: (sweet: SweetItem) => void;
  language: AppLanguage;
}

type QuickFilter = 'all' | 'pure-ghee' | 'dry-fruit' | 'andhra-heritage' | 'festival';

export const SweetsMenu: React.FC<SweetsMenuProps> = ({
  sweets,
  onSelectSweet,
  onAddToCart,
  onAddToBox,
  language,
}) => {
  const t = UI_COPY[language].menu;
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('all');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'shelf-life'>('popular');
  const [portionMap, setPortionMap] = useState<Record<string, '250g' | '500g' | '1kg'>>({});
  const [addedItemNotice, setAddedItemNotice] = useState<string | null>(null);

  const handlePortionSelect = (sweetId: string, portion: '250g' | '500g' | '1kg') => {
    setPortionMap((prev) => ({ ...prev, [sweetId]: portion }));
  };

  const getPrice = (sweet: SweetItem, portion: '250g' | '500g' | '1kg') => {
    if (portion === '250g') return sweet.price250g;
    if (portion === '500g') return sweet.price500g;
    return sweet.price1kg;
  };

  const handleAdd = (sweet: SweetItem) => {
    const portion = portionMap[sweet.id] || '500g';
    onAddToCart(sweet, portion);
    setAddedItemNotice(sweet.id);
    setTimeout(() => setAddedItemNotice(null), 1600);
  };

  const quickFilterPills: { id: QuickFilter; label: string }[] = [
    { id: 'all', label: t.filterAll },
    { id: 'pure-ghee', label: t.filterPureGhee },
    { id: 'dry-fruit', label: t.filterDryFruit },
    { id: 'andhra-heritage', label: t.filterAndhra },
    { id: 'festival', label: t.filterFestival },
  ];

  // Filter & Sort
  const filteredSweets = useMemo(() => {
    return sweets
      .filter((sweet) => {
        // Instant Filter Pills
        if (quickFilter === 'pure-ghee') {
          const hasGhee =
            sweet.dietary.some((d) => d.toLowerCase().includes('ghee')) ||
            sweet.ingredients.some((i) => i.toLowerCase().includes('ghee'));
          if (!hasGhee) return false;
        } else if (quickFilter === 'dry-fruit') {
          const isDryFruit =
            sweet.category === 'royal' ||
            sweet.ingredients.some((i) => /cashew|almond|pistachio|date|fig|dry fruit|nut/i.test(i));
          if (!isDryFruit) return false;
        } else if (quickFilter === 'andhra-heritage') {
          if (sweet.category !== 'andhra' && !sweet.isMachilipatnamSpecial) return false;
        } else if (quickFilter === 'festival') {
          const isFestive =
            sweet.category === 'prasad' ||
            sweet.occasions.some((o) =>
              /diwali|sankranti|festival|wedding|puja|ganesh|holi|ugadi|celebration/i.test(o)
            );
          if (!isFestive) return false;
        }

        // Category tab filter
        if (activeCategory === 'machilipatnam') {
          if (!sweet.isMachilipatnamSpecial) return false;
        } else if (activeCategory !== 'all') {
          if (sweet.category !== activeCategory) return false;
        }

        // Live Search Query (English, Telugu, Origin, Ingredients)
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchesEn = sweet.nameEn.toLowerCase().includes(q);
          const matchesTe = sweet.nameTe.includes(searchQuery.trim());
          const matchesOrigin = sweet.origin.toLowerCase().includes(q);
          const matchesIng = sweet.ingredients.some((ing) => ing.toLowerCase().includes(q));
          const matchesTag = sweet.tagline.toLowerCase().includes(q);
          if (!matchesEn && !matchesTe && !matchesOrigin && !matchesIng && !matchesTag) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price500g - b.price500g;
        if (sortBy === 'price-desc') return b.price500g - a.price500g;
        if (sortBy === 'shelf-life') return b.shelfLifeDays - a.shelfLifeDays;
        return (b.reviewsCount || 0) - (a.reviewsCount || 0);
      });
  }, [sweets, quickFilter, activeCategory, searchQuery, sortBy]);

  return (
    <section id="menu" className="py-14 bg-[#faf7f2] border-b border-amber-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-800 block mb-1">
              {t.kicker}
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900">
              {t.title}
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-1 max-w-2xl">
              {t.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-amber-950 font-medium self-start md:self-auto tabular-nums">
            <Truck className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>
              {filteredSweets.length} {t.showing} · {t.delivery}
            </span>
          </div>
        </div>

        {/* Live Search + Instant Filter Pills + Category Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-stone-200 shadow-xs mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="md:col-span-9 relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label="Search sweets catalog"
                className="w-full pl-10 pr-16 py-2.5 text-xs sm:text-sm border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-700 bg-stone-50/50"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-stone-500 hover:text-stone-900 cursor-pointer"
                >
                  {t.clear}
                </button>
              )}
            </div>

            {/* Sort Selector */}
            <div className="md:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                aria-label="Sort sweets"
                className="w-full px-3 py-2.5 text-xs sm:text-sm border border-stone-200 rounded-xl bg-stone-50/50 focus:outline-none focus:ring-1 focus:ring-amber-700 text-stone-700"
              >
                <option value="popular">{t.sortPopular}</option>
                <option value="price-asc">{t.sortLowHigh}</option>
                <option value="price-desc">{t.sortHighLow}</option>
                <option value="shelf-life">{t.sortShelfLife}</option>
              </select>
            </div>
          </div>

          {/* Instant Filter Pills: All, Pure Ghee, Dry Fruit, Andhra Heritage, Festival Specials */}
          <div className="flex flex-wrap items-center gap-2">
            {quickFilterPills.map((pill) => {
              const active = quickFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setQuickFilter(pill.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-amber-900 text-amber-50 border-amber-900 shadow-2xs'
                      : 'bg-amber-50/50 text-stone-700 border-amber-900/15 hover:border-amber-700/40 hover:bg-amber-50'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          {/* Secondary Category Tabs */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 pt-2 border-t border-stone-100">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-stone-900 text-white'
                      : 'bg-stone-100 text-stone-600 hover:text-stone-900 hover:bg-stone-200'
                  }`}
                >
                  {language === 'te' ? cat.labelTe : cat.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredSweets.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200 p-8">
            <p className="font-serif text-lg text-stone-800">{t.noMatchTitle}</p>
            <p className="text-xs text-stone-500 mt-1">{t.noMatchSub}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
                setQuickFilter('all');
              }}
              className="mt-4 px-4 py-2 bg-amber-900 text-white rounded-lg text-xs font-semibold cursor-pointer"
            >
              {t.resetBtn}
            </button>
          </div>
        )}

        {/* 43 Sweets Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSweets.map((sweet) => {
            const currentPortion = portionMap[sweet.id] || '500g';
            const price = getPrice(sweet, currentPortion);
            const isJustAdded = addedItemNotice === sweet.id;

            return (
              <motion.div
                key={sweet.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col justify-between hover:shadow-md hover:-translate-y-0.5 transition-all group relative"
              >
                {/* Card Top: Visual + Bilingual Names */}
                <div
                  className={`p-4 sm:p-5 bg-gradient-to-br ${sweet.colorTheme.bgFrom} ${sweet.colorTheme.bgTo} border-b border-stone-100 relative`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0 pr-2">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-900 uppercase tracking-wider truncate">
                        <span>{sweet.origin.split(',')[0]}</span>
                        {sweet.isMachilipatnamSpecial && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-amber-950">{t.machilipatnamBadge}</span>
                          </>
                        )}
                      </div>

                      <h3
                        onClick={() => onSelectSweet(sweet)}
                        className="font-serif font-bold text-lg sm:text-xl text-stone-900 group-hover:text-amber-900 transition-colors mt-0.5 cursor-pointer hover:underline truncate"
                        title="Click to view sweet details"
                      >
                        {language === 'te' ? sweet.nameTe : sweet.nameEn}
                      </h3>
                      <p
                        onClick={() => onSelectSweet(sweet)}
                        className="text-xs sm:text-sm font-semibold text-amber-900/90 font-telugu cursor-pointer hover:underline truncate"
                        title="Click to view sweet details"
                      >
                        {language === 'te' ? sweet.nameEn : sweet.nameTe}
                      </p>
                    </div>

                    <div
                      onClick={() => onSelectSweet(sweet)}
                      className="p-1.5 rounded-2xl bg-white/95 hover:bg-white border border-amber-900/10 shadow-xs shrink-0 cursor-pointer transition-transform group-hover:scale-105"
                      title="View sweet artwork & details"
                    >
                      <SweetArtwork sweetId={sweet.id} size="sm" />
                    </div>
                  </div>

                  <p className="text-xs text-stone-600 mt-2 line-clamp-2 leading-relaxed">
                    {sweet.tagline}
                  </p>

                  {/* Clean unboxed metadata */}
                  <div className="mt-3 pt-2 border-t border-black/5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-stone-600">
                    <span>{sweet.texture}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sweet.sweetnessLevel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{sweet.shelfLifeDays}d shelf life</span>
                  </div>
                </div>

                {/* Card Lower Section: Ingredients & Weight Tier Controls */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs text-stone-500">
                      <span className="truncate max-w-[210px]">
                        <strong>{t.ingredients}</strong> {sweet.ingredients.slice(0, 3).join(', ')}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectSweet(sweet)}
                        className="text-amber-900 hover:text-amber-700 font-semibold underline underline-offset-2 flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{t.viewSweet}</span>
                      </button>
                    </div>

                    <div className="text-[11px] text-stone-500 truncate">
                      <span>{t.bestFor} {sweet.occasions.slice(0, 2).join(', ')}</span>
                    </div>
                  </div>

                  {/* Weight Tier Picker + Price + Cart CTA */}
                  <div className="space-y-2.5 pt-3 border-t border-stone-100">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-stone-600 font-medium">{t.selectWeight}</span>
                      <div className="flex items-center gap-1 bg-stone-100 p-0.5 rounded-lg">
                        {(['250g', '500g', '1kg'] as const).map((portion) => (
                          <button
                            key={portion}
                            type="button"
                            onClick={() => handlePortionSelect(sweet.id, portion)}
                            className={`px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer tabular-nums ${
                              currentPortion === portion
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
                        <span className="text-[11px] text-stone-500 block">
                          {t.priceLabel} ({currentPortion})
                        </span>
                        <div className="text-xl font-serif font-bold text-amber-950 font-mono tabular-nums">
                          ₹{price}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onAddToBox(sweet)}
                          className="px-2.5 py-2 rounded-lg bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-200 text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors active:scale-95 whitespace-nowrap"
                          title="Add to custom sweet box"
                        >
                          <Gift className="w-3.5 h-3.5 text-amber-700" />
                          <span className="hidden sm:inline">{t.toBox}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleAdd(sweet)}
                          className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-2xs transition-all active:scale-95 whitespace-nowrap ${
                            isJustAdded
                              ? 'bg-emerald-700 text-white'
                              : 'bg-amber-900 text-white hover:bg-amber-950'
                          }`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-200" />
                              <span>{t.added}</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-3.5 h-3.5 text-amber-200" />
                              <span>{t.addToBag}</span>
                            </>
                          )}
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
