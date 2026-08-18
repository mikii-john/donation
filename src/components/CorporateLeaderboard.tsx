import React from 'react';
import { CorporatePartner } from '../types';
import { Building2, CheckCircle2, ExternalLink, Award, Sparkles, ShieldCheck } from 'lucide-react';

interface CorporateLeaderboardProps {
  partners: CorporatePartner[];
  onBecomePartner: () => void;
}

export const CorporateLeaderboard: React.FC<CorporateLeaderboardProps> = ({ partners, onBecomePartner }) => {
  const tierBadges: Record<string, { label: string; class: string; iconColor: string }> = {
    platinum: { label: 'Platinum Partner', class: 'bg-purple-100 text-purple-900 border-purple-300', iconColor: 'text-purple-600' },
    gold: { label: 'Gold Partner', class: 'bg-amber-100 text-amber-900 border-amber-300', iconColor: 'text-amber-600' },
    silver: { label: 'Silver Partner', class: 'bg-slate-100 text-slate-800 border-slate-300', iconColor: 'text-slate-500' },
    bronze: { label: 'Bronze Partner', class: 'bg-orange-100 text-orange-900 border-orange-300', iconColor: 'text-orange-600' },
  };

  return (
    <div className="space-y-8">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="tag-badge tag-environment mb-2.5">Adama Business CSR Alliance</span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
            Corporate Social Responsibility Leaderboard
          </h2>
          <p className="text-slate-600 text-sm mt-1 font-normal">
            Recognizing local Adama businesses matching citizen donations 1:1 and driving sustainable urban impact.
          </p>
        </div>

        <button onClick={onBecomePartner} className="btn-amber text-sm px-6 py-3.5 shadow-amber-500/30 shrink-0">
          <Building2 className="w-4 h-4" />
          Join CSR Partner Program
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {partners.map((partner, index) => {
          const badge = tierBadges[partner.tier] || tierBadges.silver;
          const matchPercent = Math.min(100, Math.round((partner.current_matched_amount / partner.max_match_budget) * 100));

          return (
            <div 
              key={partner.id}
              className="glass-panel p-7 border border-slate-200/90 bg-white relative flex flex-col justify-between card-hover shadow-lg"
            >
              
              {/* Rank Badge */}
              <div className="absolute top-5 right-5 w-9 h-9 rounded-2xl bg-gradient-to-tr from-slate-900 to-slate-800 font-black text-xs text-amber-400 flex items-center justify-center border border-slate-700 shadow-md">
                #{index + 1}
              </div>

              <div>
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={partner.logo_url} 
                    alt={partner.company_name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-200 shadow-sm"
                  />
                  <div>
                    <h3 className="font-black text-slate-900 text-lg flex items-center gap-1.5 leading-snug">
                      {partner.company_name}
                      {partner.verified && <CheckCircle2 className="w-4 h-4 text-emerald-600 inline shrink-0" />}
                    </h3>
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badge.class} mt-1 inline-block`}>
                      {badge.label}
                    </span>
                  </div>
                </div>

                <p className="text-slate-600 text-xs line-clamp-2 mb-5 leading-relaxed font-normal">
                  {partner.bio}
                </p>

                <div className="bg-gradient-to-br from-slate-50 to-emerald-50/50 p-4 rounded-2xl space-y-2.5 border border-slate-200/80 mb-4">
                  <div className="flex justify-between items-baseline text-xs">
                    <span className="text-slate-500 font-semibold">Matched Funds Delivered:</span>
                    <span className="font-black text-emerald-700 text-base">
                      {partner.current_matched_amount.toLocaleString()} ETB
                    </span>
                  </div>

                  <div className="progress-bar-bg">
                    <div 
                      className="progress-bar-fill progress-bar-fill-matched" 
                      style={{ width: `${matchPercent}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-[11px] text-slate-500 font-bold">
                    <span>{partner.matching_percentage}% Match Ratio</span>
                    <span>Max Pledge: {partner.max_match_budget.toLocaleString()} ETB</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-semibold">
                <span>{partner.industry}</span>
                <a 
                  href={partner.website} 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-emerald-700 font-bold flex items-center gap-1 hover:underline"
                >
                  CSR Charter <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
