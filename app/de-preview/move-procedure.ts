import { housingRecord } from "./housing-coverage";
import type { AnmeldungProcedureId } from "./municipality-search";

export const MOVE_SITUATIONS = ["same", "other", "leave"] as const;

export type MoveSituation = (typeof MOVE_SITUATIONS)[number];

export const MOVE_STEPS = ["choose", "place", "office"] as const;

export type MoveStep = (typeof MOVE_STEPS)[number];

export type MoveAct = "register" | "leave";

export type MoveExtraKey = "online" | "appointment" | "confirmation" | "registrationForm" | "abmeldungForm" | "related";

export type MoveExtra = Readonly<{
  key: MoveExtraKey;
  href: string;
  kind: "online" | "appointment" | "pdf" | "information";
  label?: Readonly<{ de: string; sk: string; en: string }>;
  note?: Readonly<{ de: string; sk: string; en: string }>;
}>;

export type MoveOffice = Readonly<{
  id: string;
  officeName: string;
  act: MoveAct;
  href: string;
  kind: "information";
  localName: string;
  extras: readonly MoveExtra[];
  withheld?: string;
  sourceTitle?: string;
  checked?: string;
  label?: Readonly<{ de: string; sk: string; en: string }>;
  list?: boolean;
  listNote?: string;
}>;

export function isNamedMoveOffice(id: string): id is AnmeldungProcedureId {
  return id === "berlin" || id === "weiltingen" || id === "muenchen" || id === "hamburg";
}

export const MOVE_LAW = {
  bmg: "https://www.gesetze-im-internet.de/bmg/__17.html",
  several: "https://www.gesetze-im-internet.de/bmg/__21.html",
} as const;

export const MOVE_REGISTER: Record<AnmeldungProcedureId, MoveOffice> = {
  berlin: {
    id: "berlin",
    act: "register",
    href: "https://service.berlin.de/dienstleistung/120686/",
    kind: "information",
    localName: "Wohnsitz - Alleinige Wohnung oder Hauptwohnung anmelden",
    extras: [
      {
        key: "online",
        href: "https://serviceportal.gemeinsamonline.de/Onlinedienste/Service/Entry/EWA",
        kind: "online",
      },
    ],
  },
  weiltingen: {
    id: "weiltingen",
    act: "register",
    href: "https://www.weiltingen.de/rathaus-service/buergerservice/dienstleistungen/365/wohnsitz-anmeldung",
    kind: "information",
    localName: "Wohnsitz, Anmeldung",
    extras: [],
  },
  muenchen: {
    id: "muenchen",
    act: "register",
    href: "https://stadt.muenchen.de/service/info/wohnsitzanmeldung/1063475/n0/",
    kind: "information",
    localName: "Wohnsitzanmeldung",
    extras: [
      { key: "online", href: "https://wohnsitzanmeldung.gov.de/", kind: "online" },
      {
        key: "appointment",
        href: "https://stadt.muenchen.de/buergerservice/terminvereinbarung.html#/services/1063475",
        kind: "appointment",
      },
      {
        key: "confirmation",
        href: "https://stadt.muenchen.de/dam/jcr:2c08134d-c663-452b-9eb5-3ce859ba5d37/Wohnungsgeberbestaetigung.pdf",
        kind: "pdf",
      },
    ],
  },
  hamburg: {
    id: "hamburg",
    act: "register",
    href: "https://www.hamburg.de/service/info/111114661/",
    kind: "information",
    localName: "Umzug innerhalb Hamburgs melden",
    extras: [
      { key: "online", href: "https://serviceportal.gemeinsamonline.de/Onlinedienste/Service/Entry/EWA", kind: "online" },
      { key: "appointment", href: "https://driveport.de/termine/?MA=1", kind: "appointment" },
      { key: "registrationForm", href: "https://fhh1.hamburg.de/Dibis/vordr/6700-13-barrierefrei_10-20.pdf", kind: "pdf" },
      { key: "confirmation", href: "https://fhh1.hamburg.de/Dibis/vordr/6700-25-barrierefrei.pdf", kind: "pdf" },
    ],
  },
};

export const MOVE_LEAVE: Record<AnmeldungProcedureId, MoveOffice> = {
  berlin: {
    id: "berlin",
    act: "leave",
    href: "https://service.berlin.de/dienstleistung/356639/",
    kind: "information",
    localName: "Wohnsitz - Alleinige Wohnung oder Hauptwohnung abmelden",
    extras: [
      {
        key: "online",
        href: "https://eww.berlin.de/buergerdienste/app/abmeldunghawaw",
        kind: "online",
      },
    ],
  },
  weiltingen: {
    id: "weiltingen",
    act: "leave",
    href: "https://www.weiltingen.de/rathaus-service/buergerservice/dienstleistungen/12466/wohnsitz-abmeldung",
    kind: "information",
    localName: "Wohnsitz, Abmeldung",
    extras: [],
  },
  muenchen: {
    id: "muenchen",
    act: "leave",
    href: "https://stadt.muenchen.de/service/info/burgerburo-orleansplatz/1064400/",
    kind: "information",
    localName: "Wohnsitz abmelden",
    extras: [
      {
        key: "online",
        href: "https://www.buergerservice-portal.de/bayern/muenchen/bsp_abmeldung_ausland",
        kind: "online",
      },
      {
        key: "abmeldungForm",
        href: "https://stadt.muenchen.de/dam/jcr:5508e695-231b-4a0d-a3c9-1858a3cf722c/Abmeldung_meldeschein.pdf",
        kind: "pdf",
      },
    ],
  },
  hamburg: {
    id: "hamburg",
    act: "leave",
    href: "https://www.hamburg.de/service/info/11404965/n0/",
    kind: "information",
    localName: "Wohnung abmelden",
    extras: [
      { key: "appointment", href: "https://driveport.de/termine/?MA=1", kind: "appointment" },
      { key: "abmeldungForm", href: "https://fhh1.hamburg.de/Dibis/vordr/6700-14-barrierefrei_09_2020.pdf", kind: "pdf" },
    ],
  },
};

