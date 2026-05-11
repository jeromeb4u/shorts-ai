"use client";

const TESTIMONIALS = [
  {
    name: "Maya Chen",
    handle: "@mayacreates",
    avatar: "MC",
    tier: "Growth",
    quote: "I went from posting twice a week to five times a week. The idea quality is insane — my last 3 videos all hit 500K+ views.",
    growth: "+340% followers in 60 days",
  },
  {
    name: "Jordan Rivers",
    handle: "@jordanrivers",
    avatar: "JR",
    tier: "Pro",
    quote: "The hook angle library alone is worth the subscription. I stopped guessing what works and started knowing. Game changer for my channel.",
    growth: "+180K subscribers in 90 days",
  },
  {
    name: "Priya Kapoor",
    handle: "@priyakapoor",
    avatar: "PK",
    tier: "Starter",
    quote: "I was skeptical at first but the free tier delivers real value. First video I made from an idea here hit 50K — my best performing content ever.",
    growth: "+12K followers in 30 days",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Creators are losing their minds</h2>
          <p className="text-[#666666]">Real results from real creators</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="p-6 rounded-xl bg-[#1a1a1a] border border-[#262626] hover:border-[#ff6b6b]/30 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#ff6b6b]/20 flex items-center justify-center text-sm font-bold text-[#ff6b6b]">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-[#666666]">{t.handle}</div>
                </div>
                <span className={`ml-auto text-xs px-2 py-1 rounded-md ${t.tier === "Pro" ? "bg-[#ff6b6b]/20 text-[#ff6b6b]" : t.tier === "Growth" ? "bg-[#4ecdc4]/20 text-[#4ecdc4]" : "bg-[#666666]/20 text-[#666666]"}`}>
                  {t.tier}
                </span>
              </div>
              <p className="text-sm text-[#666666] mb-4 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <div className="text-xs text-[#ff6b6b] font-medium">{t.growth}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
