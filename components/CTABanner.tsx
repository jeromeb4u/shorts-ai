"use client";
import { ArrowRight } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0f0f0f]">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Ready to never run out of ideas?
        </h2>
        <p className="text-[#666666] mb-8">
          Join 18,000+ creators who have already transformed their content workflow.
        </p>
        <button className="px-8 py-4 rounded-xl bg-[#ff6b6b] text-white font-semibold hover:bg-[#ff5252] transition-colors inline-flex items-center gap-2 animate-pulse-glow">
          Start Generating Ideas Free
          <ArrowRight className="w-5 h-5" />
        </button>
        <p className="mt-4 text-sm text-[#666666]">No credit card required for Starter tier</p>
      </div>
    </section>
  );
}
