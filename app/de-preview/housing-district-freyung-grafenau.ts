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
  { ags: "09272116", office: "Verwaltungsgemeinschaft Schönberg - Bürgerbüro", query: "plz=94536&behoerde=11664135546&gemeinde=529634609691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721479", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgschoenberg/bsp_abmeldung_ausland/" },
  { ags: "09272118", office: "Stadt Freyung - Bürgerbüro/Öffentliche Sicherheit und Ordnung", query: "plz=94078&behoerde=12109043446&gemeinde=365301376689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721180", leaveOnline: "https://www.buergerservice-portal.de/bayern/freyung/bsp_abmeldung_ausland/" },
  { ags: "09272119", office: "Verwaltungsgemeinschaft Perlesreut - Einwohnermeldeamt, Pässe, Gewerbewesen, Fischerei", query: "plz=94142&behoerde=04219626560&gemeinde=751190247689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721389", leaveOnline: "https://serviceportal.komuna.net/perlesreut/rsp/abmeldunginsausland/start" },
  { ags: "09272120", office: "Stadt Grafenau - Bürgerservice", query: "plz=94481&behoerde=12775705447&gemeinde=210856846691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721200", leaveOnline: "https://www.buergerservice-portal.de/bayern/grafenau/bsp_abmeldung_ausland/" },
  { ags: "09272121", office: "Gemeinde Grainet - Hauptamt", query: "plz=94143&behoerde=28997347572&gemeinde=767968024689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721210", leaveOnline: "https://www.buergerservice-portal.de/bayern/grainet/bsp_abmeldung_ausland/" },
  { ags: "09272122", office: "Gemeinde Haidmühle - Einwohneramt", query: "plz=94145&behoerde=17552866580&gemeinde=784745801689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721220" },
  { ags: "09272126", office: "Verwaltungsgemeinschaft Hinterschmiding", query: "plz=94146&behoerde=74552817590&gemeinde=801523578689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721269" },
  { ags: "09272127", office: "Gemeinde Hohenau - Einwohnermeldeamt", query: "plz=94545&behoerde=59108364592&gemeinde=630301271691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721270", leaveOnline: "https://serviceportal.komuna.net/hohenau/rsp/abmeldunginsausland/start" },
  { ags: "09272128", office: "Verwaltungsgemeinschaft Schönberg - Bürgerbüro", query: "plz=94548&behoerde=64441660600&gemeinde=663856825691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721479", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgschoenberg/bsp_abmeldung_ausland/" },
  { ags: "09272129", office: "Gemeinde Jandelsbrunn - Einwohnermeldeamt", query: "plz=94118&behoerde=32886092603&gemeinde=583412477689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721290" },
  { ags: "09272134", office: "Gemeinde Mauth - Einwohnermeldeamt / Ordnungsamt", query: "plz=94151&behoerde=56885924639&gemeinde=851856909689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721340", leaveOnline: "https://www.buergerservice-portal.de/bayern/mauth/bsp_abmeldung_ausland/" },
  { ags: "09272136", office: "Gemeinde Neureichenau", query: "plz=94089&behoerde=33996962655&gemeinde=415634707689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721360", leaveOnline: "https://serviceportal.komuna.net/neureichenau/rsp/abmeldunginsausland/start" },
  { ags: "09272138", office: "Verwaltungsgemeinschaft Perlesreut - Einwohnermeldeamt, Pässe, Gewerbewesen, Fischerei", query: "plz=94157&behoerde=30552425675&gemeinde=902190240689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721389", leaveOnline: "https://serviceportal.komuna.net/perlesreut/rsp/abmeldunginsausland/start" },
  { ags: "09272139", office: "Verwaltungsgemeinschaft Hinterschmiding", query: "plz=94158&behoerde=49330188678&gemeinde=918968017689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721269" },
  { ags: "09272140", office: "Gemeinde Ringelai - Einwohnermeldeamt", query: "plz=94160&behoerde=45218989697&gemeinde=935745794689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721400", leaveOnline: "https://www.buergerservice-portal.de/bayern/ringelai/bsp_abmeldung_ausland/" },
  { ags: "09272141", office: "Markt Röhrnbach - Einwohnermeldeamt / Ordnungsamt", query: "plz=94133&behoerde=80107867699&gemeinde=667301362689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721410", leaveOnline: "https://www.buergerservice-portal.de/bayern/roehrnbach/bsp_abmeldung_ausland/" },
  { ags: "09272142", office: "Gemeinde Saldenburg", query: "plz=94163&behoerde=17663393706&gemeinde=969301348689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721420", leaveOnline: "https://www.buergerservice-portal.de/bayern/saldenburg/bsp_abmeldung_ausland/" },
  { ags: "09272143", office: "Gemeinde Sankt Oswald-Riedlhütte - Einwohnermeldeamt", query: "plz=94568&behoerde=51885609707&gemeinde=848412372691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721430", leaveOnline: "https://www.buergerservice-portal.de/bayern/sanktoswaldriedlhuette/bsp_abmeldung_ausland/" },
  { ags: "09272145", office: "Verwaltungsgemeinschaft Schönberg - Bürgerbüro", query: "plz=94572&behoerde=71996696712&gemeinde=898745703691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721479", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgschoenberg/bsp_abmeldung_ausland/" },
  { ags: "09272146", office: "Gemeinde Neuschönau - Bürgerbüro", query: "plz=94556&behoerde=67552516655&gemeinde=764523487691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721460", leaveOnline: "https://www.buergerservice-portal.de/bayern/neuschoenau/bsp_abmeldung_ausland/" },
  { ags: "09272147", office: "Verwaltungsgemeinschaft Schönberg - Bürgerbüro", query: "plz=94513&behoerde=06218912714&gemeinde=361856839691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721479", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgschoenberg/bsp_abmeldung_ausland/" },
  { ags: "09272149", office: "Gemeinde Spiegelau - Einwohnermeldeamt und Ordnungsamt", query: "plz=94518&behoerde=30329971725&gemeinde=378634616691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721490", leaveOnline: "https://www.buergerservice-portal.de/bayern/spiegelau/bsp_abmeldung_ausland/" },
  { ags: "09272150", office: "Verwaltungsgemeinschaft Thurmansbang - Öffentliche Sicherheit u. Ordnung", query: "plz=94169&behoerde=22885462739&gemeinde=036412456690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721509", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgthurmansbang/bsp_abmeldung_ausland/" },
  { ags: "09272151", office: "Stadt Waldkirchen - Einwohnermeldeamt/ Gewerbeamt", query: "plz=94065&behoerde=44220046469&gemeinde=331745822689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721510" },
  { ags: "09272152", office: "Verwaltungsgemeinschaft Thurmansbang - Öffentliche Sicherheit u. Ordnung", query: "plz=94579&behoerde=48885280778&gemeinde=965856811691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2721509", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgthurmansbang/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisFreyungGrafenauRecords(): HousingRecord[] {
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
