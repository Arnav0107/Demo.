import { motion } from 'motion/react';
import { Zap, Leaf, TrendingDown } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative overflow-hidden py-16 md:py-24">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a]" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-[#22c55e]/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-[#3b82f6]/20 rounded-full blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20"
          >
            <Leaf className="text-[#22c55e]" size={16} />
            <span className="text-sm text-white/90">Sustainability Analytics Platform</span>
          </motion.div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            EV vs Petrol: Smart Comparison
            <br />
            <span className="bg-gradient-to-r from-[#22c55e] via-[#3b82f6] to-[#22c55e] bg-clip-text text-transparent">
              for a Sustainable Future
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-white/80 max-w-3xl mx-auto">
            Compare cost, carbon emissions, and break-even insights instantly.
            Make informed decisions for a greener tomorrow.
          </p>

          {/* Feature Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 pt-4"
          >
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10">
              <Zap className="text-[#22c55e]" size={16} />
              <span className="text-sm text-white/90">Real-time Analytics</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10">
              <TrendingDown className="text-[#3b82f6]" size={16} />
              <span className="text-sm text-white/90">Cost Optimization</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10">
              <Leaf className="text-[#22c55e]" size={16} />
              <span className="text-sm text-white/90">Carbon Tracking</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Decorative EV Illustration (Simple Line Art) */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-16 relative"
        >
          <svg
            className="w-full max-w-2xl mx-auto opacity-20"
            viewBox="0 0 800 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Simple Car Outline */}
            <path
              d="M150 120 L250 120 L280 80 L350 80 L380 120 L650 120"
              stroke="url(#gradient)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="250" cy="140" r="20" stroke="url(#gradient)" strokeWidth="3" fill="none" />
            <circle cx="580" cy="140" r="20" stroke="url(#gradient)" strokeWidth="3" fill="none" />
            <path
              d="M280 120 L280 90 L350 90 L350 120"
              stroke="url(#gradient)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            
            {/* Charging Symbol */}
            <motion.path
              d="M700 100 L720 120 L710 120 L730 150"
              stroke="#22c55e"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            />
            
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22c55e" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
