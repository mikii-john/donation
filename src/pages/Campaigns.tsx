import React, { useState } from 'react';
import { Campaign } from '../types';
import { CampaignCard } from '../components/CampaignCard';
import { Search, Sparkles } from 'lucide-react';

interface CampaignsProps {
  campaigns: Campaign[];
  onDonate: (campaign: Campaign) => void;
  onViewDetails: (campaign: Campaign) => void;
}

export const Campaigns: React.FC<CampaignsProps> = ({ campaigns, onDonate, onViewDetails }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Causes' },
    { id: 'education', label: 'Education & STEM' },
    { id: 'environment', label: 'Green & Environment' },
    { id: 'healthcare', label: 'Healthcare' },
    { id: 'clean_water', label: 'Clean Water' },
  ];

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          campaign.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          campaign.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || campaign.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container py-10 space-y-8">
      
      <div className="bg-gradient-to-r from-emerald-900 to-teal-800 text-white p-8 sm:p-12 rounded-3xl space-y-4">
        <span className="tag-badge bg-emerald-700/60 text-emerald-200 border border-emerald-500/30">
          Adama City CSR Catalog
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Explore All Active Social Initiatives
        </h1>
        <p className="text-emerald-100 text-sm max-w-2xl">
          Browse verified community programs across Adama kebeles. 100% of your donation directly funds equipment, trees, medical supplies, and education.
        </p>
      </div>

      <div className="glass-panel p-4 flex flex-col md:flex-row gap-4 items-center justify-between bg-white border border-slate-200">
        
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                selectedCategory === cat.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search Adama campaigns..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          />
        </div>

      </div>

      {filteredCampaigns.length > 0 ? (
        <div className="grid-cards">
          {filteredCampaigns.map((campaign) => (
            <CampaignCard
              key={campaign.id}
              campaign={campaign}
              onDonate={onDonate}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200">
          <Sparkles className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <h3 className="font-bold text-slate-800 text-lg">No initiatives match your filter</h3>
          <p className="text-xs text-slate-500 mt-1">Try clearing your search query or switching categories.</p>
        </div>
      )}

    </div>
  );
};
