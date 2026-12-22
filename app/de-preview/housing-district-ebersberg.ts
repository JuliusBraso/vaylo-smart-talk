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
  { ags: "09175111", office: "Gemeinde Anzing", query: "plz=85646&behoerde=13219913498&gemeinde=718302055674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751110", leaveOnline: "https://www.buergerservice-portal.de/bayern/anzing/bsp_abmeldung_ausland/" },
  { ags: "09175112", office: "Verwaltungsgemeinschaft Aßling - Einwohnermeldeamt", query: "plz=85617&behoerde=48108791500&gemeinde=567302062674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751129", leaveOnline: "https://serviceportal.komuna.net/assling/rsp/abmeldunginsausland/start" },
  { ags: "09175113", office: "Verwaltungsgemeinschaft Glonn", query: "plz=85625&behoerde=02442094507&gemeinde=617635393674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751219", leaveOnline: "https://serviceportal.komuna.net/glonn/rsp/abmeldunginsausland/start" },
  { ags: "09175114", office: "Verwaltungsgemeinschaft Glonn", query: "plz=85567&behoerde=94997585520&gemeinde=416302069674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751219", leaveOnline: "https://serviceportal.komuna.net/glonn/rsp/abmeldunginsausland/start" },
  { ags: "09175115", office: "Stadt Ebersberg", query: "plz=85560&behoerde=93331280442&gemeinde=399524292674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751150", leaveOnline: "https://serviceportal.komuna.net/ebersberg/rsp/abmeldunginsausland/start" },
  { ags: "09175116", office: "Verwaltungsgemeinschaft Glonn", query: "plz=85658&behoerde=08330825541&gemeinde=802190940674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751219", leaveOnline: "https://serviceportal.komuna.net/glonn/rsp/abmeldunginsausland/start" },
  { ags: "09175118", office: "Gemeinde Forstinning - Bürgerservice, Abfallwirtschaft, Friedhofsverwaltung", query: "plz=85661&behoerde=68664086556&gemeinde=835746494674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751180", leaveOnline: "https://www.buergerservice-portal.de/bayern/forstinning/bsp_abmeldung_ausland/" },
  { ags: "09175119", office: "Verwaltungsgemeinschaft Aßling - Einwohnermeldeamt", query: "plz=83553&behoerde=52552971557&gemeinde=835968948669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751129", leaveOnline: "https://serviceportal.komuna.net/assling/rsp/abmeldunginsausland/start" },
  { ags: "09175121", office: "Verwaltungsgemeinschaft Glonn", query: "plz=85625&behoerde=59886253568&gemeinde=634413170674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751219", leaveOnline: "https://serviceportal.komuna.net/glonn/rsp/abmeldunginsausland/start" },
  { ags: "09175122", office: "Stadt Grafing b.München - Einwohnermeldeamt, Gewerbeamt, Passamt", query: "plz=85567&behoerde=46997921448&gemeinde=1043968892-67", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751220", leaveOnline: "https://formular.komuna.net/intelliform/forms/grafing/verwaltung/pool/abmeldung-ausland/index?x=1627764" },
  { ags: "09175123", office: "Gemeinde Hohenlinden - Einwohnermeldeamt", query: "plz=85664&behoerde=76552803593&gemeinde=869302048674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751230", leaveOnline: "https://serviceportal.komuna.net/hohenlinden/rsp/abmeldunginsausland/start" },
  { ags: "09175124", office: "Markt Kirchseeon", query: "plz=85614&behoerde=72441604612&gemeinde=550524285674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751240", leaveOnline: "https://serviceportal.komuna.net/kirchseeon/rsp/abmeldunginsausland/start" },
  { ags: "09175127", office: "Markt Markt Schwaben - Bürger und Soziales", query: "plz=85570&behoerde=87774830635&gemeinde=449857623674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751270", leaveOnline: "https://serviceportal.komuna.net/marktschwaben/rsp/abmeldunginsausland/start" },
  { ags: "09175128", office: "Verwaltungsgemeinschaft Glonn", query: "plz=85665&behoerde=95108112646&gemeinde=886079825674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751219", leaveOnline: "https://serviceportal.komuna.net/glonn/rsp/abmeldunginsausland/start" },
  { ags: "09175131", office: "Verwaltungsgemeinschaft Glonn", query: "plz=85667&behoerde=73552474664&gemeinde=902857602674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751219", leaveOnline: "https://serviceportal.komuna.net/glonn/rsp/abmeldunginsausland/start" },
  { ags: "09175132", office: "Gemeinde Vaterstetten", query: "plz=85591&behoerde=63774298750&gemeinde=584079839674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751320", leaveOnline: "https://www.buergerservice-portal.de/bayern/vaterstetten/bsp_abmeldung_ausland/" },
  { ags: "09175133", office: "Gemeinde Pliening", query: "plz=85652&behoerde=84219066680&gemeinde=751857609674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751330", leaveOnline: "https://serviceportal.komuna.net/pliening/rsp/abmeldunginsausland/start" },
  { ags: "09175135", office: "Gemeinde Poing - Sachgebiet 1.2 - Bürgerbüro", query: "plz=85586&behoerde=34552397681&gemeinde=500190954674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751350", leaveOnline: "https://serviceportal.komuna.net/poing/rsp/abmeldungnew/start?x=1627894" },
  { ags: "09175136", office: "Verwaltungsgemeinschaft Aßling - Einwohnermeldeamt", query: "plz=83550&behoerde=77441919544&gemeinde=819191171669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751129", leaveOnline: "https://serviceportal.komuna.net/assling/rsp/abmeldunginsausland/start" },
  { ags: "09175137", office: "Gemeinde Steinhöring - Einwohnermeldeamt, Passamt, Gewerbeamt", query: "plz=85643&behoerde=32329957728&gemeinde=701524278674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1751370", leaveOnline: "https://serviceportal.komuna.net/steinhoering/rsp/abmeldunginsausland/start" },
  { ags: "09175139", office: "Gemeinde Zorneding", query: "plz=85604&behoerde=15996388779&gemeinde=516968731674", ewa: "https://www.buergerservice-portal.de/bayern/zorneding/bsp_wohnsitzanmeldung/" },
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

export function landkreisEbersbergRecords(): HousingRecord[] {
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
