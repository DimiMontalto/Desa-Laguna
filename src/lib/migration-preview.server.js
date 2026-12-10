// Preview-only: no production database or identity integration.
export const env = Object.freeze({ DB: { prepare() { throw new Error("Database disabled in migration preview"); } } });
