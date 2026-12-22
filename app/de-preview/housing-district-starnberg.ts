import type { HousingAction, HousingRecord } from "./housing-coverage";

const PORTAL = "https://www.bayernportal.de";
const AN = `${PORTAL}/dokumente/leistung/8444082781`;
const AB = `${PORTAL}/dokumente/leistung/846323559210`;
const CHECKED = "2026-12-17";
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
  { ags: "09188113", office: "Gemeinde Berg", query: "plz=82335&behoerde=21219857510&gemeinde=336080175667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1881130", leaveOnline: "https://serviceportal.komuna.net/bergbsta/rsp/abmeldunginsausland/start" },
  { ags: "09188117", office: "Gemeinde Andechs", query: "plz=82346&behoerde=62886582497&gemeinde=386413506667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1881170" },
  { ags: "09188118", office: "Gemeinde Feldafing", query: "plz=82340&behoerde=16330769553&gemeinde=352857952667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1881180", leaveOnline: "https://www.buergerservice-portal.de/bayern/feldafing/bsp_abmeldung_ausland/" },
  { ags: "09188120", office: "Gemeinde Gauting", query: "plz=82131&behoerde=89441835562&gemeinde=715302426666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1881200", leaveOnline: "https://www.buergerservice-portal.de/bayern/gauting/bsp_abmeldung_ausland/" },
  { ags: "09188121", office: "Gemeinde Gilching", query: "plz=82205&behoerde=75997368567&gemeinde=832746865666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1881210", leaveOnline: "https://formular.komuna.net/intelliform/forms/gilching/verwaltung/pool/abmeldung-ausland/index?x=1757754" },
  { ags: "09188124", office: "Gemeinde Herrsching a.Ammersee", query: "plz=82211&behoerde=73219493588&gemeinde=092880772175", ewa: "https://wohnsitzanmeldung.gov.de/?b=1881240", leaveOnline: "https://www.buergerservice-portal.de/bayern/herrsching/bsp_abmeldung_ausland/" },
  { ags: "09188126", office: "Gemeinde Inning a.Ammersee", query: "plz=82266&behoerde=81219437600&gemeinde=983746858666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1881260", leaveOnline: "https://www.buergerservice-portal.de/bayern/inningammersee/bsp_abmeldung_ausland/" },
  { ags: "09188127", office: "Gemeinde Krailling", query: "plz=82152&behoerde=59663799618&gemeinde=765635757666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1881270", leaveOnline: "https://www.buergerservice-portal.de/bayern/krailling/bsp_abmeldung_ausland/" },
  { ags: "09188132", office: "Gemeinde Seefeld", query: "plz=82229&behoerde=09552222719&gemeinde=899857973666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1881320", leaveOnline: "https://serviceportal.komuna.net/seefeld/rsp/abmeldunginsausland/start" },
  { ags: "09188137", office: "Gemeinde Pöcking", query: "plz=82343&behoerde=17774620681&gemeinde=369635729667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1881370" },
  { ags: "09188139", office: "Stadt Starnberg", query: "plz=82319&behoerde=04664534460&gemeinde=302524621667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1881390", leaveOnline: "https://serviceportal.komuna.net/starnberg/rsp/abmeldunginsausland/start" },
  { ags: "09188141", office: "Gemeinde Tutzing", query: "plz=82327&behoerde=26218772744&gemeinde=319302398667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1881410", leaveOnline: "https://www.buergerservice-portal.de/bayern/tutzing/bsp_abmeldung_ausland/" },
  { ags: "09188144", office: "Gemeinde Weßling", query: "plz=82234&behoerde=06663120765&gemeinde=916635750666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1881440" },
  { ags: "09188145", office: "Gemeinde Wörthsee", query: "plz=82237&behoerde=97218625775&gemeinde=933413527666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1881450", leaveOnline: "https://www.buergerservice-portal.de/bayern/woerthsee/bsp_abmeldung_ausland/" },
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

export function landkreisStarnbergRecords(): HousingRecord[] {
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
