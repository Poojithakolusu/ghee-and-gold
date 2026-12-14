import { SweetItem } from '../data/sweetsData';

export interface CartItem {
  id: string; // unique cart entry id
  sweetId: string;
  sweet: SweetItem;
  portion: '250g' | '500g' | '1kg';
  quantity: number;
  price: number;
}

export interface BoxSweetSlot {
  sweetId: string;
  sweet: SweetItem;
  portionGrams: number; // e.g. 250g, 500g, 1000g
  quantityCount: number;
  unitPrice: number;
}

export interface CustomSweetBox {
  id: string;
  boxName: string;
  boxType: 'mini' | 'royal' | 'grand';
  capacityGrams: number;
  maxSlots: number;
  items: BoxSweetSlot[];
  ribbonMessage: string;
  boxBasePrice: number;
  totalGrams: number;
  singleBoxPrice?: number;
  boxQuantity?: number;
  totalPrice: number;
}

export interface UserProfile {
  name: string;
  email: string;
  deliveryAddress: string;
  city: string;
  pincode: string;
  isSignedIn: boolean;
}

export interface OrderDetails {
  orderId: string;
  createdAt: string;
  customer: UserProfile;
  cartItems: CartItem[];
  customBoxes: CustomSweetBox[];
  subtotal: number;
  discount: number;
  packagingFee: number;
  deliveryFee: number;
  totalAmount: number;
  paymentMethod: 'cod' | 'upi' | 'card';
  deliveryDate: string;
  deliverySlot: string;
  specialInstructions?: string;
  status: 'confirmed' | 'preparing' | 'packed' | 'out_for_delivery';
}
