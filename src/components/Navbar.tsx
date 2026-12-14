import React from 'react';
import { ShoppingBag, Gift, Sparkles, BookOpen, MapPin, UserCheck, LogIn } from 'lucide-react';
import { UserProfile } from '../types';
import { AppLanguage, UI_COPY } from '../data/translations';

interface NavbarProps {
  cartItemCount: number;
  customBoxCount: number;
  totalPrice: number;
  onOpenCart: () => void;
  onOpenBoxBuilder: () => void;
  onOpenAIConcierge: () => void;
  user: UserProfile;
  onOpenSignIn: () => void;
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartItemCount,
  customBoxCount,
  totalPrice,
  onOpenCart,
  onOpenBoxBuilder,
  onOpenAIConcierge,
  user,
  onOpenSignIn,
  language,
  onChangeLanguage,
}) => {
  const totalCount = cartItemCount + customBoxCount;
  const t = UI_COPY[language].nav;

  return (
    <header className="sticky top-0 z-40 bg-[#041029] text-[#f5e7c4] border-b border-[#d6bc7f]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-6">
        {/* Zone 1: Logo + Brand Wordmark blending seamlessly into #041029 */}
        <a href="#hero" className="flex items-center gap-3 group whitespace-nowrap shrink-0">
          <img
            src="/assets/aistudio/image_68d41b34.png"
            alt="Ghee & Gold - Handcrafted in Bandar"
            className="h-13 w-auto object-contain shrink-0 select-none"
          />
          <div className="leading-tight hidden sm:block">
            <span className="block font-serif text-base sm:text-lg font-bold tracking-tight text-[#ebd59e] group-hover:text-white transition-colors">
              {t.brandName}
            </span>
            <span className="block text-[10px] font-medium tracking-widest text-[#c9b078] uppercase">
              {t.brandSubtitle}
            </span>
          </div>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs xl:text-sm font-medium text-[#e7dcc1]">
          <a
            href="#menu"
            className="hover:text-[#ebd59e] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.menu}
          </a>
          <button
            type="button"
            onClick={onOpenBoxBuilder}
            className="flex items-center gap-1.5 hover:text-[#ebd59e] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Gift className="w-3.5 h-3.5 text-[#d6bc7f]" />
            <span>{t.boxBuilder}</span>
          </button>
          <button
            type="button"
            onClick={onOpenAIConcierge}
            className="flex items-center gap-1.5 text-[#ebd59e] font-semibold hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#ebd59e]" />
            <span>{t.aiConcierge}</span>
          </button>
          <a
            href="#regional-delights"
            className="flex items-center gap-1.5 hover:text-[#ebd59e] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            <MapPin className="w-3.5 h-3.5 text-[#c9b078]" />
            <span>{t.regional}</span>
          </a>
          <a
            href="#guide"
            className="flex items-center gap-1.5 hover:text-[#ebd59e] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#c9b078]" />
            <span>{t.guide}</span>
          </a>
        </nav>

        {/* Zone 3: Language Toggle + Primary Bag Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Segmented Language Toggle: తెలుగు | English */}
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center p-0.5 rounded-lg bg-white/10 border border-[#d6bc7f]/25 whitespace-nowrap shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeLanguage('te')}
              className={`px-2 py-1 text-[11px] font-semibold rounded-md transition-colors cursor-pointer font-telugu ${
                language === 'te'
                  ? 'bg-[#d6bc7f] text-[#041029] shadow-2xs'
                  : 'text-[#e7dcc1] hover:text-white'
              }`}
            >
              తెలుగు
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              className={`px-2 py-1 text-[11px] font-semibold rounded-md transition-colors cursor-pointer ${
                language === 'en'
                  ? 'bg-[#d6bc7f] text-[#041029] shadow-2xs'
                  : 'text-[#e7dcc1] hover:text-white'
              }`}
            >
              English
            </button>
          </div>

          {/* Optional Sign-In Indicator */}
          {user.isSignedIn ? (
            <button
              type="button"
              onClick={onOpenSignIn}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-emerald-100 bg-emerald-900/60 border border-emerald-500/40 rounded-lg hover:bg-emerald-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <UserCheck className="w-3.5 h-3.5 text-emerald-300" />
              <span className="truncate max-w-[85px]">{user.name || t.verified}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenSignIn}
              className="hidden xl:flex items-center gap-1 text-xs font-medium text-[#e7dcc1] hover:text-[#ebd59e] transition-colors whitespace-nowrap shrink-0 cursor-pointer px-1.5"
              title="Sign in is optional while browsing, only needed at checkout"
            >
              <LogIn className="w-3.5 h-3.5 text-[#c9b078]" />
              <span>{t.signIn}</span>
            </button>
          )}

          {/* Primary Cart Bag Button */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label="View sweet cart"
            className="flex items-center gap-2 px-3.5 py-2 bg-[#d6bc7f] text-[#041029] rounded-lg hover:bg-[#ebd59e] shadow-xs transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95 font-semibold"
          >
            <ShoppingBag className="w-4 h-4 text-[#041029]" />
            <span className="text-xs font-bold tracking-wide tabular-nums">
              {totalCount > 0 ? (
                <>
                  {t.bag} ({totalCount}) · <span className="font-mono">₹{totalPrice}</span>
                </>
              ) : (
                t.orderBag
              )}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
