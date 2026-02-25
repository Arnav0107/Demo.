import { motion } from 'motion/react';
import { EnergyCostChart } from './EnergyCostChart';
import { CarbonEmissionChart } from './CarbonEmissionChart';
import { CostBreakEvenChart } from './CostBreakEvenChart';
import { CarbonBreakEvenChart } from './CarbonBreakEvenChart';
import { BarChart3, TrendingUp } from 'lucide-react';

interface ResultsSectionProps {
  data: {
    evCost: number;
    petrolCost: number;
    evEmission: number;
    petrolEmission: number;
    yearsOfUsage: number;
    evInitialCost: number;
    petrolInitialCost: number;
    evAnnualCost: number;
    petrolAnnualCost: number;
    evManufacturingEmission: number;
    petrolManufacturingEmission: number;
    evAnnualEmission: number;
    petrolAnnualEmission: number;
  };
}

export function ResultsSection({ data }: ResultsSectionProps) {
  const totalCO2Saved = data.petrolEmission - data.evEmission;

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-50 to-blue-50 rounded-full border border-green-200 mb-4">
            <BarChart3 className="text-[#22c55e]" size={16} />
            <span className="text-sm font-medium text-gray-700">Analysis Results</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Your Comprehensive Comparison
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Data-driven insights to help you make an informed, sustainable choice
          </p>

          {/* Animated Counter */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8 inline-block"
          >
            <div className="px-8 py-6 bg-gradient-to-r from-[#22c55e] to-[#16a34a] rounded-2xl shadow-2xl border border-green-400/30">
              <div className="flex items-center gap-4">
                <TrendingUp className="text-white" size={32} />
                <div className="text-left">
                  <p className="text-sm text-white/80">Potential CO₂ Saved</p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-4xl font-bold text-white"
                  >
                    {totalCO2Saved.toLocaleString()} kg
                  </motion.p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <EnergyCostChart 
              data={{
                evCost: data.evCost,
                petrolCost: data.petrolCost
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <CarbonEmissionChart 
              data={{
                evEmission: data.evEmission,
                petrolEmission: data.petrolEmission
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <CostBreakEvenChart 
              yearsOfUsage={data.yearsOfUsage}
              evInitialCost={data.evInitialCost}
              petrolInitialCost={data.petrolInitialCost}
              evAnnualCost={data.evAnnualCost}
              petrolAnnualCost={data.petrolAnnualCost}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <CarbonBreakEvenChart 
              yearsOfUsage={data.yearsOfUsage}
              evManufacturingEmission={data.evManufacturingEmission}
              petrolManufacturingEmission={data.petrolManufacturingEmission}
              evAnnualEmission={data.evAnnualEmission}
              petrolAnnualEmission={data.petrolAnnualEmission}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
