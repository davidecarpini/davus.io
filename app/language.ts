export type Route = { params: Promise<{ lang?: string[] }> };

export function language(lang?: string[]) {
  return lang?.[0] === "en" ? "en" : "it";
}
