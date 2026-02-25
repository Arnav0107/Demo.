  import { motion } from 'motion/react';
  import { Loader2 } from 'lucide-react';
  
  export function LoadingSpinner() {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-8 shadow-2xl"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            >
              <Loader2 className="text-[#22c55e]" size={48} />
            </motion.div>
            <div className="text-center">
              <p className="font-semibold text-gray-900">Analyzing your data...</p>
              <p className="text-sm text-gray-600">This will only take a moment</p>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }
