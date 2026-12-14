import React, { useState } from 'react';
import { X, Building2, CheckCircle2, Loader2, Mail, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AppLanguage } from '../data/translations';

interface PartnerBulkModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
}

interface InquiryConfirmation {
  inquiryId: string;
  inquiryType: string;
  name: string;
  email: string;
  city: string;
  estimatedBoxes: string;
}

export const PartnerBulkModal: React.FC<PartnerBulkModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  const [inquiryType, setInquiryType] = useState<
    'Event / Wedding Bulk Order' | 'Corporate Gifting' | 'Home-Food Maker Partner'
  >('Event / Wedding Bulk Order');
  const [name, setName] = useState('');
  const [businessOrEvent, setBusinessOrEvent] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [estimatedBoxes, setEstimatedBoxes] = useState('25 - 50 Boxes');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<InquiryConfirmation | null>(null);

  if (!isOpen) return null;

  const isTe = language === 'te';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch('/api/inquiries/partner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inquiryType,
          name,
          businessOrEvent,
          email,
          city,
          estimatedBoxes,
          message,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not submit inquiry.');
      }
      setConfirmation(data as InquiryConfirmation);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to submit inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setConfirmation(null);
    setError(null);
    onClose();
  };

  const emailSubject = encodeURIComponent(
    `Ghee & Gold Bulk / Partner Inquiry ${confirmation?.inquiryId ? `(${confirmation.inquiryId})` : ''}`
  );
  const emailBody = encodeURIComponent(
    `Namaste Ghee & Gold (Handcrafted in Bandar)!\n` +
      `Inquiry ID: ${confirmation?.inquiryId || 'Pending'}\n` +
      `Type: ${inquiryType}\n` +
      `Name: ${name}\n` +
      `Org/Event: ${businessOrEvent || 'N/A'}\n` +
      `City: ${city}\n` +
      `Est. Boxes: ${estimatedBoxes}\n` +
      `Reply Email: ${email}\n` +
      `Notes: ${message || 'Please share bulk catalog & pricing.'}`
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-stone-950/70 backdrop-blur-xs">
        <div className="fixed inset-0" onClick={resetAndClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-lg bg-[#fdfbf7] rounded-2xl border border-amber-900/20 shadow-2xl overflow-hidden z-10 my-6"
        >
          {/* Header */}
          <div className="px-6 py-5 bg-[#041029] text-amber-50 flex items-start justify-between gap-4 border-b border-[#d6bc7f]/25">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#ebd59e] font-medium mb-1">
                <Building2 className="w-4 h-4" />
                <span>
                  {isTe
                    ? 'ఘీ & గోల్డ్ - బందర్ మిఠాయిలు · బల్క్ విభాగం'
                    : 'Ghee & Gold — Handcrafted in Bandar · B2B & Celebrations'}
                </span>
              </div>
              <h3 className="text-xl font-serif font-bold text-white">
                {isTe ? 'పార్ట్‌నర్ & బల్క్ ఆర్డర్ ఎంక్వైరీ' : 'Partner & Bulk Orders Inquiry'}
              </h3>
              <p className="text-xs text-[#e7dcc1] mt-1">
                {isTe
                  ? 'పెళ్లిళ్లు, కార్పొరేట్ గిఫ్టింగ్ లేదా హోమ్-ఫుడ్ పార్ట్‌నర్‌షిప్ కోసం ఇమెయిల్ ద్వారా మీ వివరాలు పంపండి.'
                  : 'For wedding planners, corporate gifting hampers, or artisanal home-food makers interested in partnering.'}
              </p>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close Partner Modal"
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#ebd59e] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6">
            {confirmation ? (
              <div className="space-y-4 text-center py-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-xs font-mono font-semibold text-amber-800">
                    Ref: {confirmation.inquiryId}
                  </span>
                  <h4 className="text-lg font-serif font-bold text-stone-900 mt-1">
                    {isTe ? 'మీ ఎంక్వైరీ నమోదు చేయబడింది!' : 'Inquiry Received!'}
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600 mt-1 max-w-sm mx-auto">
                    {isTe
                      ? 'మా బందర్ బృందం త్వరలోనే మీ ఇమెయిల్‌కు వివరాలను పంపిస్తుంది.'
                      : 'Our Bandar kitchen team will reply to your email shortly with bulk pricing and tasting details.'}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={`mailto:poojithakolusu6@gmail.com?subject=${emailSubject}&body=${emailBody}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#041029] hover:bg-[#0a1d45] text-[#ebd59e] rounded-xl text-xs font-semibold transition-colors w-full sm:w-auto"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{isTe ? 'Email ద్వారా పంపండి' : 'Send via Email Now'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-5 py-2.5 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-xl text-xs font-semibold cursor-pointer w-full sm:w-auto"
                  >
                    {isTe ? 'మూసివేయండి' : 'Done'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    {isTe ? 'ఎంక్వైరీ రకం' : 'Inquiry Type'}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {(
                      [
                        'Event / Wedding Bulk Order',
                        'Corporate Gifting',
                        'Home-Food Maker Partner',
                      ] as const
                    ).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setInquiryType(type)}
                        className={`px-3 py-2 rounded-lg text-xs font-medium border text-left transition-colors cursor-pointer ${
                          inquiryType === type
                            ? 'bg-amber-900 text-white border-amber-900'
                            : 'bg-white text-stone-700 border-stone-200 hover:border-amber-400'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      {isTe ? 'మీ పేరు *' : 'Your Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Srinivas Rao"
                      className="w-full px-3 py-2 text-xs border border-stone-200 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-amber-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      {isTe ? 'ఇమెయిల్ చిరునామా *' : 'Email Address *'}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3 py-2 text-xs border border-stone-200 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-amber-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      {isTe ? 'సంస్థ / ఈవెంట్ పేరు' : 'Business / Event Name'}
                    </label>
                    <input
                      type="text"
                      value={businessOrEvent}
                      onChange={(e) => setBusinessOrEvent(e.target.value)}
                      placeholder="Optional"
                      className="w-full px-3 py-2 text-xs border border-stone-200 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-amber-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      {isTe ? 'నగరం *' : 'City *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Hyderabad, Vijayawada"
                      className="w-full px-3 py-2 text-xs border border-stone-200 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-amber-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {isTe ? 'అంచనా బాక్సులు / పరిమాణం' : 'Estimated Quantity / Box Count'}
                  </label>
                  <select
                    value={estimatedBoxes}
                    onChange={(e) => setEstimatedBoxes(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-stone-200 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-amber-700"
                  >
                    <option value="10 - 25 Boxes">10 – 25 Boxes</option>
                    <option value="25 - 50 Boxes">25 – 50 Boxes</option>
                    <option value="50 - 150 Boxes">50 – 150 Boxes</option>
                    <option value="150+ Boxes / Recurring">150+ Boxes / Ongoing Partnership</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {isTe ? 'అదనపు వివరాలు' : 'Preferred Sweets & Notes'}
                  </label>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      inquiryType === 'Home-Food Maker Partner'
                        ? 'Share your kitchen specialty, city, and FSSAI details...'
                        : 'Share event date, sweet varieties preferred, or custom branding needs...'
                    }
                    className="w-full px-3 py-2 text-xs border border-stone-200 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-amber-700"
                  />
                </div>

                {error && (
                  <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 pt-2 flex-wrap">
                  <a
                    href={`mailto:poojithakolusu6@gmail.com?subject=${emailSubject}&body=${emailBody}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#041029] hover:underline"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email poojithakolusu6@gmail.com directly</span>
                  </a>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="px-4 py-2 text-xs font-medium text-stone-600 hover:text-stone-900 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-900 hover:bg-amber-950 text-white text-xs font-semibold rounded-xl shadow-xs cursor-pointer disabled:opacity-60"
                    >
                      {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      <span>{isTe ? 'ఎంక్వైరీ పంపండి' : 'Submit Inquiry'}</span>
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
