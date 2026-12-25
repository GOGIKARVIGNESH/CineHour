export const genres = {
  28: "Action", 12: "Adventure", 16: "Animation", 35: "Comedy", 80: "Crime",
  99: "Documentary", 18: "Drama", 10751: "Family", 14: "Fantasy", 36: "History",
  27: "Horror", 10402: "Music", 9648: "Mystery", 10749: "Romance", 878: "Science fiction",
  10770: "TV movie", 53: "Thriller", 10752: "War", 37: "Western", 10759: "Action & Adventure",
  10762: "Kids", 10763: "News", 10764: "Reality", 10765: "Sci-Fi & Fantasy",
  10766: "Soap", 10767: "Talk", 10768: "War & Politics",
} as Record<number, string>;

export const languages = {
  te: "Telugu", ta: "Tamil", hi: "Hindi", ml: "Malayalam", kn: "Kannada", bn: "Bengali",
  mr: "Marathi", pa: "Punjabi", gu: "Gujarati", as: "Assamese", or: "Odia", ur: "Urdu",
  en: "English", ko: "Korean", ja: "Japanese", fr: "French", es: "Spanish", zh: "Chinese",
  it: "Italian", de: "German", pt: "Portuguese", fa: "Persian", ar: "Arabic", ru: "Russian",
  tr: "Turkish", th: "Thai", sv: "Swedish", da: "Danish", id: "Indonesian", pl: "Polish",
} as Record<string, string>;

export const countries = {
  IN: "India", US: "United States", GB: "United Kingdom", CA: "Canada", AU: "Australia",
  NZ: "New Zealand", KR: "South Korea", JP: "Japan", FR: "France", ES: "Spain", IT: "Italy",
  DE: "Germany", BR: "Brazil", MX: "Mexico", AR: "Argentina", CN: "China", HK: "Hong Kong",
  TW: "Taiwan", TH: "Thailand", IR: "Iran", ID: "Indonesia", TR: "Türkiye", SE: "Sweden",
  DK: "Denmark", NO: "Norway", PL: "Poland", NL: "Netherlands", IE: "Ireland",
  SG: "Singapore", ZA: "South Africa", AE: "United Arab Emirates", PH: "Philippines",
} as Record<string, string>;

export const providers = { 8: "Netflix", 119: "Prime Video", 337: "Disney+", 350: "Apple TV+", 384: "HBO Max", 2336: "JioHotstar", 237: "SonyLIV", 232: "ZEE5", 11: "MUBI", 15: "Hulu", 2: "Apple TV Store", 3: "Google Play Movies" } as Record<number, string>;

export type Kind = "movie" | "tv";
export type Title = {
  id: number; kind: Kind; name: string; date: string; poster: string | null; backdrop: string | null;
  overview: string; genres: number[]; language: string; countries: string[]; rating: number;
  votes: number; popularity: number; runtime?: number; people?: number[]; tagline?: string;
};

export function imagePath(path?: string | null, width = "w500") {
  return path && /^\/[\w.-]+\.(jpg|png|webp)$/i.test(path) ? `https://image.tmdb.org/t/p/${width}${path}` : undefined;
}

export const titlePath = (kind: Kind, id: number) => `/${kind === "movie" ? "movie" : "series"}/${id}`;
export const titleKey = (title: Pick<Title, "kind" | "id">) => `${title.kind}:${title.id}`;
export const yearOf = (date: string) => date ? date.slice(0, 4) : "";

export function languageName(code: string) {
  if (!code) return "Unknown language";
  return languages[code] ?? new Intl.DisplayNames(["en"], { type: "language", fallback: "code" }).of(code) ?? code;
}
