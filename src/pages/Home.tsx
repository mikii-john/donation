import React from 'react';
import { Hero } from '../components/Hero';
import { CampaignCard } from '../components/CampaignCard';
import { CorporateLeaderboard } from '../components/CorporateLeaderboard';
import { ProofOfWorkGallery } from '../components/ProofOfWorkGallery';
import { Campaign, CorporatePartner, ProofOfImpact } from '../types';
import { ArrowRight, BookOpen, TreePine, Stethoscope, Droplets } from 'lucide-react';

interface HomeProps {
  campaigns: Campaign[];
  corporatePartners: CorporatePartner[];
  proofs: ProofOfImpact[];
  onDonate: (campaign: Campaign) => void;
  onViewDetails: (campaign: Campaign) => void;
  onExploreCampaigns: () => void;
  onCorporateSignup: () => void;
}

export const Home: React.FC<HomeProps> = ({
  campaigns,
  corporatePartners,
  proofs,
  onDonate,
  onViewDetails,
  onExploreCampaigns,
  onCorporateSignup,
}) => {
  const featuredCampaigns = campaigns.filter(c => c.featured || c.status === 'active').slice(0, 3);

  return (
    <div className="space-y-20 pb-20">
      
      <Hero 
        onExploreCampaigns={onExploreCampaigns} 
        onCorporateSignup={onCorporateSignup} 
      />

      <section className="container space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="tag-badge tag-education mb-2">Priority Direct Impact</span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Featured Adama CSR Campaigns
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Select an active community project to pledge your support with guaranteed 1:1 corporate matching.
            </p>
          </div>

          <button 
            onClick={onExploreCampaigns}
            className="btn-secondary text-sm px-5 py-2.5"
          >
            View All {campaigns.length} Projects
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid-cards">
          {featuredCampaigns.map((campaign) => (
            <CampaignCard 
              key={campaign.id} 
              campaign={campaign} 
              onDonate={onDonate} 
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </section>

      <section className="container bg-gradient-to-b from-slate-50 to-emerald-50/40 p-8 sm:p-12 rounded-3xl border border-slate-200/80">
        <CorporateLeaderboard 
          partners={corporatePartners} 
          onBecomePartner={onCorporateSignup} 
        />
      </section>

      <section className="container">
        <ProofOfWorkGallery proofs={proofs} />
      </section>

      <section className="container bg-slate-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden">
        <div className="max-w-3xl space-y-4">
          <span className="tag-badge tag-environment">Municipal Pillars</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            Four Core Pillars Transforming Adama Kebeles
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Every donation is channeled through audited municipal frameworks to ensure zero waste and maximum community uplift.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          
          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-lg">Digital Education</h4>
            <p className="text-xs text-slate-400">School computer labs, STEM textbooks, and youth digital literacy drives.</p>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <TreePine className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-lg">Urban Afforestation</h4>
            <p className="text-xs text-slate-400">Planting 10,000+ indigenous trees and restoring green community parks.</p>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
              <Stethoscope className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-lg">Maternal Healthcare</h4>
            <p className="text-xs text-slate-400">Emergency fetal monitors and maternal nutrition kits at Adama Hospital.</p>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <Droplets className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-lg">Clean Water Access</h4>
            <p className="text-xs text-slate-400">Solar-powered deep borehole wells for Wonji and suburban kebeles.</p>
          </div>

        </div>
      </section>

    </div>
  );
};
