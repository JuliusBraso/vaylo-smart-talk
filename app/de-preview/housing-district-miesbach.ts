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
  { ags: "09182111", office: "Gemeinde Bad Wiessee", query: "plz=83707&behoerde=52108763506&gemeinde=339302258670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1821110", leaveOnline: "https://www.buergerservice-portal.de/bayern/badwiessee/bsp_abmeldung_ausland/" },
  { ags: "09182112", office: "Gemeinde Bayrischzell", query: "plz=83735&behoerde=86997641508&gemeinde=423191143670", leaveOnline: "https://serviceportal.komuna.net/bayrischzell/rsp/abmeldunginsausland/start" },
  { ags: "09182114", office: "Gemeinde Fischbachau", query: "plz=83730&behoerde=34441870555&gemeinde=456746697670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1821140", leaveOnline: "https://www.buergerservice-portal.de/bayern/fischbachau/bsp_abmeldung_ausland/" },
  { ags: "09182116", office: "Gemeinde Gmund a.Tegernsee", query: "plz=83703&behoerde=93441807568&gemeinde=322524481670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1821160", leaveOnline: "https://www.buergerservice-portal.de/bayern/gmund/bsp_abmeldung_ausland/" },
  { ags: "09182119", office: "Gemeinde Hausham", query: "plz=83734&behoerde=20219514584&gemeinde=406413366670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1821190", leaveOnline: "https://formular.komuna.net/intelliform/forms/hausham/verwaltung/pool/abmeldung-ausland/index?x=1697734" },
  { ags: "09182120", office: "Markt Holzkirchen", query: "plz=83607&behoerde=11441681596&gemeinde=970191164669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1821200", leaveOnline: "https://serviceportal.komuna.net/holzkirchen/rsp/abmeldunginsausland/start" },
  { ags: "09182123", office: "Gemeinde Irschenberg", query: "plz=83737&behoerde=15441653602&gemeinde=439968920670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1821230" },
  { ags: "09182124", office: "Gemeinde Kreuth", query: "plz=83708&behoerde=93219353618&gemeinde=356080035670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1821240", leaveOnline: "https://serviceportal.komuna.net/kreuth/rsp/abmeldunginsausland/start" },
  { ags: "09182125", office: "Stadt Miesbach", query: "plz=83714&behoerde=15442353451&gemeinde=372857812670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1821250" },
  { ags: "09182127", office: "Gemeinde Otterfing", query: "plz=83624&behoerde=27885777671&gemeinde=4335328813249", leaveOnline: "https://www.buergerservice-portal.de/bayern/otterfing/bsp_abmeldung_ausland/" },
  { ags: "09182129", office: "Gemeinde Rottach-Egern", query: "plz=83700&behoerde=81441191701&gemeinde=305746704670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1821290", leaveOnline: "https://serviceportal.komuna.net/rottachegern/rsp/abmeldunginsausland/start" },
  { ags: "09182131", office: "Markt Schliersee", query: "plz=83727&behoerde=87441149710&gemeinde=389635589670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1821310", leaveOnline: "https://www.buergerservice-portal.de/bayern/schliersee/bsp_abmeldung_ausland/" },
  { ags: "09182132", office: "Stadt Tegernsee", query: "plz=83684&behoerde=18775663456&gemeinde=288968927670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1821320", leaveOnline: "https://www.buergerservice-portal.de/bayern/tegernsee/bsp_abmeldung_ausland/" },
  { ags: "09182133", office: "Gemeinde Valley", query: "plz=83626&behoerde=46996521750&gemeinde=037302272670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1821330", leaveOnline: "https://www.buergerservice-portal.de/bayern/valley/bsp_abmeldung_ausland/" },
  { ags: "09182134", office: "Gemeinde Waakirchen", query: "plz=83666&behoerde=98663176752&gemeinde=137968934670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1821340", leaveOnline: "https://www.buergerservice-portal.de/bayern/waakirchen/bsp_abmeldung_ausland/" },
  { ags: "09182136", office: "Gemeinde Warngau", query: "plz=83627&behoerde=01996486758&gemeinde=054080049670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1821360", leaveOnline: "https://www.buergerservice-portal.de/bayern/warngau/bsp_abmeldung_ausland/" },
  { ags: "09182137", office: "Gemeinde Weyarn", query: "plz=83629&behoerde=57663113766&gemeinde=070857826670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1821370", leaveOnline: "https://serviceportal.komuna.net/weyarn/rsp/abmeldunginsausland/start" },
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

export function landkreisMiesbachRecords(): HousingRecord[] {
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
