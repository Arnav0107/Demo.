import { Card } from './Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';

interface EnergyCostChartProps {
  data: {
    evCost: number;
    petrolCost: number;
  };
}

export function EnergyCostChart({ data }: EnergyCostChartProps) {
  const chartData = [
    {
      name: 'Electric Vehicle',
      cost: data.evCost,
      fill: '#22c55e'
    },
    {
      name: 'Petrol/Diesel',
      cost: data.petrolCost,
      fill: '#f97316'
    }
  ];

  const savings = data.petrolCost - data.evCost;
  const savingsPercent = ((savings / data.petrolCost) * 100).toFixed(1);

  return (
    <Card className="h-full">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Total Energy Cost Comparison</h3>
            <p className="text-sm text-gray-600 mt-1">Lifetime energy expenditure breakdown</p>
          </div>
          <div className="p-2 bg-green-50 rounded-lg">
            <TrendingUp className="text-[#22c55e]" size={20} />
          </div>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="name" 
                tick={{ fill: '#6b7280', fontSize: 12 }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <YAxis 
                tick={{ fill: '#6b7280', fontSize: 12 }}
                axisLine={{ stroke: '#e5e7eb' }}
                label={{ value: 'Cost (₹)', angle: -90, position: 'insideLeft', fill: '#6b7280' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
                formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Total Cost']}
              />
              <Bar dataKey="cost" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100">
          <div>
            <p className="text-sm text-gray-600">Potential Savings</p>
            <p className="text-2xl font-bold text-[#22c55e]">₹{savings.toLocaleString()}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Cost Reduction</p>
            <p className="text-2xl font-bold text-[#22c55e]">{savingsPercent}%</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
