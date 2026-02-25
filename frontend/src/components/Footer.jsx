import { Leaf, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2">
            <div className="p-2 bg-gradient-to-br from-[#22c55e] to-[#16a34a] rounded-lg">
              <Leaf className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold text-white">EV Compass</span>
          </div>

          {/* Tagline */}
          <div className="flex items-center justify-center gap-2 text-white/80">
            <Leaf className="text-[#22c55e]" size={16} />
            <p className="text-lg font-medium">Drive Green. Think Smart.</p>
            <Leaf className="text-[#22c55e]" size={16} />
          </div>

          {/* Description */}
          <p className="text-sm text-white/60 max-w-2xl mx-auto">
            Empowering sustainable transportation choices through data-driven insights.
            Together, we can build a cleaner, greener future for generations to come.
          </p>

          {/* Divider */}
          <div className="pt-6">
            <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </div>

          {/* Copyright */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-2 text-sm text-white/50">
            <p>© 2026 EV Compass. Made with</p>
            <Heart className="text-[#22c55e] fill-[#22c55e]" size={14} />
            <p>for a sustainable future</p>
          </div>

          {/* Stats */}
          <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="p-4 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
              <p className="text-2xl font-bold text-[#22c55e]">10k+</p>
              <p className="text-sm text-white/60">Comparisons Made</p>
            </div>
            <div className="p-4 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
              <p className="text-2xl font-bold text-[#3b82f6]">50M kg</p>
              <p className="text-sm text-white/60">CO₂ Saved</p>
            </div>
            <div className="p-4 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
              <p className="text-2xl font-bold text-[#22c55e]">95%</p>
              <p className="text-sm text-white/60">User Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
