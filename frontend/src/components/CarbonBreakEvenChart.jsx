import { Card } from './Card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceDot } from 'recharts';
import { Leaf } from 'lucide-react';

interface CarbonBreakEvenChartProps {
  yearsOfUsage: number;
  evManufacturingEmission: number;
  petrolManufacturingEmission: number;
  evAnnualEmission: number;
  petrolAnnualEmission: number;
}

export function CarbonBreakEvenChart({ 
  yearsOfUsage, 
  evManufacturingEmission,
  petrolManufacturingEmission,
  evAnnualEmission,
  petrolAnnualEmission 
}: CarbonBreakEvenChartProps) {
  const chartData = [];
  let paybackYear = null;
  let paybackEmission = null;

  for (let year = 0; year <= yearsOfUsage; year++) {
    const evTotal = evManufacturingEmission + (evAnnualEmission * year);
    const petrolTotal = petrolManufacturingEmission + (petrolAnnualEmission * year);
    
    chartData.push({
      year,
      ev: Math.round(evTotal),
      petrol: Math.round(petrolTotal)
    });

    // Find carbon payback point
    if (paybackYear === null && year > 0 && evTotal <= petrolTotal) {
      paybackYear = year;
      paybackEmission = Math.round(evTotal);
    }
  }

  return (
    <Card className="h-full">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Carbon Emission Break-Even</h3>
            <p className="text-sm text-gray-600 mt-1">Cumulative emissions comparison over time</p>
          </div>
          <div className="p-2 bg-green-50 rounded-lg">
            <Leaf className="text-[#22c55e]" size={20} />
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
                label={{ value: 'CO₂ (kg)', angle: -90, position: 'insideLeft', fill: '#6b7280' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
                formatter={(value: number) => `${value.toLocaleString()} kg`}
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
                stroke="#ef4444" 
                strokeWidth={3}
                dot={{ fill: '#ef4444', r: 4 }}
                activeDot={{ r: 6 }}
              />
              {paybackYear && (
                <ReferenceDot
                  x={paybackYear}
                  y={paybackEmission}
                  r={8}
                  fill="#22c55e"
                  stroke="white"
                  strokeWidth={2}
                  label={{ 
                    value: 'Carbon Payback Point', 
                    position: 'top',
                    fill: '#22c55e',
                    fontSize: 11,
                    fontWeight: 600
                  }}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>

        {paybackYear ? (
          <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Carbon Payback Point</p>
                <p className="text-2xl font-bold text-[#22c55e]">Year {paybackYear}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">At Emission</p>
                <p className="text-xl font-semibold text-gray-900">{paybackEmission.toLocaleString()} kg</p>
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-2">
              EV becomes greener than petrol/diesel after {paybackYear} {paybackYear === 1 ? 'year' : 'years'}
            </p>
          </div>
        ) : (
          <div className="p-4 bg-green-50 rounded-lg border border-green-100">
            <p className="text-sm text-[#22c55e] font-medium">
              ✓ EV is immediately cleaner! Lower emissions from day one.
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
