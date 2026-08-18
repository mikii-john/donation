import React from 'react';
import { Campaign, ProofOfImpact } from '../types';
import { ProofOfWorkGallery } from '../components/ProofOfWorkGallery';
import { Heart, MapPin, Building2, ShieldCheck, ArrowLeft, Users } from 'lucide-react';

interface CampaignDetailProps {
  campaign: Campaign | null;
  proofs: ProofOfImpact[];
  onBack: () => void;
  onDonate: (campaign: Campaign) => void;
}

export const CampaignDetail: React.FC<CampaignDetailProps> = ({
  campaign,
  proofs,
  onBack,
  onDonate
}) => {
  if (!campaign) return null;

  const percentage = Math.min(100, Math.round((campaign.raised_amount / campaign.target_amount) * 100));
  const campaignProofs = proofs.filter(p => p.campaign_id === campaign.id);

  return (
    <div className="container py-10 space-y-8">
      
      <button
        onClick={onBack}
        className="btn-secondary text-xs px-4 py-2"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to All Initiatives
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <div className="lg:col-span-8 space-y-6">
          <div className="relative h-80 sm:h-96 rounded-3xl overflow-hidden shadow-lg border border-slate-200">
            <img
              src={campaign.cover_image}
              alt={campaign.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4">
              <span className="tag-badge tag-education text-xs py-1 px-3">
                {campaign.category.toUpperCase()}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full w-fit">
              <MapPin className="w-3.5 h-3.5" />
              {campaign.location} ({campaign.kebele || 'City Wide'})
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              {campaign.title}
            </h1>

            <p className="text-slate-600 text-base leading-relaxed">
              {campaign.description}
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-3">
            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
              Target Fund Allocation & Transparency Guarantee
            </h3>
            <div className="grid grid-cols-3 gap-3 text-center text-xs font-semibold">
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <span className="text-emerald-700 font-extrabold text-base block">75%</span>
                <span className="text-slate-500">Direct Equipment / Procurement</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <span className="text-amber-700 font-extrabold text-base block">15%</span>
                <span className="text-slate-500">Field Logistics & Setup</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <span className="text-blue-700 font-extrabold text-base block">10%</span>
                <span className="text-slate-500">Emergency Contingency</span>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <ProofOfWorkGallery proofs={campaignProofs.length > 0 ? campaignProofs : proofs} />
          </div>

        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="glass-panel p-6 border border-emerald-100 bg-white sticky top-24 space-y-6 shadow-xl">
            
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Campaign Progress</span>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-3xl font-extrabold text-emerald-700">
                  {campaign.raised_amount.toLocaleString()} <span className="text-sm font-bold text-slate-500">ETB</span>
                </span>
                <span className="text-sm font-bold text-slate-600">Goal: {campaign.target_amount.toLocaleString()} ETB</span>
              </div>

              <div className="progress-bar-bg my-3">
                <div className="progress-bar-fill progress-bar-fill-matched" style={{ width: `${percentage}%` }} />
              </div>

              <div className="flex justify-between items-center text-xs text-slate-500">
                <span className="font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
                  {percentage}% Funded
                </span>
                <span className="flex items-center gap-1 font-semibold">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  {campaign.donor_count} Supporters
                </span>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-xs">
                <Building2 className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Double Your Donation Impact!</span>
              </div>
              <p className="text-xs text-slate-600">
                Adama Corporate Social Responsibility partners match 100% of all public contributions to this cause.
              </p>
            </div>

            <button
              onClick={() => onDonate(campaign)}
              className="btn-primary w-full py-3.5 text-base justify-center"
            >
              <Heart className="w-5 h-5 fill-current" />
              Pledge Donation Now
            </button>

            <div className="pt-2 flex items-center gap-2 text-xs text-slate-500 justify-center">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Official Tax Receipt PDF generated instantly</span>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
