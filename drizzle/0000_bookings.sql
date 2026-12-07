CREATE TABLE bookings (
  id TEXT PRIMARY KEY NOT NULL,
  reference TEXT UNIQUE NOT NULL,
  created_date TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('nouveau', 'confirme', 'annule')),
  details TEXT NOT NULL
);
