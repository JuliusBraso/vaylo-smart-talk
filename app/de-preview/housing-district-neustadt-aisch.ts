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
  { ags: "09575112", office: "Stadt Bad Windsheim - Stadtbüro", query: "plz=91438&behoerde=91997956440&gemeinde=711190527683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751120", leaveOnline: "https://serviceportal.komuna.net/badwindsheim/rsp/abmeldunginsausland/start" },
  { ags: "09575113", office: "Verwaltungsgemeinschaft Diespeck", query: "plz=91460&behoerde=03108756508&gemeinde=811857189683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751181", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdiespeck/bsp_abmeldung_ausland/" },
  { ags: "09575115", office: "Verwaltungsgemeinschaft Burgbernheim - Einwohnermeldeamt", query: "plz=91593&behoerde=60442388443&gemeinde=449412715684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751159", leaveOnline: "https://serviceportal.komuna.net/burgbernheim/rsp/abmeldunginsausland/start" },
  { ags: "09575116", office: "Markt Burghaslach - Einwohnermelde- und Passamt", query: "plz=96152&behoerde=31219787525&gemeinde=247634483694", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751160", leaveOnline: "https://www.buergerservice-portal.de/bayern/burghaslach/bsp_abmeldung_ausland/" },
  { ags: "09575117", office: "Verwaltungsgemeinschaft Uehlfeld - Einwohnermeldeamt", query: "plz=91462&behoerde=67441989529&gemeinde=828634966683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751679", leaveOnline: "https://www.buergerservice-portal.de/bayern/vguehlfeld/bsp_abmeldung_ausland/" },
  { ags: "09575118", office: "Verwaltungsgemeinschaft Diespeck", query: "plz=91456&behoerde=85553090531&gemeinde=778301635683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751181", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdiespeck/bsp_abmeldung_ausland/" },
  { ags: "09575119", office: "Gemeinde Dietersheim", query: "plz=91463&behoerde=52664198532&gemeinde=845412743683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751190", leaveOnline: "https://www.buergerservice-portal.de/bayern/dietersheim/bsp_abmeldung_ausland/" },
  { ags: "09575121", office: "Markt Emskirchen - Einwohnermelde- und Passamt", query: "plz=91448&behoerde=27775250545&gemeinde=744746081683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751210", leaveOnline: "https://serviceportal.komuna.net/emskirchen/rsp/abmeldunginsausland/start" },
  { ags: "09575122", office: "Verwaltungsgemeinschaft Uffenheim", query: "plz=91465&behoerde=78775243546&gemeinde=862190520683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751689", leaveOnline: "https://serviceportal.komuna.net/uffenheim/rsp/abmeldunginsausland/start" },
  { ags: "09575124", office: "Verwaltungsgemeinschaft Burgbernheim - Einwohnermeldeamt", query: "plz=91605&behoerde=55219619561&gemeinde=583634931684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751159", leaveOnline: "https://serviceportal.komuna.net/burgbernheim/rsp/abmeldunginsausland/start" },
  { ags: "09575125", office: "Verwaltungsgemeinschaft Uehlfeld - Einwohnermeldeamt", query: "plz=91466&behoerde=57886267565&gemeinde=878968297683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751679", leaveOnline: "https://www.buergerservice-portal.de/bayern/vguehlfeld/bsp_abmeldung_ausland/" },
  { ags: "09575127", office: "Verwaltungsgemeinschaft Uffenheim", query: "plz=97258&behoerde=60552915569&gemeinde=059634399696", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751689", leaveOnline: "https://serviceportal.komuna.net/uffenheim/rsp/abmeldunginsausland/start" },
  { ags: "09575128", office: "Verwaltungsgemeinschaft Diespeck", query: "plz=91468&behoerde=82663988577&gemeinde=895746074683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751181", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdiespeck/bsp_abmeldung_ausland/" },
  { ags: "09575129", office: "Verwaltungsgemeinschaft Hagenbüchach-Wilhelmsdorf - ORDNUNGSVERWALTUNG", query: "plz=91469&behoerde=50441758579&gemeinde=912523851683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751819", leaveOnline: "https://serviceportal.komuna.net/hagenbuechach/rsp/abmeldunginsausland/start" },
  { ags: "09575130", office: "Verwaltungsgemeinschaft Uffenheim", query: "plz=97258&behoerde=71886169586&gemeinde=076412176696", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751689", leaveOnline: "https://serviceportal.komuna.net/uffenheim/rsp/abmeldunginsausland/start" },
  { ags: "09575133", office: "Verwaltungsgemeinschaft Burgbernheim - Einwohnermeldeamt", query: "plz=91471&behoerde=63774998599&gemeinde=929301628683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751159", leaveOnline: "https://serviceportal.komuna.net/burgbernheim/rsp/abmeldunginsausland/start" },
  { ags: "09575134", office: "Verwaltungsgemeinschaft Uffenheim", query: "plz=97258&behoerde=48330545601&gemeinde=042856622696", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751689", leaveOnline: "https://serviceportal.komuna.net/uffenheim/rsp/abmeldunginsausland/start" },
  { ags: "09575135", office: "Markt Ipsheim", query: "plz=91472&behoerde=65108322601&gemeinde=946079405683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751350", leaveOnline: "https://www.buergerservice-portal.de/bayern/ipsheim/bsp_abmeldung_ausland/" },
  { ags: "09575138", office: "Verwaltungsgemeinschaft Scheinfeld - Öffentliche Sicherheit und Ordnung, Sozial-, Standes- und Gewerbeamt", query: "plz=91474&behoerde=62997109623&gemeinde=962857182683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751619", leaveOnline: "https://serviceportal.komuna.net/scheinfeld/rsp/abmeldunginsausland/start" },
  { ags: "09575143", office: "Verwaltungsgemeinschaft Burgbernheim - Einwohnermeldeamt", query: "plz=91613&behoerde=38108161636&gemeinde=667523816684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751159", leaveOnline: "https://serviceportal.komuna.net/burgbernheim/rsp/abmeldunginsausland/start" },
  { ags: "09575144", office: "Verwaltungsgemeinschaft Scheinfeld - Öffentliche Sicherheit und Ordnung, Sozial-, Standes- und Gewerbeamt", query: "plz=91477&behoerde=87108168634&gemeinde=996412736683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751619", leaveOnline: "https://serviceportal.komuna.net/scheinfeld/rsp/abmeldunginsausland/start" },
  { ags: "09575145", office: "Markt Markt Erlbach", query: "plz=91459&behoerde=20663722635&gemeinde=795079412683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751450", leaveOnline: "https://serviceportal.komuna.net/markterlbach/rsp/abmeldunginsausland/start" },
  { ags: "09575146", office: "Verwaltungsgemeinschaft Uffenheim", query: "plz=91478&behoerde=54219276635&gemeinde=013190513684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751689", leaveOnline: "https://serviceportal.komuna.net/uffenheim/rsp/abmeldunginsausland/start" },
  { ags: "09575147", office: "Verwaltungsgemeinschaft Scheinfeld - Öffentliche Sicherheit und Ordnung, Sozial-, Standes- und Gewerbeamt", query: "plz=91480&behoerde=04552607636&gemeinde=029968290684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751619", leaveOnline: "https://serviceportal.komuna.net/scheinfeld/rsp/abmeldunginsausland/start" },
  { ags: "09575150", office: "Verwaltungsgemeinschaft Diespeck", query: "plz=91481&behoerde=96441436648&gemeinde=046746067684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751181", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdiespeck/bsp_abmeldung_ausland/" },
  { ags: "09575152", office: "Verwaltungsgemeinschaft Neuhof a.d.Zenn - Öffentliche Sicherheit und Ordnung, Einwohnermeldeamt, Passwesen", query: "plz=90616&behoerde=66219192653&gemeinde=117301712682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751529", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgneuhofzenn/bsp_abmeldung_ausland/" },
  { ags: "09575153", office: "Stadt Neustadt a.d.Aisch - 31 - Bürgerservice, Wahlen und Soziales", query: "plz=91413&behoerde=79108924471&gemeinde=694412750683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751530", leaveOnline: "https://www.buergerservice-portal.de/bayern/neustadtaisch/bsp_abmeldung_ausland/" },
  { ags: "09575155", office: "Verwaltungsgemeinschaft Uffenheim", query: "plz=97258&behoerde=55441373662&gemeinde=093189953696", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751689", leaveOnline: "https://serviceportal.komuna.net/uffenheim/rsp/abmeldunginsausland/start" },
  { ags: "09575156", office: "Markt Obernzenn - Einwohnermeldeamt", query: "plz=91619&behoerde=23219143664&gemeinde=734634924684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751560", leaveOnline: "https://www.buergerservice-portal.de/bayern/obernzenn/bsp_abmeldung_ausland/" },
  { ags: "09575157", office: "Verwaltungsgemeinschaft Scheinfeld - Öffentliche Sicherheit und Ordnung, Sozial-, Standes- und Gewerbeamt", query: "plz=91483&behoerde=90996913665&gemeinde=063523844684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751619", leaveOnline: "https://serviceportal.komuna.net/scheinfeld/rsp/abmeldunginsausland/start" },
  { ags: "09575161", office: "Verwaltungsgemeinschaft Scheinfeld - Öffentliche Sicherheit und Ordnung, Sozial-, Standes- und Gewerbeamt", query: "plz=91443&behoerde=82442234476&gemeinde=727968304683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751619", leaveOnline: "https://serviceportal.komuna.net/scheinfeld/rsp/abmeldunginsausland/start" },
  { ags: "09575163", office: "Verwaltungsgemeinschaft Uffenheim", query: "plz=97215&behoerde=11552208722&gemeinde=606634420695", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751689", leaveOnline: "https://serviceportal.komuna.net/uffenheim/rsp/abmeldunginsausland/start" },
  { ags: "09575165", office: "Verwaltungsgemeinschaft Scheinfeld - Öffentliche Sicherheit und Ordnung, Sozial-, Standes- und Gewerbeamt", query: "plz=91484&behoerde=84663274731&gemeinde=080301621684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751619", leaveOnline: "https://serviceportal.komuna.net/scheinfeld/rsp/abmeldunginsausland/start" },
  { ags: "09575166", office: "Verwaltungsgemeinschaft Neuhof a.d.Zenn - Öffentliche Sicherheit und Ordnung, Einwohnermeldeamt, Passwesen", query: "plz=90619&behoerde=74552117741&gemeinde=150857266682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751529", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgneuhofzenn/bsp_abmeldung_ausland/" },
  { ags: "09575167", office: "Verwaltungsgemeinschaft Uehlfeld - Einwohnermeldeamt", query: "plz=91486&behoerde=93329880744&gemeinde=097079398684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751679", leaveOnline: "https://www.buergerservice-portal.de/bayern/vguehlfeld/bsp_abmeldung_ausland/" },
  { ags: "09575168", office: "Verwaltungsgemeinschaft Uffenheim", query: "plz=97215&behoerde=67664443479&gemeinde=623412197695", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751689", leaveOnline: "https://serviceportal.komuna.net/uffenheim/rsp/abmeldunginsausland/start" },
  { ags: "09575179", office: "Verwaltungsgemeinschaft Uffenheim", query: "plz=97215&behoerde=03996472761&gemeinde=640189974695", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751689", leaveOnline: "https://serviceportal.komuna.net/uffenheim/rsp/abmeldunginsausland/start" },
  { ags: "09575181", office: "Verwaltungsgemeinschaft Hagenbüchach-Wilhelmsdorf - ORDNUNGSVERWALTUNG", query: "plz=91489&behoerde=93218653769&gemeinde=130634952684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5751819", leaveOnline: "https://serviceportal.komuna.net/hagenbuechach/rsp/abmeldunginsausland/start" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisNeustadtAischRecords(): HousingRecord[] {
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
