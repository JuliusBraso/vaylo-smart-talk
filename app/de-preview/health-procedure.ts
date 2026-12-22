export const HEALTH_SITUATIONS = ["stay", "first", "unclear"] as const;

export type HealthSituation = (typeof HEALTH_SITUATIONS)[number];

export const HEALTH_STEPS = ["choose", "task"] as const;

export type HealthStep = (typeof HEALTH_STEPS)[number];

export type HealthLinkKey = "lawChoice" | "employerDuty" | "list" | "advice";

export type HealthLink = Readonly<{
  key: HealthLinkKey;
  href: string;
}>;

export const HEALTH_CHECK = {
  checked: "2026-12-13",
  listPage: "https://www.gkv-spitzenverband.de/krankenkassenliste.pdf",
  listTitle: "Krankenkassenliste",
  listFileDate: "2026-12-13",
  listMediaType: "application/pdf",
  lawChoice: "https://www.gesetze-im-internet.de/sgb_5/__175.html",
  employerDuty: "https://www.gesetze-im-internet.de/sgb_5/__198.html",
  advicePage: "https://www.bundesgesundheitsministerium.de/service/buergertelefon",
  advicePhone: "030 340 60 66-01",
} as const;

const link = (key: HealthLinkKey, href: string): HealthLink => ({ key, href });

export const HEALTH_TASKS: Record<HealthSituation, readonly HealthLink[]> = {
  stay: [link("lawChoice", HEALTH_CHECK.lawChoice), link("employerDuty", HEALTH_CHECK.employerDuty)],
  first: [link("list", HEALTH_CHECK.listPage), link("lawChoice", HEALTH_CHECK.lawChoice)],
  unclear: [link("advice", HEALTH_CHECK.advicePage)],
};
