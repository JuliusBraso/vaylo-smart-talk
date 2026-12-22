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
  { ags: "09676111", office: "Verwaltungsgemeinschaft Stadtprozelten", query: "plz=97901&behoerde=93775488493&gemeinde=515856461699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761589", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgstadtprozelten/bsp_abmeldung_ausland/" },
  { ags: "09676112", office: "Stadt Amorbach", query: "plz=63916&behoerde=08775733441&gemeinde=279080224666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761120", leaveOnline: "https://www.buergerservice-portal.de/bayern/amorbach/bsp_abmeldung_ausland/" },
  { ags: "09676116", office: "Verwaltungsgemeinschaft Erftal", query: "plz=63927&behoerde=65442003526&gemeinde=362969109666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761169", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgerftal/bsp_abmeldung_ausland/" },
  { ags: "09676117", office: "Gemeinde Collenberg", query: "plz=97903&behoerde=33886435529&gemeinde=532634238699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761170", leaveOnline: "https://www.buergerservice-portal.de/bayern/collenberg/bsp_abmeldung_ausland/" },
  { ags: "09676118", office: "Gemeinde Dorfprozelten", query: "plz=97904&behoerde=04330853535&gemeinde=549412015699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761180", leaveOnline: "https://www.buergerservice-portal.de/bayern/dorfprozelten/bsp_abmeldung_ausland/" },
  { ags: "09676119", office: "Gemeinde Eichenbühl - Einwohnermeldeamt", query: "plz=63928&behoerde=25775264542&gemeinde=379746886666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761190" },
  { ags: "09676121", office: "Markt Elsenfeld", query: "plz=63820&behoerde=43886365544&gemeinde=725413583665", leaveOnline: "https://www.buergerservice-portal.de/bayern/elsenfeld/bsp_abmeldung_ausland/" },
  { ags: "09676122", office: "Stadt Erlenbach a.Main", query: "plz=63906&behoerde=30886806449&gemeinde=245524670666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761220", leaveOnline: "https://www.buergerservice-portal.de/bayern/erlenbachmain/bsp_abmeldung_ausland/" },
  { ags: "09676123", office: "Markt Eschau", query: "plz=63863&behoerde=63330790548&gemeinde=044191346666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761230" },
  { ags: "09676124", office: "Gemeinde Faulbach", query: "plz=97906&behoerde=65997438552&gemeinde=566189792699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761240" },
  { ags: "09676125", office: "Markt Großheubach", query: "plz=63920&behoerde=14219556575&gemeinde=295858001666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761250", leaveOnline: "https://www.buergerservice-portal.de/bayern/grossheubach/bsp_abmeldung_ausland/" },
  { ags: "09676126", office: "Gemeinde Großwallstadt", query: "plz=63868&behoerde=98108441575&gemeinde=094524677666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761260", leaveOnline: "https://www.buergerservice-portal.de/bayern/grosswallstadt/bsp_abmeldung_ausland/" },
  { ags: "09676128", office: "Verwaltungsgemeinschaft Kleinwallstadt", query: "plz=63840&behoerde=86663960583&gemeinde=909969130665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761339", leaveOnline: "https://serviceportal.komuna.net/kleinwallstadt/rsp/abmeldunginsausland/start" },
  { ags: "09676131", office: "Markt Kirchzell", query: "plz=63931&behoerde=05997158613&gemeinde=413302440666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761310", leaveOnline: "https://serviceportal.komuna.net/kirchzell/rsp/abmeldunginsausland/start" },
  { ags: "09676132", office: "Verwaltungsgemeinschaft Kleinheubach - Bürgerservice", query: "plz=63924&behoerde=73108266613&gemeinde=312635778666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761329", leaveOnline: "https://serviceportal.komuna.net/kleinheubach/rsp/abmeldunginsausland/start" },
  { ags: "09676133", office: "Verwaltungsgemeinschaft Kleinwallstadt", query: "plz=63839&behoerde=73774928614&gemeinde=893191353665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761339", leaveOnline: "https://serviceportal.komuna.net/kleinwallstadt/rsp/abmeldunginsausland/start" },
  { ags: "09676134", office: "Stadt Klingenberg a.Main", query: "plz=63911&behoerde=19442325457&gemeinde=262302447666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761340", leaveOnline: "https://serviceportal.komuna.net/klingenberg/rsp/abmeldunginsausland/start" },
  { ags: "09676135", office: "Verwaltungsgemeinschaft Kleinheubach - Bürgerservice", query: "plz=63925&behoerde=64330433625&gemeinde=346191332666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761329", leaveOnline: "https://serviceportal.komuna.net/kleinheubach/rsp/abmeldunginsausland/start" },
  { ags: "09676136", office: "Gemeinde Leidersbach", query: "plz=63849&behoerde=48885980627&gemeinde=960302461665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761360" },
  { ags: "09676139", office: "Stadt Miltenberg", query: "plz=63897&behoerde=88553419460&gemeinde=228746893666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761390", leaveOnline: "https://www.buergerservice-portal.de/bayern/miltenberg/bsp_abmeldung_ausland/" },
  { ags: "09676140", office: "Gemeinde Mömlingen", query: "plz=63853&behoerde=94441450645&gemeinde=977080238665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761400", leaveOnline: "https://www.buergerservice-portal.de/bayern/moemlingen/bsp_abmeldung_ausland/" },
  { ags: "09676141", office: "Verwaltungsgemeinschaft Mönchberg", query: "plz=63933&behoerde=11219227646&gemeinde=430080217666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761419", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmoenchberg/bsp_abmeldung_ausland/" },
  { ags: "09676143", office: "Verwaltungsgemeinschaft Erftal", query: "plz=63930&behoerde=83663631654&gemeinde=396524663666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761169", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgerftal/bsp_abmeldung_ausland/" },
  { ags: "09676144", office: "Gemeinde Niedernberg", query: "plz=63843&behoerde=35330286657&gemeinde=926746907665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761440", leaveOnline: "https://www.buergerservice-portal.de/bayern/niedernberg/bsp_abmeldung_ausland/" },
  { ags: "09676145", office: "Stadt Obernburg a.Main", query: "plz=63785&behoerde=07997844465&gemeinde=607969144665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761450", leaveOnline: "https://www.buergerservice-portal.de/bayern/obernburgmain/bsp_abmeldung_ausland/" },
  { ags: "09676151", office: "Verwaltungsgemeinschaft Mönchberg", query: "plz=63934&behoerde=96885644699&gemeinde=446857994666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761419", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmoenchberg/bsp_abmeldung_ausland/" },
  { ags: "09676153", office: "Verwaltungsgemeinschaft Kleinheubach - Bürgerservice", query: "plz=63924&behoerde=32441184703&gemeinde=329413555666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761329", leaveOnline: "https://serviceportal.komuna.net/kleinheubach/rsp/abmeldunginsausland/start" },
  { ags: "09676156", office: "Markt Schneeberg", query: "plz=63936&behoerde=21663365712&gemeinde=463635771666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761560", leaveOnline: "https://www.buergerservice-portal.de/bayern/schneebergodw/bsp_abmeldung_ausland/" },
  { ags: "09676158", office: "Verwaltungsgemeinschaft Stadtprozelten", query: "plz=97909&behoerde=98553349475&gemeinde=599745346699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761589", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgstadtprozelten/bsp_abmeldung_ausland/" },
  { ags: "09676160", office: "Markt Sulzbach a.Main - Bürgerservicebüro", query: "plz=63834&behoerde=01441051732&gemeinde=876413576665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761600", leaveOnline: "https://www.buergerservice-portal.de/bayern/sulzbachmain/bsp_abmeldung_ausland/" },
  { ags: "09676165", office: "Markt Weilbach", query: "plz=63937&behoerde=87885357761&gemeinde=480413548666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761650", leaveOnline: "https://www.buergerservice-portal.de/bayern/weilbach/bsp_abmeldung_ausland/" },
  { ags: "09676169", office: "Stadt Wörth a.Main", query: "plz=63939&behoerde=17997774480&gemeinde=497191325666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6761690", leaveOnline: "https://www.buergerservice-portal.de/bayern/woerthmain/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisMiltenbergRecords(): HousingRecord[] {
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
