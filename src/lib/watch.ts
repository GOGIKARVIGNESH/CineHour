export const providerGroups = [
  ["flatrate", "Subscription"], ["free", "Free"], ["ads", "With ads"], ["rent", "Rent"], ["buy", "Buy"],
] as const;

export type ProviderGroup = (typeof providerGroups)[number][0];
export type WatchService = { provider_id: number; provider_name: string; logo_path?: string | null };
export type WatchOptions = {
  state: "available" | "empty" | "unavailable" | "unsupported" | "error";
  groups?: Partial<Record<ProviderGroup, WatchService[]>>;
  link?: string;
};
