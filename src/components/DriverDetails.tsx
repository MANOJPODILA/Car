import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Calendar, Phone, Mail, ArrowRight } from 'lucide-react';
import { AppState } from '../types';

interface DriverDetailsProps {
  data: AppState['user'];
  onUpdate: (data: Partial<AppState['user']>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function DriverDetails({ data, onUpdate, onNext, onBack }: DriverDetailsProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto py-12 px-6"
    >
      {/* Progress Indicator */}
      <div className="mb-12">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Step 2 of 4</span>
          <h1 className="text-3xl md:text-4xl font-headline font-extrabold text-primary mt-1">Driver Details</h1>
        </div>
        <div className="relative h-1 w-full bg-surface-container-high rounded-full overflow-hidden">
          <div className="absolute top-0 left-0 h-full w-1/2 bg-secondary shadow-[0_0_8px_rgba(26,82,118,0.4)] transition-all duration-500"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Visual Content */}
        <div className="lg:col-span-5 space-y-8">
          <div className="rounded-[2rem] overflow-hidden aspect-[4/5] relative shadow-2xl">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMQ6z4KrZp6nb21w7Y-jSQ7a_eaApsodE8OOp7d8XWfUXHfyZhvaMB7UGTq6ER-X2YxXqlWWPmyj44fUBkyjFQulBtl6otl4oKwAqo0s8r7SidqRybWBlrn289sLvm1rcEnRfJoKnMMMc8SjLCuPvRMsBlYty5YMEr7WYBL_z7GLyD3FLhpJn7oA3HongtD0Bb17OH9Dgqikpu9zEH7gVmQa68EwWl2FZLPYJUvL0YDOYBGop2g1gLnllHuCIBBwNiHYrPtG06EPs" 
              alt="Concierge"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <p className="font-headline font-bold text-xl leading-tight">"Securing your journey begins with knowing the person behind the wheel."</p>
              <p className="text-sm mt-2 opacity-80">— Julian V., Lead Concierge</p>
            </div>
          </div>
          <div className="bg-surface-container-low p-6 rounded-[2rem]">
            <h3 className="font-headline font-bold text-primary flex items-center gap-2">
              <ShieldCheck className="text-secondary w-5 h-5" />
              Data Privacy Guarantee
            </h3>
            <p className="text-on-surface-variant text-sm mt-2 leading-relaxed">Your personal information is encrypted and never shared with third-party advertisers. We use this strictly for risk assessment.</p>
          </div>
        </div>

        {/* Right Side: The Form Card */}
        <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-[2rem] shadow-[20px_40px_60px_-15px_rgba(0,27,52,0.06)] border border-surface-container">
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onNext(); }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-primary mb-2 px-1">Full Name</label>
                <input 
                  value={data.name}
                  onChange={(e) => onUpdate({ name: e.target.value })}
                  className="w-full bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-secondary/20 focus:bg-white transition-all py-3 px-4 text-on-surface" 
                  placeholder="e.g. Alexander Hamilton" 
                  type="text"
                  required
                />
              </div>
              {/* Date of Birth */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-2 px-1">Date of Birth</label>
                <div className="relative">
                  <input 
                    value={data.dob}
                    onChange={(e) => onUpdate({ dob: e.target.value })}
                    className="w-full bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-secondary/20 focus:bg-white transition-all py-3 px-4 text-on-surface" 
                    placeholder="MM/DD/YYYY" 
                    type="text"
                    required
                  />
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
                </div>
              </div>
              {/* Phone Number */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-2 px-1">Phone Number</label>
                <div className="relative">
                  <input 
                    value={data.phone}
                    onChange={(e) => onUpdate({ phone: e.target.value })}
                    className="w-full bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-secondary/20 focus:bg-white transition-all py-3 px-4 text-on-surface" 
                    placeholder="(555) 000-0000" 
                    type="tel"
                    required
                  />
                  <Phone className="absolute right-3 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
                </div>
              </div>
              {/* Email Address */}
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-primary mb-2 px-1">Email Address</label>
                <div className="relative">
                  <input 
                    value={data.email}
                    onChange={(e) => onUpdate({ email: e.target.value })}
                    className="w-full bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-secondary/20 focus:bg-white transition-all py-3 px-4 text-on-surface" 
                    placeholder="alexander@example.com" 
                    type="email"
                    required
                  />
                  <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Insurance History Toggle */}
            <div className="pt-4 border-t border-surface-container-high">
              <label className="block text-sm font-semibold text-primary mb-4 px-1">Have you had car insurance in the last 30 days?</label>
              <div className="flex gap-4">
                <label className="flex-1 cursor-pointer group">
                  <input defaultChecked className="hidden peer" name="insurance_history" type="radio" />
                  <div className="flex items-center justify-center py-3 px-4 rounded-xl border-2 border-surface-container-highest peer-checked:border-secondary peer-checked:bg-secondary/5 transition-all text-on-surface-variant peer-checked:text-secondary font-semibold">
                    Yes
                  </div>
                </label>
                <label className="flex-1 cursor-pointer group">
                  <input className="hidden peer" name="insurance_history" type="radio" />
                  <div className="flex items-center justify-center py-3 px-4 rounded-xl border-2 border-surface-container-highest peer-checked:border-secondary peer-checked:bg-secondary/5 transition-all text-on-surface-variant peer-checked:text-secondary font-semibold">
                    No
                  </div>
                </label>
              </div>
            </div>

            {/* Conditional Field */}
            <div className="animate-in fade-in slide-in-from-top-2 duration-500">
              <label className="block text-sm font-semibold text-primary mb-2 px-1">Previous Insurer</label>
              <select className="w-full bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-secondary/20 focus:bg-white transition-all py-3 px-4 text-on-surface appearance-none">
                <option>Select Company</option>
                <option>State Farm</option>
                <option>Geico</option>
                <option>Progressive</option>
                <option>Allstate</option>
                <option>Liberty Mutual</option>
                <option>Other</option>
              </select>
            </div>

            {/* Action Buttons */}
            <div className="pt-8 flex flex-col md:flex-row gap-4">
              <button 
                type="submit"
                className="flex-[2] bg-primary text-on-primary py-4 rounded-full font-headline font-bold text-lg hover:shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
              >
                Continue to Coverage
                <ArrowRight className="group-hover:translate-x-1 transition-transform w-5 h-5" />
              </button>
              <button 
                type="button"
                onClick={onBack}
                className="flex-1 bg-surface-container-high text-primary py-4 rounded-full font-headline font-bold text-lg hover:bg-surface-container-highest active:scale-[0.98] transition-all"
              >
                Back
              </button>
            </div>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
