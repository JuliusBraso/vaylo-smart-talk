export const TAX_SITUATIONS = ["recent", "overdue", "lost"] as const;

export type TaxSituation = (typeof TAX_SITUATIONS)[number];

export const TAX_STEPS = ["choose", "task"] as const;

export type TaxStep = (typeof TAX_STEPS)[number];

export type TaxLinkKey = "service" | "form";

export type TaxLink = Readonly<{
  key: TaxLinkKey;
  href: string;
}>;

export const TAX_CHECK = {
  checked: "2026-12-13",
  publisher: "Bundeszentralamt für Steuern",
  servicePage: "https://online.portal.bzst.de/SharedDocs/Leistungsbeschreibung/DE/erneute_mitteilung_der_ID-Nr.html",
  serviceTitle: "Steueridentifikationsnummer erhalten",
  formPage: "https://www.elster.de/bportal/formulare-leistungen/alleformulare/idnr?locale=de_DE",
  formTitle: "Erneute Mitteilung der steuerlichen Identifikationsnummer (IdNr)",
  formRequiresLogin: false,
  portalFormRequiresLogin: true,
} as const;

const link = (key: TaxLinkKey, href: string): TaxLink => ({ key, href });

export const TAX_TASKS: Record<TaxSituation, readonly TaxLink[]> = {
  recent: [link("service", TAX_CHECK.servicePage)],
  overdue: [link("service", TAX_CHECK.servicePage), link("form", TAX_CHECK.formPage)],
  lost: [link("service", TAX_CHECK.servicePage), link("form", TAX_CHECK.formPage)],
};
