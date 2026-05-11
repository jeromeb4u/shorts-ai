"use client";
import { useState } from "react";
import { Clock, Flame, Music, TrendingUp } from "lucide-react";

const MOCK_IDEAS = [
  {
    hook: "I tried the 3-second rule for 30 days — results shocked me",
    format: "Experiment",
    duration: "30s",
    difficulty: "Easy",
    sound: "Trending Audio #247",
    viralScore: 94,
  },
  {
    hook: "POV: Your code works first try but you are too scared to tell anyone",
    format: "POV",
    duration: "15s",
    difficulty: "Easy",
    sound: "Cute Comedy Sound",
    viralScore: 91,
  },
  {
    hook: "5 habits that quietly doubled my productivity (without hustle culture)",
    format: "Listicle",
    duration: "60s",
    difficulty: "Medium",
    sound: "Lo-Fi Chill Beat",
    viralScore: 88,
  },
  {
    hook: "Reacting to my old content — the cringe is real",
    format: "Reaction",
    duration: "45s",
    difficulty: "Medium",
    sound: "Drama Cat Sound Effect",
    viralScore: 87,
  },
  {
    hook: "How I batch-create 30 days of content in one afternoon",
    format: "Tutorial",
    duration: "60s",
    difficulty: "Hard",
    sound: "Upbeat Tech Groove",
    viralScore: 85,
  },
  {
    hook: "The truth about morning routines (uncensored)",
    format: "POV",
    duration: "30s",
    difficulty: "Easy",
    sound: "Deep Ambient Pulse",
    viralScore: 82,
  },
];

const FORMAT_COLORS: Record<string, string> = {
  Experiment: "bg-[#45b7d1]/20 text-[#45b7d1]",
  POV: "bg-[#4ecdc4]/20 text-[#4ecdc4]",
  Listicile: "bg-[#ff6b6b]/20 text-[#ff6b6b]",
  Reaction: "bg-[#ff6b6b]/20 text-[#ff6b6b]",
  Tutorial: "bg-[#4ecdc4]/20 text-[#4ecdc4]",
};

export default function IdeaPreview() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [ideas, setIdeas] = useState<typeof MOCK_IDEAS>([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    if (!query.trim()) return;
    setSearched(true);
    setLoading(true);
    setIdeas([]);
    setTimeout(() => {
      setLoading(false);
      setIdeas(MOCK_IDEAS);
    }, 1800);
  };

  return (
    <section id="ideas" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">See it in action</h2>
        <p className="text-[#666666]">Try entering a niche below — this is exactly what you get</p>
      </div>

      {/* Input */}
      <div className="max-w-xl mx-auto mb-12">
        <div className="flex gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Try 'productivity tips for developers'..."
            className="flex-1 px-5 py-4 rounded-xl bg-[#1a1a1a] border border-[#262626] text-white placeholder-[#666666] focus:outline-none focus:border-[#ff6b6b] transition-colors"
          />
          <button
            onClick={handleSearch}
            className="px-6 py-4 rounded-xl bg-[#ff6b6b] text-white font-semibold hover:bg-[#ff5252] transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <SparklesIcon className="w-5 h-5" />
            Ideas
          </button>
        </div>
      </div>

      {/* Results */}
      {(loading || ideas.length > 0) && (
        <div className="max-w-5xl mx-auto">
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl bg-[#1a1a1a] border border-[#262626] animate-shimmer h-48"
                />
              ))}
            </div>
          )}

          {!loading && ideas.length > 0 && (
            <>
              <div className="flex items-center justify-between mb-6">
                <p className="text-[#666666] text-sm">
                  Showing <span className="text-white font-semibold">6</span> of 30 ideas for &ldquo;{query}&rdquo;
                </p>
                <div className="flex items-center gap-1 text-sm text-[#666666]">
                  <TrendingUp className="w-4 h-4 text-[#ff6b6b]" />
                  Sorted by viral potential
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {ideas.map((idea, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-xl bg-[#1a1a1a] border border-[#262626] hover:border-[#ff6b6b]/50 hover:scale-[1.02] transition-all cursor-pointer group"
                    style={{ animation: `fadeSlideUp 0.5s ease-out ${i * 0.1}s forwards`, opacity: 0 }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <span className={`px-2 py-1 rounded-md text-xs font-medium ${FORMAT_COLORS[idea.format] || "bg-[#666666]/20 text-[#666666]"}`}>
                        {idea.format}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-[#ff6b6b]">
                        <Flame className="w-3 h-3" />
                        {idea.viralScore}
                      </div>
                    </div>
                    <p className="text-white font-medium text-sm mb-4 leading-snug">{idea.hook}</p>
                    <div className="flex flex-wrap gap-2 text-xs text-[#666666]">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {idea.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Music className="w-3 h-3" />
                        {idea.sound}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className={`text-xs px-2 py-1 rounded-md ${idea.difficulty === "Easy" ? "bg-green-500/10 text-green-400" : idea.difficulty === "Medium" ? "bg-yellow-500/10 text-yellow-400" : "bg-red-500/10 text-red-400"}`}>
                        {idea.difficulty}
                      </span>
                      <span className="text-xs text-[#666666] group-hover:text-[#ff6b6b] transition-colors">Save idea →</span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-center mt-6 text-sm text-[#666666]">Unlock all 30 ideas — <a href="#pricing" className="text-[#ff6b6b] hover:underline">upgrade your plan</a></p>
            </>
          )}
        </div>
      )}

      {!searched && !loading && ideas.length === 0 && (
        <div className="text-center py-12">
          <p className="text-[#666666]">Enter a niche above to see your first ideas</p>
        </div>
      )}
    </section>
  );
}

function SparklesIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
  );
}
