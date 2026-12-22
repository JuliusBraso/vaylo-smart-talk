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
  { ags: "09774111", office: "Verwaltungsgemeinschaft Krumbach (Schwaben) - Bürgerbüro", query: "plz=86480&behoerde=59553272492&gemeinde=540413128675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741509", leaveOnline: "https://serviceportal.komuna.net/krumbach/rsp/abmeldunginsausland/start" },
  { ags: "09774115", office: "Verwaltungsgemeinschaft Thannhausen", query: "plz=86483&behoerde=52775425507&gemeinde=590746459675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741859", leaveOnline: "https://serviceportal.komuna.net/thannhausen/rsp/abmeldunginsausland/start" },
  { ags: "09774116", office: "Gemeinde Ursberg", query: "plz=86513&behoerde=29552082749&gemeinde=926301999675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741160", leaveOnline: "https://www.buergerservice-portal.de/bayern/ursberg/bsp_abmeldung_ausland/" },
  { ags: "09774117", office: "Verwaltungsgemeinschaft Krumbach (Schwaben) - Bürgerbüro", query: "plz=86488&behoerde=61442031520&gemeinde=641079790675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741509", leaveOnline: "https://serviceportal.komuna.net/krumbach/rsp/abmeldunginsausland/start" },
  { ags: "09774118", office: "Verwaltungsgemeinschaft Kötz", query: "plz=89347&behoerde=45997578522&gemeinde=093857315681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741489", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkoetz/bsp_abmeldung_ausland/" },
  { ags: "09774119", office: "Gemeinde Bibertal - Einwohnermeldeamt, Passamt, Fundamt", query: "plz=89346&behoerde=73553174513&gemeinde=077079538681", leaveOnline: "https://serviceportal.komuna.net/bibertal/rsp/abmeldunginsausland/start" },
  { ags: "09774121", office: "Stadt Burgau", query: "plz=89331&behoerde=96664590447&gemeinde=993190653680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741210", leaveOnline: "https://www.buergerservice-portal.de/bayern/burgau/bsp_abmeldung_ausland/" },
  { ags: "09774122", office: "Markt Burtenbach", query: "plz=89349&behoerde=49330888527&gemeinde=110635092681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741220" },
  { ags: "09774124", office: "Verwaltungsgemeinschaft Krumbach (Schwaben) - Bürgerbüro", query: "plz=86489&behoerde=68108651530&gemeinde=657857567675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741509", leaveOnline: "https://serviceportal.komuna.net/krumbach/rsp/abmeldunginsausland/start" },
  { ags: "09774127", office: "Verwaltungsgemeinschaft Haldenwang - Einwohnermelde- und Passamt", query: "plz=89350&behoerde=88219738535&gemeinde=127412869681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741409", leaveOnline: "https://serviceportal.komuna.net/haldenwangvg/rsp/abmeldunginsausland/start" },
  { ags: "09774129", office: "Verwaltungsgemeinschaft Krumbach (Schwaben) - Bürgerbüro", query: "plz=86491&behoerde=05664177537&gemeinde=674635344675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741509", leaveOnline: "https://serviceportal.komuna.net/krumbach/rsp/abmeldunginsausland/start" },
  { ags: "09774133", office: "Verwaltungsgemeinschaft Ichenhausen", query: "plz=89352&behoerde=10330811544&gemeinde=144190646681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741439", leaveOnline: "https://formular.komuna.net/intelliform/forms/ichenhausen/verwaltung/pool/abmeldung-ausland/index?x=7617983" },
  { ags: "09774135", office: "Große Kreisstadt Günzburg - BürgerServiceCenter", query: "plz=89312&behoerde=03331210458&gemeinde=976412876680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741350", leaveOnline: "https://formular.komuna.net/intelliform/forms/guenzburg/verwaltung/pool/abmeldung-ausland/index?x=7617894" },
  { ags: "09774136", office: "Verwaltungsgemeinschaft Offingen - Bürgerdienste, Team 11", query: "plz=89355&behoerde=15552880577&gemeinde=177746200681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741719", leaveOnline: "https://formular.komuna.net/intelliform/forms/offingen/verwaltung/pool/abmeldung-ausland/index?x=7618263" },
  { ags: "09774140", office: "Verwaltungsgemeinschaft Haldenwang - Einwohnermelde- und Passamt", query: "plz=89356&behoerde=01441751581&gemeinde=194523977681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741409", leaveOnline: "https://serviceportal.komuna.net/haldenwangvg/rsp/abmeldunginsausland/start" },
  { ags: "09774143", office: "Verwaltungsgemeinschaft Ichenhausen", query: "plz=89335&behoerde=73775628463&gemeinde=009968430681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741439", leaveOnline: "https://formular.komuna.net/intelliform/forms/ichenhausen/verwaltung/pool/abmeldung-ausland/index?x=7617983" },
  { ags: "09774144", office: "Markt Jettingen-Scheppach - Einwohnermelde- und Passamt", query: "plz=89343&behoerde=99997200603&gemeinde=043523984681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741440", leaveOnline: "https://formular.komuna.net/intelliform/forms/jettingen/verwaltung/pool/abmeldung-ausland/index?x=7617984" },
  { ags: "09774145", office: "Gemeinde Kammeltal - Bürgerbüro", query: "plz=89358&behoerde=67774970605&gemeinde=211301754681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741450" },
  { ags: "09774148", office: "Verwaltungsgemeinschaft Kötz", query: "plz=89359&behoerde=09330468618&gemeinde=228079531681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741489", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkoetz/bsp_abmeldung_ausland/" },
  { ags: "09774150", office: "Stadt Krumbach (Schwaben) - Bürgerbüro", query: "plz=86381&behoerde=27442269469&gemeinde=7606105512251", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741502", leaveOnline: "https://serviceportal.komuna.net/krumbach_stadt/rsp/abmeldunginsausland/start" },
  { ags: "09774151", office: "Verwaltungsgemeinschaft Haldenwang - Einwohnermelde- und Passamt", query: "plz=89361&behoerde=79108224622&gemeinde=244857308681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741409", leaveOnline: "https://serviceportal.komuna.net/haldenwangvg/rsp/abmeldunginsausland/start" },
  { ags: "09774155", office: "Stadt Leipheim - Bürgerbüro", query: "plz=89340&behoerde=46886694473&gemeinde=026746207681", leaveOnline: "https://serviceportal.komuna.net/leipheim/rsp/abmeldunginsausland/start" },
  { ags: "09774160", office: "Verwaltungsgemeinschaft Thannhausen", query: "plz=86505&behoerde=63552544649&gemeinde=825635337675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741859", leaveOnline: "https://serviceportal.komuna.net/thannhausen/rsp/abmeldunginsausland/start" },
  { ags: "09774162", office: "Markt Neuburg a.d.Kammel - Einwohnermeldeamt", query: "plz=86476&behoerde=64885868651&gemeinde=490079797675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741620", leaveOnline: "https://www.buergerservice-portal.de/bayern/neuburgkammel/bsp_abmeldung_ausland/" },
  { ags: "09774166", office: "Verwaltungsgemeinschaft Ziemetshausen - Einwohnermeldeamt", query: "plz=86479&behoerde=24664394490&gemeinde=523635351675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741989", leaveOnline: "https://serviceportal.komuna.net/ziemetshausen/rsp/abmeldunginsausland/start" },
  { ags: "09774171", office: "Verwaltungsgemeinschaft Offingen - Bürgerdienste, Team 11", query: "plz=89362&behoerde=43330230669&gemeinde=261635085681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741719", leaveOnline: "https://formular.komuna.net/intelliform/forms/offingen/verwaltung/pool/abmeldung-ausland/index?x=7618263" },
  { ags: "09774174", office: "Verwaltungsgemeinschaft Offingen - Bürgerdienste, Team 11", query: "plz=89364&behoerde=92885672693&gemeinde=278412862681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741719", leaveOnline: "https://formular.komuna.net/intelliform/forms/offingen/verwaltung/pool/abmeldung-ausland/index?x=7618263" },
  { ags: "09774178", office: "Verwaltungsgemeinschaft Haldenwang - Einwohnermelde- und Passamt", query: "plz=89365&behoerde=29107874698&gemeinde=295190639681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741409", leaveOnline: "https://serviceportal.komuna.net/haldenwangvg/rsp/abmeldunginsausland/start" },
  { ags: "09774185", office: "Verwaltungsgemeinschaft Thannhausen", query: "plz=86470&behoerde=54219976484&gemeinde=456524243675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741859", leaveOnline: "https://serviceportal.komuna.net/thannhausen/rsp/abmeldunginsausland/start" },
  { ags: "09774189", office: "Verwaltungsgemeinschaft Krumbach (Schwaben) - Bürgerbüro", query: "plz=86519&behoerde=41551998767&gemeinde=976635330675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741509", leaveOnline: "https://serviceportal.komuna.net/krumbach/rsp/abmeldunginsausland/start" },
  { ags: "09774191", office: "Verwaltungsgemeinschaft Ichenhausen", query: "plz=89367&behoerde=67107608755&gemeinde=311968416681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741439", leaveOnline: "https://formular.komuna.net/intelliform/forms/ichenhausen/verwaltung/pool/abmeldung-ausland/index?x=7617983" },
  { ags: "09774192", office: "Verwaltungsgemeinschaft Krumbach (Schwaben) - Bürgerbüro", query: "plz=86480&behoerde=18107601757&gemeinde=557190905675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741509", leaveOnline: "https://serviceportal.komuna.net/krumbach/rsp/abmeldunginsausland/start" },
  { ags: "09774196", office: "Verwaltungsgemeinschaft Haldenwang - Einwohnermelde- und Passamt", query: "plz=89368&behoerde=11329754772&gemeinde=328746193681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741409", leaveOnline: "https://serviceportal.komuna.net/haldenwangvg/rsp/abmeldunginsausland/start" },
  { ags: "09774198", office: "Verwaltungsgemeinschaft Ziemetshausen - Einwohnermeldeamt", query: "plz=86473&behoerde=65663057778&gemeinde=473302020675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7741989", leaveOnline: "https://serviceportal.komuna.net/ziemetshausen/rsp/abmeldunginsausland/start" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisGuenzburgRecords(): HousingRecord[] {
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
