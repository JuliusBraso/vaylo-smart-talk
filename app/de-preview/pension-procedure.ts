export const PENSION_SITUATIONS = ["record", "clarify", "apply"] as const;

export type PensionSituation = (typeof PENSION_SITUATIONS)[number];

export const PENSION_STEPS = ["choose", "task"] as const;

export type PensionStep = (typeof PENSION_STEPS)[number];

export type PensionLinkKey = "verlauf" | "konten" | "online" | "pdf" | "advice" | "abroad";

export type PensionLink = Readonly<{
  key: PensionLinkKey;
  href: string;
}>;

export const PENSION_CHECK = {
  checked: "2026-12-13",
  verlaufFrom: "https://www.deutsche-rentenversicherung.de/DRV/DE/Online-Services/informationen_anfordern",
  verlaufPage: "https://www.eservice-drv.de/SelfServiceWeb/",
  verlaufChoice: "Versicherungsverlauf",
  r0100Page: "https://www.deutsche-rentenversicherung.de/SharedDocs/Formulare/DE/_pdf/R0100.html",
  r0100Online: "https://www.eservice-drv.de/eantrag/hinweis-ohne-karte-direkt.seam?formular=r0100",
  r0100Pdf: "https://www.deutsche-rentenversicherung.de/SharedDocs/Formulare/DE/_pdf/R0100.pdf?__blob=publicationFile&v=25",
  r0100Version: "35",
  r0100Stand: "01.07.2026",
  r0100Title: "Antrag auf Versichertenrente",
  v0100Page: "https://www.deutsche-rentenversicherung.de/SharedDocs/Formulare/DE/_pdf/V0100.html",
  v0100Online: "https://www.eservice-drv.de/eantrag/hinweis-ohne-karte-direkt.seam?formular=v0100",
  v0100Pdf: "https://www.deutsche-rentenversicherung.de/SharedDocs/Formulare/DE/_pdf/V0100.pdf?__blob=publicationFile&v=11",
  v0100Version: "21",
  v0100Stand: "02.03.2026",
  v0100Title: "Antrag auf Kontenklärung",
  advicePage: "https://www.deutsche-rentenversicherung.de/DRV/DE/Beratung-und-Kontakt/beratung-und-kontakt_node",
  abroadPage: "https://www.deutsche-rentenversicherung.de/DRV/DE/Rente/Ausland",
  documentLanguage: "de",
} as const;

const link = (key: PensionLinkKey, href: string): PensionLink => ({ key, href });

export const PENSION_TASKS: Record<PensionSituation, readonly PensionLink[]> = {
  record: [link("verlauf", PENSION_CHECK.verlaufPage), link("abroad", PENSION_CHECK.abroadPage)],
  clarify: [link("konten", PENSION_CHECK.v0100Online), link("abroad", PENSION_CHECK.abroadPage)],
  apply: [
    link("online", PENSION_CHECK.r0100Online),
    link("pdf", PENSION_CHECK.r0100Pdf),
    link("advice", PENSION_CHECK.advicePage),
    link("abroad", PENSION_CHECK.abroadPage),
  ],
};
