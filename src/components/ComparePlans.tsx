import React from 'react';
import { motion } from 'motion/react';
import { Shield, ShieldCheck, ShieldAlert, Check, Star, Info, ChevronRight } from 'lucide-react';
import { AppState } from '../types';

interface ComparePlansProps {
  onSelect: (plan: string) => void;
  onBack: () => void;
}

export default function ComparePlans({ onSelect, onBack }: ComparePlansProps) {
  const plans = [
    {
      id: 'essential',
      name: 'Essential',
      price: '84',
      icon: Shield,
      color: 'text-slate-500',
      bgColor: 'bg-slate-50',
      borderColor: 'border-slate-200',
      features: ['Liability Coverage', 'Collision Protection', '24/7 Roadside Assistance', 'Digital ID Cards'],
      recommended: false,
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '128',
      icon: ShieldCheck,
      color: 'text-secondary',
      bgColor: 'bg-secondary/5',
      borderColor: 'border-secondary',
      features: ['Everything in Essential', 'Comprehensive Coverage', 'Rental Car Reimbursement', 'New Car Replacement', 'Glass Repair Coverage'],
      recommended: true,
    },
    {
      id: 'elite',
      name: 'Elite',
      price: '195',
      icon: ShieldAlert,
      color: 'text-primary',
      bgColor: 'bg-primary/5',
      borderColor: 'border-primary',
      features: ['Everything in Premium', 'Zero Deductible', 'Accident Forgiveness', 'Gap Insurance', 'Personal Concierge'],
      recommended: false,
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto py-12 px-6"
    >
      {/* Progress Indicator */}
      <div className="mb-12 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Step 3 of 4</span>
          <h1 className="text-3xl md:text-4xl font-headline font-extrabold text-primary mt-1">Select Your Protection</h1>
        </div>
        <div className="relative h-1 w-full bg-surface-container-high rounded-full overflow-hidden">
          <div className="absolute top-0 left-0 h-full w-3/4 bg-secondary shadow-[0_0_8px_rgba(26,82,118,0.4)] transition-all duration-500"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {plans.map((plan) => (
          <motion.div 
            key={plan.id}
            whileHover={{ y: -8 }}
            className={`relative flex flex-col p-8 rounded-[2.5rem] border-2 transition-all ${plan.borderColor} ${plan.bgColor} ${plan.recommended ? 'shadow-2xl ring-4 ring-secondary/10' : 'shadow-lg'}`}
          >
            {plan.recommended && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-1">
                <Star className="w-3 h-3 fill-current" /> Recommended
              </div>
            )}
            
            <div className="flex items-center gap-4 mb-8">
              <div className={`w-14 h-14 rounded-2xl ${plan.bgColor} flex items-center justify-center border ${plan.borderColor}`}>
                <plan.icon className={`${plan.color} w-8 h-8`} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-primary">{plan.name}</h3>
                <p className="text-xs text-on-surface-variant font-medium uppercase tracking-wider">Monthly Plan</p>
              </div>
            </div>

            <div className="mb-8">
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-extrabold text-primary">${plan.price}</span>
                <span className="text-on-surface-variant font-medium">/mo</span>
              </div>
              <p className="text-sm text-on-surface-variant mt-2">Billed monthly. Cancel anytime.</p>
            </div>

            <div className="flex-grow space-y-4 mb-10">
              {plan.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className={`mt-1 w-5 h-5 rounded-full ${plan.bgColor} flex items-center justify-center flex-shrink-0`}>
                    <Check className={`${plan.color} w-3 h-3 stroke-[3]`} />
                  </div>
                  <span className="text-sm text-primary/80 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => onSelect(plan.id)}
              className={`w-full py-4 rounded-2xl font-bold text-lg transition-all active:scale-95 flex items-center justify-center gap-2 ${
                plan.recommended 
                  ? 'bg-secondary text-white hover:bg-secondary/90 shadow-lg' 
                  : 'bg-white text-primary border-2 border-primary/10 hover:border-primary/30'
              }`}
            >
              Select {plan.name}
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        ))}
      </div>

      {/* Comparison Table Link */}
      <div className="bg-surface-container-low rounded-[2rem] p-8 flex flex-col md:flex-row items-center justify-between gap-8 border border-surface-container">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm">
            <Info className="text-secondary w-8 h-8" />
          </div>
          <div>
            <h4 className="text-xl font-bold text-primary">Need a detailed comparison?</h4>
            <p className="text-on-surface-variant">View our full coverage matrix to see exactly what's included in each tier.</p>
          </div>
        </div>
        <button className="whitespace-nowrap bg-white text-primary px-8 py-4 rounded-xl font-bold border border-surface-container-highest hover:bg-slate-50 transition-colors">
          Compare All Features
        </button>
      </div>

      <div className="mt-12 flex justify-center">
        <button 
          onClick={onBack}
          className="text-on-surface-variant font-bold hover:text-primary transition-colors flex items-center gap-2"
        >
          Back to Driver Details
        </button>
      </div>
    </motion.div>
  );
}