export function moveAct(situation: MoveSituation): MoveAct {
  return situation === "leave" ? "leave" : "register";
}

export function keepsMunicipality(from: MoveSituation, to: MoveSituation): boolean {
  return (from === "leave") === (to === "leave");
}

export function moveOffice(ags: string, situation: MoveSituation): MoveOffice | null {
  const record = housingRecord(ags, situation);
  if (!record || record.status !== "verified") return null;
  const extras = record.actions.flatMap((action) => {
    if (action.key === "related") {
      return [{ key: "related" as const, href: action.href, kind: "information" as const, label: action.label, note: action.note }];
    }
    if (action.key !== "online" && action.key !== "appointment" && action.key !== "confirmation" && action.key !== "registrationForm" && action.key !== "abmeldungForm") return [];
    const kind = action.kind === "pdf" ? "pdf" : action.kind === "appointment" ? "appointment" : "online";
    return [{ key: action.key, href: action.href, kind }];
  });
  return {
    id: record.id,
    officeName: record.office,
    act: situation === "leave" ? "leave" : "register",
    href: record.sourceUrl,
    kind: "information",
    localName: record.localName,
    extras,
    withheld: record.withheld,
    sourceTitle: record.sourceTitle,
    checked: record.checked,
    label: record.actions.find((action) => action.key === "page")?.label,
    list: (record.ags === "08425137" && situation === "same")
      || (record.ags === "08116077" && situation === "leave")
      || (record.ags === "08117007" && situation === "leave"),
    listNote: record.ags === "08425137" && situation === "same"
      ? "illerSame"
      : record.ags === "08116077" && situation === "leave"
        ? "filderstadtLeave"
        : record.ags === "08117007" && situation === "leave"
          ? "ueberkingenLeave"
          : record.ags === "08126069" && situation === "same"
            ? "pfedelbachSame"
            : record.ags === "08125066" && situation === "same"
              ? "neckarwestheimSame"
              : record.ags === "08118070" && situation === "leave"
                ? "steinheimLeave"
                : record.ags === "08225115" && situation === "leave"
                  ? "schefflenzLeave"
                  : record.ags === "03153017" && situation === "leave"
                    ? "goslarLeave"
                    : record.ags === "05158024" && situation === "leave"
                      ? "mettmannLeave"
                      : record.ags === "05558012" && situation === "same"
                        ? "coesfeldSame"
                        : record.ags === "15085135" && situation === "same"
                          ? "halberstadtSame"
                          : record.ags === "15085135" && situation === "other"
                            ? "halberstadtOther"
                            : record.ags === "16064046" && situation === "same"
                              ? "muehlhausenSame"
                              : record.ags === "16064046" && situation === "other"
                                ? "muehlhausenOther"
                                : record.ags === "06533009" && situation === "same"
                                  ? "limburgSame"
                                  : record.ags === "06533009" && situation === "other"
                                    ? "limburgOther"
                                    : record.ags === "06438001" && situation === "same"
                                      ? "dietzenbachSame"
                                      : record.ags === "06438001" && situation === "other"
                                        ? "dietzenbachOther"
                                        : record.ags === "07339030" && situation === "same"
                                          ? "ingelheimSame"
                                          : record.ags === "07339030" && situation === "other"
                                            ? "ingelheimOther"
                                            : record.ags === "15088220" && situation === "same"
                                              ? "merseburgSame"
                                              : record.ags === "15088220" && situation === "other"
                                                ? "merseburgOther"
                                                : record.ags === "05566084" && situation === "same"
                                                  ? "steinfurtSame"
                                                  : record.ags === "07320000" && situation === "same"
                                                  ? "zweibrueckenSame"
                                                  : record.ags === "07320000" && situation === "leave"
                                                    ? "zweibrueckenLeave"
                                                  : record.ags === "01061046" && situation === "same"
                                                    ? "itzehoeSame"
                                                    : record.ags === "01061046" && situation === "other"
                                                      ? "itzehoeOther"
                                                      : record.ags === "03360025" && situation === "same"
                                                        ? "uelzenSame"
                                                        : record.ags === "03360025" && situation === "other"
                                                          ? "uelzenOther"
                                                          : record.ags === "12068320" && situation === "same"
                                                            ? "neuruppinSame"
                                                            : record.ags === "12068320" && situation === "other"
                                                              ? "neuruppinOther"
                                                              : record.ags === "15084355" && situation === "same"
                                                                ? "naumburgSame"
                                                                : record.ags === "15084355" && situation === "other"
                                                                  ? "naumburgOther"
                                                                  : record.ags === "15084355" && situation === "leave"
                                                                    ? "naumburgLeave"
                                                                  : record.ags === "10042113" && situation === "same"
                                                                    ? "merzigSame"
                                                                    : record.ags === "10042113" && situation === "other"
                                                                      ? "merzigOther"
                                                                      : record.ags === "06632002" && situation === "same"
                                                                        ? "badHersfeldSame"
                                                                        : record.ags === "06632002" && situation === "other"
                                                                          ? "badHersfeldOther"
                                                                          : record.ags === "06632002" && situation === "leave"
                                                                            ? "badHersfeldLeave"
                                                                            : undefined,
  };
}
