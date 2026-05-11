"use client";
import { Check } from "lucide-react";

const TIERS = [
  {
    name: "Starter",
    price: "$0",
    period: "/month",
    description: "Perfect for trying out ShortsAI and seeing what ideas look like.",
    features: [
      "10 ideas per search",
      "Hook angle library",
      "Basic format suggestions",
      "Community support",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$15",
    period: "/month",
    description: "For creators who are serious about growing their short-form content.",
    features: [
      "Unlimited ideas per search",
      "Full hook angle library",
      "Format type suggestions",
      "Saved ideas dashboard",
      "Priority support",
    ],
    cta: "Start Growing",
    highlighted: true,
  },
  {
    name: "Pro",
    price: "$39",
    period: "/month",
    description: "The full toolkit for professional creators and content agencies.",
    features: [
      "Everything in Growth",
      "Trending sound pairings",
      "Export to calendar",
      "Niche trend integration",
      "Early access to new features",
      "Dedicated account manager",
    ],
    cta: "Go Pro",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Simple, transparent pricing</h2>
          <p className="text-[#666666]">Start free. Upgrade when you are ready.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TIERS.map((tier, i) => (
            <div
              key={i}
              className={`relative p-6 rounded-xl border transition-all ${
                tier.highlighted
                  ? "bg-[#1a1a1a] border-[#ff6b6b] scale-105 shadow-lg shadow-[#ff6b6b]/10"
                  : "bg-[#1a1a1a] border-[#262626] hover:border-[#262626]/80"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#ff6b6b] text-xs font-semibold text-white">
                  Most Popular
                </div>
              )}
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white mb-1">{tier.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{tier.price}</span>
                  <span className="text-sm text-[#666666]">{tier.period}</span>
                </div>
                <p className="text-sm text-[#666666] mt-2">{tier.description}</p>
              </div>
              <ul className="space-y-3 mb-6">
                {tier.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-[#666666]">
                    <Check className="w-4 h-4 text-[#4ecdc4] mt-0.5 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-xl font-semibold transition-colors ${
                  tier.highlighted
                    ? "bg-[#ff6b6b] text-white hover:bg-[#ff5252]"
                    : "bg-[#262626] text-white hover:bg-[#333]"
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
