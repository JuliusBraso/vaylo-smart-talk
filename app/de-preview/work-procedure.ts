export const WORK_SITUATIONS = ["ending", "ended", "registered"] as const;

export type WorkSituation = (typeof WORK_SITUATIONS)[number];

export const WORK_STEPS = ["choose", "task"] as const;

export type WorkStep = (typeof WORK_STEPS)[number];

export type WorkLinkKey =
  | "suchendPage"
  | "suchendOnline"
  | "suchendPhone"
  | "suchendAppointment"
  | "finder"
  | "losPage"
  | "losOnline"
  | "antragOnline"
  | "stepsPage"
  | "leaflet";

export type WorkLink = Readonly<{
  key: WorkLinkKey;
  href: string;
  login: boolean;
}>;

export const WORK_CHECK = {
  checked: "2026-12-13",
  publisher: "Bundesagentur für Arbeit",
  scope: "An adult who lives and works in Germany, whose employment is ending or has ended, and who has no follow-up job. Not a cross-border case, not a review of whether a dismissal is valid, and not Jobcenter or Bürgergeld.",
  suchendPage: "https://www.arbeitsagentur.de/arbeitslos-arbeit-finden/arbeitslosengeld/ihre-schritte-wenn-sie-arbeitslos-werden/wie-sie-sich-arbeitsuchend-melden",
  losPage: "https://www.arbeitsagentur.de/arbeitslos-arbeit-finden/arbeitslosengeld/ihre-schritte-wenn-sie-arbeitslos-werden/wie-sie-sich-arbeitslos-melden",
  stepsPage: "https://www.arbeitsagentur.de/arbeitslos-arbeit-finden/arbeitslosengeld/ihre-schritte-wenn-sie-arbeitslos-werden",
  suchendOnline: "https://www.arbeitsagentur.de/arbeitslos-melden/pd/arbeitsuchendmeldung?reglevel=pin",
  losOnline: "https://www.arbeitsagentur.de/arbeitslos-melden/pd?reglevel=pin",
  antragOnline: "https://web.arbeitsagentur.de/alg-prod/ui/pd",
  finder: "https://web.arbeitsagentur.de/portal/dienststellensuche/?in=arbeitsagenturen",
  appointment: "https://web.arbeitsagentur.de/portal/terminvereinbarung/pc/agenturen/anliegenauswahl",
  phone: "tel:08004555500",
  leaflet: "https://www.arbeitsagentur.de/datei/merkblatt-fuer-arbeitslose_ba036520.pdf",
} as const;

const page = (key: WorkLinkKey, href: string, login = false): WorkLink => ({ key, href, login });

export const WORK_TASKS: Record<WorkSituation, readonly WorkLink[]> = {
  ending: [
    page("suchendPage", WORK_CHECK.suchendPage),
    page("suchendOnline", WORK_CHECK.suchendOnline, true),
    page("suchendPhone", WORK_CHECK.phone),
    page("suchendAppointment", WORK_CHECK.appointment),
    page("finder", WORK_CHECK.finder),
  ],
  ended: [
    page("losPage", WORK_CHECK.losPage),
    page("losOnline", WORK_CHECK.losOnline, true),
    page("finder", WORK_CHECK.finder),
    page("leaflet", WORK_CHECK.leaflet),
  ],
  registered: [
    page("stepsPage", WORK_CHECK.stepsPage),
    page("antragOnline", WORK_CHECK.antragOnline, true),
  ],
};
