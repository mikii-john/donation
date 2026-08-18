import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Campaigns } from './pages/Campaigns';
import { CampaignDetail } from './pages/CampaignDetail';
import { CorporatePartners } from './pages/CorporatePartners';
import { Volunteer } from './pages/Volunteer';
import { AdminPortal } from './pages/AdminPortal';
import { DonationModal } from './components/DonationModal';
import { Campaign, CorporatePartner, Donation, ProofOfImpact } from './types';
import { supabase, isConfiguredSupabase } from './lib/supabaseClient';

const initialCampaigns: Campaign[] = [
  {
    id: '11111111-1111-1111-1111-111111111111',
    title: 'Adama Kebele 04 Primary School Library & Computer Lab',
    slug: 'adama-kebele-04-school-library',
    description: 'Providing 50 computers, 1,000 STEM books, high-speed internet, and refurbished study tables for over 1,200 primary school students in Adama Kebele 04. This initiative equips young minds with digital literacy skills and quality educational resources.',
    short_description: 'Equipping 1,200+ students in Adama Kebele 04 with a digital lab and library.',
    category: 'education',
    target_amount: 350000,
    raised_amount: 245000,
    matched_amount: 75000,
    donor_count: 128,
    cover_image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1200',
    location: 'Adama, Oromia',
    kebele: 'Kebele 04',
    status: 'active',
    featured: true,
    start_date: new Date().toISOString(),
    created_at: new Date().toISOString()
  },
  {
    id: '22222222-2222-2222-2222-222222222222',
    title: 'Green Adama Urban Tree Plantation & Park Restoration',
    slug: 'green-adama-urban-tree-plantation',
    description: 'Planting 10,000 indigenous trees along the Adama main express corridors and creating 2 community parks with drip irrigation to combat urban heat and enhance air quality for all residents.',
    short_description: 'Planting 10,000 trees & restoring community parks across Adama city.',
    category: 'environment',
    target_amount: 200000,
    raised_amount: 165000,
    matched_amount: 50000,
    donor_count: 94,
    cover_image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200',
    location: 'Adama, Ethiopia',
    kebele: 'City Wide',
    status: 'active',
    featured: true,
    start_date: new Date().toISOString(),
    created_at: new Date().toISOString()
  },
  {
    id: '33333333-3333-3333-3333-333333333333',
    title: 'Adama General Hospital Maternal Care Emergency Support',
    slug: 'adama-general-hospital-maternal-care',
    description: 'Funding essential fetal monitoring machines, emergency transport vouchers, and nutritional kits for low-income expecting mothers receiving treatment at Adama General Hospital.',
    short_description: 'Providing critical medical tools and maternal kits for low-income mothers.',
    category: 'healthcare',
    target_amount: 500000,
    raised_amount: 310000,
    matched_amount: 100000,
    donor_count: 215,
    cover_image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1200',
    location: 'Adama, Ethiopia',
    kebele: 'Hospital District',
    status: 'active',
    featured: true,
    start_date: new Date().toISOString(),
    created_at: new Date().toISOString()
  },
  {
    id: '44444444-4444-4444-4444-444444444444',
    title: 'Clean Water Well Installation - Wonji Road Community',
    slug: 'clean-water-well-wonji-road',
    description: 'Constructing a solar-powered deep borehole water well supplying 3,500 residents near Wonji road with safe, accessible drinking water, reducing waterborne diseases.',
    short_description: 'Constructing a solar deep water well for 3,500+ residents along Wonji Road.',
    category: 'clean_water',
    target_amount: 450000,
    raised_amount: 180000,
    matched_amount: 45000,
    donor_count: 76,
    cover_image: 'https://images.unsplash.com/photo-1574482620826-40685ca5ebd2?auto=format&fit=crop&q=80&w=1200',
    location: 'Adama Suburbs',
    kebele: 'Wonji Area',
    status: 'active',
    featured: false,
    start_date: new Date().toISOString(),
    created_at: new Date().toISOString()
  }
];

const initialCorporatePartners: CorporatePartner[] = [
  {
    id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    company_name: 'Adama Beverages S.C.',
    logo_url: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=300',
    website: 'https://adamabeverages.example.com',
    industry: 'Manufacturing & Food',
    matching_percentage: 100,
    max_match_budget: 500000,
    current_matched_amount: 270000,
    tier: 'platinum',
    bio: 'Committed to environmental sustainability and youth digital education in Adama.',
    verified: true
  },
  {
    id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    company_name: 'Rift Valley Tech Hub',
    logo_url: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=300',
    website: 'https://riftvalleytech.example.com',
    industry: 'Technology & IT',
    matching_percentage: 50,
    max_match_budget: 250000,
    current_matched_amount: 110000,
    tier: 'gold',
    bio: 'Empowering digital education and innovation for youth across the Rift Valley region.',
    verified: true
  },
  {
    id: 'cccccccc-cccc-cccc-cccc-cccccccccccc',
    company_name: 'Ethio Express Logistics Adama',
    logo_url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=300',
    website: 'https://ethioexpress.example.com',
    industry: 'Logistics & Freight',
    matching_percentage: 100,
    max_match_budget: 300000,
    current_matched_amount: 145000,
    tier: 'gold',
    bio: 'Providing free logistics and supply delivery support for all local Adama community drives.',
    verified: true
  }
];

