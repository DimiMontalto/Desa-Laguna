CREATE TABLE brochure_leads (
  id TEXT PRIMARY KEY NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  interest TEXT NOT NULL CHECK (interest IN ('rental', 'personal', 'both')),
  locale TEXT NOT NULL CHECK (locale IN ('fr', 'en')),
  attribution TEXT NOT NULL,
  created_date TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'nouveau' CHECK (status IN ('nouveau', 'envoye'))
);

CREATE INDEX brochure_leads_created_idx ON brochure_leads (created_date DESC, id DESC);
