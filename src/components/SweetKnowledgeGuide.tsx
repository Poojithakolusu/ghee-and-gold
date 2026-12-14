import React, { useState } from 'react';
import { SweetItem } from '../data/sweetsData';
import { AppLanguage } from '../data/translations';
import { BookOpen, Sparkles, Award, Compass, Heart, ArrowRight, Eye, ShieldCheck, Truck } from 'lucide-react';
import { SweetArtwork } from './SweetArtwork';

interface SweetKnowledgeGuideProps {
  sweets: SweetItem[];
  onSelectSweet: (sweet: SweetItem) => void;
  onAddToBox: (sweet: SweetItem) => void;
  language?: AppLanguage;
}

export const SweetKnowledgeGuide: React.FC<SweetKnowledgeGuideProps> = ({
  sweets,
  onSelectSweet,
  onAddToBox,
  language = 'en',
}) => {
  const [quizSweetness, setQuizSweetness] = useState<string>('any');
  const [quizTexture, setQuizTexture] = useState<string>('any');
  const [quizDietary, setQuizDietary] = useState<string>('any');

  // Match recommendations based on quiz
  const recommendedSweets = sweets.filter(s => {
    if (quizSweetness !== 'any' && s.sweetnessLevel.toLowerCase() !== quizSweetness) return false;
    if (quizTexture !== 'any' && !s.texture.toLowerCase().includes(quizTexture)) return false;
    if (quizDietary === 'bellam' && !s.dietary.some(d => d.toLowerCase().includes('bellam') || d.toLowerCase().includes('no white sugar'))) return false;
    if (quizDietary === 'ghee' && !s.dietary.some(d => d.toLowerCase().includes('ghee'))) return false;
    if (quizDietary === 'dryfruit' && s.category !== 'royal') return false;
    return true;
  }).slice(0, 4);

  return (
    <section id="guide" className="py-14 bg-[#fbf9f5] border-b border-amber-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-900">
            <BookOpen className="w-3.5 h-3.5 text-amber-700" />
            <span>{language === 'te' ? 'స్వీట్స్ గైడ్' : 'Sweets Guide'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900">
            {language === 'te' ? 'మీకు నచ్చిన స్వీట్ కనుగొనండి' : 'Find Your Favorite Sweet'}
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            {language === 'te'
              ? 'మీ రుచి, తీపి స్థాయి మరియు ఆహార ప్రాధాన్యతకు సరిపోయే స్వీట్లను ఎంచుకోండి.'
              : 'Match sweets to your taste, sweetness preference, and dietary lifestyle.'}
          </p>
        </div>

        {/* Feature 1: Interactive "Find Your Sweet" Matcher */}
        <div className="bg-white rounded-3xl border border-amber-900/15 p-6 sm:p-8 shadow-sm mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stone-200">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-amber-800 uppercase tracking-wider">
                <Compass className="w-4 h-4 text-amber-700" />
                <span>Interactive Taste Matcher</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 mt-0.5">
                Which Sweet Suits Your Palate Today?
              </h3>
            </div>
            <p className="text-xs text-stone-500 max-w-sm">
              Adjust filters below to instantly reveal sweets matching your preference.
            </p>
          </div>

          {/* Interactive Filters Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                Sweetness Intensity
              </label>
              <select
                value={quizSweetness}
                onChange={(e) => setQuizSweetness(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl bg-stone-50 text-stone-800 focus:outline-none focus:ring-1 focus:ring-amber-700"
              >
                <option value="any">Any Sweetness</option>
                <option value="mild">Mild & Subtle (Low Sugar)</option>
                <option value="balanced">Balanced & Classic</option>
                <option value="rich">Rich & Decadent</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                Desired Texture
              </label>
              <select
                value={quizTexture}
                onChange={(e) => setQuizTexture(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl bg-stone-50 text-stone-800 focus:outline-none focus:ring-1 focus:ring-amber-700"
              >
                <option value="any">Any Texture</option>
                <option value="melt">Melt-in-mouth</option>
                <option value="crisp">Crisp & Crunchy</option>
                <option value="syrup">Juicy & Syrupy</option>
                <option value="chew">Chewy & Soft Jaggery</option>
                <option value="paper">Paper-thin Layers</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                Dietary Preference
              </label>
              <select
                value={quizDietary}
                onChange={(e) => setQuizDietary(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl bg-stone-50 text-stone-800 focus:outline-none focus:ring-1 focus:ring-amber-700"
              >
                <option value="any">All Sweets</option>
                <option value="bellam">Jaggery / Bellam (No White Sugar)</option>
                <option value="ghee">100% Pure Cow Ghee</option>
                <option value="dryfruit">Premium Dry Fruit & Nuts</option>
              </select>
            </div>
          </div>

          {/* Results Grid with SweetArtwork visuals */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-3 text-xs text-stone-500">
              <span>Matching Sweets Found: {recommendedSweets.length}</span>
              {(quizSweetness !== 'any' || quizTexture !== 'any' || quizDietary !== 'any') && (
                <button
                  onClick={() => { setQuizSweetness('any'); setQuizTexture('any'); setQuizDietary('any'); }}
                  className="text-amber-800 underline font-semibold cursor-pointer"
                >
                  Reset Matcher
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {recommendedSweets.map(sweet => (
                <div
                  key={sweet.id}
                  className="p-4 rounded-2xl border border-stone-200 hover:border-amber-400 bg-[#fffdfa] flex flex-col justify-between space-y-3 transition-colors shadow-2xs group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-semibold text-amber-800 uppercase tracking-wider block truncate">
                          {sweet.origin.split(',')[0]}
                        </span>
                        <h4
                          onClick={() => onSelectSweet(sweet)}
                          className="font-serif font-bold text-base text-stone-900 group-hover:text-amber-900 transition-colors cursor-pointer hover:underline truncate"
                        >
                          {sweet.nameEn}
                        </h4>
                        <p
                          onClick={() => onSelectSweet(sweet)}
                          className="text-xs text-amber-800 font-telugu cursor-pointer hover:underline truncate"
                        >
                          {sweet.nameTe}
                        </p>
                      </div>

                      {/* Visual */}
                      <div
                        onClick={() => onSelectSweet(sweet)}
                        className="p-1 rounded-xl bg-white border border-stone-200 shadow-2xs shrink-0 cursor-pointer"
                      >
                        <SweetArtwork sweetId={sweet.id} size="sm" className="w-10 h-10" />
                      </div>
                    </div>

                    <p className="text-[11px] text-stone-500 mt-2 line-clamp-2">
                      {sweet.tagline}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-amber-950">
                      ₹{sweet.price250g}/250g
                    </span>
                    <button
                      onClick={() => onSelectSweet(sweet)}
                      className="text-amber-900 font-semibold hover:underline flex items-center gap-1 cursor-pointer text-xs"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Feature 2: Heritage Highlights (Concise!) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Pootharekulu Spotlight */}
          <div className="p-6 rounded-2xl bg-amber-50/70 border border-amber-900/15 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase tracking-wider">
                <Award className="w-4 h-4 text-amber-700" />
                <span>GI Tagged · East Godavari</span>
              </div>
              <SweetArtwork sweetId="pootharekulu" size="sm" className="w-10 h-10" />
            </div>
            <h4 className="font-serif font-bold text-lg text-stone-900">
              Pootharekulu (ఆత్రేయపురం పూతరేకులు)
            </h4>
            <p className="text-stone-700 text-xs leading-relaxed">
              Paper-thin edible rice starch sheets rolled with pure cow ghee, powdered jaggery, and crushed dry fruits. Melts in 3 seconds.
            </p>
          </div>

          {/* Bandar Laddu Spotlight */}
          <div className="p-6 rounded-2xl bg-stone-100/70 border border-stone-300 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-stone-800 uppercase tracking-wider">
                <Award className="w-4 h-4 text-amber-800" />
                <span>GI Tagged · Machilipatnam</span>
              </div>
              <SweetArtwork sweetId="bandar-laddu" size="sm" className="w-10 h-10" />
            </div>
            <h4 className="font-serif font-bold text-lg text-stone-900">
              Bandar Laddu (బందరు తొక్కుడు లడ్డు)
            </h4>
            <p className="text-stone-700 text-xs leading-relaxed">
              Stone-pounded besan paste blended with pure ghee and cardamom to an ultra-smooth velvet finish with zero boondi granules.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
