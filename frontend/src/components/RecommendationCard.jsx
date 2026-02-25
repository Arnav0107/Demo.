import { motion } from 'motion/react';
import { Card } from './Card';
import { Badge, Zap, TrendingDown, Leaf, IndianRupee } from 'lucide-react';

interface RecommendationCardProps {
  vehicle: {
    name: string;
    price: number;
    emission: number;
    runningCost: number;
    imageUrl: string;
    reason: string;
  };
}

export function RecommendationCard({ vehicle }: RecommendationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto mt-12"
    >
      <Card className="overflow-hidden" hover={false}>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Vehicle Image */}
          <div className="relative">
            <div className="absolute top-4 right-4 z-10">
              <motion.div
                initial={{ rotate: -10, scale: 0.9 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ delay: 0.3, type: 'spring' }}
                className="px-4 py-2 bg-gradient-to-r from-[#22c55e] to-[#16a34a] rounded-full shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <Leaf className="text-white" size={16} />
                  <span className="text-white text-sm font-semibold">Lowest Emission in Budget</span>
                </div>
              </motion.div>
            </div>
            
            <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden relative">
              <img
                src={vehicle.imageUrl}
                alt={vehicle.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>

          {/* Vehicle Details */}
          <div className="flex flex-col justify-between py-4">
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="text-[#22c55e]" size={20} />
                  <span className="text-sm text-gray-600">Recommended Vehicle</span>
                </div>
                <h2 className="text-3xl font-bold text-gray-900">{vehicle.name}</h2>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <div className="flex items-center gap-2 mb-1">
                    <IndianRupee className="text-[#3b82f6]" size={16} />
                    <p className="text-xs text-gray-600">Price</p>
                  </div>
                  <p className="text-xl font-bold text-gray-900">₹{vehicle.price.toLocaleString()}</p>
                </div>

                <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                  <div className="flex items-center gap-2 mb-1">
                    <Leaf className="text-[#22c55e]" size={16} />
                    <p className="text-xs text-gray-600">CO₂ Emission</p>
                  </div>
                  <p className="text-xl font-bold text-gray-900">{vehicle.emission.toLocaleString()} kg</p>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg border border-purple-100 col-span-2">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingDown className="text-purple-600" size={16} />
                    <p className="text-xs text-gray-600">Estimated Annual Running Cost</p>
                  </div>
                  <p className="text-xl font-bold text-gray-900">₹{vehicle.runningCost.toLocaleString()}/year</p>
                </div>
              </div>

              {/* Recommendation Reason */}
              <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-100">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <Badge className="text-[#22c55e]" size={16} />
                  Why this is recommended
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {vehicle.reason}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 mt-6">
              <button className="px-4 py-3 bg-white border-2 border-[#22c55e] text-[#22c55e] rounded-xl hover:bg-green-50 transition-colors">
                Learn More
              </button>
              <button className="px-4 py-3 bg-gradient-to-r from-[#22c55e] to-[#16a34a] text-white rounded-xl hover:shadow-lg hover:shadow-green-500/30 transition-all">
                Get Quote
              </button>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
