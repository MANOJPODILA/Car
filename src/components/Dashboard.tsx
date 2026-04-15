import React from 'react';
import { motion } from 'motion/react';
import { 
  Shield, 
  Car, 
  Calendar, 
  CreditCard, 
  FileText, 
  AlertCircle, 
  ChevronRight, 
  Download, 
  Phone,
  Settings,
  Bell
} from 'lucide-react';
import { AppState } from '../types';

interface DashboardProps {
  state: AppState;
}

export default function Dashboard({ state }: DashboardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto py-8 px-6"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-extrabold text-primary">Welcome back, {state.user.name.split(' ')[0]}</h1>
          <p className="text-on-surface-variant">Your protection is active and up to date.</p>
        </div>
        <div className="flex gap-3">
          <button className="p-3 rounded-xl bg-surface-container-low text-primary hover:bg-surface-container-high transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-secondary rounded-full border-2 border-surface-container-low"></span>
          </button>
          <button className="p-3 rounded-xl bg-surface-container-low text-primary hover:bg-surface-container-high transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Column */}
        <div className="lg:col-span-8 space-y-8">
          {/* Policy Card */}
          <div className="bg-primary text-on-primary rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-12">
                <div>
                  <div className="text-sm font-bold uppercase tracking-[0.2em] opacity-70 mb-2">Active Policy</div>
                  <div className="text-4xl font-extrabold">Premium Protection</div>
                </div>
                <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
                  ID: FC-928347
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                  <div className="text-xs opacity-60 uppercase font-bold mb-1">Vehicle</div>
                  <div className="font-bold">{state.vehicle.brand} {state.vehicle.model}</div>
                </div>
                <div>
                  <div className="text-xs opacity-60 uppercase font-bold mb-1">Renewal Date</div>
                  <div className="font-bold">Oct 24, 2024</div>
                </div>
                <div>
                  <div className="text-xs opacity-60 uppercase font-bold mb-1">Monthly Premium</div>
                  <div className="font-bold">$128.00</div>
                </div>
                <div>
                  <div className="text-xs opacity-60 uppercase font-bold mb-1">Status</div>
                  <div className="flex items-center gap-1 font-bold">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    Active
                  </div>
                </div>
              </div>
            </div>
            {/* Abstract Background Elements */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Shield className="w-48 h-48" />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-surface-container hover:shadow-md transition-shadow cursor-pointer group">
              <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <AlertCircle className="text-secondary w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">File a Claim</h3>
              <p className="text-sm text-on-surface-variant mb-6">Report an incident and get instant AI-assisted support.</p>
              <div className="flex items-center text-secondary font-bold text-sm gap-1">
                Start Report <ChevronRight className="w-4 h-4" />
              </div>
            </div>
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-surface-container hover:shadow-md transition-shadow cursor-pointer group">
              <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FileText className="text-primary w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Policy Documents</h3>
              <p className="text-sm text-on-surface-variant mb-6">Download your ID cards, policy summary, and terms.</p>
              <div className="flex items-center text-primary font-bold text-sm gap-1">
                View Documents <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-[2rem] shadow-sm border border-surface-container overflow-hidden">
            <div className="p-8 border-b border-surface-container flex justify-between items-center">
              <h3 className="text-xl font-bold text-primary">Recent Activity</h3>
              <button className="text-sm font-bold text-secondary">View All</button>
            </div>
            <div className="divide-y divide-surface-container">
              {[
                { title: 'Monthly Premium Paid', date: 'Sep 24, 2024', amount: '-$128.00', icon: CreditCard },
                { title: 'Policy Document Updated', date: 'Sep 15, 2024', amount: null, icon: FileText },
                { title: 'Vehicle Inspection Completed', date: 'Aug 30, 2024', amount: null, icon: Car },
              ].map((item, idx) => (
                <div key={idx} className="p-6 flex items-center justify-between hover:bg-surface-container-lowest transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center">
                      <item.icon className="text-primary w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-primary">{item.title}</div>
                      <div className="text-xs text-on-surface-variant">{item.date}</div>
                    </div>
                  </div>
                  {item.amount && <div className="font-bold text-primary">{item.amount}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          {/* Support Card */}
          <div className="bg-secondary-fixed text-on-secondary-fixed rounded-[2.5rem] p-8 shadow-lg">
            <h3 className="text-2xl font-bold mb-4">Concierge Support</h3>
            <p className="text-sm opacity-80 mb-8 leading-relaxed">Your dedicated agent is available 24/7 for any questions regarding your coverage.</p>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/20">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMQ6z4KrZp6nb21w7Y-jSQ7a_eaApsodE8OOp7d8XWfUXHfyZhvaMB7UGTq6ER-X2YxXqlWWPmyj44fUBkyjFQulBtl6otl4oKwAqo0s8r7SidqRybWBlrn289sLvm1rcEnRfJoKnMMMc8SjLCuPvRMsBlYty5YMEr7WYBL_z7GLyD3FLhpJn7oA3HongtD0Bb17OH9Dgqikpu9zEH7gVmQa68EwWl2FZLPYJUvL0YDOYBGop2g1gLnllHuCIBBwNiHYrPtG06EPs" 
                  alt="Agent"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="font-bold">Julian V.</div>
                <div className="text-xs opacity-60">Senior Advisor</div>
              </div>
            </div>
            <div className="space-y-3">
              <button className="w-full py-4 rounded-2xl bg-white text-primary font-bold flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all">
                <Phone className="w-4 h-4" /> Call Agent
              </button>
              <button className="w-full py-4 rounded-2xl bg-primary text-on-primary font-bold flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all">
                Chat Now
              </button>
            </div>
          </div>

          {/* Coverage Summary */}
          <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-surface-container">
            <h3 className="text-xl font-bold text-primary mb-6">Coverage Summary</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-on-surface-variant font-medium">Liability</span>
                  <span className="text-primary font-bold">$500k / $1M</span>
                </div>
                <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-secondary w-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-on-surface-variant font-medium">Comprehensive</span>
                  <span className="text-primary font-bold">$500 Deductible</span>
                </div>
                <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-secondary w-3/4"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-on-surface-variant font-medium">Collision</span>
                  <span className="text-primary font-bold">$500 Deductible</span>
                </div>
                <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-secondary w-3/4"></div>
                </div>
              </div>
            </div>
            <button className="w-full mt-8 py-3 text-sm font-bold text-secondary border border-secondary/20 rounded-xl hover:bg-secondary/5 transition-colors">
              Manage Coverage
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
