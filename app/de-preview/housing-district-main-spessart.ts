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
  { ags: "09677114", office: "Stadt Arnstein", query: "plz=97450&behoerde=42997949442&gemeinde=183745458697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771140", leaveOnline: "https://www.buergerservice-portal.de/bayern/arnstein/bsp_abmeldung_ausland/" },
  { ags: "09677116", office: "Verwaltungsgemeinschaft Burgsinn - Einwohnermeldeamt", query: "plz=97773&behoerde=32664338502&gemeinde=861523158698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771221", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgburgsinn/bsp_abmeldung_ausland/" },
  { ags: "09677119", office: "Verwaltungsgemeinschaft Marktheidenfeld", query: "plz=97834&behoerde=41330944515&gemeinde=213856475699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771579", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmarktheidenfeld/bsp_abmeldung_ausland/" },
  { ags: "09677120", office: "Verwaltungsgemeinschaft Marktheidenfeld", query: "plz=97836&behoerde=74886498515&gemeinde=230634252699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771579", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmarktheidenfeld/bsp_abmeldung_ausland/" },
  { ags: "09677122", office: "Verwaltungsgemeinschaft Burgsinn - Einwohnermeldeamt", query: "plz=97775&behoerde=48664226526&gemeinde=878300935698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771221", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgburgsinn/bsp_abmeldung_ausland/" },
  { ags: "09677125", office: "Verwaltungsgemeinschaft Marktheidenfeld", query: "plz=97837&behoerde=12997459548&gemeinde=247412029699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771579", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmarktheidenfeld/bsp_abmeldung_ausland/" },
  { ags: "09677126", office: "Verwaltungsgemeinschaft Marktheidenfeld", query: "plz=97839&behoerde=30441898549&gemeinde=264189806699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771579", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmarktheidenfeld/bsp_abmeldung_ausland/" },
  { ags: "09677127", office: "Gemeinde Eußenheim", query: "plz=97776&behoerde=48552999551&gemeinde=895078712698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771270", leaveOnline: "https://www.buergerservice-portal.de/bayern/eussenheim/bsp_abmeldung_ausland/" },
  { ags: "09677128", office: "Verwaltungsgemeinschaft Burgsinn - Einwohnermeldeamt", query: "plz=97778&behoerde=83441877553&gemeinde=911856489698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771221", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgburgsinn/bsp_abmeldung_ausland/" },
  { ags: "09677129", office: "Markt Frammersbach", query: "plz=97833&behoerde=85441863556&gemeinde=197078698699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771290", leaveOnline: "https://www.buergerservice-portal.de/bayern/frammersbach/bsp_abmeldung_ausland/" },
  { ags: "09677131", office: "Stadt Gemünden a.Main", query: "plz=97737&behoerde=68442332455&gemeinde=777634273698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771312", leaveOnline: "https://www.buergerservice-portal.de/bayern/gemuenden/bsp_abmeldung_ausland/" },
  { ags: "09677132", office: "Verwaltungsgemeinschaft Gemünden a.Main", query: "plz=97780&behoerde=94108469569&gemeinde=945412043698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771319", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggemuendenmain/bsp_abmeldung_ausland/" },
  { ags: "09677133", office: "Verwaltungsgemeinschaft Gemünden a.Main", query: "plz=97782&behoerde=11552908571&gemeinde=962189820698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771319", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggemuendenmain/bsp_abmeldung_ausland/" },
  { ags: "09677135", office: "Verwaltungsgemeinschaft Marktheidenfeld", query: "plz=97840&behoerde=16886204579&gemeinde=280967583699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771579", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmarktheidenfeld/bsp_abmeldung_ausland/" },
  { ags: "09677137", office: "Verwaltungsgemeinschaft Kreuzwertheim", query: "plz=97907&behoerde=69219521582&gemeinde=582967569699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771519" },
  { ags: "09677142", office: "Verwaltungsgemeinschaft Zellingen - Sachgebiet III/2", query: "plz=97267&behoerde=40997263590&gemeinde=177078838696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6772039", leaveOnline: "https://serviceportal.komuna.net/zellingen/rsp/abmeldunginsausland/start" },
  { ags: "09677146", office: "Verwaltungsgemeinschaft Marktheidenfeld", query: "plz=97842&behoerde=18108301606&gemeinde=297745360699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771579", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmarktheidenfeld/bsp_abmeldung_ausland/" },
  { ags: "09677148", office: "Stadt Karlstadt", query: "plz=97753&behoerde=76442276467&gemeinde=794412050698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771480", leaveOnline: "https://www.buergerservice-portal.de/bayern/karlstadt/bsp_abmeldung_ausland/" },
  { ags: "09677149", office: "Verwaltungsgemeinschaft Gemünden a.Main", query: "plz=97783&behoerde=01997186607&gemeinde=978967597698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771319", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggemuendenmain/bsp_abmeldung_ausland/" },
  { ags: "09677151", office: "Verwaltungsgemeinschaft Kreuzwertheim", query: "plz=97892&behoerde=09997130619&gemeinde=499078684699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771519" },
  { ags: "09677154", office: "Markt Triefenstein", query: "plz=97855&behoerde=24885448742&gemeinde=448745353699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771540" },
  { ags: "09677155", office: "Stadt Lohr a.Main", query: "plz=97816&behoerde=30108917473&gemeinde=163523144699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771552", leaveOnline: "https://serviceportal.komuna.net/lohramain/rsp/abmeldunginsausland/start" },
  { ags: "09677157", office: "Stadt Marktheidenfeld", query: "plz=97828&behoerde=81108910474&gemeinde=180300921699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771572", leaveOnline: "https://www.buergerservice-portal.de/bayern/marktheidenfeld/bsp_abmeldung_ausland/" },
  { ags: "09677159", office: "Verwaltungsgemeinschaft Burgsinn - Einwohnermeldeamt", query: "plz=97785&behoerde=43441457644&gemeinde=995745374698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771221", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgburgsinn/bsp_abmeldung_ausland/" },
  { ags: "09677164", office: "Verwaltungsgemeinschaft Lohr a.Main", query: "plz=97788&behoerde=48774753652&gemeinde=029300928699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771559", leaveOnline: "https://www.buergerservice-portal.de/bayern/vglohr/bsp_abmeldung_ausland/" },
  { ags: "09677165", office: "Verwaltungsgemeinschaft Partenstein - Team Einwohnermelde-/Passamt", query: "plz=97843&behoerde=82996969653&gemeinde=314523137699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771709", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgpartenstein/bsp_abmeldung_ausland/" },
  { ags: "09677166", office: "Verwaltungsgemeinschaft Lohr a.Main", query: "plz=97845&behoerde=17885847656&gemeinde=331300914699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771559", leaveOnline: "https://www.buergerservice-portal.de/bayern/vglohr/bsp_abmeldung_ausland/" },
  { ags: "09677169", office: "Verwaltungsgemeinschaft Burgsinn - Einwohnermeldeamt", query: "plz=97791&behoerde=91663575666&gemeinde=062856482699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771221", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgburgsinn/bsp_abmeldung_ausland/" },
  { ags: "09677170", office: "Verwaltungsgemeinschaft Partenstein - Team Einwohnermelde-/Passamt", query: "plz=97846&behoerde=12441324673&gemeinde=348078691699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771709", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgpartenstein/bsp_abmeldung_ausland/" },
  { ags: "09677172", office: "Verwaltungsgemeinschaft Lohr a.Main", query: "plz=97848&behoerde=73441247689&gemeinde=364856468699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771559", leaveOnline: "https://www.buergerservice-portal.de/bayern/vglohr/bsp_abmeldung_ausland/" },
  { ags: "09677175", office: "Verwaltungsgemeinschaft Zellingen - Sachgebiet III/2", query: "plz=97282&behoerde=43219003694&gemeinde=344856608696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6772039", leaveOnline: "https://serviceportal.komuna.net/zellingen/rsp/abmeldunginsausland/start" },
  { ags: "09677177", office: "Stadt Rieneck", query: "plz=97794&behoerde=69664429482&gemeinde=096412036699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771770" },
  { ags: "09677178", office: "Verwaltungsgemeinschaft Marktheidenfeld", query: "plz=97849&behoerde=12330097698&gemeinde=381634245699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771579", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmarktheidenfeld/bsp_abmeldung_ausland/" },
  { ags: "09677181", office: "Verwaltungsgemeinschaft Marktheidenfeld", query: "plz=97851&behoerde=19997760483&gemeinde=398412022699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771579", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmarktheidenfeld/bsp_abmeldung_ausland/" },
  { ags: "09677182", office: "Verwaltungsgemeinschaft Kreuzwertheim", query: "plz=97852&behoerde=88774473712&gemeinde=415189799699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771519" },
  { ags: "09677186", office: "Verwaltungsgemeinschaft Lohr a.Main", query: "plz=97854&behoerde=98774403727&gemeinde=431967576699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771559", leaveOnline: "https://www.buergerservice-portal.de/bayern/vglohr/bsp_abmeldung_ausland/" },
  { ags: "09677189", office: "Verwaltungsgemeinschaft Zellingen - Sachgebiet III/2", query: "plz=97289&behoerde=89329908738&gemeinde=462301047696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6772039", leaveOnline: "https://serviceportal.komuna.net/zellingen/rsp/abmeldunginsausland/start" },
  { ags: "09677193", office: "Verwaltungsgemeinschaft Marktheidenfeld", query: "plz=97857&behoerde=63107636749&gemeinde=465523130699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771579", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmarktheidenfeld/bsp_abmeldung_ausland/" },
  { ags: "09677200", office: "Verwaltungsgemeinschaft Partenstein - Team Einwohnermelde-/Passamt", query: "plz=97859&behoerde=75774214768&gemeinde=482300907699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6771709", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgpartenstein/bsp_abmeldung_ausland/" },
  { ags: "09677203", office: "Verwaltungsgemeinschaft Zellingen - Sachgebiet III/2", query: "plz=97225&behoerde=32107503778&gemeinde=690523305695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6772039", leaveOnline: "https://serviceportal.komuna.net/zellingen/rsp/abmeldunginsausland/start" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisMainSpessartRecords(): HousingRecord[] {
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
