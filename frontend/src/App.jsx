import { useState, useRef } from 'react';
import { ThemeProvider } from 'next-themes';
import { Hero } from './components/Hero';
import { ComparisonInputCard, ComparisonData, BudgetData } from './components/ComparisonInputCard';
import { ResultsSection } from './components/ResultsSection';
import { RecommendationCard } from './components/RecommendationCard';
import { DarkModeToggle } from './components/DarkModeToggle';
import { Footer } from './components/Footer';
import { LoadingSpinner } from './components/LoadingSpinner';
import { Toaster } from './components/ui/sonner';
import { apiService } from './services/api';
import { toast } from 'sonner';

export default function App() {
  const [comparisonResults, setComparisonResults] = useState<any>(null);
  const [recommendedVehicle, setRecommendedVehicle] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [lastComparisonInput, setLastComparisonInput] = useState<{
    city: string;
    avgKmPerDay: number;
    years: number;
  } | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleCompare = async (data: ComparisonData) => {
    setIsLoading(true);
    
    try {
      // Convert kmPerYear to avgKmPerDay for backend
      const avgKmPerDay = data.kmPerYear / 365;
      
      // Store the input for later use in recommendations
      setLastComparisonInput({
        city: data.city,
        avgKmPerDay,
        years: data.yearsOfUsage,
      });
      
      const response = await apiService.calculateComparison({
        city: data.city,
        avgKmPerDay,
        years: data.yearsOfUsage,
      });
      
      // Transform backend response to match frontend expectations
      const transformedData = transformBackendData(response, data.yearsOfUsage);
      setComparisonResults(transformedData);
      
      toast.success('Comparison calculated successfully!');
      
      // Scroll to results
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (error: any) {
      console.error('Error calculating comparison:', error);
      toast.error(error.response?.data?.message || 'Failed to calculate comparison. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRecommend = async (data: BudgetData) => {
    // We need city, kmPerYear and years for recommendation - show error if comparison not done first
    if (!lastComparisonInput) {
      toast.error('Please complete the comparison first to get recommendations');
      return;
    }
    
    setIsLoading(true);
    
    try {
      const response = await apiService.getRecommendation({
        dailyKm: lastComparisonInput.avgKmPerDay,
        years: lastComparisonInput.years,
        city: lastComparisonInput.city,
        minPrice: data.minBudget,
        maxPrice: data.maxBudget,
      });
      
      // Transform backend response to match frontend expectations
      const transformedVehicle = {
        name: response.recommended.name,
        price: response.recommended.price,
        emission: Math.round(response.recommended.totalCarbon),
        runningCost: Math.round((response.recommended.totalCarbon * 0.5)), // Estimate based on carbon
        imageUrl: 'https://images.unsplash.com/photo-1762788145271-7542ad382330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMHZlaGljbGUlMjBjYXIlMjBtb2Rlcm58ZW58MXx8fHwxNzcxOTM0NDA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
        reason: `The ${response.recommended.name} offers the best balance of affordability and sustainability in your budget range. With a total carbon footprint of ${Math.round(response.recommended.totalCarbon).toLocaleString()} kg CO₂ over ${lastComparisonInput.years} years, it's the most environmentally friendly option available in your price range of ₹${data.minBudget.toLocaleString()} - ₹${data.maxBudget.toLocaleString()}.`
      };
      
      setRecommendedVehicle(transformedVehicle);
      
      toast.success('Recommendation generated successfully!');
      
      // Scroll to recommendation
      setTimeout(() => {
        const element = document.getElementById('recommendation');
        element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    } catch (error: any) {
      console.error('Error getting recommendation:', error);
      toast.error(error.response?.data?.error || 'Failed to get recommendation. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <div className="min-h-screen font-['Inter'] bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a]">
        {isLoading && <LoadingSpinner />}
        
        <Toaster position="top-right" richColors />
        
        <DarkModeToggle />
        
        {/* Hero Section */}
        <Hero />
        
        {/* Comparison Input Card */}
        <ComparisonInputCard 
          onCompare={handleCompare}
          onRecommend={handleRecommend}
        />
        
        {/* Results Section */}
        {comparisonResults && (
          <div ref={resultsRef}>
            <ResultsSection data={comparisonResults} />
          </div>
        )}
        
        {/* Recommendation Card */}
        {recommendedVehicle && (
          <div id="recommendation" className="py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <RecommendationCard vehicle={recommendedVehicle} />
            </div>
          </div>
        )}
        
        {/* Footer */}
        <Footer />
      </div>
    </ThemeProvider>
  );
}

// Helper function to transform backend data to frontend expectations
function transformBackendData(response: any, yearsOfUsage: number) {
  const { petrolCost, evCost, petrolCO2, evCO2, yearWiseData } = response;
  
  // Initial costs (hardcoded in backend)
  const evInitialCost = 1100000; // ₹11 lakh
  const petrolInitialCost = 700000; // ₹7 lakh
  
  // Manufacturing emissions (hardcoded in backend)
  const evManufacturingEmission = 10000; // kg CO₂
  const petrolManufacturingEmission = 6000; // kg CO₂
  
  // Calculate annual costs and emissions from yearWiseData
  // If we have at least 2 years, calculate from difference
  let evAnnualCost = 0;
  let petrolAnnualCost = 0;
  let evAnnualEmission = 0;
  let petrolAnnualEmission = 0;
  
  if (yearWiseData && yearWiseData.length > 0) {
    // Get first year data
    const firstYear = yearWiseData[0];
    
    // Annual cost is the difference from initial
    evAnnualCost = firstYear.evCost - evInitialCost;
    petrolAnnualCost = firstYear.petrolCost - petrolInitialCost;
    
    // Annual emission is the difference from manufacturing
    evAnnualEmission = firstYear.evCO2 - evManufacturingEmission;
    petrolAnnualEmission = firstYear.petrolCO2 - petrolManufacturingEmission;
  }
  
  return {
    evCost: Math.round(evCost),
    petrolCost: Math.round(petrolCost),
    evEmission: Math.round(evCO2),
    petrolEmission: Math.round(petrolCO2),
    yearsOfUsage,
    evInitialCost,
    petrolInitialCost,
    evAnnualCost: Math.round(evAnnualCost),
    petrolAnnualCost: Math.round(petrolAnnualCost),
    evManufacturingEmission,
    petrolManufacturingEmission,
    evAnnualEmission: Math.round(evAnnualEmission),
    petrolAnnualEmission: Math.round(petrolAnnualEmission),
  };
}