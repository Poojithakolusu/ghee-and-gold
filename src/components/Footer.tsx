import React from 'react';
import { Mail, MapPin, Heart, Clock, Truck, Building2 } from 'lucide-react';
import { AppLanguage, UI_COPY } from '../data/translations';

interface FooterProps {
  onOpenBoxBuilder: () => void;
  onOpenPartnerModal: () => void;
  language: AppLanguage;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenBoxBuilder,
  onOpenPartnerModal,
  language,
}) => {
  const t = UI_COPY[language].footer;

  return (
    <footer id="heritage" className="bg-[#041029] text-stone-300 pt-14 pb-12 border-t border-[#d6bc7f]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-white/10">
          {/* Brand & Logo (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-4">
              <img
                src="/assets/aistudio/image_68d41b34.png"
                alt="Ghee & Gold - Handcrafted in Bandar"
                className="h-20 w-auto object-contain shrink-0 select-none"
              />
              <div>
                <span className="font-serif font-bold text-xl text-[#ebd59e] block">
                  {language === 'te' ? 'ఘీ & గోల్డ్ - బందర్ మిఠాయిలు' : 'Ghee & Gold'}
                </span>
                <span className="text-xs text-[#c9b078] font-medium tracking-wider uppercase block mt-0.5">
                  {language === 'te' ? 'Ghee & Gold · Handcrafted in Bandar' : 'Handcrafted in Bandar'}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-stone-300/90 leading-relaxed max-w-md">{t.description}</p>

            <div className="text-xs text-[#ebd59e] flex items-center gap-2 pt-1">
              <Truck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{t.deliveryNote}</span>
            </div>
          </div>

          {/* Direct Bandar Kitchen Email Contact (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-serif font-bold text-[#ebd59e] text-sm uppercase tracking-wider">
              {t.kitchenHeading}
            </h4>

            <div className="space-y-2.5 text-xs sm:text-sm text-stone-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#d6bc7f] shrink-0 mt-0.5" />
                <span>Ghee &amp; Gold Kitchen, Machilipatnam (Bandar), Krishna District, Andhra Pradesh, 521001</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#d6bc7f] shrink-0" />
                <span>
                  Email:{' '}
                  <a
                    href="mailto:poojithakolusu6@gmail.com?subject=Sweet%20Order%20or%20Inquiry%20-%20Ghee%20%26%20Gold"
                    className="text-[#ebd59e] font-semibold hover:underline"
                  >
                    poojithakolusu6@gmail.com
                  </a>
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#d6bc7f] shrink-0" />
                <span>Fresh Batches Daily: 7:00 AM – 9:00 PM</span>
              </div>
            </div>

            {/* Email Order / Partner Bulk Callout */}
            <div className="pt-3 border-t border-white/10 space-y-2">
              <p className="text-xs text-stone-400">{t.partnerCallout}</p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenPartnerModal}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ebd59e] hover:text-white hover:underline cursor-pointer"
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>{t.partnerBtn}</span>
                </button>
                <a
                  href="mailto:poojithakolusu6@gmail.com?subject=Order%20Inquiry%20-%20Ghee%20%26%20Gold%20Handcrafted%20in%20Bandar"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-emerald-200 hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{language === 'te' ? 'డైరెక్ట్ ఇమెయిల్ ఆర్డర్' : 'Direct Email Order'}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Nav (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-serif font-bold text-[#ebd59e] text-sm uppercase tracking-wider">
              {t.linksHeading}
            </h4>
            <ul className="space-y-2 text-xs text-stone-300/90">
              <li>
                <a href="#menu" className="hover:text-[#ebd59e] transition-colors">
                  Complete Sweets Menu (43)
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBoxBuilder}
                  className="hover:text-[#ebd59e] transition-colors cursor-pointer text-left"
                >
                  Create Your Own Sweet Box
                </button>
              </li>
              <li>
                <a href="#regional-delights" className="hover:text-[#ebd59e] transition-colors">
                  Regional Delights of India
                </a>
              </li>
              <li>
                <a href="#guide" className="hover:text-[#ebd59e] transition-colors">
                  Sweets Taste Guide
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPartnerModal}
                  className="text-[#ebd59e] hover:text-white hover:underline font-medium transition-colors cursor-pointer text-left"
                >
                  {t.partnerLink}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-4">
          <p>
            © {new Date().getFullYear()} Ghee &amp; Gold — Handcrafted in Bandar (ఘీ &amp; గోల్డ్ - బందర్ మిఠాయిలు).
          </p>
          <p className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 inline fill-rose-500" />
            <span>and 100% pure cow ghee in Bandar</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
