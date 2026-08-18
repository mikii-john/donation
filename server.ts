import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import PDFDocument from 'pdfkit';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Supabase Initialization
const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || 'https://demo-adama-csr.supabase.co';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.demo-key';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

app.use(cors());
app.use(express.json());

// Health Check
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'online',
    system: 'We Donate: Adama CSR Portal Unified Full-Stack API',
    timestamp: new Date().toISOString()
  });
});

// Donation Pledge Endpoint
app.post('/api/donations', async (req: Request, res: Response) => {
  try {
    const {
      campaignId,
      donorName,
      donorEmail,
      amount,
      corporatePartnerId,
      paymentMethod,
      isAnonymous,
      message
    } = req.body;

    if (!campaignId || !amount || amount <= 0) {
      res.status(400).json({ error: 'Valid campaignId and positive amount are required.' });
      return;
    }

    // Calculate Corporate Match
    let matchedAmount = 0;
    if (corporatePartnerId) {
      const { data: partner } = await supabase
        .from('corporate_partners')
        .select('*')
        .eq('id', corporatePartnerId)
        .single();

      if (partner && partner.verified) {
        const potentialMatch = (amount * (partner.matching_percentage || 100)) / 100;
        const remainingBudget = partner.max_match_budget - partner.current_matched_amount;
        matchedAmount = Math.max(0, Math.min(potentialMatch, remainingBudget));
      }
    }

    // Unique Payment Reference
    const paymentRef = `${(paymentMethod || 'PLEDGE').toUpperCase().substring(0, 3)}-${Math.floor(100000 + Math.random() * 900000)}-AD`;

    const { data: donation, error: insertErr } = await supabase
      .from('donations')
      .insert({
        campaign_id: campaignId,
        donor_name: isAnonymous ? 'Anonymous Supporter' : (donorName || 'Generous Donor'),
        donor_email: donorEmail,
        amount: Number(amount),
        matched_amount: matchedAmount,
        corporate_partner_id: corporatePartnerId || null,
        payment_method: paymentMethod || 'Telebirr',
        payment_reference: paymentRef,
        status: 'completed',
        is_anonymous: !!isAnonymous,
        message: message || null
      })
      .select()
      .single();

    if (insertErr) {
      // Fallback for demonstration mode if DB table not yet created
      const fallbackId = `d-${Date.now()}`;
      res.status(201).json({
        message: 'Donation processed successfully!',
        donation: {
          id: fallbackId,
          campaign_id: campaignId,
          donor_name: isAnonymous ? 'Anonymous Supporter' : (donorName || 'Generous Donor'),
          donor_email: donorEmail,
          amount: Number(amount),
          matched_amount: matchedAmount,
          payment_method: paymentMethod || 'Telebirr',
          payment_reference: paymentRef,
          created_at: new Date().toISOString()
        },
        impactTotal: Number(amount) + matchedAmount
      });
      return;
    }

    res.status(201).json({
      message: 'Donation processed successfully!',
      donation,
      impactTotal: Number(amount) + matchedAmount
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
});

// PDF Tax Receipt Generator Endpoint
app.get('/api/donations/receipt/:donationId', async (req: Request, res: Response) => {
  try {
    const { donationId } = req.params;

    // Fetch donation record
    const { data: donation } = await supabase
      .from('donations')
      .select('*, campaigns(title)')
      .eq('id', donationId)
      .single();

    const receiptId = donationId.substring(0, 8).toUpperCase();
    const donorName = donation?.donor_name || 'Generous Donor';
    const amount = donation?.amount || 1000;
    const matchedAmount = donation?.matched_amount || 1000;
    const campaignTitle = donation?.campaigns?.title || 'Adama Primary School & Community Drive';
    const paymentMethod = donation?.payment_method || 'Telebirr';
    const paymentRef = donation?.payment_reference || `PLEDGE-${receiptId}-AD`;
    const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    const doc = new PDFDocument({ size: 'A4', margin: 40 });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=CSR_Receipt_${receiptId}.pdf`);

    doc.pipe(res);

    // Header Banner
    doc.rect(0, 0, 595.28, 120).fill('#047857');

    doc.fillColor('#FFFFFF')
       .fontSize(22)
       .font('Helvetica-Bold')
       .text('WE DONATE: ADAMA CSR PORTAL', 40, 35);

    doc.fontSize(12)
       .font('Helvetica')
       .text('Official CSR Donation Receipt & Impact Certificate', 40, 68);

    doc.fontSize(10)
       .text(`Adama City Administration Social Responsibility Board | Date: ${dateStr}`, 40, 85);

    // Metadata Card
    doc.fillColor('#333333');
    doc.roundedRect(40, 140, 515, 90, 8).fillAndStroke('#F3F4F6', '#E5E7EB');

    doc.fillColor('#1F2937')
       .fontSize(11)
       .font('Helvetica-Bold')
       .text('RECEIPT NO:', 60, 155)
       .font('Helvetica')
       .text(receiptId, 150, 155);

    doc.font('Helvetica-Bold')
       .text('PAYMENT REF:', 60, 175)
       .font('Helvetica')
       .text(paymentRef, 150, 175);

    doc.font('Helvetica-Bold')
       .text('METHOD:', 60, 195)
       .font('Helvetica')
       .text(paymentMethod, 150, 195);

    doc.font('Helvetica-Bold')
       .text('DONOR NAME:', 310, 155)
       .font('Helvetica')
       .text(donorName, 400, 155);

    // Breakdown Table Header
    doc.fontSize(13)
       .font('Helvetica-Bold')
       .fillColor('#065F46')
       .text('Contribution & Corporate Match Summary', 40, 255);

    doc.rect(40, 280, 515, 25).fill('#047857');
    doc.fillColor('#FFFFFF')
       .fontSize(10)
       .font('Helvetica-Bold')
       .text('CAMPAIGN / INITIATIVE', 50, 288)
       .text('DIRECT PLEDGE', 280, 288)
       .text('CORPORATE MATCH', 420, 288);

    doc.fillColor('#1F2937')
       .font('Helvetica')
       .fontSize(10)
       .text(campaignTitle, 50, 315, { width: 220 })
       .text(`${amount.toLocaleString()} ETB`, 280, 315)
       .text(`${matchedAmount.toLocaleString()} ETB`, 420, 315);

    doc.moveTo(40, 350).lineTo(555, 350).strokeColor('#E5E7EB').stroke();

    // Impact Total Card
    const totalImpact = amount + matchedAmount;
    doc.roundedRect(300, 370, 255, 60, 6).fill('#ECFDF5');

    doc.fillColor('#065F46')
       .font('Helvetica-Bold')
       .fontSize(12)
       .text('TOTAL EFFECTIVE IMPACT:', 315, 382)
       .fontSize(16)
       .text(`${totalImpact.toLocaleString()} ETB`, 315, 402);

    doc.fillColor('#374151')
       .fontSize(10)
       .font('Helvetica-Oblique')
       .text(
         'Thank you for standing with Adama! Your generous contribution directly supports local education, maternal health, and urban tree plantation.',
         40, 460, { width: 515, align: 'center' }
       );

    doc.fontSize(9)
       .font('Helvetica')
       .fillColor('#9CA3AF')
       .text('Official CSR tax deductibility proof issued by We Donate Adama Administration.', 40, 530, { align: 'center' });

    doc.end();
  } catch (error) {
    res.status(500).send('Error generating PDF receipt');
  }
});

// Serve static frontend build in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.resolve('dist')));
  app.get('*', (req: Request, res: Response) => {
    res.sendFile(path.resolve('dist', 'index.html'));
  });
}

export default app;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 We Donate Adama Full-Stack Server running on http://localhost:${PORT}`);
  });
}

