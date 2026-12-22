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
  { ags: "09375113", office: "Verwaltungsgemeinschaft Alteglofsheim", query: "plz=93087&behoerde=76997711493&gemeinde=670745899687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751139", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgalteglofsheim/bsp_abmeldung_ausland/" },
  { ags: "09375114", office: "Verwaltungsgemeinschaft Donaustauf", query: "plz=93177&behoerde=44775481495&gemeinde=190856986688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751309", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdonaustauf/bsp_abmeldung_ausland/" },
  { ags: "09375115", office: "Verwaltungsgemeinschaft Sünching", query: "plz=93089&behoerde=65553230501&gemeinde=687523676687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3752019", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsuenching/bsp_abmeldung_ausland/" },
  { ags: "09375116", office: "Verwaltungsgemeinschaft Donaustauf", query: "plz=93090&behoerde=00442108504&gemeinde=704301453687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751309", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdonaustauf/bsp_abmeldung_ausland/" },
  { ags: "09375117", office: "Gemeinde Barbing", query: "plz=93092&behoerde=69553202507&gemeinde=721079230687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751170", leaveOnline: "https://www.buergerservice-portal.de/bayern/barbing/bsp_abmeldung_ausland/" },
  { ags: "09375118", office: "Markt Beratzhausen", query: "plz=93176&behoerde=87664303509&gemeinde=174079209688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751180", leaveOnline: "https://www.buergerservice-portal.de/bayern/beratzhausen/bsp_abmeldung_ausland/" },
  { ags: "09375119", office: "Gemeinde Bernhardswald", query: "plz=93170&behoerde=56108735512&gemeinde=140523655688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751190", leaveOnline: "https://www.buergerservice-portal.de/bayern/bernhardswald/bsp_abmeldung_ausland/" },
  { ags: "09375120", office: "Verwaltungsgemeinschaft Wörth a.d.Donau - Bürgerbüro", query: "plz=93179&behoerde=78219808520&gemeinde=207634763688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3752109" },
  { ags: "09375122", office: "Verwaltungsgemeinschaft Laaber", query: "plz=93164&behoerde=78886470521&gemeinde=106968101688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751629", leaveOnline: "https://www.buergerservice-portal.de/bayern/vglaaber/bsp_abmeldung_ausland/" },
  { ags: "09375127", office: "Verwaltungsgemeinschaft Laaber", query: "plz=93180&behoerde=35219759531&gemeinde=224412540688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751629", leaveOnline: "https://www.buergerservice-portal.de/bayern/vglaaber/bsp_abmeldung_ausland/" },
  { ags: "09375130", office: "Verwaltungsgemeinschaft Donaustauf", query: "plz=93093&behoerde=53997522534&gemeinde=737857007687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751309", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdonaustauf/bsp_abmeldung_ausland/" },
  { ags: "09375131", office: "Verwaltungsgemeinschaft Kallmünz", query: "plz=93182&behoerde=54664184535&gemeinde=241190317688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751569", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkallmuenz/bsp_abmeldung_ausland/" },
  { ags: "09375143", office: "Gemeinde Hagelstadt", query: "plz=93095&behoerde=33663981579&gemeinde=754634784687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751430" },
  { ags: "09375148", office: "Stadt Hemau", query: "plz=93155&behoerde=59664499467&gemeinde=039856993688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751480" },
  { ags: "09375153", office: "Verwaltungsgemeinschaft Kallmünz", query: "plz=93183&behoerde=94663904595&gemeinde=4868857140-68", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751569", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkallmuenz/bsp_abmeldung_ausland/" },
  { ags: "09375156", office: "Verwaltungsgemeinschaft Kallmünz", query: "plz=93183&behoerde=34219416605&gemeinde=274745871688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751569", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkallmuenz/bsp_abmeldung_ausland/" },
  { ags: "09375161", office: "Gemeinde Köfering", query: "plz=93096&behoerde=74441590615&gemeinde=771412561687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751610", leaveOnline: "https://www.buergerservice-portal.de/bayern/koefering/bsp_abmeldung_ausland/" },
  { ags: "09375162", office: "Verwaltungsgemeinschaft Laaber", query: "plz=93164&behoerde=78441562621&gemeinde=090190324688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751629", leaveOnline: "https://www.buergerservice-portal.de/bayern/vglaaber/bsp_abmeldung_ausland/" },
  { ags: "09375165", office: "Markt Lappersdorf - Sachgebiet 20 - Einwohnermeldeamt", query: "plz=93138&behoerde=13997102625&gemeinde=972745885687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751650", leaveOnline: "https://www.buergerservice-portal.de/bayern/lappersdorf/bsp_abmeldung_ausland/" },
  { ags: "09375170", office: "Gemeinde Mintraching - SG  5  -  Melde- und Passamt", query: "plz=93098&behoerde=42774795643&gemeinde=788190338687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751700" },
  { ags: "09375171", office: "Verwaltungsgemeinschaft Sünching", query: "plz=93099&behoerde=12552551648&gemeinde=804968115687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3752019", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsuenching/bsp_abmeldung_ausland/" },
  { ags: "09375174", office: "Stadt Neutraubling", query: "plz=93073&behoerde=35442213481&gemeinde=586857014687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751740", leaveOnline: "https://www.buergerservice-portal.de/bayern/neutraubling/bsp_abmeldung_ausland/" },
  { ags: "09375175", office: "Markt Nittendorf", query: "plz=93152&behoerde=52774725658&gemeinde=023079216688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751750" },
  { ags: "09375179", office: "Gemeinde Obertraubling", query: "plz=93083&behoerde=25885791668&gemeinde=637190345687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751790", leaveOnline: "https://serviceportal.komuna.net/obertraubling/rsp/abmeldunginsausland/start" },
  { ags: "09375180", office: "Gemeinde Pentling", query: "plz=93080&behoerde=46663540674&gemeinde=620412568687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751800", leaveOnline: "https://www.buergerservice-portal.de/bayern/pentling/bsp_abmeldung_ausland/" },
  { ags: "09375181", office: "Gemeinde Pettendorf - Einwohneramt/Passamt", query: "plz=93186&behoerde=97663533675&gemeinde=308301425688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751810", leaveOnline: "https://serviceportal.komuna.net/pettendorf/rsp/abmeldunginsausland/start" },
  { ags: "09375182", office: "Verwaltungsgemeinschaft Alteglofsheim", query: "plz=93101&behoerde=15107972677&gemeinde=821745892687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751139", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgalteglofsheim/bsp_abmeldung_ausland/" },
  { ags: "09375183", office: "Gemeinde Pfatter", query: "plz=93102&behoerde=48663526677&gemeinde=838523669687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751830", leaveOnline: "https://www.buergerservice-portal.de/bayern/pfatter/bsp_abmeldung_ausland/" },
  { ags: "09375184", office: "Verwaltungsgemeinschaft Pielenhofen-Wolfsegg", query: "plz=93188&behoerde=82885742678&gemeinde=325079202688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3752119", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgpielenhofenwolfsegg/bsp_abmeldung_ausland/" },
  { ags: "09375190", office: "Markt Regenstauf", query: "plz=93128&behoerde=57330132690&gemeinde=939190331687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751900", leaveOnline: "https://serviceportal.komuna.net/regenstauf/rsp/abmeldunginsausland/start" },
  { ags: "09375191", office: "Verwaltungsgemeinschaft Sünching", query: "plz=93104&behoerde=44552327696&gemeinde=855301446687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3752019", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsuenching/bsp_abmeldung_ausland/" },
  { ags: "09375196", office: "Markt Schierling", query: "plz=84069&behoerde=69996710709&gemeinde=607746690670", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751960" },
  { ags: "09375199", office: "Gemeinde Sinzing", query: "plz=93161&behoerde=45107762722&gemeinde=073412547688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3751990", leaveOnline: "https://www.buergerservice-portal.de/bayern/sinzing/bsp_abmeldung_ausland/" },
  { ags: "09375201", office: "Verwaltungsgemeinschaft Sünching", query: "plz=93104&behoerde=35663267733&gemeinde=872079223687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3752019", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsuenching/bsp_abmeldung_ausland/" },
  { ags: "09375204", office: "Gemeinde Tegernheim - Einwohnermelde- und Passamt", query: "plz=93105&behoerde=53774368735&gemeinde=888857000687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3752040", leaveOnline: "https://www.buergerservice-portal.de/bayern/tegernheim/bsp_abmeldung_ausland/" },
  { ags: "09375205", office: "Gemeinde Thalmassing", query: "plz=93107&behoerde=04774361737&gemeinde=905634777687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3752050", leaveOnline: "https://www.buergerservice-portal.de/bayern/thalmassing/bsp_abmeldung_ausland/" },
  { ags: "09375208", office: "Gemeinde Wenzenbach", query: "plz=93173&behoerde=39552012764&gemeinde=157301432688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3752080", leaveOnline: "https://www.buergerservice-portal.de/bayern/wenzenbach/bsp_abmeldung_ausland/" },
  { ags: "09375209", office: "Gemeinde Wiesent", query: "plz=93109&behoerde=91885329767&gemeinde=922412554687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3752090", leaveOnline: "https://www.buergerservice-portal.de/bayern/wiesent/bsp_abmeldung_ausland/" },
  { ags: "09375210", office: "Verwaltungsgemeinschaft Wörth a.d.Donau - Bürgerbüro", query: "plz=93086&behoerde=21997746486&gemeinde=653968122687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3752109" },
  { ags: "09375211", office: "Verwaltungsgemeinschaft Pielenhofen-Wolfsegg", query: "plz=93195&behoerde=29440855774&gemeinde=408968087688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3752119", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgpielenhofenwolfsegg/bsp_abmeldung_ausland/" },
  { ags: "09375213", office: "Gemeinde Zeitlarn", query: "plz=93197&behoerde=48218618777&gemeinde=425745864688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3752130", leaveOnline: "https://www.buergerservice-portal.de/bayern/zeitlarn/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisRegensburgRecords(): HousingRecord[] {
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
