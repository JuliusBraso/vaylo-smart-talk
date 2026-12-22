import type { HousingAction, HousingRecord } from "./housing-coverage";

const CHECKED = "2026-12-19";
const ARRIVAL_WITHHELD = "Die elektronische Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt. Es bleibt die persönliche Anmeldung bei der genannten Stelle.";

type DistrictMunicipality = Readonly<{
  ags: string;
  office: string;
  arrivalUrl: string;
  sameUrl: string;
  leaveUrl: string;
  arrivalTitle: string;
  sameTitle: string;
  leaveTitle: string;
  appointment?: string;
}>;

const DISTRICT: readonly DistrictMunicipality[] = [
  { ags: "08126011", office: "Einwohnermeldeamt [Gemeinde Bretzfeld]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=74626&ags=08126011", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=74626&ags=08126011", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=74626&ags=08126011", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08126020", office: "Hauptamt [Gemeinde Dörzbach]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=74677&ags=08126020", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=74677&ags=08126020", leaveUrl: "https://www.doerzbach.de/rathaus/wegweiser/verfahren/A/abmeldung-und-ummeldung-des-wohnsitzes-id_8/", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Abmeldung und Ummeldung des Wohnsitzes" },
  { ags: "08126028", office: "Stadt Forchtenberg", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=74670&ags=08126028", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=74670&ags=08126028", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=74670&ags=08126028", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08126039", office: "Bürgerservice [Stadt Ingelfingen]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=74653&ags=08126039", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=74653&ags=08126039", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=74653&ags=08126039", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08126045", office: "Stadt Krautheim", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=74238&ags=08126045", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=74238&ags=08126045", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=74238&ags=08126045", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08126046", office: "Bürgerbüro [Stadt Künzelsau]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=74653&ags=08126046", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=74653&ags=08126046", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=74653&ags=08126046", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08126047", office: "Gemeinde Kupferzell", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=74635&ags=08126047", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=74635&ags=08126047", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=74635&ags=08126047", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08126056", office: "Meldeamt [Gemeinde Mulfingen]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=74673&ags=08126056", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=74673&ags=08126056", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=74673&ags=08126056", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08126058", office: "Team Bürgerservices [Stadt Neuenstein]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=74632&ags=08126058", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=74632&ags=08126058", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=74632&ags=08126058", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08126060", office: "Stadt Niedernhall", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=74676&ags=08126060", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=74676&ags=08126060", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=74676&ags=08126060", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08126066", office: "Einwohnermeldeamt [Stadt Öhringen]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=74613&ags=08126066", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=74613&ags=08126066", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=74613&ags=08126066", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08126072", office: "Bürgerbüro [Gemeinde Schöntal]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=74214&ags=08126072", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=74214&ags=08126072", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=74214&ags=08126072", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08126085", office: "Stadt Waldenburg", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=74638&ags=08126085", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=74638&ags=08126085", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=74638&ags=08126085", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08126086", office: "Gemeinde Weißbach", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=74679&ags=08126086", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=74679&ags=08126086", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=74679&ags=08126086", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08126094", office: "Gemeinde Zweiflingen", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=74639&ags=08126094", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=74639&ags=08126094", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=74639&ags=08126094", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function extras(item: DistrictMunicipality): HousingAction[] {
  return item.appointment ? [{ key: "appointment", kind: "appointment", href: item.appointment }] : [];
}

const PFEDELBACH_ARRIVAL = "https://www.service-bw.de/zufi/leistungen/6014395?plz=74629&ags=08126069";
const PFEDELBACH_SAME = "https://www.pfedelbach.de/gemeinde-pfedelbach/neuigkeiten/aktuelles/1383/online-terminvereinbarung";
const PFEDELBACH_SAME_APPOINTMENT = "https://terraver.de/buchungsportal/pfedelbach";
const PFEDELBACH_LEAVE = "https://www.service-bw.de/zufi/leistungen/6015341?plz=74629&ags=08126069";

export function landkreisHohenloheRecords(): HousingRecord[] {
  const district = DISTRICT.flatMap((item) => {
    const shared = { id: item.ags, ags: item.ags, status: "verified" as const, office: item.office, checked: CHECKED };
    return [
      { ...shared, situation: "arrival" as const, localName: item.arrivalTitle, sourceUrl: item.arrivalUrl, sourceTitle: item.arrivalTitle, actions: [page(item.arrivalUrl)], withheld: ARRIVAL_WITHHELD },
      { ...shared, situation: "same" as const, localName: item.sameTitle, sourceUrl: item.sameUrl, sourceTitle: item.sameTitle, actions: [page(item.sameUrl), ...extras(item)] },
      { ...shared, situation: "other" as const, localName: item.arrivalTitle, sourceUrl: item.arrivalUrl, sourceTitle: item.arrivalTitle, actions: [page(item.arrivalUrl), ...extras(item)] },
      { ...shared, situation: "leave" as const, localName: item.leaveTitle, sourceUrl: item.leaveUrl, sourceTitle: item.leaveTitle, actions: [page(item.leaveUrl), ...extras(item)] },
    ];
  });
  const pfedelbach = { id: "08126069", ags: "08126069", status: "verified" as const, office: "Bürgerservice [Gemeinde Pfedelbach]", checked: CHECKED };
  return [
    ...district,
    { ...pfedelbach, situation: "arrival" as const, localName: "Wohnsitz als Hauptwohnsitz anmelden", sourceUrl: PFEDELBACH_ARRIVAL, sourceTitle: "Wohnsitz als Hauptwohnsitz anmelden", actions: [page(PFEDELBACH_ARRIVAL)], withheld: ARRIVAL_WITHHELD },
    { ...pfedelbach, situation: "same" as const, office: "Einwohnermeldeamt [Gemeinde Pfedelbach]", localName: "Wohnsitz ummelden", sourceUrl: PFEDELBACH_SAME, sourceTitle: "Online-Terminvereinbarung", actions: [page(PFEDELBACH_SAME), { key: "appointment", kind: "appointment", href: PFEDELBACH_SAME_APPOINTMENT }] },
    { ...pfedelbach, situation: "other" as const, localName: "Wohnsitz als Hauptwohnsitz anmelden", sourceUrl: PFEDELBACH_ARRIVAL, sourceTitle: "Wohnsitz als Hauptwohnsitz anmelden", actions: [page(PFEDELBACH_ARRIVAL)] },
    { ...pfedelbach, situation: "leave" as const, localName: "Wohnsitz abmelden", sourceUrl: PFEDELBACH_LEAVE, sourceTitle: "Wohnsitz abmelden", actions: [page(PFEDELBACH_LEAVE)] },
  ];
}
