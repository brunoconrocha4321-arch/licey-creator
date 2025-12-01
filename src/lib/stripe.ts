import Stripe from 'stripe';
import { loadStripe } from '@stripe/stripe-js';

// Stripe Server (Backend)
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-12-18.acacia',
});

// Stripe Client (Frontend)
let stripePromise: Promise<any> | null = null;

export const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '');
  }
  return stripePromise;
};

// Planos disponíveis
export const PLANS = {
  monthly: {
    id: 'plano_mensal_50',
    name: 'Plano Mensal',
    price: 5000, // R$ 50,00 em centavos
    currency: 'brl',
    interval: 'month' as const,
  },
  yearly: {
    id: 'plano_anual_250',
    name: 'Plano Anual',
    price: 25000, // R$ 250,00 em centavos
    currency: 'brl',
    interval: 'year' as const,
  },
};
