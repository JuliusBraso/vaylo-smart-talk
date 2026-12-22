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
  { ags: "09571111", office: "Verwaltungsgemeinschaft Rothenburg ob der Tauber - Sachgebiet II/1 Ordnungs- und Sozialverwaltung", query: "plz=91587&behoerde=40108847488&gemeinde=382301607684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711939", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgrothenburgtauber/bsp_abmeldung_ausland/" },
  { ags: "09571113", office: "Markt Arberg - Einwohnermeldeamt", query: "plz=91722&behoerde=63553244498&gemeinde=036634910685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711130", leaveOnline: "https://www.buergerservice-portal.de/bayern/arberg/bsp_abmeldung_ausland/" },
  { ags: "09571114", office: "Gemeinde Aurach - Bürgerbüro", query: "plz=91589&behoerde=49442115502&gemeinde=399079384684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711140", leaveOnline: "https://formular.komuna.net/intelliform/forms/aurach/verwaltung/pool/abmeldung-ausland/index?x=5587684" },
  { ags: "09571115", office: "Markt Bechhofen - Bürgerbüro", query: "plz=91572&behoerde=03775418509&gemeinde=264857168684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711150", leaveOnline: "https://www.buergerservice-portal.de/bayern/bechhofen/bsp_abmeldung_ausland/" },
  { ags: "09571122", office: "Verwaltungsgemeinschaft Weihenzell", query: "plz=91590&behoerde=45330916521&gemeinde=415857161684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5712179", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgweihenzell/bsp_abmeldung_ausland/" },
  { ags: "09571125", office: "Verwaltungsgemeinschaft Schillingsfürst - I/4 Einwohnermeldeamt", query: "plz=91592&behoerde=13108686523&gemeinde=432634938684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711989", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgschillingsfuerst/bsp_abmeldung_ausland/" },
  { ags: "09571127", office: "Gemeinde Burgoberbach - Bürgeramt", query: "plz=91595&behoerde=98330895525&gemeinde=466190492684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711270", leaveOnline: "https://www.buergerservice-portal.de/bayern/burgoberbach/bsp_abmeldung_ausland/" },
  { ags: "09571128", office: "Verwaltungsgemeinschaft Dentlein a.Forst - Bürgeramt", query: "plz=91596&behoerde=15775334527&gemeinde=482968269684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711329", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdentleinforst/bsp_abmeldung_ausland/" },
  { ags: "09571130", office: "Markt Colmberg", query: "plz=91598&behoerde=50664212529&gemeinde=499746046684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711300", leaveOnline: "https://serviceportal.komuna.net/colmberg/rsp/abmeldunginsausland/start" },
  { ags: "09571132", office: "Verwaltungsgemeinschaft Dentlein a.Forst - Bürgeramt", query: "plz=91599&behoerde=18441982531&gemeinde=516523823684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711329", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdentleinforst/bsp_abmeldung_ausland/" },
  { ags: "09571134", office: "Verwaltungsgemeinschaft Schillingsfürst - I/4 Einwohnermeldeamt", query: "plz=91583&behoerde=51997536531&gemeinde=331968276684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711989", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgschillingsfuerst/bsp_abmeldung_ausland/" },
  { ags: "09571135", office: "Markt Dietenhofen", query: "plz=90599&behoerde=19108644532&gemeinde=016635050682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711350", leaveOnline: "https://www.buergerservice-portal.de/bayern/dietenhofen/bsp_abmeldung_ausland/" },
  { ags: "09571136", office: "Große Kreisstadt Dinkelsbühl", query: "plz=91550&behoerde=70442318458&gemeinde=180968283684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711360", leaveOnline: "https://www.buergerservice-portal.de/bayern/dinkelsbuehl/bsp_abmeldung_ausland/" },
  { ags: "09571137", office: "Verwaltungsgemeinschaft Schillingsfürst - I/4 Einwohnermeldeamt", query: "plz=91601&behoerde=37219745534&gemeinde=533301600684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711989", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgschillingsfuerst/bsp_abmeldung_ausland/" },
  { ags: "09571139", office: "Markt Dürrwangen - Einwohnermeldeamt", query: "plz=91602&behoerde=04997515536&gemeinde=550079377684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711390", leaveOnline: "https://www.buergerservice-portal.de/bayern/duerrwangen/bsp_abmeldung_ausland/" },
  { ags: "09571141", office: "Verwaltungsgemeinschaft Hesselberg - Einwohnermeldeamt", query: "plz=91725&behoerde=58664156541&gemeinde=070190464685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711419", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghesselberg/bsp_abmeldung_ausland/" },
  { ags: "09571145", office: "Stadt Feuchtwangen - BürgerAmt / Standesamt", query: "plz=91555&behoerde=91220067464&gemeinde=6431216214252", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711450" },
  { ags: "09571146", office: "Markt Flachslanden", query: "plz=91604&behoerde=67997424555&gemeinde=566857154684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711460", leaveOnline: "https://www.buergerservice-portal.de/bayern/flachslanden/bsp_abmeldung_ausland/" },
  { ags: "09571152", office: "Verwaltungsgemeinschaft Rothenburg ob der Tauber - Sachgebiet II/1 Ordnungs- und Sozialverwaltung", query: "plz=91607&behoerde=22997389563&gemeinde=600412708684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711939", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgrothenburgtauber/bsp_abmeldung_ausland/" },
  { ags: "09571154", office: "Verwaltungsgemeinschaft Hesselberg - Einwohnermeldeamt", query: "plz=91726&behoerde=41775152566&gemeinde=086968241685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711419", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghesselberg/bsp_abmeldung_ausland/" },
  { ags: "09571155", office: "Verwaltungsgemeinschaft Rothenburg ob der Tauber - Sachgebiet II/1 Ordnungs- und Sozialverwaltung", query: "plz=91608&behoerde=08886260567&gemeinde=617190485684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711939", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgrothenburgtauber/bsp_abmeldung_ausland/" },
  { ags: "09571165", office: "Stadt Heilsbronn - Bürgerservice", query: "plz=91560&behoerde=66997781478&gemeinde=214523837684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711650", leaveOnline: "https://serviceportal.komuna.net/heilsbronn/rsp/abmeldunginsausland/start" },
  { ags: "09571166", office: "Stadt Herrieden - Bürgerbüro", query: "plz=91567&behoerde=00553335479&gemeinde=248079391684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711660", leaveOnline: "https://serviceportal.komuna.net/herrieden/rsp/abmeldunginsausland/start" },
  { ags: "09571169", office: "Verwaltungsgemeinschaft Rothenburg ob der Tauber - Sachgebiet II/1 Ordnungs- und Sozialverwaltung", query: "plz=91610&behoerde=14774991601&gemeinde=633968262684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711939", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgrothenburgtauber/bsp_abmeldung_ausland/" },
  { ags: "09571170", office: "Gemeinde Langfurth - Einwohnermeldeamt / Pass- u. Ausweiswesen / Renten /Gewerbe", query: "plz=91731&behoerde=63663771624&gemeinde=137301572685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711700", leaveOnline: "https://www.buergerservice-portal.de/bayern/langfurth/bsp_abmeldung_ausland/" },
  { ags: "09571171", office: "Markt Lehrberg", query: "plz=91611&behoerde=15330426627&gemeinde=650746039684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711710", leaveOnline: "https://www.buergerservice-portal.de/bayern/lehrberg/bsp_abmeldung_ausland/" },
  { ags: "09571174", office: "Stadt Leutershausen - Einwohnermeldeamt, Ordnungsamt", query: "plz=91578&behoerde=52219990481&gemeinde=298412722684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711740", leaveOnline: "https://www.buergerservice-portal.de/bayern/leutershausen/bsp_abmeldung_ausland/" },
  { ags: "09571175", office: "Markt Lichtenau - Bürgerbüro / Ordnungsamt", query: "plz=91586&behoerde=33441527629&gemeinde=365523830684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711750", leaveOnline: "https://www.buergerservice-portal.de/bayern/lichtenau/bsp_abmeldung_ausland/" },
  { ags: "09571177", office: "Stadt Merkendorf", query: "plz=91732&behoerde=36108875482&gemeinde=154079349685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711770", leaveOnline: "https://serviceportal.komuna.net/merkendorf/rsp/abmeldunginsausland/start" },
  { ags: "09571178", office: "Verwaltungsgemeinschaft Wolframs-Eschenbach", query: "plz=91734&behoerde=09885903644&gemeinde=170857126685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5712299", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwolframseschenbach/bsp_abmeldung_ausland/" },
  { ags: "09571179", office: "Verwaltungsgemeinschaft Wilburgstetten - Bürgerbüro", query: "plz=91614&behoerde=44774781646&gemeinde=684301593684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5712241", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwilburgstetten/bsp_abmeldung_ausland/" },
  { ags: "09571180", office: "Gemeinde Neuendettelsau - Einwohnermeldeamt", query: "plz=91564&behoerde=31996976652&gemeinde=231301614684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711800", leaveOnline: "https://serviceportal.komuna.net/neuendettelsau/rsp/abmeldunginsausland/start" },
  { ags: "09571181", office: "Verwaltungsgemeinschaft Rothenburg ob der Tauber - Sachgebiet II/1 Ordnungs- und Sozialverwaltung", query: "plz=91616&behoerde=84330293655&gemeinde=701079370684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711939", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgrothenburgtauber/bsp_abmeldung_ausland/" },
  { ags: "09571183", office: "Gemeinde Oberdachstetten", query: "plz=91617&behoerde=87663603660&gemeinde=717857147684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711830", leaveOnline: "https://www.buergerservice-portal.de/bayern/oberdachstetten/bsp_abmeldung_ausland/" },
  { ags: "09571188", office: "Verwaltungsgemeinschaft Rothenburg ob der Tauber - Sachgebiet II/1 Ordnungs- und Sozialverwaltung", query: "plz=91620&behoerde=93663561669&gemeinde=751412701684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711939", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgrothenburgtauber/bsp_abmeldung_ausland/" },
  { ags: "09571189", office: "Verwaltungsgemeinschaft Triesdorf", query: "plz=91737&behoerde=87775530484&gemeinde=204412680685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5712169", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgtriesdorf/bsp_abmeldung_ausland/" },
  { ags: "09571190", office: "Gemeinde Petersaurach", query: "plz=91580&behoerde=47330202675&gemeinde=315190499684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711900", leaveOnline: "https://serviceportal.komuna.net/petersaurach/rsp/abmeldunginsausland/start" },
  { ags: "09571192", office: "Verwaltungsgemeinschaft Hesselberg - Einwohnermeldeamt", query: "plz=91740&behoerde=61996766697&gemeinde=237968234685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711419", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghesselberg/bsp_abmeldung_ausland/" },
  { ags: "09571193", office: "Große Kreisstadt Rothenburg ob der Tauber - Sachgebiet II/1 - Einwohnermeldeamt", query: "plz=91541&behoerde=04553307485&gemeinde=164190506684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711932", leaveOnline: "https://www.buergerservice-portal.de/bayern/rothenburgobdertauber/bsp_abmeldung_ausland/" },
  { ags: "09571194", office: "Verwaltungsgemeinschaft Weihenzell", query: "plz=91622&behoerde=16330069704&gemeinde=768190478684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5712179", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgweihenzell/bsp_abmeldung_ausland/" },
  { ags: "09571196", office: "Gemeinde Sachsen b.Ansbach", query: "plz=91623&behoerde=50552285705&gemeinde=784968255684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711960", leaveOnline: "https://www.buergerservice-portal.de/bayern/sachsenansbach/bsp_abmeldung_ausland/" },
  { ags: "09571198", office: "Verwaltungsgemeinschaft Schillingsfürst - I/4 Einwohnermeldeamt", query: "plz=91583&behoerde=71664415485&gemeinde=348746053684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711989", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgschillingsfuerst/bsp_abmeldung_ausland/" },
  { ags: "09571199", office: "Gemeinde Schnelldorf", query: "plz=91625&behoerde=55218919712&gemeinde=801746032684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711990", leaveOnline: "https://www.buergerservice-portal.de/bayern/schnelldorf/bsp_abmeldung_ausland/" },
  { ags: "09571200", office: "Markt Schopfloch", query: "plz=91626&behoerde=40441128715&gemeinde=818523809684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5712000", leaveOnline: "https://serviceportal.komuna.net/schopfloch/rsp/abmeldunginsausland/start" },
  { ags: "09571205", office: "Verwaltungsgemeinschaft Rothenburg ob der Tauber - Sachgebiet II/1 Ordnungs- und Sozialverwaltung", query: "plz=91628&behoerde=65885511728&gemeinde=835301586684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711939", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgrothenburgtauber/bsp_abmeldung_ausland/" },
  { ags: "09571208", office: "Verwaltungsgemeinschaft Hesselberg - Einwohnermeldeamt", query: "plz=91743&behoerde=28885420748&gemeinde=271523788685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711419", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghesselberg/bsp_abmeldung_ausland/" },
  { ags: "09571214", office: "Stadt Wassertrüdingen", query: "plz=91717&behoerde=38775523486&gemeinde=986301579684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5712140", leaveOnline: "https://www.buergerservice-portal.de/bayern/wassertruedingen/bsp_abmeldung_ausland/" },
  { ags: "09571216", office: "Verwaltungsgemeinschaft Triesdorf", query: "plz=91746&behoerde=03329810760&gemeinde=305079342685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5712169", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgtriesdorf/bsp_abmeldung_ausland/" },
  { ags: "09571217", office: "Verwaltungsgemeinschaft Weihenzell", query: "plz=91629&behoerde=20774249761&gemeinde=852079363684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5712179", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgweihenzell/bsp_abmeldung_ausland/" },
  { ags: "09571222", office: "Verwaltungsgemeinschaft Schillingsfürst - I/4 Einwohnermeldeamt", query: "plz=91631&behoerde=24107559766&gemeinde=868857140684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711989", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgschillingsfuerst/bsp_abmeldung_ausland/" },
  { ags: "09571223", office: "Verwaltungsgemeinschaft Dentlein a.Forst - Bürgeramt", query: "plz=91632&behoerde=58996437768&gemeinde=885634917684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711329", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdentleinforst/bsp_abmeldung_ausland/" },
  { ags: "09571224", office: "Verwaltungsgemeinschaft Wilburgstetten - Bürgerbüro", query: "plz=91634&behoerde=09329768769&gemeinde=902412694684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5712241", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwilburgstetten/bsp_abmeldung_ausland/" },
  { ags: "09571225", office: "Verwaltungsgemeinschaft Rothenburg ob der Tauber - Sachgebiet II/1 Ordnungs- und Sozialverwaltung", query: "plz=91635&behoerde=27440869771&gemeinde=919190471684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711939", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgrothenburgtauber/bsp_abmeldung_ausland/" },
  { ags: "09571226", office: "Stadt Windsbach", query: "plz=91575&behoerde=89108854486&gemeinde=281634945684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5712260", leaveOnline: "https://www.buergerservice-portal.de/bayern/windsbach/bsp_abmeldung_ausland/" },
  { ags: "09571227", office: "Verwaltungsgemeinschaft Hesselberg - Einwohnermeldeamt", query: "plz=91749&behoerde=11996416773&gemeinde=338634896685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711419", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghesselberg/bsp_abmeldung_ausland/" },
  { ags: "09571228", office: "Verwaltungsgemeinschaft Schillingsfürst - I/4 Einwohnermeldeamt", query: "plz=91637&behoerde=46885294775&gemeinde=935968248684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5711989", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgschillingsfuerst/bsp_abmeldung_ausland/" },
  { ags: "09571229", office: "Verwaltungsgemeinschaft Wolframs-Eschenbach", query: "plz=91639&behoerde=22664408487&gemeinde=952746025684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5712299", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwolframseschenbach/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisAnsbachRecords(): HousingRecord[] {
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
