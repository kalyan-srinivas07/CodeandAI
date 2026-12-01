export const industryProjectTypes = {
  healthcare: "Healthcare App",
  commerce: "Retail / Ecommerce App",
  startups: "Startup / MVP App",
  education: "Education / EdTech App",
  "real-estate": "Real Estate App",
  logistics: "Logistics / Field App",
  business: "Internal Business App",
} as const;

export type IndustryId = keyof typeof industryProjectTypes;

export function projectTypeForIndustry(industry: string | null | undefined) {
  if (!industry) return "";
  return industryProjectTypes[industry as IndustryId] ?? "";
}
