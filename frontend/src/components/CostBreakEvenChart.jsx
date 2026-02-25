import { Card } from './Card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceDot } from 'recharts';
import { TrendingDown } from 'lucide-react';

interface CostBreakEvenChartProps {
  yearsOfUsage: number;
  evInitialCost: number;
  petrolInitialCost: number;
  evAnnualCost: number;
  petrolAnnualCost: number;
}

export function CostBreakEvenChart({ 
  yearsOfUsage, 
  evInitialCost, 
  petrolInitialCost,
  evAnnualCost,
  petrolAnnualCost 
}: CostBreakEvenChartProps) {
  const chartData = [];
  let breakEvenYear = null;
  let breakEvenCost = null;

  for (let year = 0; year <= yearsOfUsage; year++) {
    const evTotal = evInitialCost + (evAnnualCost * year);
    const petrolTotal = petrolInitialCost + (petrolAnnualCost * year);
    
    chartData.push({
      year,
      ev: Math.round(evTotal),
      petrol: Math.round(petrolTotal)
    });

    // Find break-even point
    if (breakEvenYear === null && year > 0 && evTotal <= petrolTotal) {
      breakEvenYear = year;
      breakEvenCost = Math.round(evTotal);
    }
  }

  return (
    <Card className="h-full">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Cost Break-Even Over Time</h3>
            <p className="text-sm text-gray-600 mt-1">Total ownership cost comparison by year</p>
          </div>
          <div className="p-2 bg-blue-50 rounded-lg">
            <TrendingDown className="text-[#3b82f6]" size={20} />
          </div>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="year" 
                tick={{ fill: '#6b7280', fontSize: 12 }}
                axisLine={{ stroke: '#e5e7eb' }}
                label={{ value: 'Years', position: 'insideBottom', offset: -5, fill: '#6b7280' }}
              />
              <YAxis 
                tick={{ fill: '#6b7280', fontSize: 12 }}
                axisLine={{ stroke: '#e5e7eb' }}
                label={{ value: 'Total Cost (₹)', angle: -90, position: 'insideLeft', fill: '#6b7280' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
                formatter={(value: number) => `₹${value.toLocaleString()}`}
              />
              <Legend 
                wrapperStyle={{ paddingTop: '10px' }}
                formatter={(value) => value === 'ev' ? 'Electric Vehicle' : 'Petrol/Diesel'}
              />
              <Line 
                type="monotone" 
                dataKey="ev" 
                stroke="#22c55e" 
                strokeWidth={3}
                dot={{ fill: '#22c55e', r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line 
                type="monotone" 
                dataKey="petrol" 
                stroke="#f97316" 
                strokeWidth={3}
                dot={{ fill: '#f97316', r: 4 }}
                activeDot={{ r: 6 }}
              />
              {breakEvenYear && (
                <ReferenceDot
                  x={breakEvenYear}
                  y={breakEvenCost}
                  r={8}
                  fill="#3b82f6"
                  stroke="white"
                  strokeWidth={2}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>

        {breakEvenYear ? (
          <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Break-Even Point</p>
                <p className="text-2xl font-bold text-[#3b82f6]">Year {breakEvenYear}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">At Cost</p>
                <p className="text-xl font-semibold text-gray-900">₹{breakEvenCost.toLocaleString()}</p>
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-2">
              EV becomes more cost-effective after {breakEvenYear} {breakEvenYear === 1 ? 'year' : 'years'} of ownership
            </p>
          </div>
        ) : (
          <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
            <p className="text-sm text-gray-700">
              No break-even point found within the specified usage period. Consider longer ownership for better ROI.
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
