import React from 'react';
import { Heart, Building2, ShieldCheck, ArrowRight, TrendingUp, Users, Sparkles, CheckCircle2, Award } from 'lucide-react';

interface HeroProps {
  onExploreCampaigns: () => void;
  onCorporateSignup: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreCampaigns, onCorporateSignup }) => {
  return (
    <div className="relative overflow-hidden hero-bg-lights pt-12 pb-24 border-b border-emerald-100/60">
      
      {/* Background Ambient Glow Orbs */}
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-emerald-400/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-amber-400/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="container relative z-10">
        
        {/* Top Floating Match Badge */}
        <div className="inline-flex items-center gap-2.5 bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold mb-8 shadow-xl border border-emerald-500/30">
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          <span><strong className="text-amber-400">1:1 Corporate Match Active:</strong> Adama businesses double every Birr you pledge!</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Big Headline & Value Proposition */}
          <div className="lg:col-span-7 space-y-7">
            
            <h1 className="text-4xl sm:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight">
              Empower <span className="gradient-text-emerald">Adama</span> Communities through Transparent <span className="gradient-text-amber">CSR Giving</span>.
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl">
              Connecting donors, corporate partners, and municipal drives across Adama kebeles to fund STEM education, hospital equipment, clean water wells, and urban forestry.
            </p>

            {/* Bullet Proof Points */}
            <div className="flex flex-wrap gap-4 pt-1">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-800 bg-white/80 px-4 py-2 rounded-2xl border border-slate-200/80 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>100% Audited Tax Deductible</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-800 bg-white/80 px-4 py-2 rounded-2xl border border-slate-200/80 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Instant PDF Receipt</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-800 bg-white/80 px-4 py-2 rounded-2xl border border-slate-200/80 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Zero Platform Fees</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <button 
                onClick={onExploreCampaigns}
                className="btn-primary text-base px-8 py-4 shadow-emerald-600/30"
              >
                <Heart className="w-5 h-5 fill-current text-white" />
                Pledge to Active Projects
                <ArrowRight className="w-5 h-5" />
              </button>

              <button 
                onClick={onCorporateSignup}
                className="btn-secondary text-base px-7 py-4"
              >
                <Building2 className="w-5 h-5 text-amber-600" />
                Corporate CSR Match
              </button>
            </div>

          </div>

          {/* Right Column: Hero Visual Card */}
          <div className="lg:col-span-5 relative">
            
            <div className="glass-panel p-6 shadow-2xl relative z-10 border border-emerald-200/60 bg-white/90">
              
              <div className="relative h-72 rounded-2xl overflow-hidden mb-6 group shadow-md">
                <img 
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800" 
                  alt="Adama School Library Project" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex items-end p-6">
                  <div>
                    <span className="tag-badge tag-education mb-2 shadow-sm">Featured Initiative</span>
                    <h3 className="text-white font-extrabold text-xl">Kebele 04 Digital School Lab</h3>
                    <p className="text-slate-200 text-xs mt-1">Providing STEM desktop computers & books for 1,200 children.</p>
                  </div>
                </div>
              </div>

              {/* Progress Summary */}
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Total Raised</p>
                    <p className="text-2xl font-black text-emerald-700">320,000 ETB</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Target Goal</p>
                    <p className="text-base font-bold text-slate-800">350,000 ETB</p>
                  </div>
                </div>

                <div className="progress-bar-bg">
                  <div className="progress-bar-fill progress-bar-fill-matched" style={{ width: '91%' }} />
                </div>

                <div className="flex items-center justify-between text-xs text-slate-600 font-medium">
                  <span className="font-extrabold text-emerald-800 bg-emerald-100/90 px-3 py-1 rounded-full border border-emerald-200">
                    91% Funded
                  </span>
                  <span className="flex items-center gap-1.5 font-bold text-slate-700">
                    <Users className="w-4 h-4 text-emerald-600" />
                    128 Citizen Donors
                  </span>
                </div>
              </div>

            </div>

            {/* Floating Corporate Match Badge */}
            <div className="absolute -bottom-8 -left-8 bg-slate-900 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-3.5 z-20 border border-slate-700 max-w-xs">
              <div className="w-11 h-11 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 font-bold shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-white">Adama Beverages S.C.</p>
                <p className="text-xs text-slate-300">Matching up to 500,000 ETB</p>
              </div>
            </div>

          </div>

        </div>

        {/* Global Impact Summary Ticker */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 pt-10 border-t border-slate-200/80">
          
          <div className="flex items-center gap-4 bg-white/80 p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <TrendingUp className="w-7 h-7" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">900,000+ <span className="text-sm font-bold text-emerald-700">ETB</span></p>
              <p className="text-xs text-slate-500 font-semibold">Total CSR Funds Raised</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/80 p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <Building2 className="w-7 h-7" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">12 Partner</p>
              <p className="text-xs text-slate-500 font-semibold">CSR Business Alliances</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/80 p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
              <Users className="w-7 h-7" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">8,500+</p>
              <p className="text-xs text-slate-500 font-semibold">Adama Residents Impacted</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/80 p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">100% Audited</p>
              <p className="text-xs text-slate-500 font-semibold">Verifiable Spend & Receipts</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
