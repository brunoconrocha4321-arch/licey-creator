import { loadStripe } from '@stripe/stripe-js';
import Stripe from 'stripe';

// Make sure to add your Stripe publishable key to your .env.local
const stripePublishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!;
const stripeSecretKey = process.env.STRIPE_SECRET_KEY!;

if (!stripePublishableKey) {
  throw new Error('NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY is not set');
}

if (!stripeSecretKey) {
  throw new Error('STRIPE_SECRET_KEY is not set');
}

export const getStripe = () => {
  return loadStripe(stripePublishableKey);
};

export const stripe = new Stripe(stripeSecretKey, {
  apiVersion: '2024-12-18.acacia',
});

export const PLANS = {
  monthly: {
    name: 'Plano Mensal Licey Creator',
    price: 5000, // R$ 50.00 em centavos
    currency: 'brl',
    interval: 'month' as const,
  },
  yearly: {
    name: 'Plano Anual Licey Creator',
    price: 25000, // R$ 250.00 em centavos
    currency: 'brl',
    interval: 'year' as const,
  },
};