import { useState } from 'react';
import { Card } from './Card';
import { Input } from './Input';
import { Select } from './Select';
import { Button } from './Button';
import { MapPin, Car, Calendar, DollarSign, ArrowRight, Sparkles } from 'lucide-react';

interface ComparisonInputCardProps {
  onCompare: (data: ComparisonData) => void;
  onRecommend: (data: BudgetData) => void;
}

export interface ComparisonData {
  city: string;
  kmPerYear: number;
  yearsOfUsage: number;
}

export interface BudgetData {
  minBudget: number;
  maxBudget: number;
}

const cities = [
  { value: 'Delhi', label: 'Delhi' },
  { value: 'Mumbai', label: 'Mumbai' },
  { value: 'Bangalore', label: 'Bangalore' },
  { value: 'Chennai', label: 'Chennai' },
  { value: 'Kolkata', label: 'Kolkata' },
  { value: 'Hyderabad', label: 'Hyderabad' },
  { value: 'Pune', label: 'Pune' },
  { value: 'Ahmedabad', label: 'Ahmedabad' },
];

export function ComparisonInputCard({ onCompare, onRecommend }: ComparisonInputCardProps) {
  const [city, setCity] = useState('');
  const [kmPerYear, setKmPerYear] = useState('');
  const [yearsOfUsage, setYearsOfUsage] = useState('');
  const [minBudget, setMinBudget] = useState('');
  const [maxBudget, setMaxBudget] = useState('');

  const handleCompare = () => {
    if (city && kmPerYear && yearsOfUsage) {
      onCompare({
        city,
        kmPerYear: parseFloat(kmPerYear),
        yearsOfUsage: parseFloat(yearsOfUsage),
      });
    }
  };

  const handleRecommend = () => {
    if (minBudget && maxBudget) {
      onRecommend({
        minBudget: parseFloat(minBudget),
        maxBudget: parseFloat(maxBudget),
      });
    }
  };

  const isCompareValid = city && kmPerYear && yearsOfUsage;
  const isRecommendValid = minBudget && maxBudget;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
      <Card className="backdrop-blur-sm bg-white/95" hover={false}>
        <div className="space-y-8">
          {/* Comparison Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-[#22c55e] to-[#16a34a] rounded-lg">
                <Car className="text-white" size={20} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Vehicle Comparison</h3>
                <p className="text-sm text-gray-600">Enter your usage details to compare EV vs Petrol/Diesel</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Select
                label="Select City"
                value={city}
                onChange={setCity}
                options={cities}
                icon={<MapPin size={20} />}
              />
              <Input
                label="Average KM Driven Per Year"
                type="number"
                value={kmPerYear}
                onChange={setKmPerYear}
                icon={<Car size={20} />}
              />
              <Input
                label="Expected Years of Usage"
                type="number"
                value={yearsOfUsage}
                onChange={setYearsOfUsage}
                icon={<Calendar size={20} />}
              />
            </div>

            <Button 
              onClick={handleCompare} 
              variant="primary"
              icon={<ArrowRight size={20} />}
              className="w-full md:w-auto"
              disabled={!isCompareValid}
            >
              Compare Now
            </Button>
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">or</span>
            </div>
          </div>

          {/* Budget Recommendation Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-[#3b82f6] to-[#2563eb] rounded-lg">
                <Sparkles className="text-white" size={20} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Smart Recommendation</h3>
                <p className="text-sm text-gray-600">Find the lowest carbon emission vehicle within your budget range</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Minimum Budget (₹)"
                type="number"
                value={minBudget}
                onChange={setMinBudget}
                icon={<DollarSign size={20} />}
              />
              <Input
                label="Maximum Budget (₹)"
                type="number"
                value={maxBudget}
                onChange={setMaxBudget}
                icon={<DollarSign size={20} />}
              />
            </div>

            <div className="flex items-start gap-2 p-4 bg-blue-50 rounded-lg border border-blue-100">
              <Sparkles className="text-[#3b82f6] flex-shrink-0 mt-0.5" size={16} />
              <p className="text-sm text-gray-700">
                Our AI-powered recommendation engine will suggest the most eco-friendly vehicle option based on your budget constraints and usage patterns.
              </p>
            </div>

            <Button 
              onClick={handleRecommend} 
              variant="secondary"
              icon={<Sparkles size={20} />}
              className="w-full md:w-auto"
              disabled={!isRecommendValid}
            >
              Recommend Vehicle
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}