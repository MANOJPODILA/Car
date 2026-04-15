import React from 'react';
import { motion } from 'motion/react';
import { Shield, Zap, Award, ArrowRight, CreditCard, Car, CheckCircle } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32 bg-gradient-to-br from-primary-container to-surface">
        <div className="max-w-7xl mx-auto px-8 relative z-10 flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 text-left"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight mb-8">
              Buy Car Insurance <span className="text-primary">in Minutes</span>
            </h1>
            <p className="text-lg md:text-xl text-on-primary-container max-w-xl mb-10 leading-relaxed">
              Experience the gold standard in premium vehicle protection. Expert advice, instant quotes, and zero-hassle claims.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onStart}
                className="bg-secondary-fixed text-on-secondary-fixed px-8 py-4 rounded-xl font-bold text-lg hover:bg-white transition-all active:scale-95 shadow-lg"
              >
                Get Quote
              </button>
              <button className="border border-white/20 backdrop-blur-md text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all active:scale-95">
                Compare Plans
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 w-full lg:w-auto"
          >
            <div className="bg-surface-container-lowest/10 backdrop-blur-2xl rounded-[2rem] p-8 border border-white/10 shadow-2xl relative">
              <img 
                alt="Luxury car" 
                className="rounded-2xl w-full object-cover aspect-video mb-8 shadow-inner" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgSinPWn-qI-mNc0E61fRWxld7JFnyAAM6TmfGOWrJ_utsr9YjqyFAYsvaRiB794HgtbDzvgY5y778gSzfUKIj7OBKPMsRhOo8hLCEcE1Zkwch83uLWhLeaWZeBPpQNTrr8KVW8rymkMm6eQ6BKtowO2UDAvS7SffEBHht6egtjkAfNMU-pt36tiTI7PkO-u0suUMbXDS1Xqg1xzeW5_S0es6u27cXo9mfLlFpJjE5BgCMAKtCSjY10_BVOAbEDyvhTMQn9wUFJGw"
                referrerPolicy="no-referrer"
              />
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-container-lowest/20 p-4 rounded-xl flex flex-col items-center">
                  <Shield className="text-secondary-fixed mb-2 w-6 h-6" />
                  <div className="text-white font-bold">Comprehensive</div>
                  <div className="text-white/60 text-xs">Full Coverage</div>
                </div>
                <div className="bg-surface-container-lowest/20 p-4 rounded-xl flex flex-col items-center">
                  <Zap className="text-secondary-fixed mb-2 w-6 h-6" />
                  <div className="text-white font-bold">EV Ready</div>
                  <div className="text-white/60 text-xs">Green Incentive</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Elite Protection for Every Mile</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">Our streamlined process combines institutional trust with fintech-speed technology.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface-container-low p-10 rounded-[2rem] flex flex-col justify-between hover:shadow-xl transition-shadow group">
              <div>
                <div className="w-14 h-14 bg-secondary-fixed rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-6 transition-transform">
                  <CreditCard className="text-primary w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">Affordable</h3>
                <p className="text-on-surface-variant leading-relaxed">Access wholesale rates usually reserved for commercial fleets. We cut the middleman, not the coverage.</p>
              </div>
              <div className="mt-8 pt-8 border-t border-outline-variant/20">
                <span className="text-primary font-semibold flex items-center gap-2 cursor-pointer">
                  View Pricing <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>

            <div className="bg-primary text-on-primary p-10 rounded-[2rem] flex flex-col justify-between shadow-2xl md:-mt-8 md:mb-8">
              <div>
                <div className="w-14 h-14 bg-secondary-container rounded-2xl flex items-center justify-center mb-8">
                  <Zap className="text-primary w-8 h-8 fill-current" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Fast Claims</h3>
                <p className="text-on-primary-container leading-relaxed">Our AI-assisted claims desk processes 85% of minor incidents in under 2 hours. Get back on the road instantly.</p>
              </div>
              <div className="mt-8 pt-8 border-t border-white/10">
                <span className="text-secondary-fixed font-semibold flex items-center gap-2 cursor-pointer">
                  Learn about AI Claims <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>

            <div className="bg-surface-container-low p-10 rounded-[2rem] flex flex-col justify-between hover:shadow-xl transition-shadow group">
              <div>
                <div className="w-14 h-14 bg-secondary-fixed rounded-2xl flex items-center justify-center mb-8 group-hover:-rotate-6 transition-transform">
                  <Award className="text-primary w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">Trusted Providers</h3>
                <p className="text-on-surface-variant leading-relaxed">Partnered with A+ rated underwriters nationwide to ensure your policy is backed by ironclad financial stability.</p>
              </div>
              <div className="mt-8 pt-8 border-t border-outline-variant/20">
                <span className="text-primary font-semibold flex items-center gap-2 cursor-pointer">
                  Our Network <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-extrabold text-primary mb-2">2M+</div>
            <div className="text-sm font-medium text-slate-500 uppercase tracking-widest">Active Policies</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-extrabold text-primary mb-2">4.9/5</div>
            <div className="text-sm font-medium text-slate-500 uppercase tracking-widest">Customer Rating</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-extrabold text-primary mb-2">&lt; 10min</div>
            <div className="text-sm font-medium text-slate-500 uppercase tracking-widest">Avg. Quote Time</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-extrabold text-primary mb-2">$420</div>
            <div className="text-sm font-medium text-slate-500 uppercase tracking-widest">Avg. Annual Savings</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 max-w-7xl mx-auto px-8">
        <div className="bg-secondary-fixed text-on-secondary-fixed rounded-[3rem] p-12 md:p-20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="relative z-10 max-w-xl text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-on-secondary-fixed">Ready to secure your journey?</h2>
            <p className="text-lg opacity-80 mb-8 text-on-secondary-fixed">Join the thousands who switched to the concierge experience. No paperwork, just protection.</p>
            <button 
              onClick={onStart}
              className="bg-primary text-on-primary px-10 py-5 rounded-2xl font-bold text-xl hover:shadow-2xl hover:scale-105 transition-all"
            >
              Get Started Now
            </button>
          </div>
          <div className="relative z-10 w-full max-w-sm">
            <div className="bg-white p-8 rounded-[2rem] shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
                  <Car className="text-primary w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-primary">Standard Policy</div>
                  <div className="text-xs text-slate-500">Tesla Model 3 • 2024</div>
                </div>
              </div>
              <div className="text-3xl font-bold text-primary mb-2">$84.50<span className="text-sm font-normal text-slate-400">/mo</span></div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mb-6">
                <div className="h-full bg-secondary w-3/4"></div>
              </div>
              <button className="w-full py-3 rounded-xl bg-slate-50 text-slate-600 font-semibold border border-slate-200">Customize Plan</button>
            </div>
          </div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl"></div>
        </div>
      </section>
    </div>
  );
}
