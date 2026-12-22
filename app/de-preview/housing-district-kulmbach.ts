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
  { ags: "09477117", office: "Verwaltungsgemeinschaft Marktleugast - Einwohnermeldeamt, Passamt, Friedhofswesen", query: "plz=95356&behoerde=28330685571&gemeinde=704078999692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4771389" },
  { ags: "09477118", office: "Verwaltungsgemeinschaft Untersteinach - Amt 3 - Ordnungsamt, Einwohnermeldeamt, Standesamt", query: "plz=95358&behoerde=99441765577&gemeinde=720856776692", leaveOnline: "https://serviceportal.komuna.net/untersteinach/rsp/abmeldunginsausland/start" },
  { ags: "09477119", office: "Verwaltungsgemeinschaft Trebgast - Amt für öffentliche Sicherheit und Ordnung, Standesamt", query: "plz=95499&behoerde=18886190582&gemeinde=157078978693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4771589", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgtrebgast/bsp_abmeldung_ausland/" },
  { ags: "09477121", office: "Gemeinde Himmelkron - Einwohner-/Passamt", query: "plz=95502&behoerde=24219486590&gemeinde=4115882988252", ewa: "https://wohnsitzanmeldung.gov.de/?b=4771210" },
  { ags: "09477124", office: "Verwaltungsgemeinschaft Kasendorf - Einwohnermeldeamt", query: "plz=95359&behoerde=18774963607&gemeinde=737634553692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4771249", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkasendorf/bsp_abmeldung_ausland/" },
  { ags: "09477127", office: "Verwaltungsgemeinschaft Trebgast - Amt für öffentliche Sicherheit und Ordnung, Standesamt", query: "plz=95361&behoerde=57663813615&gemeinde=754412330692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4771589", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgtrebgast/bsp_abmeldung_ausland/" },
  { ags: "09477128", office: "Große Kreisstadt Kulmbach - 322  Bürgerbüro, Melde-Passabteilung, Soziale Angelegenheiten", query: "plz=95326&behoerde=00664562454&gemeinde=569856783692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4771280", leaveOnline: "https://www.buergerservice-portal.de/bayern/kulmbach/bsp_abmeldung_ausland/" },
  { ags: "09477129", office: "Verwaltungsgemeinschaft Untersteinach - Amt 3 - Ordnungsamt, Einwohnermeldeamt, Standesamt", query: "plz=95362&behoerde=50997893454&gemeinde=771190107692", leaveOnline: "https://serviceportal.komuna.net/untersteinach/rsp/abmeldunginsausland/start" },
  { ags: "09477135", office: "Verwaltungsgemeinschaft Untersteinach - Amt 3 - Ordnungsamt, Einwohnermeldeamt, Standesamt", query: "plz=95364&behoerde=84441520630&gemeinde=787967884692", leaveOnline: "https://serviceportal.komuna.net/untersteinach/rsp/abmeldunginsausland/start" },
  { ags: "09477136", office: "Markt Mainleus", query: "plz=95336&behoerde=35441513632&gemeinde=586634560692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4771360", leaveOnline: "https://www.buergerservice-portal.de/bayern/mainleus/bsp_abmeldung_ausland/" },
  { ags: "09477138", office: "Verwaltungsgemeinschaft Marktleugast - Einwohnermeldeamt, Passamt, Friedhofswesen", query: "plz=95352&behoerde=88441492636&gemeinde=670523445692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4771389" },
  { ags: "09477139", office: "Markt Marktschorgast", query: "plz=95509&behoerde=55552600637&gemeinde=274523417693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4771390", leaveOnline: "https://www.buergerservice-portal.de/bayern/marktschorgast/bsp_abmeldung_ausland/" },
  { ags: "09477142", office: "Gemeinde Neudrossenfeld - Einwohnermeldeamt", query: "plz=95512&behoerde=15219199652&gemeinde=308078971693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4771420", leaveOnline: "https://serviceportal.komuna.net/neudrossenfeld/rsp/abmeldunginsausland/start" },
  { ags: "09477143", office: "Gemeinde Neuenmarkt - SG 11: Einwohnermeldeamt, Feuerwehrwesen", query: "plz=95339&behoerde=65552530652&gemeinde=603412337692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4771430", leaveOnline: "https://www.buergerservice-portal.de/bayern/neuenmarkt/bsp_abmeldung_ausland/" },
  { ags: "09477148", office: "Markt Presseck", query: "plz=95355&behoerde=53330160684&gemeinde=687301222692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4771480", leaveOnline: "https://www.buergerservice-portal.de/bayern/presseck/bsp_abmeldung_ausland/" },
  { ags: "09477151", office: "Verwaltungsgemeinschaft Stadtsteinach - SG III Ordnungsamt, Einwohnermelde- und Standesamt", query: "plz=95365&behoerde=99552292703&gemeinde=804745661692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4771561", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgstadtsteinach/bsp_abmeldung_ausland/" },
  { ags: "09477156", office: "Verwaltungsgemeinschaft Stadtsteinach - SG III Ordnungsamt, Einwohnermelde- und Standesamt", query: "plz=95346&behoerde=13997802474&gemeinde=636967891692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4771561", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgstadtsteinach/bsp_abmeldung_ausland/" },
  { ags: "09477157", office: "Markt Thurnau", query: "plz=95349&behoerde=39663239739&gemeinde=653745668692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4771570", leaveOnline: "https://www.buergerservice-portal.de/bayern/thurnau/bsp_abmeldung_ausland/" },
  { ags: "09477158", office: "Verwaltungsgemeinschaft Trebgast - Amt für öffentliche Sicherheit und Ordnung, Standesamt", query: "plz=95367&behoerde=91329894741&gemeinde=821523438692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4771589", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgtrebgast/bsp_abmeldung_ausland/" },
  { ags: "09477159", office: "Verwaltungsgemeinschaft Untersteinach - Amt 3 - Ordnungsamt, Einwohnermeldeamt, Standesamt", query: "plz=95369&behoerde=62440974748&gemeinde=838301215692", leaveOnline: "https://serviceportal.komuna.net/untersteinach/rsp/abmeldunginsausland/start" },
  { ags: "09477163", office: "Markt Wirsberg", query: "plz=95339&behoerde=95218639772&gemeinde=620190114692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4771630", leaveOnline: "https://www.buergerservice-portal.de/bayern/wirsberg/bsp_abmeldung_ausland/" },
  { ags: "09477164", office: "Verwaltungsgemeinschaft Kasendorf - Einwohnermeldeamt", query: "plz=96197&behoerde=13329740775&gemeinde=767745570694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4771249", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkasendorf/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisKulmbachRecords(): HousingRecord[] {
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
