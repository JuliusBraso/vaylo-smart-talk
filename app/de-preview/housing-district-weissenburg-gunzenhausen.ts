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
  { ags: "09577111", office: "Verwaltungsgemeinschaft Gunzenhausen", query: "plz=91720&behoerde=39442185487&gemeinde=019857133685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5771369", leaveOnline: "https://serviceportal.komuna.net/gunzenhausenvg/rsp/abmeldunginsausland/start" },
  { ags: "09577113", office: "Verwaltungsgemeinschaft Altmühltal - Sachgebiet 30 / Bürgeramt, Öffentliche Sicherheit und Ordnung", query: "plz=91793&behoerde=42775495492&gemeinde=506412666685", leaveOnline: "https://serviceportal.komuna.net/altmuehltal/rsp/abmeldunginsausland/start" },
  { ags: "09577114", office: "Gemeinde Muhr a.See", query: "plz=91735&behoerde=62885882648&gemeinde=187634903685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5771140", leaveOnline: "https://serviceportal.komuna.net/muhras/rsp/abmeldunginsausland/start" },
  { ags: "09577115", office: "Verwaltungsgemeinschaft Nennslingen", query: "plz=91790&behoerde=05108742511&gemeinde=422523781685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5771519", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgnennslingen/bsp_abmeldung_ausland/" },
  { ags: "09577120", office: "Verwaltungsgemeinschaft Nennslingen", query: "plz=91790&behoerde=31886449526&gemeinde=439301558685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5771519", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgnennslingen/bsp_abmeldung_ausland/" },
  { ags: "09577122", office: "Verwaltungsgemeinschaft Altmühltal - Sachgebiet 30 / Bürgeramt, Öffentliche Sicherheit und Ordnung", query: "plz=91723&behoerde=86886414533&gemeinde=053412687685", leaveOnline: "https://serviceportal.komuna.net/altmuehltal/rsp/abmeldunginsausland/start" },
  { ags: "09577125", office: "Verwaltungsgemeinschaft Ellingen", query: "plz=91792&behoerde=32220130451&gemeinde=489634889685", leaveOnline: "https://serviceportal.komuna.net/ellingen/rsp/abmeldunginsausland/start" },
  { ags: "09577127", office: "Verwaltungsgemeinschaft Ellingen", query: "plz=91796&behoerde=14330783550&gemeinde=539968220685", leaveOnline: "https://serviceportal.komuna.net/ellingen/rsp/abmeldunginsausland/start" },
  { ags: "09577133", office: "Verwaltungsgemeinschaft Hahnenkamm", query: "plz=91728&behoerde=10219584569&gemeinde=103746018685", leaveOnline: "https://serviceportal.komuna.net/hahnenkamm/rsp/abmeldunginsausland/start" },
  { ags: "09577136", office: "Stadt Gunzenhausen - I/6 - Einwohnermeldeamt", query: "plz=91710&behoerde=87220095458&gemeinde=969523802684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5771362", leaveOnline: "https://serviceportal.komuna.net/gunzenhausenst/rsp/abmeldunginsausland/start" },
  { ags: "09577138", office: "Verwaltungsgemeinschaft Gunzenhausen", query: "plz=91729&behoerde=02775075583&gemeinde=120523795685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5771369", leaveOnline: "https://serviceportal.komuna.net/gunzenhausenvg/rsp/abmeldunginsausland/start" },
  { ags: "09577140", office: "Verwaltungsgemeinschaft Hahnenkamm", query: "plz=91719&behoerde=87330622584&gemeinde=003079356685", leaveOnline: "https://serviceportal.komuna.net/hahnenkamm/rsp/abmeldunginsausland/start" },
  { ags: "09577141", office: "Verwaltungsgemeinschaft Ellingen", query: "plz=91798&behoerde=28886120597&gemeinde=556745997685", leaveOnline: "https://serviceportal.komuna.net/ellingen/rsp/abmeldunginsausland/start" },
  { ags: "09577148", office: "Gemeinde Langenaltheim", query: "plz=91799&behoerde=29441555623&gemeinde=573523774685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5771480" },
  { ags: "09577149", office: "Verwaltungsgemeinschaft Altmühltal - Sachgebiet 30 / Bürgeramt, Öffentliche Sicherheit und Ordnung", query: "plz=91801&behoerde=70330391634&gemeinde=590301551685", leaveOnline: "https://serviceportal.komuna.net/altmuehltal/rsp/abmeldunginsausland/start" },
  { ags: "09577150", office: "Verwaltungsgemeinschaft Altmühltal - Sachgebiet 30 / Bürgeramt, Öffentliche Sicherheit und Ordnung", query: "plz=91802&behoerde=57552586640&gemeinde=607079328685", leaveOnline: "https://serviceportal.komuna.net/altmuehltal/rsp/abmeldunginsausland/start" },
  { ags: "09577151", office: "Verwaltungsgemeinschaft Nennslingen", query: "plz=91790&behoerde=47441429650&gemeinde=456079335685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5771519", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgnennslingen/bsp_abmeldung_ausland/" },
  { ags: "09577158", office: "Stadt Pappenheim - Einwohnermeldeamt", query: "plz=91788&behoerde=64997795475&gemeinde=405746004685", leaveOnline: "https://www.buergerservice-portal.de/bayern/pappenheim/bsp_abmeldung_ausland/" },
  { ags: "09577159", office: "Verwaltungsgemeinschaft Gunzenhausen", query: "plz=91738&behoerde=82219080677&gemeinde=221190457685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5771369", leaveOnline: "https://serviceportal.komuna.net/gunzenhausenvg/rsp/abmeldunginsausland/start" },
  { ags: "09577161", office: "Markt Pleinfeld", query: "plz=91785&behoerde=33885735680&gemeinde=388968227685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5771610", leaveOnline: "https://serviceportal.komuna.net/pleinfeld/rsp/abmeldunginsausland/start" },
  { ags: "09577162", office: "Gemeinde Polsingen", query: "plz=91805&behoerde=01663505682&gemeinde=640634882685", leaveOnline: "https://serviceportal.komuna.net/polsingen/rsp/abmeldunginsausland/start" },
  { ags: "09577163", office: "Verwaltungsgemeinschaft Nennslingen", query: "plz=91790&behoerde=55330146687&gemeinde=472857112685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5771519", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgnennslingen/bsp_abmeldung_ausland/" },
  { ags: "09577168", office: "Gemeinde Solnhofen", query: "plz=91807&behoerde=78663316722&gemeinde=657412659685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5771680", leaveOnline: "https://serviceportal.komuna.net/solnhofen/rsp/abmeldunginsausland/start" },
  { ags: "09577172", office: "Verwaltungsgemeinschaft Gunzenhausen", query: "plz=91741&behoerde=55107692737&gemeinde=254746011685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5771369", leaveOnline: "https://serviceportal.komuna.net/gunzenhausenvg/rsp/abmeldunginsausland/start" },
  { ags: "09577173", office: "Stadt Treuchtlingen", query: "plz=91757&behoerde=01886659481&gemeinde=355412673685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5771730", leaveOnline: "https://serviceportal.komuna.net/treuchtlingen/rsp/abmeldunginsausland/start" },
  { ags: "09577177", office: "Große Kreisstadt Weißenburg i.Bay. - Sachgebiet 31 - Einwohnermeldeamt, Wahlen", query: "plz=91781&behoerde=52886652482&gemeinde=372190450685", ewa: "https://wohnsitzanmeldung.gov.de/?b=5771770", leaveOnline: "https://www.buergerservice-portal.de/bayern/weissenburgibay/bsp_abmeldung_ausland/" },
  { ags: "09577179", office: "Verwaltungsgemeinschaft Hahnenkamm", query: "plz=91747&behoerde=07329782766&gemeinde=321857119685", leaveOnline: "https://serviceportal.komuna.net/hahnenkamm/rsp/abmeldunginsausland/start" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisWeissenburgGunzenhausenRecords(): HousingRecord[] {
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
