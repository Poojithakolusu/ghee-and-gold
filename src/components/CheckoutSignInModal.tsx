import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  MapPin,
  Truck,
  Mail,
  User,
  Calendar,
  CreditCard,
  Banknote,
  Sparkles,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import { CartItem, CustomSweetBox, UserProfile, OrderDetails } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface CheckoutSignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  customBoxes: CustomSweetBox[];
  user: UserProfile;
  onUpdateUser: (user: UserProfile) => void;
  onOrderSuccess: (order: OrderDetails) => void;
}

export const CheckoutSignInModal: React.FC<CheckoutSignInModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  customBoxes,
  user,
  onUpdateUser,
  onOrderSuccess,
}) => {
  const [step, setStep] = useState<'auth' | 'delivery'>(user.isSignedIn ? 'delivery' : 'auth');
  const [name, setName] = useState(user.name || '');
  const [email, setEmail] = useState(user.email || '');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [simulatedOtp] = useState('7492');
  const [formError, setFormError] = useState<string | null>(null);

  const [address, setAddress] = useState(user.deliveryAddress || 'Flat 402, Royal Residency, Bandar Road');
  const [city, setCity] = useState(user.city || 'Machilipatnam (Bandar)');
  const [pincode, setPincode] = useState(user.pincode || '521001');
  const [deliveryDate, setDeliveryDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [deliverySlot, setDeliverySlot] = useState('Morning (9:00 AM - 1:00 PM)');
  const [specialNote, setSpecialNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'upi' | 'card'>('cod');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const standardTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const boxesTotal = customBoxes.reduce((acc, b) => acc + b.totalPrice, 0);
  const subtotal = standardTotal + boxesTotal;
  const deliveryFee = subtotal >= 999 ? 0 : 60;
  const grandTotal = subtotal + deliveryFee;

  const emailSummaryLines = [
    'Namaste Ghee & Gold (Handcrafted in Bandar)!',
    `Customer: ${name || user.name || 'Guest'} (${email || user.email || 'Not provided'})`,
    `Delivery Address: ${address}, ${city} - ${pincode}`,
    `Preferred Date: ${deliveryDate} (${deliverySlot})`,
    ...cartItems.map((i) => `- ${i.sweet.nameEn} (${i.portion} x ${i.quantity}) = Rs.${i.price * i.quantity}`),
    ...customBoxes.map((b) => `- ${b.boxName} = Rs.${b.totalPrice} [Card: "${b.ribbonMessage}"]`),
    `Total Payable: Rs.${grandTotal}`,
  ];
  const emailCheckoutUrl = `mailto:poojithakolusu6@gmail.com?subject=${encodeURIComponent(
    `Sweet Order Request - Ghee & Gold (Rs.${grandTotal})`
  )}&body=${encodeURIComponent(emailSummaryLines.join('\n'))}`;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!email.trim() || !email.includes('@')) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setOtpSent(true);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (otpCode !== simulatedOtp && otpCode !== '1234') {
      setFormError(`Invalid OTP. Enter ${simulatedOtp} or 1234 to proceed.`);
      return;
    }

    const updatedUser: UserProfile = {
      name: name.trim() || 'Valued Customer',
      email: email.trim(),
      deliveryAddress: address,
      city,
      pincode,
      isSignedIn: true,
    };

    onUpdateUser(updatedUser);
    setStep('delivery');
  };

  const handleQuickSignIn = () => {
    setFormError(null);
    const quickUser: UserProfile = {
      name: name.trim() || 'Poojitha Kolusu',
      email: email.trim() || 'poojithakolusu6@gmail.com',
      deliveryAddress: address,
      city,
      pincode,
      isSignedIn: true,
    };
    onUpdateUser(quickUser);
    setStep('delivery');
  };

  const handlePlaceOrder = () => {
    setFormError(null);
    if (!address.trim() || !city.trim() || !pincode.trim()) {
      setFormError('Please fill out your delivery address, city, and pincode.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);

      const newOrder: OrderDetails = {
        orderId: `GG-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        customer: {
          name: name.trim() || user.name || 'Valued Customer',
          email: email.trim() || user.email || 'poojithakolusu6@gmail.com',
          deliveryAddress: address,
          city,
          pincode,
          isSignedIn: true,
        },
        cartItems: [...cartItems],
        customBoxes: [...customBoxes],
        subtotal,
        discount: 0,
        packagingFee: 0,
        deliveryFee,
        totalAmount: grandTotal,
        paymentMethod,
        deliveryDate,
        deliverySlot,
        specialInstructions: specialNote,
        status: 'confirmed',
      };

      onOrderSuccess(newOrder);
      onClose();
    }, 600);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-stone-950/75 backdrop-blur-xs">
        <div className="fixed inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-xl bg-white rounded-3xl border border-stone-200 shadow-2xl overflow-hidden z-10 my-8 max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 bg-[#041029] text-[#ebd59e] flex items-center justify-between border-b border-[#d6bc7f]/25">
            <div>
              <span className="text-[11px] text-[#c9b078] font-semibold uppercase tracking-wider block">
                {step === 'auth' ? 'Email Verification for Checkout' : 'Delivery & Fresh Batch Confirmation'}
              </span>
              <h3 className="text-xl font-serif font-bold text-white">
                {step === 'auth' ? 'Customer Sign-In / Order Verification' : 'Finalize Sweet Delivery'}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-[#ebd59e] hover:text-white rounded-lg hover:bg-white/10 cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Explainer */}
          <div className="px-5 py-2.5 bg-amber-50 border-b border-amber-900/10 text-xs text-amber-900 flex items-center justify-between gap-2 flex-wrap">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>
                <strong>Zero Sign-In to Browse!</strong> Verify via email only when placing your order.
              </span>
            </span>
            <a
              href={emailCheckoutUrl}
              className="inline-flex items-center gap-1 font-semibold text-[#041029] hover:underline"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Order via Email</span>
            </a>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto flex-1 space-y-6 text-stone-800 text-xs sm:text-sm">
            {formError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {/* STEP 1: EMAIL AUTHENTICATION */}
            {step === 'auth' && (
              <div className="space-y-4">
                <div className="text-stone-600 text-xs leading-relaxed">
                  Enter your email address to receive order tracking updates and confirm delivery for your order of{' '}
                  <strong className="text-stone-900 font-mono tabular-nums">₹{grandTotal}</strong>.
                </div>

                {!otpSent ? (
                  <form onSubmit={handleSendOtp} className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Full Name / పేరు
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Poojitha Kolusu"
                          className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-700"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Email Address / ఇమెయిల్ *
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g. poojithakolusu6@gmail.com"
                          className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-700"
                        />
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row gap-2">
                      <button
                        type="submit"
                        className="flex-1 py-2.5 bg-amber-900 text-white rounded-xl font-semibold text-xs sm:text-sm hover:bg-amber-950 transition-colors cursor-pointer shadow-xs"
                      >
                        Send Verification Code
                      </button>

                      <button
                        type="button"
                        onClick={handleQuickSignIn}
                        className="py-2.5 px-4 bg-amber-100 text-amber-950 border border-amber-300 rounded-xl font-semibold text-xs hover:bg-amber-200 transition-colors cursor-pointer"
                      >
                        1-Click Instant Sign-In
                      </button>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOtp} className="space-y-4">
                    <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900">
                      Verification code sent to <strong>{email}</strong>. For instant testing, enter code:{' '}
                      <span className="font-mono font-bold text-amber-950 text-sm">{simulatedOtp}</span>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Enter 4-Digit Verification Code
                      </label>
                      <div className="flex gap-2 items-center">
                        <input
                          type="text"
                          required
                          maxLength={4}
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value)}
                          placeholder="7492"
                          className="w-36 px-4 py-2 text-center text-lg font-mono font-bold tracking-widest border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-700"
                        />
                        <button
                          type="button"
                          onClick={() => setOtpCode(simulatedOtp)}
                          className="text-xs text-amber-900 underline font-semibold cursor-pointer"
                        >
                          Auto-fill Code
                        </button>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button
                        type="submit"
                        className="flex-1 py-2.5 bg-amber-900 text-white rounded-xl font-semibold text-xs sm:text-sm hover:bg-amber-950 transition-colors cursor-pointer shadow-xs"
                      >
                        Verify & Continue to Delivery
                      </button>
                      <button
                        type="button"
                        onClick={() => setOtpSent(false)}
                        className="py-2 px-3 border border-stone-200 rounded-xl text-xs text-stone-600 hover:bg-stone-50 cursor-pointer"
                      >
                        Change Email
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* STEP 2: DELIVERY DETAILS & PAYMENT METHOD */}
            {step === 'delivery' && (
              <div className="space-y-5">
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center justify-between text-xs gap-2 flex-wrap">
                  <div className="truncate">
                    <span className="text-stone-500">Ordering as: </span>
                    <strong className="text-stone-900">{user.name || name || 'Poojitha Kolusu'}</strong>
                    <span className="text-stone-500 ml-1.5">({user.email || email})</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep('auth')}
                    className="text-amber-900 hover:underline font-semibold cursor-pointer text-[11px]"
                  >
                    Switch Account
                  </button>
                </div>

                {/* Address & City */}
                <div className="space-y-3">
                  <div className="p-3 bg-amber-50 rounded-xl border border-amber-900/15 flex items-center justify-between text-xs flex-wrap gap-2">
                    <span className="font-semibold text-amber-950 flex items-center gap-1.5">
                      <Truck className="w-4 h-4 text-amber-800" />
                      <span>Express Delivery Across India in 1–3 Days</span>
                    </span>
                    <a
                      href={emailCheckoutUrl}
                      className="text-[11px] text-amber-900 font-semibold hover:underline flex items-center gap-1"
                    >
                      <Mail className="w-3 h-3" />
                      <span>Send Order via Email</span>
                    </a>
                  </div>

                  <h4 className="font-serif font-bold text-stone-900 text-sm flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-amber-800" />
                    <span>Delivery Address & Destination / డెలివరీ చిరునామా</span>
                  </h4>

                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Street Address / Door No / Landmark
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="e.g. D.No 14/23, Near Koneswaraswamy Temple, Robertsonpet"
                      className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-700"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                        City / Town
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Bandar / Hyderabad / Vijayawada"
                        className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-700"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                        Pincode
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        placeholder="521001"
                        className="w-full px-3 py-2 text-xs font-mono border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-700"
                      />
                    </div>
                  </div>
                </div>

                {/* Delivery Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-stone-100">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-stone-500" />
                      <span>Preferred Fresh Delivery Date</span>
                    </label>
                    <input
                      type="date"
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-700"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Delivery Time Window
                    </label>
                    <select
                      value={deliverySlot}
                      onChange={(e) => setDeliverySlot(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl bg-white focus:outline-none focus:ring-1 focus:ring-amber-700"
                    >
                      <option value="Morning (9:00 AM - 1:00 PM)">Morning (9:00 AM - 1:00 PM)</option>
                      <option value="Afternoon (1:00 PM - 5:00 PM)">Afternoon (1:00 PM - 5:00 PM)</option>
                      <option value="Evening (5:00 PM - 9:00 PM)">Evening (5:00 PM - 9:00 PM)</option>
                    </select>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="space-y-2 pt-2 border-t border-stone-100">
                  <h4 className="font-serif font-bold text-stone-900 text-sm">Payment Method</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'cod', label: 'Cash on Delivery', sub: 'Pay when delivered', icon: Banknote },
                      { id: 'upi', label: 'UPI / GPay / BHIM', sub: 'Instant QR / App', icon: Sparkles },
                      { id: 'card', label: 'Card / Netbanking', sub: 'Visa, RuPay, Master', icon: CreditCard },
                    ].map((method) => {
                      const Icon = method.icon;
                      const isSelected = paymentMethod === method.id;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setPaymentMethod(method.id as 'cod' | 'upi' | 'card')}
                          className={`p-2.5 rounded-xl text-left border cursor-pointer transition-all ${
                            isSelected
                              ? 'bg-amber-50 border-amber-800 ring-1 ring-amber-800'
                              : 'bg-white border-stone-200 hover:border-stone-300'
                          }`}
                        >
                          <Icon className={`w-4 h-4 mb-1 ${isSelected ? 'text-amber-800' : 'text-stone-500'}`} />
                          <div className="font-semibold text-xs text-stone-900 leading-tight">{method.label}</div>
                          <div className="text-[10px] text-stone-500 mt-0.5">{method.sub}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Special Instructions */}
                <div>
                  <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                    Special Packaging or Culinary Instructions (Optional)
                  </label>
                  <input
                    type="text"
                    value={specialNote}
                    onChange={(e) => setSpecialNote(e.target.value)}
                    placeholder="e.g. Airtight seal for flight travel / Festive gift envelope"
                    className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-700"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          {step === 'delivery' && (
            <div className="p-5 sm:p-6 bg-stone-50 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-xs text-stone-500">Payable Total:</span>
                  <span className="text-2xl font-serif font-bold text-amber-950 font-mono tabular-nums">
                    ₹{grandTotal}
                  </span>
                </div>
                <p className="text-[11px] text-emerald-800 font-medium">
                  {deliveryFee === 0 ? 'Free Express Courier Included' : `+ ₹${deliveryFee} Express Courier`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={emailCheckoutUrl}
                  className="px-4 py-3 bg-[#041029] text-[#ebd59e] rounded-xl font-semibold text-xs hover:bg-[#0a1d45] flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Order</span>
                </a>

                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-amber-900 text-white rounded-xl font-bold text-sm hover:bg-amber-950 shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Preparing Order Token...</span>
                  ) : (
                    <>
                      <span>Confirm Order</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
