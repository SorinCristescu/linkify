// CONTEXT.md › Username: 3–30 chars of a-z 0-9 _ -. Reserved names are checked in onboarding (F9b).
const USERNAME = /^[a-z0-9_-]{3,30}$/;

export const normalizeUsername = (raw: string) => raw.trim().toLowerCase();

export const isValidUsername = (raw: string) =>
  USERNAME.test(normalizeUsername(raw));
