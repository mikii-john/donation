-- Supabase Schema for 'We Donate: Adama CSR Portal'

-- 1. ENUMS
CREATE TYPE user_role AS ENUM ('donor', 'corporate_partner', 'campaign_manager', 'admin');
CREATE TYPE campaign_category AS ENUM ('education', 'environment', 'healthcare', 'poverty_relief', 'clean_water', 'disaster_response');
CREATE TYPE campaign_status AS ENUM ('draft', 'active', 'funded', 'completed', 'archived');
CREATE TYPE donation_status AS ENUM ('pending', 'completed', 'failed');
CREATE TYPE partner_tier AS ENUM ('bronze', 'silver', 'gold', 'platinum');

-- 2. PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone_number TEXT,
    avatar_url TEXT,
    role user_role DEFAULT 'donor',
    city TEXT DEFAULT 'Adama',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. CORPORATE PARTNERS TABLE
CREATE TABLE IF NOT EXISTS public.corporate_partners (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    company_name TEXT NOT NULL,
    logo_url TEXT,
    website TEXT,
    industry TEXT,
    matching_percentage NUMERIC DEFAULT 100, -- e.g. 100 = 1:1 match
    max_match_budget NUMERIC DEFAULT 500000, -- Maximum ETB allocated
    current_matched_amount NUMERIC DEFAULT 0,
    tier partner_tier DEFAULT 'silver',
    bio TEXT,
    verified BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. CAMPAIGNS TABLE
CREATE TABLE IF NOT EXISTS public.campaigns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT NOT NULL,
    short_description TEXT,
    category campaign_category NOT NULL,
    target_amount NUMERIC NOT NULL,
    raised_amount NUMERIC DEFAULT 0,
    matched_amount NUMERIC DEFAULT 0,
    donor_count INT DEFAULT 0,
    cover_image TEXT,
    location TEXT DEFAULT 'Adama, Ethiopia',
    kebele TEXT,
    status campaign_status DEFAULT 'active',
    featured BOOLEAN DEFAULT FALSE,
    start_date TIMESTAMPTZ DEFAULT NOW(),
    end_date TIMESTAMPTZ,
    organizer_id UUID REFERENCES public.profiles(id),
    corporate_sponsor_id UUID REFERENCES public.corporate_partners(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. DONATIONS TABLE
CREATE TABLE IF NOT EXISTS public.donations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id UUID NOT NULL REFERENCES public.campaigns(id) ON DELETE CASCADE,
    donor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    donor_name TEXT DEFAULT 'Anonymous Supporter',
    donor_email TEXT,
    amount NUMERIC NOT NULL,
    matched_amount NUMERIC DEFAULT 0,
    corporate_partner_id UUID REFERENCES public.corporate_partners(id),
    payment_method TEXT DEFAULT 'Telebirr', -- Telebirr, Chapa, CBE Birr, Card, Cash
    payment_reference TEXT UNIQUE,
    status donation_status DEFAULT 'completed',
    is_anonymous BOOLEAN DEFAULT FALSE,
    message TEXT,
    receipt_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. PROOF OF IMPACT TABLE
CREATE TABLE IF NOT EXISTS public.proof_of_impact (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id UUID NOT NULL REFERENCES public.campaigns(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    milestone_name TEXT,
    amount_spent NUMERIC,
    image_urls TEXT[], -- Array of image URLs showing proof
    invoice_url TEXT,
    verified_by UUID REFERENCES public.profiles(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. VOLUNTEERS TABLE
CREATE TABLE IF NOT EXISTS public.volunteers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id UUID REFERENCES public.campaigns(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    skills TEXT,
    status TEXT DEFAULT 'registered', -- registered, confirmed, attended
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ENABLE ROW LEVEL SECURITY
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.corporate_partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.proof_of_impact ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.volunteers ENABLE ROW LEVEL SECURITY;

-- POLICIES
-- Profiles
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Corporate Partners
CREATE POLICY "Corporate partners viewable by everyone" ON public.corporate_partners FOR SELECT USING (true);

-- Campaigns
CREATE POLICY "Active campaigns viewable by everyone" ON public.campaigns FOR SELECT USING (true);
CREATE POLICY "Admins and managers can insert campaigns" ON public.campaigns FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins and managers can update campaigns" ON public.campaigns FOR UPDATE USING (true);

-- Donations
CREATE POLICY "Donations viewable by everyone" ON public.donations FOR SELECT USING (true);
CREATE POLICY "Anyone can insert donation" ON public.donations FOR INSERT WITH CHECK (true);

-- Proof of Impact
CREATE POLICY "Proof of impact viewable by everyone" ON public.proof_of_impact FOR SELECT USING (true);

-- Volunteers
CREATE POLICY "Volunteers viewable by everyone" ON public.volunteers FOR SELECT USING (true);
CREATE POLICY "Anyone can register as volunteer" ON public.volunteers FOR INSERT WITH CHECK (true);

-- TRIGGER FUNCTION TO AUTOMATICALLY UPDATE CAMPAIGN TOTALS ON DONATION
CREATE OR REPLACE FUNCTION update_campaign_totals()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.status = 'completed' THEN
        UPDATE public.campaigns
        SET 
            raised_amount = raised_amount + NEW.amount,
            matched_amount = matched_amount + NEW.matched_amount,
            donor_count = donor_count + 1,
            updated_at = NOW()
        WHERE id = NEW.campaign_id;

        IF NEW.corporate_partner_id IS NOT NULL AND NEW.matched_amount > 0 THEN
            UPDATE public.corporate_partners
            SET current_matched_amount = current_matched_amount + NEW.matched_amount
            WHERE id = NEW.corporate_partner_id;
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS on_donation_completed ON public.donations;
CREATE TRIGGER on_donation_completed
AFTER INSERT OR UPDATE ON public.donations
FOR EACH ROW
EXECUTE FUNCTION update_campaign_totals();

-- SEED DATA
INSERT INTO public.campaigns (
    id, title, slug, description, short_description, category, target_amount, raised_amount, matched_amount, donor_count, cover_image, location, kebele, featured
) VALUES 
(
    '11111111-1111-1111-1111-111111111111',
    'Adama Kebele 04 Primary School Library & Computer Lab',
    'adama-kebele-04-school-library',
    'Providing 50 computers, 1,000 STEM books, high-speed internet, and refurbished study tables for over 1,200 primary school students in Adama Kebele 04. This initiative equips young minds with digital literacy skills and quality educational resources.',
    'Equipping 1,200+ students in Adama Kebele 04 with a digital lab and library.',
    'education',
    350000,
    245000,
    75000,
    128,
    'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1200',
    'Adama, Oromia',
    'Kebele 04',
    true
),
(
    '22222222-2222-2222-2222-222222222222',
    'Green Adama Urban Tree Plantation & Park Restoration',
    'green-adama-urban-tree-plantation',
    'Planting 10,000 indigenous trees along the Adama main express corridors and creating 2 community parks with drip irrigation to combat urban heat and enhance air quality for all residents.',
    'Planting 10,000 trees & restoring community parks across Adama city.',
    'environment',
    200000,
    165000,
    50000,
    94,
    'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200',
    'Adama, Ethiopia',
    'City Wide',
    true
),
(
    '33333333-3333-3333-3333-333333333333',
    'Adama General Hospital Maternal Care Emergency Support',
    'adama-general-hospital-maternal-care',
    'Funding essential fetal monitoring machines, emergency transport vouchers, and nutritional kits for low-income expecting mothers receiving treatment at Adama General Hospital.',
    'Providing critical medical tools and maternal kits for low-income mothers.',
    'healthcare',
    500000,
    310000,
    100000,
    215,
    'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1200',
    'Adama, Ethiopia',
    'Hospital District',
    true
),
(
    '44444444-4444-4444-4444-444444444444',
    'Clean Water Well Installation - Wonji Road Community',
    'clean-water-well-wonji-road',
    'Constructing a solar-powered deep borehole water well supplying 3,500 residents near Wonji road with safe, accessible drinking water, reducing waterborne diseases.',
    'Constructing a solar deep water well for 3,500+ residents along Wonji Road.',
    'clean_water',
    450000,
    180000,
    45000,
    76,
    'https://images.unsplash.com/photo-1574482620826-40685ca5ebd2?auto=format&fit=crop&q=80&w=1200',
    'Adama Suburbs',
    'Wonji Area',
    false
)
ON CONFLICT (id) DO NOTHING;

-- SEED CORPORATE PARTNERS
INSERT INTO public.corporate_partners (
    id, company_name, logo_url, website, industry, matching_percentage, max_match_budget, current_matched_amount, tier, bio, verified
) VALUES
(
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'Adama Beverages S.C.',
    'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=300',
    'https://adamabeverages.example.com',
    'Manufacturing & Food',
    100,
    500000,
    270000,
    'platinum',
    'Committed to environmental sustainability and youth education in Adama.',
    true
),
(
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    'Rift Valley Tech Hub',
    'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=300',
    'https://riftvalleytech.example.com',
    'Technology & IT',
    50,
    250000,
    110000,
    'gold',
    'Empowering digital education and innovation for youth across the Rift Valley region.',
    true
),
(
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    'Ethio Express Logistics Adama',
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=300',
    'https://ethioexpress.example.com',
    'Logistics & Freight',
    100,
    300000,
    145000,
    'gold',
    'Providing free logistics and supply delivery support for all local Adama community drives.',
    true
)
ON CONFLICT (id) DO NOTHING;

-- SEED RECENT DONATIONS
INSERT INTO public.donations (
    id, campaign_id, donor_name, donor_email, amount, matched_amount, corporate_partner_id, payment_method, payment_reference, status, is_anonymous, message
) VALUES
(
    'd0000000-0000-0000-0000-000000000001',
    '11111111-1111-1111-1111-111111111111',
    'Abebe Kebede',
    'abebe@example.com',
    5000,
    5000,
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'Telebirr',
    'TEL-892341-AD',
    'completed',
    false,
    'Happy to support education for our children in Kebele 04!'
),
(
    'd0000000-0000-0000-0000-000000000002',
    '22222222-2222-2222-2222-222222222222',
    'Marta Tadesse',
    'marta@example.com',
    2500,
    1250,
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    'Chapa',
    'CHP-771239-AD',
    'completed',
    false,
    'Let us keep Adama green and beautiful for future generations.'
),
(
    'd0000000-0000-0000-0000-000000000003',
    '33333333-3333-3333-3333-333333333333',
    'Anonymous Partner',
    'anon@example.com',
    10000,
    10000,
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'CBE Birr',
    'CBE-551982-AD',
    'completed',
    true,
    'In memory of healthcare workers in Adama General Hospital.'
)
ON CONFLICT (id) DO NOTHING;

-- SEED PROOF OF IMPACT
INSERT INTO public.proof_of_impact (
    id, campaign_id, title, description, milestone_name, amount_spent, image_urls, invoice_url
) VALUES
(
    'f0000000-0000-0000-0000-000000000001',
    '11111111-1111-1111-1111-111111111111',
    'Purchased First Batch of 25 Computers & Desks',
    'Delivered 25 core i5 desktop computers and sturdy ergonomic study tables to Kebele 04 Primary School.',
    'Phase 1 Hardware Delivery',
    120000,
    ARRAY[
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800'
    ],
    'https://example.com/invoices/inv-001.pdf'
),
(
    'f0000000-0000-0000-0000-000000000002',
    '22222222-2222-2222-2222-222222222222',
    'Planted 3,000 Trees along Main Expressway Corridor',
    'Community volunteer drive planted 3,000 acacia and jacaranda tree saplings with protective fencing.',
    'Milestone 1 Tree Planting Drive',
    55000,
    ARRAY[
        'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800'
    ],
    'https://example.com/invoices/inv-002.pdf'
)
ON CONFLICT (id) DO NOTHING;
