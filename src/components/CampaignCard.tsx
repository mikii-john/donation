import React from 'react';
import { Campaign } from '../types';
import { MapPin, Users, Heart, Building2, ArrowUpRight } from 'lucide-react';

interface CampaignCardProps {
  campaign: Campaign;
  onDonate: (campaign: Campaign) => void;
  onViewDetails?: (campaign: Campaign) => void;
}

export const CampaignCard: React.FC<CampaignCardProps> = ({ campaign, onDonate, onViewDetails }) => {
  const percentage = Math.min(100, Math.round((campaign.raised_amount / campaign.target_amount) * 100));

  const categoryTags: Record<string, { label: string; class: string }> = {
    education: { label: 'Education & STEM', class: 'tag-education' },
    environment: { label: 'Green & Environment', class: 'tag-environment' },
    healthcare: { label: 'Healthcare & Medical', class: 'tag-healthcare' },
    clean_water: { label: 'Clean Water', class: 'tag-clean_water' },
    poverty_relief: { label: 'Poverty Relief', class: 'tag-poverty_relief' },
  };

  const currentTag = categoryTags[campaign.category] || { label: campaign.category, class: 'tag-education' };

  return (
    <div className="glass-panel card-hover overflow-hidden flex flex-col justify-between border border-slate-200/90 bg-white shadow-lg">
      
      <div>
        {/* Image & Tags Overlay */}
        <div className="relative h-56 overflow-hidden group">
          <img 
            src={campaign.cover_image} 
            alt={campaign.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-80" />

          <div className="absolute top-3 left-3 flex gap-2 z-10">
            <span className={`tag-badge ${currentTag.class} shadow-md`}>
              {currentTag.label}
            </span>
          </div>

          <div className="absolute bottom-3 right-3 bg-slate-900/90 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-md font-bold flex items-center gap-1.5 shadow-md">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            {campaign.kebele || campaign.location}
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 space-y-4">
          <h3 
            onClick={() => onViewDetails && onViewDetails(campaign)}
            className="font-black text-slate-900 text-xl hover:text-emerald-700 transition cursor-pointer line-clamp-2 leading-snug"
          >
            {campaign.title}
          </h3>

          <p className="text-slate-600 text-sm line-clamp-2 leading-relaxed">
            {campaign.short_description || campaign.description}
          </p>

          {/* Corporate Match Tag */}
          {campaign.matched_amount > 0 && (
            <div className="flex items-center gap-2 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 p-3 rounded-2xl text-xs text-amber-900 font-bold shadow-sm">
              <Building2 className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Includes <strong className="text-amber-700">{campaign.matched_amount.toLocaleString()} ETB</strong> in corporate match!</span>
            </div>
          )}

          {/* Progress Bar & Stats */}
          <div className="space-y-2.5 pt-2">
            <div className="flex justify-between items-baseline">
              <div>
                <span className="text-2xl font-black text-emerald-700">{campaign.raised_amount.toLocaleString()}</span>
                <span className="text-xs text-slate-500 font-semibold ml-1">ETB raised</span>
              </div>
              <span className="text-xs font-bold text-slate-600">Goal: {campaign.target_amount.toLocaleString()} ETB</span>
            </div>

            <div className="progress-bar-bg">
              <div 
                className="progress-bar-fill progress-bar-fill-matched" 
                style={{ width: `${percentage}%` }}
              />
            </div>

            <div className="flex justify-between items-center text-xs text-slate-600 pt-1 font-medium">
              <span className="font-extrabold text-emerald-800 bg-emerald-100/90 px-3 py-1 rounded-full border border-emerald-200">
                {percentage}% Funded
              </span>
              <span className="flex items-center gap-1 font-bold text-slate-700">
                <Users className="w-4 h-4 text-emerald-600" />
                {campaign.donor_count} Donors
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Actions */}
      <div className="p-6 pt-0 border-t border-slate-100 mt-4 flex items-center justify-between gap-3">
        <button
          onClick={() => onViewDetails && onViewDetails(campaign)}
          className="text-xs font-bold text-slate-600 hover:text-emerald-700 transition flex items-center gap-1"
        >
          View Proof of Work
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => onDonate(campaign)}
          className="btn-primary text-xs px-5 py-2.5 shadow-emerald-600/30"
        >
          <Heart className="w-3.5 h-3.5 fill-current" />
          Pledge Now
        </button>
      </div>

    </div>
  );
};
