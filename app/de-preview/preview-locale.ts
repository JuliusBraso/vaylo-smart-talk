export const PREVIEW_LOCALES = ["de", "sk", "en"] as const;

export type PreviewLocale = (typeof PREVIEW_LOCALES)[number];

export const LANGUAGE_OPTIONS: readonly { id: PreviewLocale; label: string }[] = [
  { id: "de", label: "Deutsch" },
  { id: "sk", label: "Slovenčina" },
  { id: "en", label: "English" },
];

export function previewLocaleFrom(value: string | null | undefined): PreviewLocale {
  if (value === "de" || value === "sk" || value === "en") return value;
  return "de";
}
