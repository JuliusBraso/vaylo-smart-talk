export const FAMILY_SITUATIONS = ["online", "paper", "followup"] as const;

export type FamilySituation = (typeof FAMILY_SITUATIONS)[number];

export const FAMILY_STEPS = ["choose", "task"] as const;

export type FamilyStep = (typeof FAMILY_STEPS)[number];

export type FamilyLinkKey = "online" | "kg1" | "anlage" | "finder" | "upload";

export type FamilyLink = Readonly<{
  key: FamilyLinkKey;
  href: string;
}>;

export const FAMILY_CHECK = {
  checked: "2026-12-13",
  onlinePage: "https://www.arbeitsagentur.de/familie-und-kinder/infos-rund-um-kindergeld/kindergeld-anspruch-hoehe-dauer/kindergeld-antrag-starten",
  onlineTitle: "Familienkasse: Kindergeld-Antrag stellen",
  kg1: "https://www.arbeitsagentur.de/datei/kg1-antrag-kindergeld_ba036550.pdf",
  kg1Title: "Antrag auf Kindergeld",
  kg1Mark: "KG 1",
  anlage: "https://www.arbeitsagentur.de/datei/kg1-anlagekind_ba033765.pdf",
  anlageTitle: "Anlage Kind zum Antrag auf Kindergeld",
  anlageMark: "KG 1 AnK",
  documentLanguage: "de",
  uploadPage: "https://web.arbeitsagentur.de/opal/kgo-veraenderung-ui/mitteilungstyp",
  uploadTitle: "Mitteilung an die Familienkasse",
  finder: "https://web.arbeitsagentur.de/portal/dienststellensuche/?in=familienkassen",
} as const;

const link = (key: FamilyLinkKey, href: string): FamilyLink => ({ key, href });

export const FAMILY_TASKS: Record<FamilySituation, readonly FamilyLink[]> = {
  online: [link("online", FAMILY_CHECK.onlinePage)],
  paper: [link("kg1", FAMILY_CHECK.kg1), link("anlage", FAMILY_CHECK.anlage), link("finder", FAMILY_CHECK.finder)],
  followup: [link("upload", FAMILY_CHECK.uploadPage)],
};
