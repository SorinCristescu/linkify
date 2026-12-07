export const NAV_LINKS = [
  { href: "/customers", label: "Customers" },
  { href: "/pricing", label: "Pricing" },
  { href: "/resources", label: "Resources" },
] as const;

// Shown only to signed-in users.
export const DASHBOARD_LINK = { href: "/dashboard", label: "Dashboard" };
