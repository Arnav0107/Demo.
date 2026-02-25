import { Card } from './Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Leaf } from 'lucide-react';

interface CarbonEmissionChartProps {
  data: {
    evEmission: number;
    petrolEmission: number;
  };
}

export function CarbonEmissionChart({ data }: CarbonEmissionChartProps) {
  const chartData = [
    {
      name: 'Electric Vehicle',
      emission: data.evEmission,
      fill: '#22c55e'
    },
    {
      name: 'Petrol/Diesel',
      emission: data.petrolEmission,
      fill: '#ef4444'
    }
  ];

  const reduction = data.petrolEmission - data.evEmission;
  const reductionPercent = ((reduction / data.petrolEmission) * 100).toFixed(1);

  return (
    <Card className="h-full">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Total Carbon Emission</h3>
            <p className="text-sm text-gray-600 mt-1">Includes production + operational emissions</p>
          </div>
          <div className="p-2 bg-green-50 rounded-lg">
            <Leaf className="text-[#22c55e]" size={20} />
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
                label={{ value: 'CO₂ (kg)', angle: -90, position: 'insideLeft', fill: '#6b7280' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
                formatter={(value: number) => [`${value.toLocaleString()} kg`, 'CO₂ Emission']}
              />
              <Bar dataKey="emission" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100">
          <div>
            <p className="text-sm text-gray-600">CO₂ Reduction</p>
            <p className="text-2xl font-bold text-[#22c55e]">{reduction.toLocaleString()} kg</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Emission Cut</p>
            <p className="text-2xl font-bold text-[#22c55e]">{reductionPercent}%</p>
          </div>
        </div>

        <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg border border-blue-100">
          <Leaf className="text-[#3b82f6] flex-shrink-0 mt-0.5" size={14} />
          <p className="text-xs text-gray-700">
            Equivalent to planting approximately {Math.round(reduction / 21)} trees
          </p>
        </div>
      </div>
    </Card>
  );
}
