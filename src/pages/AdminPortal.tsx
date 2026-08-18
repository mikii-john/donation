import React, { useState } from 'react';
import { Campaign, Donation, ProofOfImpact } from '../types';
import { Shield, PlusCircle, FileText, CheckCircle2 } from 'lucide-react';

interface AdminPortalProps {
  campaigns: Campaign[];
  donations: Donation[];
  proofs: ProofOfImpact[];
  onAddNewCampaign: (newCampaign: Partial<Campaign>) => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  campaigns,
  donations,
  proofs,
  onAddNewCampaign
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'new_campaign' | 'audit'>('overview');

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<any>('education');
  const [targetAmount, setTargetAmount] = useState('300000');
  const [location, setLocation] = useState('Adama Kebele 05');
  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1200');
  const [description, setDescription] = useState('');
  const [createdSuccess, setCreatedSuccess] = useState(false);

  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    onAddNewCampaign({
      id: `c-${Date.now()}`,
      title,
      slug: title.toLowerCase().replace(/\s+/g, '-'),
      category,
      target_amount: Number(targetAmount),
      raised_amount: 0,
      matched_amount: 0,
      donor_count: 0,
      location,
      cover_image: coverImage,
      description,
      status: 'active',
      featured: true,
      start_date: new Date().toISOString(),
      created_at: new Date().toISOString()
    });
    setCreatedSuccess(true);
    setTimeout(() => {
      setCreatedSuccess(false);
      setActiveTab('overview');
    }, 1500);
  };

  const totalRaised = campaigns.reduce((acc, c) => acc + c.raised_amount, 0);
  const totalMatched = campaigns.reduce((acc, c) => acc + c.matched_amount, 0);

  return (
    <div className="container py-10 space-y-8">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="tag-badge tag-healthcare mb-2">Adama Secretariat Control Panel</span>
          <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-2">
            <Shield className="w-8 h-8 text-emerald-700" />
            Impact & CSR Governance Portal
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage active initiatives, audit donation transactions, and upload verified expenditure receipts.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition border ${
              activeTab === 'overview'
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Overview & Audits
          </button>
          <button
            onClick={() => setActiveTab('new_campaign')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition border flex items-center gap-1.5 ${
              activeTab === 'new_campaign'
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            Create Campaign
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass-panel p-6 border border-slate-200 bg-white">
          <p className="text-xs text-slate-500 font-semibold uppercase">Total Citizens & Corporate Funds</p>
          <p className="text-2xl font-extrabold text-emerald-700 mt-1">{totalRaised.toLocaleString()} ETB</p>
          <p className="text-[11px] text-slate-400 mt-1">Directly disbursed to verified Adama projects</p>
        </div>

        <div className="glass-panel p-6 border border-slate-200 bg-white">
          <p className="text-xs text-slate-500 font-semibold uppercase">Corporate Partner Match Funds</p>
          <p className="text-2xl font-extrabold text-amber-600 mt-1">{totalMatched.toLocaleString()} ETB</p>
          <p className="text-[11px] text-slate-400 mt-1">1:1 Matched budget delivered</p>
        </div>

        <div className="glass-panel p-6 border border-slate-200 bg-white">
          <p className="text-xs text-slate-500 font-semibold uppercase">Active Adama Initiatives</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{campaigns.length} Projects</p>
          <p className="text-[11px] text-slate-400 mt-1">100% Audited proof of work</p>
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="glass-panel p-6 border border-slate-200 bg-white space-y-4">
            <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-600" />
              Recent Donation Transactions & Tax Receipts Log
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-semibold">
                    <th className="pb-3">REF ID</th>
                    <th className="pb-3">DONOR NAME</th>
                    <th className="pb-3">AMOUNT</th>
                    <th className="pb-3">CORP MATCH</th>
                    <th className="pb-3">METHOD</th>
                    <th className="pb-3">STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {donations.map((d) => (
                    <tr key={d.id} className="hover:bg-slate-50">
                      <td className="py-3 font-mono font-bold text-slate-800">{d.payment_reference || d.id.substring(0, 8)}</td>
                      <td className="py-3">{d.is_anonymous ? 'Anonymous' : d.donor_name}</td>
                      <td className="py-3 font-bold text-emerald-700">{d.amount.toLocaleString()} ETB</td>
                      <td className="py-3 text-amber-700">+{d.matched_amount.toLocaleString()} ETB</td>
                      <td className="py-3">{d.payment_method}</td>
                      <td className="py-3">
                        <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold text-[10px]">
                          VERIFIED
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'new_campaign' && (
        <div className="glass-panel p-8 max-w-2xl mx-auto bg-white border border-slate-200 shadow-xl space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold text-slate-900">Launch New Adama CSR Initiative</h2>
            <p className="text-xs text-slate-500">Publish a new verified social project for community donation and corporate matching.</p>
          </div>

          {createdSuccess ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-600" />
              <h3 className="font-bold text-lg">Campaign Successfully Published!</h3>
              <p className="text-xs">It is now live on the public Adama portal.</p>
            </div>
          ) : (
            <form onSubmit={handleCreateCampaign} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Campaign Title</label>
                <input
                  type="text"
                  placeholder="e.g. Adama Kebele 05 Youth Sports & Community Center"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
                  >
                    <option value="education">Education & STEM</option>
                    <option value="environment">Green & Environment</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="clean_water">Clean Water</option>
                    <option value="poverty_relief">Poverty Relief</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Funding Goal (ETB)</label>
                  <input
                    type="number"
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Adama Kebele / Location</label>
                <input
                  type="text"
                  placeholder="e.g. Kebele 05, Adama"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Cover Image URL</label>
                <input
                  type="url"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Project Description & Impact Goal</label>
                <textarea
                  rows={4}
                  placeholder="Describe how this campaign directly benefits Adama residents..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <button type="submit" className="btn-primary w-full py-3.5 text-base justify-center mt-2">
                <PlusCircle className="w-5 h-5" />
                Publish Campaign to Portal
              </button>
            </form>
          )}

        </div>
      )}

    </div>
  );
};