const initialDonations: Donation[] = [
  {
    id: 'd0000000-0000-0000-0000-000000000001',
    campaign_id: '11111111-1111-1111-1111-111111111111',
    donor_name: 'Abebe Kebede',
    donor_email: 'abebe@example.com',
    amount: 5000,
    matched_amount: 5000,
    payment_method: 'Telebirr',
    payment_reference: 'TEL-892341-AD',
    status: 'completed',
    is_anonymous: false,
    message: 'Happy to support education for our children in Kebele 04!',
    created_at: new Date().toISOString()
  },
  {
    id: 'd0000000-0000-0000-0000-000000000002',
    campaign_id: '22222222-2222-2222-2222-222222222222',
    donor_name: 'Marta Tadesse',
    donor_email: 'marta@example.com',
    amount: 2500,
    matched_amount: 1250,
    payment_method: 'Chapa',
    payment_reference: 'CHP-771239-AD',
    status: 'completed',
    is_anonymous: false,
    message: 'Let us keep Adama green and beautiful.',
    created_at: new Date().toISOString()
  }
];

const initialProofs: ProofOfImpact[] = [
  {
    id: 'f0000000-0000-0000-0000-000000000001',
    campaign_id: '11111111-1111-1111-1111-111111111111',
    title: 'Purchased First Batch of 25 Computers & Desks',
    description: 'Delivered 25 core i5 desktop computers and sturdy ergonomic study tables to Kebele 04 Primary School.',
    milestone_name: 'Phase 1 Hardware Delivery',
    amount_spent: 120000,
    image_urls: [
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800'
    ],
    invoice_url: 'https://example.com/invoices/inv-001.pdf',
    created_at: new Date().toISOString()
  },
  {
    id: 'f0000000-0000-0000-0000-000000000002',
    campaign_id: '22222222-2222-2222-2222-222222222222',
    title: 'Planted 3,000 Trees along Main Expressway Corridor',
    description: 'Community volunteer drive planted 3,000 acacia and jacaranda tree saplings with protective fencing.',
    milestone_name: 'Milestone 1 Tree Planting Drive',
    amount_spent: 55000,
    image_urls: [
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800'
    ],
    invoice_url: 'https://example.com/invoices/inv-002.pdf',
    created_at: new Date().toISOString()
  }
];

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);
  const [corporatePartners, setCorporatePartners] = useState<CorporatePartner[]>(initialCorporatePartners);
  const [donations, setDonations] = useState<Donation[]>(initialDonations);
  const [proofs, setProofs] = useState<ProofOfImpact[]>(initialProofs);

  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [donateModalOpen, setDonateModalOpen] = useState(false);
  const [detailCampaign, setDetailCampaign] = useState<Campaign | null>(null);

  useEffect(() => {
    async function loadSupabaseData() {
      if (!isConfiguredSupabase) {
        // Use local initial seed data when Supabase is not configured or in demo mode
        return;
      }
      try {
        const { data: dbCampaigns, error: campaignError } = await supabase.from('campaigns').select('*');
        if (dbCampaigns && dbCampaigns.length > 0 && !campaignError) {
          setCampaigns(dbCampaigns as Campaign[]);
        }

        const { data: dbPartners, error: partnerError } = await supabase.from('corporate_partners').select('*');
        if (dbPartners && dbPartners.length > 0 && !partnerError) {
          setCorporatePartners(dbPartners as CorporatePartner[]);
        }
      } catch (e) {
        // Fallback to initial seed state
      }
    }
    loadSupabaseData();
  }, []);

  const handleOpenDonate = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setDonateModalOpen(true);
  };

  const handleViewDetails = (campaign: Campaign) => {
    setDetailCampaign(campaign);
    setActiveTab('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddNewCampaign = (newCampaign: Partial<Campaign>) => {
    setCampaigns(prev => [newCampaign as Campaign, ...prev]);
  };

  const handleDonationSuccess = () => {
    if (selectedCampaign) {
      setCampaigns(prev =>
        prev.map(c => {
          if (c.id === selectedCampaign.id) {
            return {
              ...c,
              raised_amount: c.raised_amount + 1000,
              donor_count: c.donor_count + 1
            };
          }
          return c;
        })
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      
      <Navbar activeTab={activeTab} setActiveTab={(tab) => {
        setActiveTab(tab);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }} />

      <main className="flex-grow">
        {activeTab === 'home' && (
          <Home
            campaigns={campaigns}
            corporatePartners={corporatePartners}
            proofs={proofs}
            onDonate={handleOpenDonate}
            onViewDetails={handleViewDetails}
            onExploreCampaigns={() => setActiveTab('campaigns')}
            onCorporateSignup={() => setActiveTab('corporate')}
          />
        )}

        {activeTab === 'campaigns' && (
          <Campaigns
            campaigns={campaigns}
            onDonate={handleOpenDonate}
            onViewDetails={handleViewDetails}
          />
        )}

        {activeTab === 'detail' && (
          <CampaignDetail
            campaign={detailCampaign}
            proofs={proofs}
            onBack={() => setActiveTab('campaigns')}
            onDonate={handleOpenDonate}
          />
        )}

        {activeTab === 'corporate' && (
          <CorporatePartners partners={corporatePartners} />
        )}

        {activeTab === 'volunteer' && (
          <Volunteer />
        )}

        {activeTab === 'admin' && (
          <AdminPortal
            campaigns={campaigns}
            donations={donations}
            proofs={proofs}
            onAddNewCampaign={handleAddNewCampaign}
          />
        )}
      </main>

      <Footer />

      {donateModalOpen && (
        <DonationModal
          campaign={selectedCampaign}
          corporatePartners={corporatePartners}
          onClose={() => setDonateModalOpen(false)}
          onSuccess={handleDonationSuccess}
        />
      )}

    </div>
  );
};

export default App;
