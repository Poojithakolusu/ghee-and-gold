import React, { useState, useMemo } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Gift,
  ArrowRight,
  ShieldCheck,
  Mail,
  Copy,
  Check,
  FileText,
} from 'lucide-react';
import { CartItem, CustomSweetBox } from '../types';
import { AppLanguage, UI_COPY } from '../data/translations';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  customBoxes: CustomSweetBox[];
  onUpdateCartItemQty: (cartItemId: string, delta: number) => void;
  onRemoveCartItem: (cartItemId: string) => void;
  onRemoveCustomBox: (boxId: string) => void;
  onProceedToCheckout: () => void;
  language: AppLanguage;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  customBoxes,
  onUpdateCartItemQty,
  onRemoveCartItem,
  onRemoveCustomBox,
  onProceedToCheckout,
  language,
}) => {
  const t = UI_COPY[language].cart;
  const [showSummaryPreview, setShowSummaryPreview] = useState(false);
  const [copied, setCopied] = useState(false);

  const standardItemsTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const customBoxesTotal = customBoxes.reduce((acc, box) => acc + box.totalPrice, 0);
  const subtotal = standardItemsTotal + customBoxesTotal;
  const deliveryThreshold = 999;
  const isFreeDelivery = subtotal >= deliveryThreshold;
  const deliveryFee = subtotal === 0 ? 0 : isFreeDelivery ? 0 : 60;
  const totalAmount = subtotal + deliveryFee;
  const totalItemCount = cartItems.reduce((a, b) => a + b.quantity, 0) + customBoxes.length;

  const formattedOrderSummary = useMemo(() => {
    const lines: string[] = [
      'Namaste Ghee & Gold (Handcrafted in Bandar)!',
      'I would like to place the following order:',
      '',
    ];

    if (customBoxes.length > 0) {
      lines.push('Custom / Gift Sweet Boxes:');
      customBoxes.forEach((box, idx) => {
        const qty = box.boxQuantity || 1;
        lines.push(`${idx + 1}. ${box.boxName} (Qty: ${qty}) - Rs.${box.totalPrice}`);
        box.items.forEach((slot) => {
          lines.push(`   - ${slot.sweet.nameEn} (${slot.portionGrams}g x ${slot.quantityCount})`);
        });
        if (box.ribbonMessage) {
          lines.push(`   Ribbon/Card: "${box.ribbonMessage}"`);
        }
      });
      lines.push('');
    }

    if (cartItems.length > 0) {
      lines.push('Individual Sweets & Savouries:');
      cartItems.forEach((item, idx) => {
        lines.push(
          `${idx + 1}. ${item.sweet.nameEn} (${item.portion}) x ${item.quantity} - Rs.${item.price * item.quantity}`
        );
      });
      lines.push('');
    }

    lines.push(`Subtotal: Rs.${subtotal}`);
    lines.push(`Express Delivery: ${deliveryFee === 0 ? 'FREE' : `Rs.${deliveryFee}`}`);
    lines.push(`Total Payable: Rs.${totalAmount}`);
    lines.push('');
    lines.push('Please share order confirmation and dispatch details from Bandar.');
    return lines.join('\n');
  }, [cartItems, customBoxes, subtotal, deliveryFee, totalAmount]);

  if (!isOpen) return null;

  const emailSubject = encodeURIComponent(`Sweet Order Inquiry - Ghee & Gold (Rs.${totalAmount})`);
  const emailBody = encodeURIComponent(formattedOrderSummary);
  const emailOrderUrl = `mailto:poojithakolusu6@gmail.com?subject=${emailSubject}&body=${emailBody}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedOrderSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setShowSummaryPreview(true);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden bg-stone-950/60 backdrop-blur-xs">
        <div className="absolute inset-0" onClick={onClose} />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            className="w-screen max-w-md bg-white border-l border-stone-200 shadow-2xl flex flex-col justify-between"
          >
            {/* Drawer Header */}
            <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50/70">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-800" />
                <h3 className="font-serif font-bold text-lg text-stone-900 tabular-nums">
                  {t.title} ({totalItemCount})
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close bag"
                className="p-1.5 text-stone-500 hover:text-stone-900 rounded-lg hover:bg-stone-200 cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Delivery Progress */}
            <div className="px-5 py-3 bg-amber-50/80 border-b border-amber-900/10 text-xs">
              {isFreeDelivery ? (
                <div className="text-emerald-800 font-semibold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{t.freeUnlocked}</span>
                </div>
              ) : (
                <div className="text-stone-600">
                  Add <strong className="text-amber-950 font-mono tabular-nums">₹{deliveryThreshold - subtotal}</strong>{' '}
                  {t.freeRemaining}
                </div>
              )}
            </div>

            {/* Drawer Body */}
            <div className="p-5 overflow-y-auto flex-1 space-y-4 divide-y divide-stone-100">
              {totalItemCount === 0 && (
                <div className="text-center py-16 space-y-3">
                  <div className="w-14 h-14 rounded-full bg-amber-50 text-amber-800 flex items-center justify-center mx-auto">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif font-bold text-stone-800 text-lg">{t.emptyTitle}</h4>
                  <p className="text-xs text-stone-500 max-w-xs mx-auto">{t.emptySub}</p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 px-4 py-2 bg-amber-900 text-white rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    {t.browseBtn}
                  </button>
                </div>
              )}

              {/* Custom & AI Boxes */}
              {customBoxes.length > 0 && (
                <div className="pt-2 space-y-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1">
                    <Gift className="w-3.5 h-3.5 text-amber-700" />
                    <span>
                      {t.customBoxesTitle} ({customBoxes.length})
                    </span>
                  </span>

                  {customBoxes.map((box) => (
                    <div
                      key={box.id}
                      className="p-3.5 rounded-xl border border-amber-900/20 bg-amber-50/50 space-y-2 relative"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h5 className="font-serif font-bold text-sm text-stone-900">{box.boxName}</h5>
                          <p className="text-[11px] text-amber-800 italic">
                            Card: &quot;{box.ribbonMessage}&quot;
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveCustomBox(box.id)}
                          className="text-stone-400 hover:text-rose-600 p-1 cursor-pointer"
                          title="Remove custom box"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-[11px] text-stone-600 space-y-0.5 pt-1">
                        {box.items.map((slot, i) => (
                          <div key={i} className="flex justify-between tabular-nums">
                            <span>
                              {slot.sweet.nameEn} ({slot.portionGrams}g × {slot.quantityCount})
                            </span>
                            <span className="font-mono">₹{slot.unitPrice * slot.quantityCount}</span>
                          </div>
                        ))}
                        <div className="flex justify-between text-stone-500 pt-0.5 border-t border-amber-900/10 tabular-nums">
                          <span>Box Packaging</span>
                          <span className="font-mono">₹{box.boxBasePrice}</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-2 border-t border-amber-900/10 font-bold text-xs text-amber-950 tabular-nums">
                        <span>Box Total:</span>
                        <span className="font-mono text-sm">₹{box.totalPrice}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Standard Cart Items */}
              {cartItems.length > 0 && (
                <div className="pt-2 space-y-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-stone-700 block">
                    {t.individualTitle}
                  </span>

                  {cartItems.map((item) => (
                    <div key={item.id} className="py-2.5 flex items-center justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <h5 className="font-serif font-bold text-sm text-stone-900 truncate">
                          {language === 'te' ? item.sweet.nameTe : item.sweet.nameEn}
                        </h5>
                        <p className="text-[11px] text-stone-500">
                          {item.portion} pack ·{' '}
                          <span className="text-amber-800">
                            {language === 'te' ? item.sweet.nameEn : item.sweet.nameTe}
                          </span>
                        </p>
                        <p className="text-xs font-mono font-bold text-amber-950 mt-0.5 tabular-nums">
                          ₹{item.price * item.quantity}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateCartItemQty(item.id, -1)}
                            className="p-1.5 hover:bg-stone-100 text-stone-600 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-mono font-bold text-stone-900 tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateCartItemQty(item.id, 1)}
                            className="p-1.5 hover:bg-stone-100 text-stone-600 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveCartItem(item.id)}
                          className="p-1 text-stone-400 hover:text-rose-600 cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Formatted Order Summary Preview */}
              {totalItemCount > 0 && showSummaryPreview && (
                <div className="pt-3 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-stone-700">
                    <span>Formatted Email Order Summary</span>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="text-amber-900 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? t.copiedBtn : t.copySummaryBtn}</span>
                    </button>
                  </div>
                  <pre className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-[11px] font-mono text-stone-700 whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
                    {formattedOrderSummary}
                  </pre>
                </div>
              )}
            </div>

            {/* Footer & Order Actions */}
            {totalItemCount > 0 && (
              <div className="p-5 border-t border-stone-200 bg-stone-50/90 space-y-3">
                <div className="space-y-1.5 text-xs text-stone-600 tabular-nums">
                  <div className="flex justify-between">
                    <span>{t.subtotal}</span>
                    <span className="font-mono text-stone-900 font-semibold">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t.courier}</span>
                    <span className="font-mono text-stone-900">
                      {deliveryFee === 0 ? <strong className="text-emerald-700">{t.free}</strong> : `₹${deliveryFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-stone-950 pt-1.5 border-t border-stone-200">
                    <span>{t.total}</span>
                    <span className="font-mono text-amber-950 text-base">₹{totalAmount}</span>
                  </div>
                </div>

                {/* Toggle formatted summary & copy */}
                <div className="flex items-center justify-between text-[11px] pt-0.5">
                  <button
                    type="button"
                    onClick={() => setShowSummaryPreview((v) => !v)}
                    className="text-amber-900 font-medium hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{showSummaryPreview ? t.hideSummaryBtn : t.showSummaryBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="text-stone-600 hover:text-stone-900 font-medium flex items-center gap-1 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? t.copiedBtn : t.copySummaryBtn}</span>
                  </button>
                </div>

                {/* Email Order + Standard Checkout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <a
                    href={emailOrderUrl}
                    className="py-2.5 px-3 bg-[#041029] hover:bg-[#0a1d45] text-[#ebd59e] rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-all whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{t.emailOrderBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onProceedToCheckout();
                    }}
                    className="py-2.5 px-3 bg-amber-900 text-amber-50 rounded-xl font-semibold text-xs hover:bg-amber-950 shadow-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all whitespace-nowrap"
                  >
                    <span>{t.proceedBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-[11px] text-stone-500 leading-tight">{t.noSignInNote}</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
