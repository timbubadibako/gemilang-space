-- Business Leads & Inquiries table for Gemilang Space
-- Captures submissions from /contact form and EstimateDrawer

CREATE TABLE IF NOT EXISTS public.business_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source TEXT NOT NULL DEFAULT 'contact_form' CHECK (source IN ('contact_form', 'estimator_drawer', 'manual')),
  name TEXT NOT NULL,
  email TEXT,
  whatsapp TEXT,
  company TEXT,
  service_interest TEXT,
  budget_estimate TEXT,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'proposal', 'won', 'lost')),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_business_leads_status ON public.business_leads (status);
CREATE INDEX IF NOT EXISTS idx_business_leads_created_at ON public.business_leads (created_at DESC);

ALTER TABLE public.business_leads ENABLE ROW LEVEL SECURITY;

-- Public visitors can submit leads (INSERT only)
DROP POLICY IF EXISTS "Allow public insert business_leads" ON public.business_leads;
CREATE POLICY "Allow public insert business_leads"
  ON public.business_leads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Service role bypasses RLS automatically; block anon SELECT/UPDATE/DELETE
DROP POLICY IF EXISTS "Allow service role full access business_leads" ON public.business_leads;
CREATE POLICY "Allow service role full access business_leads"
  ON public.business_leads
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);
