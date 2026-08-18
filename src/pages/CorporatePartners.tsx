import React, { useState } from 'react';
import { CorporatePartner } from '../types';
import { CorporateLeaderboard } from '../components/CorporateLeaderboard';
import { Building2, CheckCircle2, Send } from 'lucide-react';

interface CorporatePartnersProps {
  partners: CorporatePartner[];
}

export const CorporatePartners: React.FC<CorporatePartnersProps> = ({ partners }) => {
  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('');
  const [matchBudget, setMatchBudget] = useState('250000');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container py-10 space-y-16">
      
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-14 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        <div className="lg:col-span-7 space-y-4">
          <span className="tag-badge tag-environment">Adama Business CSR Charter</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
            Empower Adama Communities through Corporate Match Pledges.
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed">
            Join leading enterprises in Adama. Match public donations 1:1, receive municipal CSR tax credits, and display verified community impact reports.
          </p>
        </div>

        <div className="lg:col-span-5 bg-slate-800/90 border border-slate-700 p-6 rounded-2xl space-y-3 text-xs text-slate-300">
          <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-2">Corporate Partner Benefits</h4>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Official Adama City Administration CSR Partner Seal</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>100% Tax Deductible Receipts under Oromia Regional Code</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Co-branded Campaign Badging on all public project cards</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Quarterly Audited Proof-of-Impact Reports</span>
          </div>
        </div>

      </div>

      <CorporateLeaderboard partners={partners} onBecomePartner={() => {}} />

      <div className="glass-panel p-8 sm:p-12 max-w-3xl mx-auto bg-white border border-slate-200 shadow-xl space-y-6">
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 mx-auto flex items-center justify-center">
            <Building2 className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Enroll Your Business as a CSR Partner</h2>
          <p className="text-slate-600 text-xs">Pledge matching funds for Adama education, health, and clean water drives.</p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Company / Organization Name</label>
              <input
                type="text"
                placeholder="e.g. Rift Valley Logistics S.C."
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Industry Sector</label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
                >
                  <option value="Manufacturing">Manufacturing & Processing</option>
                  <option value="Technology">Technology & IT</option>
                  <option value="Logistics">Logistics & Supply Chain</option>
                  <option value="Banking">Banking & Financial Services</option>
                  <option value="Hospitality">Hospitality & Real Estate</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Annual CSR Match Pledge Budget (ETB)</label>
                <select
                  value={matchBudget}
                  onChange={(e) => setMatchBudget(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
                >
                  <option value="100000">100,000 ETB (Bronze Tier)</option>
                  <option value="250000">250,000 ETB (Silver Tier)</option>
                  <option value="500000">500,000 ETB (Gold Tier)</option>
                  <option value="1000000">1,000,000+ ETB (Platinum Tier)</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-amber w-full py-3.5 text-base justify-center mt-2">
              <Send className="w-5 h-5" />
              Submit Corporate Partner Application
            </button>
          </form>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Application Submitted to Adama Secretariat</h3>
            <p className="text-xs text-slate-600 max-w-md mx-auto">
              Thank you for committing to Adama’s community growth! Our CSR coordinator will reach out to <strong>{companyName}</strong> within 24 hours.
            </p>
          </div>
        )}

      </div>

    </div>
  );
};
