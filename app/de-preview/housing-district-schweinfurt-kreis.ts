import type { HousingAction, HousingRecord } from "./housing-coverage";

const PORTAL = "https://www.bayernportal.de";
const AN = `${PORTAL}/dokumente/leistung/8444082781`;
const AB = `${PORTAL}/dokumente/leistung/846323559210`;
const CHECKED = "2026-12-18";
const ARRIVAL_WITHHELD = "Die elektronische Anmeldung zeigt die bei der bisherigen Meldebehörde gespeicherten Daten. Für die erste Anmeldung nach dem Zuzug aus dem Ausland bleibt die persönliche Anmeldung bei der genannten Stelle.";

type DistrictMunicipality = Readonly<{
  ags: string;
  office: string;
  query: string;
  ewa?: string;
  leaveOnline?: string;
}>;

const DISTRICT: readonly DistrictMunicipality[] = [
  { ags: "09678115", office: "Gemeinde Bergrheinfeld - Referat 3.0 - Einwohner- u. Passwesen, Standesamt", query: "plz=97493&behoerde=72219850511&gemeinde=401856559697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781150", leaveOnline: "https://www.buergerservice-portal.de/bayern/bergrheinfeld/bsp_abmeldung_ausland/" },
  { ags: "09678122", office: "Verwaltungsgemeinschaft Gerolzhofen", query: "plz=97497&behoerde=19775306533&gemeinde=452189890697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781349", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggerolzhofen/bsp_abmeldung_ausland/" },
  { ags: "09678123", office: "Gemeinde Dittelbrunn", query: "plz=97456&behoerde=70108637533&gemeinde=217301012697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781230", leaveOnline: "https://serviceportal.komuna.net/dittelbrunn/rsp/abmeldunginsausland/start" },
  { ags: "09678124", office: "Verwaltungsgemeinschaft Gerolzhofen", query: "plz=97499&behoerde=70775299534&gemeinde=468967667697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781349", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggerolzhofen/bsp_abmeldung_ausland/" },
  { ags: "09678128", office: "Gemeinde Euerbach - Bürgerbüro", query: "plz=97502&behoerde=81441891550&gemeinde=502523221697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781280", leaveOnline: "https://serviceportal.komuna.net/euerbach/rsp/abmeldunginsausland/start" },
  { ags: "09678130", office: "Verwaltungsgemeinschaft Gerolzhofen", query: "plz=97447&behoerde=02219640557&gemeinde=150189904697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781349", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggerolzhofen/bsp_abmeldung_ausland/" },
  { ags: "09678132", office: "Gemeinde Geldersheim", query: "plz=97505&behoerde=23664051564&gemeinde=536078775697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781320", leaveOnline: "https://serviceportal.komuna.net/geldersheim/rsp/abmeldunginsausland/start" },
  { ags: "09678134", office: "Verwaltungsgemeinschaft Gerolzhofen", query: "plz=97447&behoerde=36220102457&gemeinde=166967681697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781349", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggerolzhofen/bsp_abmeldung_ausland/" },
  { ags: "09678135", office: "Gemeinde Gochsheim", query: "plz=97469&behoerde=26997361569&gemeinde=267634343697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781350", leaveOnline: "https://serviceportal.komuna.net/gochsheim/rsp/abmeldunginsausland/start" },
  { ags: "09678136", office: "Gemeinde Grafenrheinfeld", query: "plz=97506&behoerde=45108462571&gemeinde=552856552697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781360", leaveOnline: "https://serviceportal.komuna.net/grafenrheinfeld/rsp/abmeldunginsausland/start" },
  { ags: "09678138", office: "Gemeinde Grettstadt", query: "plz=97508&behoerde=46441786573&gemeinde=569634329697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781380", leaveOnline: "https://serviceportal.komuna.net/grettstadt/rsp/abmeldunginsausland/start" },
  { ags: "09678150", office: "Gemeinde Kolitzheim", query: "plz=97509&behoerde=07997144616&gemeinde=586412106697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781500", leaveOnline: "https://www.buergerservice-portal.de/bayern/kolitzheim/bsp_abmeldung_ausland/" },
  { ags: "09678153", office: "Verwaltungsgemeinschaft Gerolzhofen", query: "plz=97511&behoerde=17997074631&gemeinde=603189883697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781349", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggerolzhofen/bsp_abmeldung_ausland/" },
  { ags: "09678157", office: "Verwaltungsgemeinschaft Gerolzhofen", query: "plz=97513&behoerde=58885910642&gemeinde=619967660697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781349", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggerolzhofen/bsp_abmeldung_ausland/" },
  { ags: "09678160", office: "Gemeinde Niederwerrn", query: "plz=97464&behoerde=19219171658&gemeinde=250856566697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781600", leaveOnline: "https://serviceportal.komuna.net/niederwerrn/rsp/abmeldunginsausland/start" },
  { ags: "09678164", office: "Verwaltungsgemeinschaft Gerolzhofen", query: "plz=97516&behoerde=58108021666&gemeinde=653523214697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781349", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggerolzhofen/bsp_abmeldung_ausland/" },
  { ags: "09678168", office: "Gemeinde Poppenhausen - Einwohnermeldeamt", query: "plz=97490&behoerde=51996836682&gemeinde=368301005697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781680", leaveOnline: "https://serviceportal.komuna.net/poppenhausen/rsp/abmeldunginsausland/start" },
  { ags: "09678170", office: "Gemeinde Röthlein - Bürgerservice, Wahlen, Soziales", query: "plz=97520&behoerde=31107860701&gemeinde=703856545697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781700", leaveOnline: "https://serviceportal.komuna.net/roethlein/rsp/abmeldunginsausland/start" },
  { ags: "09678174", office: "Gemeinde Schonungen", query: "plz=97453&behoerde=23663351715&gemeinde=200523235697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781740" },
  { ags: "09678175", office: "Verwaltungsgemeinschaft Schwanfeld", query: "plz=97523&behoerde=57885567716&gemeinde=737412099697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781759", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgschwanfeld/bsp_abmeldung_ausland/" },
  { ags: "09678176", office: "Gemeinde Schwebheim", query: "plz=97525&behoerde=25663337718&gemeinde=754189876697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781760", leaveOnline: "https://serviceportal.komuna.net/schwebheim/rsp/abmeldunginsausland/start" },
  { ags: "09678178", office: "Gemeinde Sennfeld", query: "plz=97526&behoerde=43774438720&gemeinde=770967653697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781780", leaveOnline: "https://serviceportal.komuna.net/sennfeld/rsp/abmeldunginsausland/start" },
  { ags: "09678181", office: "Markt Stadtlauringen", query: "plz=97488&behoerde=97441079725&gemeinde=351523228697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781810", leaveOnline: "https://www.buergerservice-portal.de/bayern/stadtlauringen/bsp_abmeldung_ausland/" },
  { ags: "09678183", office: "Verwaltungsgemeinschaft Gerolzhofen", query: "plz=97529&behoerde=02107713733&gemeinde=804523207697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781349", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggerolzhofen/bsp_abmeldung_ausland/" },
  { ags: "09678186", office: "Gemeinde Üchtelhausen", query: "plz=97532&behoerde=76552103744&gemeinde=838078761697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781860", leaveOnline: "https://www.buergerservice-portal.de/bayern/uechtelhausen/bsp_abmeldung_ausland/" },
  { ags: "09678190", office: "Gemeinde Waigolshausen", query: "plz=97534&behoerde=49663169754&gemeinde=854856538697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781900", leaveOnline: "https://serviceportal.komuna.net/waigolshausen/rsp/abmeldunginsausland/start" },
  { ags: "09678192", office: "Gemeinde Wasserlosen", query: "plz=97535&behoerde=69107594758&gemeinde=871634315697" },
  { ags: "09678193", office: "Markt Werneck", query: "plz=97440&behoerde=73107566764&gemeinde=133412127697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781930", leaveOnline: "https://serviceportal.komuna.net/werneck/rsp/abmeldunginsausland/start" },
  { ags: "09678196", office: "Verwaltungsgemeinschaft Schwanfeld", query: "plz=97537&behoerde=78440862772&gemeinde=888412092697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6781759", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgschwanfeld/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisSchweinfurtRecords(): HousingRecord[] {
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
