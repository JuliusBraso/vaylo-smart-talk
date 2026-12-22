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
  { ags: "09275111", office: "Gemeinde Aicha vorm Wald", query: "plz=94529&behoerde=07886617490&gemeinde=445745724691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751110", leaveOnline: "https://serviceportal.komuna.net/aichavwald/rsp/abmeldunginsausland/start" },
  { ags: "09275112", office: "Verwaltungsgemeinschaft Aidenbach", query: "plz=94501&behoerde=41442171490&gemeinde=294745731691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751129", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgaidenbach/bsp_abmeldung_ausland/" },
  { ags: "09275114", office: "Gemeinde Aldersbach", query: "plz=94501&behoerde=09219941492&gemeinde=311523508691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751140", leaveOnline: "https://www.buergerservice-portal.de/bayern/aldersbach/bsp_abmeldung_ausland/" },
  { ags: "09275116", office: "Gemeinde Bad Füssing", query: "plz=94072&behoerde=68219878505&gemeinde=348523599689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751160", leaveOnline: "https://www.buergerservice-portal.de/bayern/badfuessing/bsp_abmeldung_ausland/" },
  { ags: "09275117", office: "Verwaltungsgemeinschaft Aidenbach", query: "plz=94501&behoerde=39997620513&gemeinde=328301285691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751129", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgaidenbach/bsp_abmeldung_ausland/" },
  { ags: "09275118", office: "Gemeinde Breitenberg", query: "plz=94139&behoerde=94330923519&gemeinde=717634693689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751180", leaveOnline: "https://www.buergerservice-portal.de/bayern/breitenberg/bsp_abmeldung_ausland/" },
  { ags: "09275119", office: "Gemeinde Büchlberg - Sachgebiet 3 Bauverwaltung", query: "plz=94124&behoerde=30553125524&gemeinde=616968031689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751190", leaveOnline: "https://www.buergerservice-portal.de/bayern/buechlberg/bsp_abmeldung_ausland/" },
  { ags: "09275120", office: "Markt Eging a.See", query: "plz=94535&behoerde=24441940540&gemeinde=9618993844252", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751200", leaveOnline: "https://serviceportal.komuna.net/eging/rsp/abmeldunginsausland/start" },
  { ags: "09275121", office: "Gemeinde Fürstenstein - 1.5 Einwohnermelde- und Passamt, Gewerbe, Jagd- & Fischereirecht, Soziales, Rente, Nachbarschaftshilfe", query: "plz=94538&behoerde=20997403560&gemeinde=546412386691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751210", leaveOnline: "https://www.buergerservice-portal.de/bayern/fuerstenstein/bsp_abmeldung_ausland/" },
  { ags: "09275122", office: "Markt Fürstenzell - Pass-/Meldewesen, Leitung Standesamt", query: "plz=94081&behoerde=37775180560&gemeinde=382079153689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751220", leaveOnline: "https://www.buergerservice-portal.de/bayern/fuerstenzell/bsp_abmeldung_ausland/" },
  { ags: "09275124", office: "Stadt Bad Griesbach i.Rottal - Ordnung & Soziales", query: "plz=94086&behoerde=31553468450&gemeinde=6009745976-68", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751240", leaveOnline: "https://www.buergerservice-portal.de/bayern/badgriesbach/bsp_abmeldung_ausland/" },
  { ags: "09275125", office: "Gemeinde Haarbach", query: "plz=94542&behoerde=83330650578&gemeinde=596745717691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751250" },
  { ags: "09275126", office: "Stadt Hauzenberg", query: "plz=94051&behoerde=99331238451&gemeinde=298190268689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751260" },
  { ags: "09275127", office: "Markt Hofkirchen", query: "plz=94544&behoerde=08775033592&gemeinde=613523494691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751270", leaveOnline: "https://serviceportal.komuna.net/hofkirchen/rsp/abmeldunginsausland/start" },
  { ags: "09275128", office: "Markt Hutthurm", query: "plz=94116&behoerde=46330559598&gemeinde=566634700689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751280", leaveOnline: "https://www.buergerservice-portal.de/bayern/hutthurm/bsp_abmeldung_ausland/" },
  { ags: "09275130", office: "Gemeinde Kirchham", query: "plz=94148&behoerde=54997165611&gemeinde=818301355689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751300", leaveOnline: "https://www.buergerservice-portal.de/bayern/kirchham/bsp_abmeldung_ausland/" },
  { ags: "09275131", office: "Markt Kößlarn", query: "plz=94149&behoerde=75774914617&gemeinde=835079132689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751310", leaveOnline: "https://www.buergerservice-portal.de/bayern/koesslarn/bsp_abmeldung_ausland/" },
  { ags: "09275132", office: "Verwaltungsgemeinschaft Rotthalmünster - Öffentliche Sicherheit und Ordnung, Soziales, Schule und Kultur", query: "plz=94094&behoerde=02552621633&gemeinde=432412484689" },
  { ags: "09275133", office: "Gemeinde Neuburg a.Inn", query: "plz=94127&behoerde=81663645651&gemeinde=633745808689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751330", leaveOnline: "https://www.buergerservice-portal.de/bayern/neuburginn/bsp_abmeldung_ausland/" },
  { ags: "09275134", office: "Gemeinde Neuhaus a.Inn", query: "plz=94152&behoerde=49441415653&gemeinde=868634686689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751340", leaveOnline: "https://www.buergerservice-portal.de/bayern/neuhausinn/bsp_abmeldung_ausland/" },
  { ags: "09275135", office: "Gemeinde Neukirchen vorm Wald", query: "plz=94154&behoerde=50108077654&gemeinde=885412463689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751350", leaveOnline: "https://www.buergerservice-portal.de/bayern/neukirchenwald/bsp_abmeldung_ausland/" },
  { ags: "09275137", office: "Markt Obernzell", query: "plz=94130&behoerde=06441366664&gemeinde=650523585689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751370", leaveOnline: "https://www.buergerservice-portal.de/bayern/obernzell/bsp_abmeldung_ausland/" },
  { ags: "09275138", office: "Markt Ortenburg", query: "plz=94496&behoerde=43996892670&gemeinde=277967954691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751380", leaveOnline: "https://www.buergerservice-portal.de/bayern/ortenburg/bsp_abmeldung_ausland/" },
  { ags: "09275141", office: "Stadt Pocking - Bürgerbüro", query: "plz=94060&behoerde=05997858462&gemeinde=314968045689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751410", leaveOnline: "https://www.buergerservice-portal.de/bayern/pocking/bsp_abmeldung_ausland/" },
  { ags: "09275143", office: "Verwaltungsgemeinschaft Rotthalmünster - Öffentliche Sicherheit und Ordnung, Soziales, Schule und Kultur", query: "plz=94094&behoerde=65330076702&gemeinde=449190261689" },
  { ags: "09275144", office: "Gemeinde Ruderting - Bürgerbüro / Passamt", query: "plz=94161&behoerde=82774515703&gemeinde=952523571689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751440", leaveOnline: "https://www.buergerservice-portal.de/bayern/ruderting/bsp_abmeldung_ausland/" },
  { ags: "09275145", office: "Markt Ruhstorf a.d.Rott - SG 1.5 - Ordnungsamt, Meldewesen", query: "plz=94099&behoerde=66663400704&gemeinde=465968038689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751450", leaveOnline: "https://www.buergerservice-portal.de/bayern/ruhstorfrott/bsp_abmeldung_ausland/" },
  { ags: "09275146", office: "Gemeinde Salzweg", query: "plz=94121&behoerde=67996724706&gemeinde=600190254689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751460", leaveOnline: "https://www.buergerservice-portal.de/bayern/salzweg/bsp_abmeldung_ausland/" },
  { ags: "09275148", office: "Gemeinde Sonnen", query: "plz=94164&behoerde=96107755723&gemeinde=986079125689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751480", leaveOnline: "https://www.buergerservice-portal.de/bayern/sonnen/bsp_abmeldung_ausland/" },
  { ags: "09275149", office: "Gemeinde Tettenweis", query: "plz=94167&behoerde=37663253736&gemeinde=019634679690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751490" },
  { ags: "09275150", office: "Gemeinde Thyrnau", query: "plz=94136&behoerde=56441016739&gemeinde=684079139689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751500", leaveOnline: "https://www.buergerservice-portal.de/bayern/thyrnau/bsp_abmeldung_ausland/" },
  { ags: "09275151", office: "Gemeinde Tiefenbach - Einwohnermeldeamt / Ordnungsamt", query: "plz=94113&behoerde=89996570739&gemeinde=549856923689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751510", leaveOnline: "https://www.buergerservice-portal.de/bayern/tiefenbachpas/bsp_abmeldung_ausland/" },
  { ags: "09275152", office: "Verwaltungsgemeinschaft Tittling - Einwohnermeldeamt", query: "plz=94104&behoerde=40329901740&gemeinde=482745815689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751529", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgtittling/bsp_abmeldung_ausland/" },
  { ags: "09275153", office: "Markt Untergriesbach", query: "plz=94107&behoerde=61107650746&gemeinde=516301369689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751530", leaveOnline: "https://serviceportal.komuna.net/untergriesbach/rsp/abmeldunginsausland/start" },
  { ags: "09275154", office: "Stadt Vilshofen an der Donau - Bürgerbüro", query: "plz=94474&behoerde=29442255472&gemeinde=6028994474251", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751540" },
  { ags: "09275156", office: "Markt Wegscheid", query: "plz=94110&behoerde=19440925759&gemeinde=533079146689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751560" },
  { ags: "09275159", office: "Markt Windorf", query: "plz=94575&behoerde=44218646771&gemeinde=932301257691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751590", leaveOnline: "https://formular.komuna.net/intelliform/forms/windorf/verwaltung/pool/abmeldung-ausland/index?x=2628134" },
  { ags: "09275160", office: "Verwaltungsgemeinschaft Tittling - Einwohnermeldeamt", query: "plz=94104&behoerde=62329747773&gemeinde=499523592689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2751529", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgtittling/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisPassauRecords(): HousingRecord[] {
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
