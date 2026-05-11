"use client";
import { Search, Wand2, Video } from "lucide-react";

const STEPS = [
  {
    icon: Search,
    number: "01",
    title: "Enter Your Niche",
    description: "Type in any topic, keyword, or niche — from 'fitness for beginners' to 'React tips for seniors'.",
  },
  {
    icon: Wand2,
    number: "02",
    title: "AI Generates Ideas",
    description: "Our AI analyzes trends, hooks, and formats to deliver 30 ideas ranked by viral potential.",
  },
  {
    icon: Video,
    number: "03",
    title: "Film & Post",
    description: "Pick your favorites, batch your shoots, and publish content that actually performs.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">How it works</h2>
          <p className="text-[#666666]">From blank page to content calendar in 3 steps</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STEPS.map((step, i) => (
            <div key={i} className="relative text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#ff6b6b]/10 border border-[#ff6b6b]/30 mb-4">
                <step.icon className="w-7 h-7 text-[#ff6b6b]" />
              </div>
              <div className="absolute top-8 left-1/2 w-full h-px bg-[#262626] hidden md:block" style={{ zIndex: 0 }} />
              <span className="text-xs font-mono text-[#ff6b6b] mb-2 block">{step.number}</span>
              <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-[#666666]">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
