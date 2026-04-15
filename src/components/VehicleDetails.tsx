import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Gauge, ChevronDown, Calendar, Zap, Fuel } from 'lucide-react';
import { AppState } from '../types';

interface VehicleDetailsProps {
  data: AppState['vehicle'];
  onUpdate: (data: Partial<AppState['vehicle']>) => void;
  onNext: () => void;
}

export default function VehicleDetails({ data, onUpdate, onNext }: VehicleDetailsProps) {
  const brands = [
    { name: 'Tesla', icon: 'Car' },
    { name: 'BMW', icon: 'Car' },
    { name: 'Audi', icon: 'Car' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto py-12 px-6"
    >
      {/* Progress Indicator */}
      <div className="mb-12">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Step 1: Vehicle Details</span>
          <span className="text-xs font-medium text-outline">1 of 4</span>
        </div>
        <div className="relative h-1 w-full bg-surface-container-high rounded-full overflow-hidden">
          <div className="absolute top-0 left-0 h-full w-1/4 bg-primary shadow-[0_0_8px_rgba(0,23,52,0.4)] transition-all duration-500"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column */}
        <div className="lg:col-span-5">
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-primary leading-tight mb-6">
            Tell us about your <span className="text-secondary">primary vehicle</span>.
          </h1>
          <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
            Precision is the foundation of premium coverage. We use these details to calculate a quote as unique as your driving journey.
          </p>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center flex-shrink-0">
                <CheckCircle className="text-on-secondary-fixed w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-primary">Accurate Valuations</h3>
                <p className="text-sm text-on-surface-variant">Real-time market data integration for precise policy pricing.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center flex-shrink-0">
                <Zap className="text-on-secondary-fixed w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-primary">60-Second Process</h3>
                <p className="text-sm text-on-surface-variant">Optimized flow designed to respect your time.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-7 bg-white p-8 lg:p-12 rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.06)] border border-white/20">
          <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); onNext(); }}>
            {/* Brand Selection */}
            <div className="space-y-4">
              <label className="text-sm font-bold text-primary uppercase tracking-wider block">Car Brand</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {brands.map((brand) => (
                  <button
                    key={brand.name}
                    type="button"
                    onClick={() => onUpdate({ brand: brand.name })}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl transition-all border group ${
                      data.brand === brand.name 
                        ? 'border-secondary bg-secondary-fixed' 
                        : 'bg-surface hover:bg-secondary-fixed border-transparent'
                    }`}
                  >
                    <div className="w-8 h-8 mb-2 text-primary group-hover:scale-110 transition-transform flex items-center justify-center">
                      <Zap className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold text-primary">{brand.name}</span>
                  </button>
                ))}
                <button className="col-span-full py-3 px-4 rounded-xl bg-surface-container text-sm font-medium text-center text-on-surface-variant hover:text-primary transition-colors" type="button">
                  Browse all 40+ brands
                </button>
              </div>
            </div>

            {/* Model and Year */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-primary uppercase tracking-wider block">Model</label>
                <div className="relative">
                  <select 
                    value={data.model}
                    onChange={(e) => onUpdate({ model: e.target.value })}
                    className="w-full bg-surface-container-high border-none rounded-lg p-4 text-on-surface focus:ring-2 focus:ring-primary/20 appearance-none transition-all"
                  >
                    <option value="">Select Model</option>
                    <option value="Model S">Model S</option>
                    <option value="Model 3">Model 3</option>
                    <option value="Model X">Model X</option>
                    <option value="Model Y">Model Y</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline w-5 h-5" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-primary uppercase tracking-wider block">Production Year</label>
                <div className="relative">
                  <select 
                    value={data.year}
                    onChange={(e) => onUpdate({ year: e.target.value })}
                    className="w-full bg-surface-container-high border-none rounded-lg p-4 text-on-surface focus:ring-2 focus:ring-primary/20 appearance-none transition-all"
                  >
                    <option value="">Select Year</option>
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                    <option value="2022">2022</option>
                    <option value="2021">2021</option>
                  </select>
                  <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Fuel Type */}
            <div className="space-y-4">
              <label className="text-sm font-bold text-primary uppercase tracking-wider block">Fuel Type</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className={`relative flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${data.fuelType === 'Electric' ? 'border-secondary-container bg-secondary-fixed' : 'bg-surface border-transparent'}`}>
                  <input 
                    type="radio" 
                    name="fuel" 
                    className="sr-only" 
                    checked={data.fuelType === 'Electric'}
                    onChange={() => onUpdate({ fuelType: 'Electric' })}
                  />
                  <Zap className="mr-3 text-primary w-6 h-6" />
                  <div className="flex flex-col">
                    <span className="font-bold text-primary">Electric / Hybrid</span>
                    <span className="text-xs text-on-surface-variant">Recommended for green rebates</span>
                  </div>
                  {data.fuelType === 'Electric' && <CheckCircle className="ml-auto text-secondary w-5 h-5" />}
                </label>
                <label className={`relative flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${data.fuelType === 'Gasoline' ? 'border-secondary-container bg-secondary-fixed' : 'bg-surface border-transparent'}`}>
                  <input 
                    type="radio" 
                    name="fuel" 
                    className="sr-only" 
                    checked={data.fuelType === 'Gasoline'}
                    onChange={() => onUpdate({ fuelType: 'Gasoline' })}
                  />
                  <Fuel className="mr-3 text-primary w-6 h-6" />
                  <div className="flex flex-col">
                    <span className="font-bold text-primary">Gasoline / Diesel</span>
                    <span className="text-xs text-on-surface-variant">Standard internal combustion</span>
                  </div>
                  {data.fuelType === 'Gasoline' && <CheckCircle className="ml-auto text-secondary w-5 h-5" />}
                </label>
              </div>
            </div>

            {/* Submit Action */}
            <div className="pt-4">
              <button 
                type="submit"
                className="w-full bg-primary text-on-primary py-5 rounded-lg font-headline font-extrabold text-sm uppercase tracking-[0.2em] shadow-lg hover:translate-y-[-2px] active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                Continue
              </button>
              <p className="text-center text-[10px] text-outline mt-4 leading-relaxed px-8">
                By continuing, you agree to our terms and acknowledge that your data will be used to provide an accurate quote.
              </p>
            </div>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
