import type { HousingAction, HousingRecord } from "./housing-coverage";

const PORTAL = "https://www.bayernportal.de";
const AN = `${PORTAL}/dokumente/leistung/8444082781`;
const AB = `${PORTAL}/dokumente/leistung/846323559210`;
const CHECKED = "2026-12-15";
const ARRIVAL_WITHHELD = "Die elektronische Anmeldung zeigt die bei der bisherigen Meldebehörde gespeicherten Daten. Für die erste Anmeldung nach dem Zuzug aus dem Ausland bleibt die persönliche Anmeldung bei der genannten Stelle.";

type DistrictMunicipality = Readonly<{
  ags: string;
  office: string;
  leaveOffice?: string;
  query: string;
  ewa?: string;
  leaveOnline?: string;
  appointment?: string;
  confirmation?: string;
}>;

const DISTRICT: readonly DistrictMunicipality[] = [
  { ags: "09174111", office: "Markt Altomünster - Bürgerbüro", query: "plz=85250&behoerde=28664366496&gemeinde=510302111673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1741110", leaveOnline: "https://serviceportal.komuna.net/altomuenster/rsp/abmeldunginsausland/start" },
  { ags: "09174113", office: "Gemeinde Bergkirchen - Einwohnermeldeamt/Bürgerbüro", query: "plz=85232&behoerde=38664296511&gemeinde=392857672673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1741130", leaveOnline: "https://www.buergerservice-portal.de/bayern/bergkirchen/bsp_abmeldung_ausland/" },
  { ags: "09174115", office: "Große Kreisstadt Dachau", query: "plz=85221&behoerde=76553503442&gemeinde=359302118673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1741150", leaveOnline: "https://www.buergerservice-portal.de/bayern/dachau/bsp_abmeldung_ausland/" },
  { ags: "09174118", office: "Gemeinde Erdweg", query: "plz=85253&behoerde=45219689546&gemeinde=527079888673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1741180", leaveOnline: "https://serviceportal.komuna.net/erdweg/rsp/abmeldunginsausland/start" },
  { ags: "09174121", office: "Gemeinde Haimhausen - Bürgerbüro", query: "plz=85778&behoerde=34330643580&gemeinde=053857595675", ewa: "https://wohnsitzanmeldung.gov.de/?b=1741210", leaveOnline: "https://serviceportal.komuna.net/haimhausen/rsp/abmeldunginsausland/start" },
  { ags: "09174122", office: "Gemeinde Hebertshausen - Bürgerbüro (Einwohnermeldeamt, Steuer- und Gewerbeamt, Friedhofsverwaltung)", query: "plz=85241&behoerde=70552845584&gemeinde=459968780673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1741220", leaveOnline: "https://www.buergerservice-portal.de/bayern/hebertshausen/bsp_abmeldung_ausland/" },
  { ags: "09174126", office: "Gemeinde Karlsfeld", query: "plz=85757&behoerde=34886078606&gemeinde=986746487674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1741260", leaveOnline: "https://www.buergerservice-portal.de/bayern/karlsfeld/bsp_abmeldung_ausland/" },
  { ags: "09174131", office: "Markt Markt Indersdorf", query: "plz=85229&behoerde=37441499635&gemeinde=376079895673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1741310", leaveOnline: "https://www.buergerservice-portal.de/bayern/marktindersdorf/bsp_abmeldung_ausland/" },
  { ags: "09174135", office: "Gemeinde Odelzhausen", query: "plz=85235&behoerde=76219122668&gemeinde=409635449673", ewa: "https://serviceportal.komuna.net/odelzhausen_gem/rsp/anmeldungnew/start?x=1617894", leaveOnline: "https://serviceportal.komuna.net/odelzhausen_gem/rsp/abmeldungnew/start?x=1617894" },
  { ags: "09174136", office: "Gemeinde Petershausen - Bürgerbüro", query: "plz=85238&behoerde=80885756675&gemeinde=443191003673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1741360" },
  { ags: "09174137", office: "Gemeinde Pfaffenhofen a.d.Glonn", query: "plz=85235&behoerde=64774641676&gemeinde=426413226673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1741370" },
  { ags: "09174141", office: "Gemeinde Röhrmoos", query: "plz=85244&behoerde=63330090699&gemeinde=476746557673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1741410" },
  { ags: "09174143", office: "Gemeinde Schwabhausen - Einwohnermeldeamt", query: "plz=85247&behoerde=90774459715&gemeinde=493524334673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1741430", leaveOnline: "https://www.buergerservice-portal.de/bayern/schwabhausen/bsp_abmeldung_ausland/" },
  { ags: "09174146", office: "Gemeinde Sulzemoos - Einwohnermeldeamt", query: "plz=85254&behoerde=51774382732&gemeinde=577413219673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1741460", leaveOnline: "https://serviceportal.komuna.net/sulzemoos/rsp/abmeldungnew/start?x=1618004" },
  { ags: "09174147", office: "Gemeinde Hilgertshausen-Tandern", query: "plz=86567&behoerde=73886155589&gemeinde=161190877676", ewa: "https://wohnsitzanmeldung.gov.de/?b=1741470", leaveOnline: "https://www.buergerservice-portal.de/bayern/hilgertshausentandern/bsp_abmeldung_ausland/" },
  { ags: "09174150", office: "Gemeinde Vierkirchen", query: "plz=85256&behoerde=64440960751&gemeinde=0154746711-67", ewa: "https://wohnsitzanmeldung.gov.de/?b=1741500", leaveOnline: "https://serviceportal.komuna.net/vierkirchen/rsp/abmeldunginsausland/start" },
  { ags: "09174151", office: "Gemeinde Weichs - Bürgerbüro", query: "plz=85258&behoerde=86552033759&gemeinde=560635442673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1741510", leaveOnline: "https://www.buergerservice-portal.de/bayern/weichs/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  if (item.appointment) actions.push({ key: "appointment", kind: "appointment", href: item.appointment });
  if (item.confirmation) actions.push({ key: "confirmation", kind: "pdf", href: item.confirmation });
  return actions;
}

export function landkreisDachauRecords(): HousingRecord[] {
  return DISTRICT.flatMap((item) => {
    const registration = `${AN}?${item.query}`;
    const deregistration = `${AB}?${item.query}`;
    const shared = {
      id: item.ags,
      ags: item.ags,
      status: "verified" as const,
      checked: CHECKED,
    };
    const leaveActions: HousingAction[] = [page(deregistration)];
    if (item.appointment) leaveActions.push({ key: "appointment", kind: "appointment", href: item.appointment });
    if (item.leaveOnline) leaveActions.push({ key: "online", kind: "online", href: item.leaveOnline });
    return [
      {
        ...shared,
        situation: "arrival" as const,
        office: item.office,
        localName: "Wohnsitz; Anmeldung",
        sourceUrl: registration,
        sourceTitle: "Wohnsitz; Anmeldung",
        actions: registerActions(item, false),
        withheld: ARRIVAL_WITHHELD,
      },
      {
        ...shared,
        situation: "same" as const,
        office: item.office,
        localName: "Wohnsitz; Anmeldung",
        sourceUrl: registration,
        sourceTitle: "Wohnsitz; Anmeldung",
        actions: registerActions(item, true),
      },
      {
        ...shared,
        situation: "other" as const,
        office: item.office,
        localName: "Wohnsitz; Anmeldung",
        sourceUrl: registration,
        sourceTitle: "Wohnsitz; Anmeldung",
        actions: registerActions(item, true),
      },
      {
        ...shared,
        situation: "leave" as const,
        office: item.leaveOffice ?? item.office,
        localName: "Wohnsitz; Abmeldung",
        sourceUrl: deregistration,
        sourceTitle: "Wohnsitz; Abmeldung",
        actions: leaveActions,
      },
    ];
  });
}
