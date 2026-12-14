import React from 'react';
import { CheckCircle2, Mail, Printer, MapPin, Calendar, X } from 'lucide-react';
import { OrderDetails } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface OrderConfirmationModalProps {
  order: OrderDetails | null;
  onClose: () => void;
}

export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({
  order,
  onClose,
}) => {
  if (!order) return null;

  const emailSubject = encodeURIComponent(`Ghee & Gold Order Confirmation #${order.orderId}`);
  const emailBody = encodeURIComponent(
    `Ghee & Gold - Handcrafted in Bandar (ఘీ & గోల్డ్ - బందర్ మిఠాయిలు)\n` +
      `Order ID: ${order.orderId}\n` +
      `Customer: ${order.customer.name} (${order.customer.email})\n` +
      `Total Amount: Rs.${order.totalAmount} (${order.paymentMethod.toUpperCase()})\n` +
      `Delivery Address: ${order.customer.deliveryAddress}, ${order.customer.city} - ${order.customer.pincode}\n` +
      `Delivery Date: ${order.deliveryDate} (${order.deliverySlot})\n` +
      `Items: ${order.cartItems.map((i) => `${i.sweet.nameEn} (${i.portion} x ${i.quantity})`).join(', ') || 'Custom Box Only'}\n` +
      (order.customBoxes.length > 0
        ? `Custom Boxes: ${order.customBoxes.map((b) => `${b.boxName} with "${b.ribbonMessage}"`).join(', ')}\n`
        : '') +
      `\nPlease confirm the fresh preparation batch. Thank you!`
  );

  const mailtoUrl = `mailto:poojithakolusu6@gmail.com?subject=${emailSubject}&body=${emailBody}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-stone-950/80 backdrop-blur-xs">
        <div className="fixed inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-xl bg-white rounded-3xl border border-amber-900/20 shadow-2xl overflow-hidden z-10 my-8 max-h-[92vh] flex flex-col"
        >
          {/* Celebration Header */}
          <div className="p-6 sm:p-8 bg-[#041029] text-amber-50 text-center relative border-b border-[#d6bc7f]/25">
            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 p-1.5 text-[#ebd59e] hover:text-white rounded-full bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 rounded-full bg-[#d6bc7f]/20 text-[#ebd59e] border-2 border-[#d6bc7f] flex items-center justify-center mx-auto mb-3 shadow-inner">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <span className="text-xs font-semibold text-[#d6bc7f] uppercase tracking-widest block">
              Order Confirmed &amp; Scheduled
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
              ధన్యవాదాలు! Order Placed Successfully!
            </h2>
            <p className="text-xs text-[#e7dcc1] mt-1">
              Token ID: <span className="font-mono font-bold text-[#ebd59e] text-sm">#{order.orderId}</span>
            </p>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto flex-1 space-y-6 text-xs sm:text-sm text-stone-700">
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-900/10 space-y-3">
              <span className="text-[11px] font-bold text-amber-900 uppercase tracking-wider block">
                Fresh Batch Status
              </span>

              <div className="grid grid-cols-4 gap-2 text-center text-[10px]">
                <div className="space-y-1">
                  <div className="w-7 h-7 rounded-full bg-amber-800 text-white flex items-center justify-center mx-auto font-bold">
                    1
                  </div>
                  <span className="font-semibold text-amber-950 block">Received</span>
                  <span className="text-stone-400">Recorded</span>
                </div>
                <div className="space-y-1">
                  <div className="w-7 h-7 rounded-full bg-amber-200 text-amber-900 flex items-center justify-center mx-auto font-bold">
                    2
                  </div>
                  <span className="font-semibold text-amber-900 block">Cooking</span>
                  <span className="text-stone-500">Brass Kadai</span>
                </div>
                <div className="space-y-1">
                  <div className="w-7 h-7 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center mx-auto font-bold">
                    3
                  </div>
                  <span className="text-stone-500 block">Ghee Seal</span>
                  <span className="text-stone-400">Packaging</span>
                </div>
                <div className="space-y-1">
                  <div className="w-7 h-7 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center mx-auto font-bold">
                    4
                  </div>
                  <span className="text-stone-500 block">Express</span>
                  <span className="text-stone-400">Dispatch</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-1">
                <span className="text-stone-400 font-medium flex items-center gap-1 text-[11px]">
                  <Calendar className="w-3.5 h-3.5 text-amber-800" />
                  <span>Scheduled Delivery Date</span>
                </span>
                <p className="font-bold text-stone-900">{order.deliveryDate}</p>
                <p className="text-[11px] text-stone-500">{order.deliverySlot}</p>
              </div>

              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-1">
                <span className="text-stone-400 font-medium flex items-center gap-1 text-[11px]">
                  <MapPin className="w-3.5 h-3.5 text-amber-800" />
                  <span>Delivery Destination</span>
                </span>
                <p className="font-bold text-stone-900 truncate">{order.customer.city}</p>
                <p className="text-[11px] text-stone-500 truncate">{order.customer.deliveryAddress}</p>
              </div>
            </div>

            <div className="space-y-2 border-t border-stone-100 pt-4">
              <h4 className="font-serif font-bold text-stone-900 text-sm">Purchased Delicacies</h4>

              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                {order.customBoxes.map((box, i) => (
                  <div
                    key={i}
                    className="p-2.5 bg-amber-50/50 rounded-lg border border-amber-900/10 flex justify-between text-xs"
                  >
                    <div>
                      <strong className="text-amber-950">{box.boxName}</strong>
                      <p className="text-[11px] text-stone-500">
                        {box.items.map((it) => `${it.sweet.nameEn} (${it.portionGrams}g)`).join(' · ')}
                      </p>
                    </div>
                    <span className="font-mono font-bold text-stone-900 tabular-nums">₹{box.totalPrice}</span>
                  </div>
                ))}

                {order.cartItems.map((item, i) => (
                  <div key={i} className="flex justify-between py-1 border-b border-stone-100 text-xs">
                    <div>
                      <span className="font-medium text-stone-900">{item.sweet.nameEn}</span>
                      <span className="text-stone-500 text-[11px] ml-1">
                        ({item.portion} × {item.quantity})
                      </span>
                    </div>
                    <span className="font-mono text-stone-800 tabular-nums">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-stone-200 flex justify-between items-center text-sm font-bold text-stone-900">
                <span>Total Amount Paid / COD:</span>
                <span className="font-mono text-amber-950 text-base tabular-nums">₹{order.totalAmount}</span>
              </div>
            </div>

            {/* Email Kitchen Confirmation Callout */}
            <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-900/15 flex items-center justify-between gap-3">
              <div className="text-xs min-w-0">
                <span className="font-bold text-stone-900 block">Send Order Copy via Email</span>
                <span className="text-stone-600 text-[11px] truncate block">
                  Email kitchen directly at poojithakolusu6@gmail.com
                </span>
              </div>
              <a
                href={mailtoUrl}
                className="px-3.5 py-2 bg-[#041029] text-[#ebd59e] rounded-lg font-semibold text-xs flex items-center gap-1.5 hover:bg-[#0a1d45] transition-colors shrink-0"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email Kitchen</span>
              </a>
            </div>
          </div>

          <div className="p-4 sm:p-5 bg-stone-50 border-t border-stone-200 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="px-4 py-2 border border-stone-300 text-stone-700 rounded-xl font-medium text-xs hover:bg-white flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Invoice Slip</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 bg-amber-900 text-white rounded-xl font-bold text-xs hover:bg-amber-950 cursor-pointer shadow-xs"
            >
              Continue Exploring Sweets
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
