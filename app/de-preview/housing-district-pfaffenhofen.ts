import type { HousingAction, HousingRecord } from "./housing-coverage";

const PORTAL = "https://www.bayernportal.de";
const AN = `${PORTAL}/dokumente/leistung/8444082781`;
const AB = `${PORTAL}/dokumente/leistung/846323559210`;
const CHECKED = "2026-12-17";
const ARRIVAL_WITHHELD = "Die elektronische Anmeldung zeigt die bei der bisherigen Meldebehörde gespeicherten Daten. Für die erste Anmeldung nach dem Zuzug aus dem Ausland bleibt die persönliche Anmeldung bei der genannten Stelle.";

type DistrictMunicipality = Readonly<{
  ags: string;
  office: string;
  query: string;
  ewa?: string;
  leaveOnline?: string;
}>;

const DISTRICT: readonly DistrictMunicipality[] = [
  { ags: "09186113", office: "Gemeinde Baar-Ebenhausen - Einwohnermeldeamt", query: "plz=85107&behoerde=50108777503&gemeinde=006968801673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1861130", leaveOnline: "https://www.buergerservice-portal.de/bayern/baarebenhausen/bsp_abmeldung_ausland/" },
  { ags: "09186116", office: "Verwaltungsgemeinschaft Geisenfeld - Bürgerservice", query: "plz=85119&behoerde=46553013548&gemeinde=124413240673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1861229", leaveOnline: "https://serviceportal.komuna.net/geisenfeld/rsp/abmeldunginsausland/start" },
  { ags: "09186122", office: "Verwaltungsgemeinschaft Geisenfeld - Bürgerservice", query: "plz=85290&behoerde=63775698448&gemeinde=644524327673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1861229", leaveOnline: "https://serviceportal.komuna.net/geisenfeld/rsp/abmeldunginsausland/start" },
  { ags: "09186125", office: "Gemeinde Gerolsbach", query: "plz=85302&behoerde=58552929566&gemeinde=728413212673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1861250", leaveOnline: "https://serviceportal.komuna.net/gerolsbach/rsp/abmeldunginsausland/start" },
  { ags: "09186126", office: "Verwaltungsgemeinschaft Ilmmünster - Bürgerbüro (Einwohnermeldeamt/Passamt/Gewerbeamt/Friedhöfe/Soziales)", query: "plz=85276&behoerde=06775047589&gemeinde=594190996673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1861309", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgilmmuenster/bsp_abmeldung_ausland/" },
  { ags: "09186128", office: "Markt Hohenwart - Einwohnermeldeamt", query: "plz=86558&behoerde=60441688594&gemeinde=060524215676", ewa: "https://wohnsitzanmeldung.gov.de/?b=1861280" },
  { ags: "09186130", office: "Verwaltungsgemeinschaft Ilmmünster - Bürgerbüro (Einwohnermeldeamt/Passamt/Gewerbeamt/Friedhöfe/Soziales)", query: "plz=85304&behoerde=97330552599&gemeinde=745190989673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1861309", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgilmmuenster/bsp_abmeldung_ausland/" },
  { ags: "09186132", office: "Gemeinde Jetzendorf - Einwohnermeldeamt, Passamt", query: "plz=85305&behoerde=16774977604&gemeinde=761968766673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1861320" },
  { ags: "09186137", office: "Markt Manching - Einwohnerwesen, Passwesen", query: "plz=85077&behoerde=86441506633&gemeinde=855968808672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1861370", leaveOnline: "https://www.buergerservice-portal.de/bayern/manching/bsp_abmeldung_ausland/" },
  { ags: "09186139", office: "Gemeinde Münchsmünster - Standesamt, Einwohnermeldeamt, Rentenamt, EDV", query: "plz=85126&behoerde=79663659648&gemeinde=208302125673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1861390", leaveOnline: "https://www.buergerservice-portal.de/bayern/muenchsmuenster/bsp_abmeldung_ausland/" },
  { ags: "09186143", office: "Stadt Pfaffenhofen a.d.Ilm - Sachgebiet 1.1 - Ordnung, Bürgerbüro, Standesamt", query: "plz=85276&behoerde=23442297463&gemeinde=610968773673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1861430", leaveOnline: "https://serviceportal.komuna.net/pfaffenhofen/rsp/abmeldunginsausland/start" },
  { ags: "09186144", office: "Verwaltungsgemeinschaft Reichertshofen", query: "plz=85309&behoerde=85552390682&gemeinde=795524320673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1861479", leaveOnline: "https://serviceportal.komuna.net/reichertshofen/rsp/abmeldunginsausland/start" },
  { ags: "09186146", office: "Gemeinde Reichertshausen - Bürgerbüro", query: "plz=85293&behoerde=91552348691&gemeinde=661302104673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1861460", leaveOnline: "https://serviceportal.komuna.net/reichertshausen/rsp/abmeldunginsausland/start" },
  { ags: "09186147", office: "Verwaltungsgemeinschaft Reichertshofen", query: "plz=85084&behoerde=25107902692&gemeinde=889524362672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1861479", leaveOnline: "https://serviceportal.komuna.net/reichertshofen/rsp/abmeldunginsausland/start" },
  { ags: "09186149", office: "Gemeinde Rohrbach - Bürgerservice", query: "plz=85296&behoerde=12996759699&gemeinde=678079881673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1861490", leaveOnline: "https://serviceportal.komuna.net/rohrbach/rsp/abmeldunginsausland/start" },
  { ags: "09186151", office: "Gemeinde Scheyern", query: "plz=85298&behoerde=53218933709&gemeinde=694857658673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1861510", leaveOnline: "https://www.buergerservice-portal.de/bayern/scheyern/bsp_abmeldung_ausland/" },
  { ags: "09186152", office: "Gemeinde Schweitenkirchen - Einwohnermeldeamt/Gewerbeamt", query: "plz=85301&behoerde=42441114718&gemeinde=711635435673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1861520", leaveOnline: "https://serviceportal.komuna.net/schweitenkirchen/rsp/abmeldunginsausland/start" },
  { ags: "09186158", office: "Stadt Vohburg a.d.Donau - Hauptverwaltung", query: "plz=85088&behoerde=14664464475&gemeinde=906302139672", leaveOnline: "https://serviceportal.komuna.net/vohburg/rsp/abmeldunginsausland/start" },
  { ags: "09186162", office: "Markt Wolnzach - Melde- und Passamt", query: "plz=85283&behoerde=62996409774&gemeinde=627746550673" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisPfaffenhofenRecords(): HousingRecord[] {
  return DISTRICT.flatMap((item) => {
    const registration = `${AN}?${item.query}`;
    const deregistration = `${AB}?${item.query}`;
    const shared = { id: item.ags, ags: item.ags, status: "verified" as const, checked: CHECKED };
    const leaveActions: HousingAction[] = [page(deregistration)];
    if (item.leaveOnline) leaveActions.push({ key: "online", kind: "online", href: item.leaveOnline });
    return [
      { ...shared, situation: "arrival" as const, office: item.office, localName: "Wohnsitz; Anmeldung", sourceUrl: registration, sourceTitle: "Wohnsitz; Anmeldung", actions: registerActions(item, false), withheld: ARRIVAL_WITHHELD },
      { ...shared, situation: "same" as const, office: item.office, localName: "Wohnsitz; Anmeldung", sourceUrl: registration, sourceTitle: "Wohnsitz; Anmeldung", actions: registerActions(item, true) },
      { ...shared, situation: "other" as const, office: item.office, localName: "Wohnsitz; Anmeldung", sourceUrl: registration, sourceTitle: "Wohnsitz; Anmeldung", actions: registerActions(item, true) },
      { ...shared, situation: "leave" as const, office: item.office, localName: "Wohnsitz; Abmeldung", sourceUrl: deregistration, sourceTitle: "Wohnsitz; Abmeldung", actions: leaveActions },
    ];
  });
}
