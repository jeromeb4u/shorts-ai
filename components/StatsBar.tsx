"use client";

const STATS = [
  { value: "2.4M+", label: "Ideas generated" },
  { value: "18K+", label: "Creators onboarded" },
  { value: "4.8/5", label: "Average rating" },
  { value: "3.2x", label: "Avg. engagement lift" },
];

export default function StatsBar() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 border-y border-[#262626]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-[#ff6b6b] mb-1">{stat.value}</div>
              <div className="text-sm text-[#666666]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
