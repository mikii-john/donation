export type CampaignCategory = 'education' | 'environment' | 'healthcare' | 'poverty_relief' | 'clean_water' | 'disaster_response';
export type CampaignStatus = 'draft' | 'active' | 'funded' | 'completed' | 'archived';
export type PartnerTier = 'bronze' | 'silver' | 'gold' | 'platinum';

export interface Campaign {
  id: string;
  title: string;
  slug: string;
  description: string;
  short_description?: string;
  category: CampaignCategory;
  target_amount: number;
  raised_amount: number;
  matched_amount: number;
  donor_count: number;
  cover_image: string;
  location: string;
  kebele?: string;
  status: CampaignStatus;
  featured: boolean;
  start_date: string;
  end_date?: string;
  created_at: string;
}

export interface CorporatePartner {
  id: string;
  company_name: string;
  logo_url: string;
  website: string;
  industry: string;
  matching_percentage: number;
  max_match_budget: number;
  current_matched_amount: number;
  tier: PartnerTier;
  bio: string;
  verified: boolean;
}

export interface Donation {
  id: string;
  campaign_id: string;
  donor_name: string;
  donor_email?: string;
  amount: number;
  matched_amount: number;
  corporate_partner_id?: string;
  payment_method: string;
  payment_reference: string;
  status: string;
  is_anonymous: boolean;
  message?: string;
  created_at: string;
  campaigns?: { title: string };
}

export interface ProofOfImpact {
  id: string;
  campaign_id: string;
  title: string;
  description: string;
  milestone_name: string;
  amount_spent: number;
  image_urls: string[];
  invoice_url?: string;
  created_at: string;
}
