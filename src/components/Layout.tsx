import React from 'react';
import { User, LogIn } from 'lucide-react';
import { Page } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export default function Layout({ children, currentPage, onNavigate }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-background">
      <header className="sticky top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-sm dark:shadow-none">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <div 
            className="text-2xl font-bold text-[#002B5B] dark:text-white font-headline cursor-pointer"
            onClick={() => onNavigate('landing')}
          >
            FinancialConcierge
          </div>
          <nav className="hidden md:flex gap-8 items-center">
            <a className="font-headline font-semibold tracking-tight text-slate-600 dark:text-slate-400 hover:text-[#002B5B] dark:hover:text-white transition-colors" href="#">Policies</a>
            <a className="font-headline font-semibold tracking-tight text-slate-600 dark:text-slate-400 hover:text-[#002B5B] dark:hover:text-white transition-colors" href="#">Claims</a>
            <a className="font-headline font-semibold tracking-tight text-slate-600 dark:text-slate-400 hover:text-[#002B5B] dark:hover:text-white transition-colors" href="#">Support</a>
            <button 
              className="bg-[#001734] text-white px-6 py-2 rounded-full font-headline font-semibold active:scale-95 duration-200 transition-all"
              onClick={() => onNavigate('vehicle-details')}
            >
              Get Quote
            </button>
            {currentPage === 'dashboard' ? (
              <div className="h-8 w-8 rounded-full bg-surface-container-high flex items-center justify-center overflow-hidden cursor-pointer">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsiWHiG95rJ76bFasIPQqk6ZJGmHwvbBRWs-ovQiqO5UoWnaNk0KdK82_lVTfAGnLQXV0eMa99sFPwyXHAcN8_BhSsnfbm3xHHCwG2nK9df0gs30NMFfNBVTzg8D2eF1fxwU7uj33BJD6KKTtDmqt919NlDX_YkgxeyVojUBqkvxUbTyWaRBGuNp_4oEFHBIdme_j5xsZC5vbquExokZtHs9FLt77GNSi7F8BZ0JshIfQsXsWLjt_MqhSmkX0kM6WSyByqDTLrIvU" 
                  alt="User"
                  referrerPolicy="no-referrer"
                />
              </div>
            ) : (
              <LogIn 
                className="text-[#002B5B] cursor-pointer w-6 h-6" 
                onClick={() => onNavigate('dashboard')}
              />
            )}
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="w-full py-12 px-8 border-t border-slate-200 dark:border-slate-800 bg-[#F7F9FB] dark:bg-slate-950 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-headline font-bold text-[#002B5B] dark:text-white text-xl">FinancialConcierge</span>
            <p className="font-body text-sm text-slate-500 dark:text-slate-500">© 2024 FinancialConcierge. Licensed Financial Concierge.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <a className="font-body text-sm text-slate-500 hover:text-[#002B5B] transition-opacity duration-300" href="#">Privacy Policy</a>
            <a className="font-body text-sm text-slate-500 hover:text-[#002B5B] transition-opacity duration-300" href="#">Terms of Service</a>
            <a className="font-body text-sm text-slate-500 hover:text-[#002B5B] transition-opacity duration-300" href="#">Security</a>
            <a className="font-body text-sm text-slate-500 hover:text-[#002B5B] transition-opacity duration-300" href="#">Accessibility</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
