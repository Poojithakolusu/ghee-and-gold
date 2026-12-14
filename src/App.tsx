/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SWEETS_DATA, SweetItem } from './data/sweetsData';
import { AppLanguage, UI_COPY } from './data/translations';
import { CartItem, CustomSweetBox, UserProfile, OrderDetails } from './types';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { SweetsMenu } from './components/SweetsMenu';
import { SweetBoxBuilder } from './components/SweetBoxBuilder';
import { RegionalDelights } from './components/RegionalDelights';
import { SweetKnowledgeGuide } from './components/SweetKnowledgeGuide';
import { SweetDetailModal } from './components/SweetDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutSignInModal } from './components/CheckoutSignInModal';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { AIGiftBoxModal } from './components/AIGiftBoxModal';
import { PartnerBulkModal } from './components/PartnerBulkModal';
import { Footer } from './components/Footer';
import { Truck, Mail } from 'lucide-react';

export default function App() {
  // Default to English for immediate international readability
  const [language, setLanguage] = useState<AppLanguage>('en');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [customBoxes, setCustomBoxes] = useState<CustomSweetBox[]>([]);
  const [selectedSweet, setSelectedSweet] = useState<SweetItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAIConciergeOpen, setIsAIConciergeOpen] = useState(false);
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderDetails | null>(null);
  const [externalSweetRequest, setExternalSweetRequest] = useState<{ sweet: SweetItem; seq: number } | null>(null);

  const [user, setUser] = useState<UserProfile>({
    name: '',
    email: '',
    deliveryAddress: '',
    city: '',
    pincode: '',
    isSignedIn: false,
  });

  const cartSubtotal =
    cartItems.reduce((acc, i) => acc + i.price * i.quantity, 0) +
    customBoxes.reduce((acc, b) => acc + b.totalPrice, 0);

  const handleAddToCart = (sweet: SweetItem, portion: '250g' | '500g' | '1kg') => {
    const price = portion === '250g' ? sweet.price250g : portion === '500g' ? sweet.price500g : sweet.price1kg;
    const existingIndex = cartItems.findIndex((i) => i.sweetId === sweet.id && i.portion === portion);

    if (existingIndex >= 0) {
      setCartItems((prev) =>
        prev.map((item, idx) => (idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item))
      );
    } else {
      const newItem: CartItem = {
        id: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sweetId: sweet.id,
        sweet,
        portion,
        quantity: 1,
        price,
      };
      setCartItems((prev) => [...prev, newItem]);
    }
  };

  const handleUpdateCartItemQty = (cartItemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === cartItemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : item;
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((i) => i.id !== cartItemId));
  };

  const handleAddCustomBox = (box: CustomSweetBox) => {
    setCustomBoxes((prev) => [...prev, box]);
  };

  const handleRemoveCustomBox = (boxId: string) => {
    setCustomBoxes((prev) => prev.filter((b) => b.id !== boxId));
  };

  const handleDirectBoxCheckout = (box: CustomSweetBox) => {
    setCustomBoxes((prev) => [...prev, box]);
    setIsCheckoutOpen(true);
  };

  const handleScrollToBoxBuilder = () => {
    const el = document.getElementById('box-builder');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddSweetToBoxFromMenu = (sweet: SweetItem) => {
    setExternalSweetRequest((prev) => ({ sweet, seq: (prev?.seq || 0) + 1 }));
    handleScrollToBoxBuilder();
  };

  const handleOrderSuccess = (order: OrderDetails) => {
    setConfirmedOrder(order);
    setCartItems([]);
    setCustomBoxes([]);
  };

  const topT = UI_COPY[language].topBanner;

  return (
    <div className="min-h-screen bg-[#faf7f2] text-stone-900 flex flex-col font-sans selection:bg-amber-200">
      {/* Slim Top Announcement Bar */}
      <div className="bg-[#041029] text-[#e7dcc1] text-xs py-2 px-4 text-center border-b border-[#d6bc7f]/15">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
          <Truck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="font-semibold text-[#ebd59e]">{topT.brand}:</span>
          <span>{topT.delivery}</span>
          <span className="text-[#c9b078] font-normal hidden sm:inline">· {topT.browseNote}</span>
          <a
            href="mailto:poojithakolusu6@gmail.com?subject=Ghee%20%26%20Gold%20Sweet%20Order%20Inquiry"
            className="hidden md:inline-flex items-center gap-1 text-[#ebd59e] font-semibold ml-1 hover:underline"
          >
            <Mail className="w-3 h-3" />
            <span>poojithakolusu6@gmail.com</span>
          </a>
        </div>
      </div>

      {/* Top Navigation Bar */}
      <Navbar
        cartItemCount={cartItems.reduce((a, b) => a + b.quantity, 0)}
        customBoxCount={customBoxes.length}
        totalPrice={cartSubtotal}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenBoxBuilder={handleScrollToBoxBuilder}
        onOpenAIConcierge={() => setIsAIConciergeOpen(true)}
        user={user}
        onOpenSignIn={() => setIsCheckoutOpen(true)}
        language={language}
        onChangeLanguage={setLanguage}
      />

      {/* Main Content */}
      <main className="flex-1">
        <HeroBanner
          onOpenBoxBuilder={handleScrollToBoxBuilder}
          onOpenAIConcierge={() => setIsAIConciergeOpen(true)}
          sweetsCount={SWEETS_DATA.length}
          language={language}
        />

        <SweetsMenu
          sweets={SWEETS_DATA}
          onSelectSweet={(sweet) => setSelectedSweet(sweet)}
          onAddToCart={handleAddToCart}
          onAddToBox={handleAddSweetToBoxFromMenu}
          language={language}
        />

        <SweetBoxBuilder
          sweets={SWEETS_DATA}
          onAddBoxToCart={handleAddCustomBox}
          onDirectCheckout={handleDirectBoxCheckout}
          language={language}
          externalSweetRequest={externalSweetRequest}
        />

        <RegionalDelights
          sweets={SWEETS_DATA}
          onSelectSweet={(sweet) => setSelectedSweet(sweet)}
          onAddToCart={handleAddToCart}
          onAddToBox={handleAddSweetToBoxFromMenu}
          language={language}
        />

        <SweetKnowledgeGuide
          sweets={SWEETS_DATA}
          onSelectSweet={(sweet) => setSelectedSweet(sweet)}
          onAddToBox={handleAddSweetToBoxFromMenu}
          language={language}
        />
      </main>

      {/* Footer with Partner / Bulk Orders Modal Trigger */}
      <Footer
        onOpenBoxBuilder={handleScrollToBoxBuilder}
        onOpenPartnerModal={() => setIsPartnerModalOpen(true)}
        language={language}
      />

      {/* Modals & Drawers */}
      <SweetDetailModal
        sweet={selectedSweet}
        onClose={() => setSelectedSweet(null)}
        onAddToCart={handleAddToCart}
        onAddToBox={handleAddSweetToBoxFromMenu}
      />

      <AIGiftBoxModal
        isOpen={isAIConciergeOpen}
        onClose={() => setIsAIConciergeOpen(false)}
        sweets={SWEETS_DATA}
        language={language}
        onAddBoxToCart={handleAddCustomBox}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <PartnerBulkModal
        isOpen={isPartnerModalOpen}
        onClose={() => setIsPartnerModalOpen(false)}
        language={language}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        customBoxes={customBoxes}
        onUpdateCartItemQty={handleUpdateCartItemQty}
        onRemoveCartItem={handleRemoveCartItem}
        onRemoveCustomBox={handleRemoveCustomBox}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
        language={language}
      />

      <CheckoutSignInModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        customBoxes={customBoxes}
        user={user}
        onUpdateUser={setUser}
        onOrderSuccess={handleOrderSuccess}
      />

      <OrderConfirmationModal
        order={confirmedOrder}
        onClose={() => setConfirmedOrder(null)}
      />
    </div>
  );
}
