"use client";
import { useState, useEffect } from "react";
import { Zap, Menu, X } from "lucide-react";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0f0f0f]/95 backdrop-blur-md border-b border-[#262626]" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#ff6b6b] flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">ShortsAI</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#ideas" className="text-[#666666] hover:text-white transition-colors">Ideas</a>
            <a href="#features" className="text-[#666666] hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="text-[#666666] hover:text-white transition-colors">Pricing</a>
            <a href="#" className="text-[#666666] hover:text-white transition-colors">Login</a>
            <button className="px-4 py-2 rounded-lg bg-[#ff6b6b] text-white font-semibold hover:bg-[#ff5252] transition-colors animate-pulse-glow">
              Try Free
            </button>
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#262626] py-4 flex flex-col gap-4">
            <a href="#ideas" className="text-[#666666] hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>Ideas</a>
            <a href="#features" className="text-[#666666] hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>Features</a>
            <a href="#pricing" className="text-[#666666] hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>Pricing</a>
            <a href="#" className="text-[#666666] hover:text-white transition-colors">Login</a>
            <button className="px-4 py-2 rounded-lg bg-[#ff6b6b] text-white font-semibold hover:bg-[#ff5252] transition-colors w-fit">
              Try Free
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
