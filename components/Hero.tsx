"use client";
import { useState } from "react";
import { Sparkles, ArrowRight } from "lucide-react";

export default function Hero() {
  const [niche, setNiche] = useState("");

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1a1a] border border-[#262626] mb-8 animate-fade-slide-up">
        <Sparkles className="w-4 h-4 text-[#ff6b6b]" />
        <span className="text-sm text-[#666666]">AI-powered content ideas for creators</span>
      </div>

      <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-slide-up" style={{ animationDelay: "0.1s" }}>
        30 viral ideas.
        <br />
        <span className="text-[#ff6b6b]">Every time.</span>
      </h1>

      <p className="text-lg sm:text-xl text-[#666666] max-w-2xl mx-auto mb-10 animate-fade-slide-up" style={{ animationDelay: "0.2s" }}>
        Stop staring at a blank page. Enter your niche and get scroll-stopping short-form video ideas — with hooks, sounds, formats, all ranked by viral potential.
      </p>

      <div className="max-w-md mx-auto animate-fade-slide-up" style={{ animationDelay: "0.3s" }}>
        <div className="flex gap-3">
          <input
            type="text"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            placeholder="Enter your niche or keyword..."
            className="flex-1 px-5 py-4 rounded-xl bg-[#1a1a1a] border border-[#262626] text-white placeholder-[#666666] focus:outline-none focus:border-[#ff6b6b] transition-colors"
          />
          <button className="px-6 py-4 rounded-xl bg-[#ff6b6b] text-white font-semibold hover:bg-[#ff5252] transition-colors flex items-center gap-2 whitespace-nowrap">
            Generate
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        <p className="mt-3 text-sm text-[#666666]">Free to start — no credit card required</p>
      </div>
    </section>
  );
}
