"use client";

import React, { useState } from "react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { motion } from "framer-motion";
import { FadeInView } from "../animations/FadeInView";
import { Loader } from "lucide-react";
import { handlePricingClick, isStripeConfigured } from "@/lib/stripe";
import type { SubscriptionPlan } from "@/lib/stripe";

interface PricingTier {
  name: string;
  price: string;
  period?: string;
  features: string[];
  highlighted?: boolean;
  ctaText: string;
  plan: SubscriptionPlan;
  badge?: string;
}

export const PricingWithStripe: React.FC = () => {
  const [loadingPlan, setLoadingPlan] = useState<SubscriptionPlan | null>(null);
  const stripeConfigured = isStripeConfigured();

  const tiers: PricingTier[] = [
    {
      name: "Free Trial",
      price: "$0",
      period: "14 days",
      features: [
        "Full access to all features",
        "Unlimited topics & subtopics",
        "Advanced statistics",
        "Mobile & desktop sync",
        "Offline mode",
        "Export your data",
        "No credit card required",
      ],
      ctaText: "Start Free Trial",
      plan: "free_trial",
    },
    {
      name: "Monthly",
      price: "$5",
      period: "month",
      features: [
        "Full access to all features",
        "Unlimited topics & subtopics",
        "Advanced statistics",
        "Mobile & desktop sync",
        "Offline mode",
        "Export your data",
        "Cancel anytime",
      ],
      ctaText: "Go Monthly",
      plan: "monthly",
    },
    {
      name: "Quarterly",
      price: "$12",
      period: "3 months",
      features: [
        "Full access to all features",
        "Unlimited topics & subtopics",
        "Advanced statistics",
        "Mobile & desktop sync",
        "Offline mode",
        "Export your data",
        "Save 20% ($4/month)",
      ],
      highlighted: true,
      ctaText: "Save 20%",
      plan: "quarterly",
      badge: "Most Popular",
    },
    {
      name: "Semi-Annual",
      price: "$15",
      period: "6 months",
      features: [
        "Full access to all features",
        "Unlimited topics & subtopics",
        "Advanced statistics",
        "Mobile & desktop sync",
        "Offline mode",
        "Export your data",
        "Best value - 50% off ($2.50/month)",
      ],
      ctaText: "Best Value",
      plan: "semi_annual",
      badge: "Best Value",
    },
  ];

  const handlePlanClick = async (plan: SubscriptionPlan) => {
    // For free trial, redirect to download section
    if (plan === "free_trial") {
      const downloadSection = document.getElementById("download");
      if (downloadSection) {
        downloadSection.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    if (!stripeConfigured) {
      console.warn(
        "Stripe is not configured. Please set up your environment variables."
      );
      alert("Payment system is not configured. Please contact support.");
      return;
    }

    setLoadingPlan(plan);
    try {
      await handlePricingClick(plan);
    } catch (error) {
      console.error("Error processing payment:", error);
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <section id="pricing" className="py-20 bg-white">
      <FadeInView className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bree font-bold text-navy mb-4">
          Simple, Transparent Pricing
        </h2>
        <p className="text-xl text-navy text-opacity-70 max-w-2xl mx-auto">
          Start with a free trial, upgrade when you&apos;re ready
        </p>
        {!stripeConfigured && (
          <div className="mt-4 p-3 bg-yellow-100 text-yellow-800 rounded-lg max-w-md mx-auto text-sm">
            ⚠️ Payment system not configured. See STRIPE_SETUP.md for setup
            instructions.
          </div>
        )}
      </FadeInView>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
      >
        {tiers.map((tier, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.5,
                  ease: [0.17, 0.55, 0.55, 1],
                },
              },
            }}
            whileHover={{
              y: tier.highlighted ? -15 : -10,
              scale: tier.highlighted ? 1.05 : 1.03,
              transition: { duration: 0.2 },
            }}
          >
            <Card
              className={`relative h-full ${
                tier.highlighted ? "border-2 border-red" : ""
              }`}
            >
              {tier.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-red text-cream px-4 py-1 rounded-full text-sm font-bree">
                    {tier.badge}
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bree font-bold text-navy mb-2">
                  {tier.name}
                </h3>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bree font-bold text-navy">
                    {tier.price}
                  </span>
                  {tier.period && (
                    <span className="text-navy text-opacity-60 ml-2">
                      /{tier.period}
                    </span>
                  )}
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <svg
                      className="w-5 h-5 text-green mr-3 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-navy text-opacity-80">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={tier.highlighted ? "primary" : "secondary"}
                size="md"
                className="w-full"
                onClick={() => handlePlanClick(tier.plan)}
                disabled={loadingPlan !== null}
              >
                {loadingPlan === tier.plan ? (
                  <div className="flex items-center justify-center gap-2">
                    <Loader className="w-4 h-4 animate-spin" />
                    Processing...
                  </div>
                ) : (
                  tier.ctaText
                )}
              </Button>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
