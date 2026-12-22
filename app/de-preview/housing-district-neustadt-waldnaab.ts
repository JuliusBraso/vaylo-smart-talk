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
  { ags: "09374111", office: "Gemeinde Altenstadt a.d.Waldnaab - Einwohnermelde- und Paßamt", query: "plz=92665&behoerde=27997704495&gemeinde=3627301642-68", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741110", leaveOnline: "https://serviceportal.komuna.net/altenstadtwaldnaab/rsp/abmeldunginsausland/start" },
  { ags: "09374117", office: "Verwaltungsgemeinschaft Eschenbach i.d.OPf.", query: "plz=92676&behoerde=28220158445&gemeinde=3677634973-68", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741179", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgeschenbach/bsp_abmeldung_ausland/" },
  { ags: "09374118", office: "Markt Eslarn - Einwohnermeldeamt", query: "plz=92693&behoerde=13664121549&gemeinde=150634812687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741180" },
  { ags: "09374119", office: "Verwaltungsgemeinschaft Weiherhammer", query: "plz=92694&behoerde=64664114550&gemeinde=167412589687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741669", leaveOnline: "https://serviceportal.komuna.net/weiherhammer/rsp/abmeldunginsausland/start" },
  { ags: "09374121", office: "Markt Floß - Bürgerbüro, Paß- u. Einwohnerwesen", query: "plz=92685&behoerde=01552978556&gemeinde=117079258687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741210", leaveOnline: "https://serviceportal.komuna.net/floss/rsp/abmeldunginsausland/start" },
  { ags: "09374122", office: "Gemeinde Flossenbürg", query: "plz=92696&behoerde=18330755556&gemeinde=184190366687" },
  { ags: "09374123", office: "Verwaltungsgemeinschaft Pleystein", query: "plz=92697&behoerde=73997382564&gemeinde=200968143687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741479", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgpleystein/bsp_abmeldung_ausland/" },
  { ags: "09374124", office: "Stadt Grafenwöhr - Einwohnermeldeamt", query: "plz=92655&behoerde=48331245450&gemeinde=0592104910253", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741240", leaveOnline: "https://www.buergerservice-portal.de/bayern/grafenwoehr/bsp_abmeldung_ausland/" },
  { ags: "09374127", office: "Verwaltungsgemeinschaft Schirmitz", query: "plz=92699&behoerde=81886099601&gemeinde=217745920687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741541", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgschirmitz/bsp_abmeldung_ausland/" },
  { ags: "09374128", office: "Verwaltungsgemeinschaft Neustadt a.d.Waldnaab - Meldeamt, Passamt", query: "plz=92665&behoerde=87886057610&gemeinde=033190373687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741399", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgneustadtwaldnaab/bsp_abmeldung_ausland/" },
  { ags: "09374129", office: "Verwaltungsgemeinschaft Kirchenthumbach", query: "plz=91281&behoerde=38219388611&gemeinde=107190555683", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741299" },
  { ags: "09374131", office: "Verwaltungsgemeinschaft Weiherhammer", query: "plz=92702&behoerde=91219367615&gemeinde=251301474687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741669", leaveOnline: "https://serviceportal.komuna.net/weiherhammer/rsp/abmeldunginsausland/start" },
  { ags: "09374132", office: "Verwaltungsgemeinschaft Tännesberg", query: "plz=92705&behoerde=83108196628&gemeinde=284857028687", leaveOnline: "https://serviceportal.komuna.net/taennesberg/rsp/abmeldunginsausland/start" },
  { ags: "09374133", office: "Markt Luhe-Wildenau - Einwohnermelde- und Passamt", query: "plz=92706&behoerde=01219297631&gemeinde=301634805687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741330", leaveOnline: "https://www.buergerservice-portal.de/bayern/luhewildenau/bsp_abmeldung_ausland/" },
  { ags: "09374134", office: "Markt Mantel", query: "plz=92708&behoerde=03219283634&gemeinde=318412582687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741340", leaveOnline: "https://www.buergerservice-portal.de/bayern/mantel/bsp_abmeldung_ausland/" },
  { ags: "09374137", office: "Markt Moosbach - Einwohnermeldeamt und Passamt", query: "plz=92709&behoerde=11885889647&gemeinde=335190359687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741370", leaveOnline: "https://www.buergerservice-portal.de/bayern/moosbach/bsp_abmeldung_ausland/" },
  { ags: "09374139", office: "Stadt Neustadt a.d.Waldnaab", query: "plz=92660&behoerde=21442311460&gemeinde=3610523865-68", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741392", leaveOnline: "https://serviceportal.komuna.net/neustadtwaldnaab/rsp/abmeldunginsausland/start" },
  { ags: "09374140", office: "Verwaltungsgemeinschaft Eschenbach i.d.OPf.", query: "plz=95514&behoerde=38886750461&gemeinde=324856748693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741179", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgeschenbach/bsp_abmeldung_ausland/" },
  { ags: "09374144", office: "Verwaltungsgemeinschaft Neustadt a.d.Waldnaab - Meldeamt, Passamt", query: "plz=92711&behoerde=78885770672&gemeinde=351968136687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741399", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgneustadtwaldnaab/bsp_abmeldung_ausland/" },
  { ags: "09374146", office: "Verwaltungsgemeinschaft Schirmitz", query: "plz=92712&behoerde=49996850679&gemeinde=368745913687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741541", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgschirmitz/bsp_abmeldung_ausland/" },
  { ags: "09374147", office: "Verwaltungsgemeinschaft Pleystein", query: "plz=92714&behoerde=08664506466&gemeinde=385523690687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741479", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgpleystein/bsp_abmeldung_ausland/" },
  { ags: "09374148", office: "Verwaltungsgemeinschaft Pressath - Einwohnermeldeamt", query: "plz=92724&behoerde=90663232740&gemeinde=519745906687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741499", leaveOnline: "https://serviceportal.komuna.net/pressath/rsp/abmeldunginsausland/start" },
  { ags: "09374149", office: "Verwaltungsgemeinschaft Pressath - Einwohnermeldeamt", query: "plz=92690&behoerde=09997830468&gemeinde=133857035687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741499", leaveOnline: "https://serviceportal.komuna.net/pressath/rsp/abmeldunginsausland/start" },
  { ags: "09374150", office: "Verwaltungsgemeinschaft Neustadt a.d.Waldnaab - Meldeamt, Passamt", query: "plz=92715&behoerde=87552376685&gemeinde=402301467687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741399", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgneustadtwaldnaab/bsp_abmeldung_ausland/" },
  { ags: "09374154", office: "Verwaltungsgemeinschaft Schirmitz", query: "plz=92718&behoerde=03552264710&gemeinde=435857021687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741541", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgschirmitz/bsp_abmeldung_ausland/" },
  { ags: "09374155", office: "Verwaltungsgemeinschaft Kirchenthumbach", query: "plz=95519&behoerde=37107818710&gemeinde=391967856693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741299" },
  { ags: "09374156", office: "Verwaltungsgemeinschaft Pressath - Einwohnermeldeamt", query: "plz=92720&behoerde=58552229717&gemeinde=452634798687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741499", leaveOnline: "https://serviceportal.komuna.net/pressath/rsp/abmeldunginsausland/start" },
  { ags: "09374157", office: "Verwaltungsgemeinschaft Eschenbach i.d.OPf.", query: "plz=92676&behoerde=13552194725&gemeinde=083523704687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741179", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgeschenbach/bsp_abmeldung_ausland/" },
  { ags: "09374158", office: "Verwaltungsgemeinschaft Neustadt a.d.Waldnaab - Meldeamt, Passamt", query: "plz=92721&behoerde=33663281730&gemeinde=469412575687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741399", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgneustadtwaldnaab/bsp_abmeldung_ausland/" },
  { ags: "09374159", office: "Verwaltungsgemeinschaft Tännesberg", query: "plz=92723&behoerde=53107706734&gemeinde=486190352687", leaveOnline: "https://serviceportal.komuna.net/taennesberg/rsp/abmeldunginsausland/start" },
  { ags: "09374160", office: "Verwaltungsgemeinschaft Neustadt a.d.Waldnaab - Meldeamt, Passamt", query: "plz=92637&behoerde=88663246737&gemeinde=949301488686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741399", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgneustadtwaldnaab/bsp_abmeldung_ausland/" },
  { ags: "09374162", office: "Stadt Vohenstrauß - Pass-/Einwohnermeldeamt", query: "plz=92648&behoerde=99220011476&gemeinde=966079265686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741620", leaveOnline: "https://serviceportal.komuna.net/vohenstrauss/rsp/abmeldunginsausland/start" },
  { ags: "09374163", office: "Verwaltungsgemeinschaft Kirchenthumbach", query: "plz=95519&behoerde=65107622752&gemeinde=408745633693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741299" },
  { ags: "09374164", office: "Markt Waidhaus", query: "plz=92726&behoerde=16107615754&gemeinde=536523683687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741640", leaveOnline: "https://www.buergerservice-portal.de/bayern/waidhaus/bsp_abmeldung_ausland/" },
  { ags: "09374165", office: "Markt Waldthurn", query: "plz=92727&behoerde=83885385755&gemeinde=553301460687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741650", leaveOnline: "https://www.buergerservice-portal.de/bayern/waldthurn/bsp_abmeldung_ausland/" },
  { ags: "09374166", office: "Verwaltungsgemeinschaft Weiherhammer", query: "plz=92729&behoerde=37552026761&gemeinde=570079237687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741669", leaveOnline: "https://serviceportal.komuna.net/weiherhammer/rsp/abmeldunginsausland/start" },
  { ags: "09374168", office: "Stadt Windischeschenbach - Sachgebiet 21: Einwohnermelde- und Passwesen, Gewerbewesen, Feuerwehrangelegenheiten", query: "plz=92670&behoerde=34108889479&gemeinde=049968150687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741680", leaveOnline: "https://serviceportal.komuna.net/windischeschenbach/rsp/abmeldunginsausland/start" },
  { ags: "09374170", office: "Verwaltungsgemeinschaft Schirmitz", query: "plz=92699&behoerde=20553195509&gemeinde=234523697687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3741541", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgschirmitz/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisNeustadtWaldnaabRecords(): HousingRecord[] {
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
