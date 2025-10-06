import { loadStripe } from '@stripe/stripe-js';
import type { Stripe } from '@stripe/stripe-js';

// Initialize Stripe
let stripePromise: Promise<Stripe | null>;

const getStripe = () => {
  if (!stripePromise) {
    const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

    if (!publishableKey) {
      console.error('Stripe publishable key is not set');
      return null;
    }

    stripePromise = loadStripe(publishableKey);
  }
  return stripePromise;
};

// Price IDs - These should match your Stripe Dashboard
export const PRICE_IDS = {
  MONTHLY: process.env.NEXT_PUBLIC_STRIPE_MONTHLY_PRICE_ID || 'price_monthly_placeholder',
  QUARTERLY: process.env.NEXT_PUBLIC_STRIPE_QUARTERLY_PRICE_ID || 'price_quarterly_placeholder',
  SEMI_ANNUAL: process.env.NEXT_PUBLIC_STRIPE_SEMI_ANNUAL_PRICE_ID || 'price_semi_annual_placeholder',
};

// Subscription Plans
export type SubscriptionPlan = 'free_trial' | 'monthly' | 'quarterly' | 'semi_annual';

interface CreateCheckoutSessionParams {
  plan: SubscriptionPlan;
  customerEmail?: string;
  successUrl?: string;
  cancelUrl?: string;
}

/**
 * Create a Stripe Checkout Session using Next.js API route
 */
export const createCheckoutSession = async ({
  plan,
  customerEmail,
  successUrl,
  cancelUrl,
}: CreateCheckoutSessionParams) => {
  try {
    // Get the appropriate price ID based on plan
    let priceId: string;
    let trialDays = 0;

    switch (plan) {
      case 'free_trial':
        priceId = PRICE_IDS.MONTHLY; // Use monthly price with trial
        trialDays = 14;
        break;
      case 'monthly':
        priceId = PRICE_IDS.MONTHLY;
        break;
      case 'quarterly':
        priceId = PRICE_IDS.QUARTERLY;
        break;
      case 'semi_annual':
        priceId = PRICE_IDS.SEMI_ANNUAL;
        break;
      default:
        throw new Error('Invalid plan selected');
    }

    const sessionData = {
      priceId,
      customerEmail,
      successUrl: successUrl || `${window.location.origin}/success`,
      cancelUrl: cancelUrl || `${window.location.origin}/cancel`,
      trialDays,
    };

    // Call Next.js API route to create the session
    const response = await fetch('/api/stripe', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sessionData),
    });

    if (!response.ok) {
      throw new Error('Failed to create checkout session');
    }

    const { sessionId } = await response.json();

    // Redirect to Stripe Checkout
    const stripe = await getStripe();
    if (!stripe) {
      throw new Error('Stripe not initialized');
    }

    const { error } = await stripe.redirectToCheckout({ sessionId });

    if (error) {
      throw error;
    }

    return { sessionId };
  } catch (error) {
    console.error('Error creating checkout session:', error);
    throw error;
  }
};

/**
 * Handle pricing button clicks
 */
export const handlePricingClick = async (plan: SubscriptionPlan) => {
  try {
    // Show loading state (you can pass a callback for this)
    console.log(`Processing ${plan} subscription...`);

    // Check if user is logged in (implement your auth check)
    const userEmail = localStorage.getItem('userEmail'); // Replace with your auth system

    // Create checkout session
    await createCheckoutSession({
      plan,
      customerEmail: userEmail || undefined,
    });
  } catch (error) {
    console.error('Error handling pricing click:', error);
    // Show error message to user
    alert('Something went wrong. Please try again.');
  }
};

// Check if Stripe is properly configured
export const isStripeConfigured = () => {
  const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

  if (!publishableKey || publishableKey.includes('placeholder')) {
    console.warn('Stripe publishable key not configured');
    return false;
  }

  return true;
};

// Utility function to format price
export const formatPrice = (amount: number, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
};