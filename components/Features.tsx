"use client";
import { Lightbulb, Music, Layout, TrendingUp, Bookmark, Calendar } from "lucide-react";

const FEATURES = [
  {
    icon: Lightbulb,
    title: "30 Ideas Per Search",
    description: "Get a full month's worth of content in seconds. Every idea is crafted to stop the scroll.",
  },
  {
    icon: Music,
    title: "Trending Sound Pairings",
    description: "Each idea comes with sound suggestions already optimized for the algorithm.",
  },
  {
    icon: Layout,
    title: "Hook Angle Library",
    description: "100+ proven hook frameworks — curiosity, shock, pattern interrupts, and more.",
  },
  {
    icon: TrendingUp,
    title: "Format Type Suggestions",
    description: "Tutorial, reaction, POV, listicle — know the best format for each idea before you film.",
  },
  {
    icon: Bookmark,
    title: "Saved Ideas Dashboard",
    description: "Build your content calendar as you go. Never lose an idea again.",
  },
  {
    icon: Calendar,
    title: "Niche Trend Integration",
    description: "Real-time trend data baked into every idea so you ride the wave, not miss it.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Everything you need to go viral</h2>
          <p className="text-[#666666]">Powerful features built for serious creators</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => (
            <div
              key={i}
              className="p-6 rounded-xl bg-[#1a1a1a] border border-[#262626] hover:border-[#4ecdc4]/50 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#ff6b6b]/10 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-[#ff6b6b]" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-[#666666] leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
