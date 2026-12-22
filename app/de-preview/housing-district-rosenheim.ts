import type { HousingAction, HousingRecord } from "./housing-coverage";

const PORTAL = "https://www.bayernportal.de";
const AN = `${PORTAL}/dokumente/leistung/8444082781`;
const AB = `${PORTAL}/dokumente/leistung/846323559210`;
const CHECKED = "2026-12-17";
const ARRIVAL_WITHHELD = "Die elektronische Anmeldung zeigt die bei der bisherigen Meldebehörde gespeicherten Daten. Für die erste Anmeldung nach dem Zuzug aus dem Ausland bleibt die persönliche Anmeldung bei der genannten Stelle.";

type DistrictMunicipality = Readonly<{
  ags: string;
  office: string;
  leaveOffice?: string;
  query: string;
  ewa?: string;
  leaveOnline?: string;
  appointment?: string;
  confirmation?: string;
}>;

const DISTRICT: readonly DistrictMunicipality[] = [
  { ags: "09187113", office: "Gemeinde Amerang", query: "plz=83123&behoerde=78997697496&gemeinde=577635673668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871130", leaveOnline: "https://serviceportal.komuna.net/amerang/rsp/abmeldunginsausland/start" },
  { ags: "09187114", office: "Gemeinde Aschau i.Chiemgau", query: "plz=83229&behoerde=14553237500&gemeinde=812524551668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871140", leaveOnline: "https://www.buergerservice-portal.de/bayern/aschauchiemgau/bsp_abmeldung_ausland/" },
  { ags: "09187116", office: "Gemeinde Babensham", query: "plz=83547&behoerde=83664331503&gemeinde=785635617669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871160", leaveOnline: "https://www.buergerservice-portal.de/bayern/babensham/bsp_abmeldung_ausland/" },
  { ags: "09187117", office: "Stadt Bad Aibling", query: "plz=83043&behoerde=11442381445&gemeinde=275635687668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871170", leaveOnline: "https://www.buergerservice-portal.de/bayern/badaibling/bsp_abmeldung_ausland/" },
  { ags: "09187118", office: "Gemeinde Bernau a.Chiemsee", query: "plz=83233&behoerde=05775404512&gemeinde=829302328668" },
  { ags: "09187120", office: "Gemeinde Brannenburg", query: "plz=83098&behoerde=43997592519&gemeinde=443413457668" },
  { ags: "09187121", office: "Verwaltungsgemeinschaft Breitbrunn a.Chiemsee - Melde/Passamt und Gewerbeamt", query: "plz=83254&behoerde=77553146519&gemeinde=929968990668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871219" },
  { ags: "09187122", office: "Markt Bruckmühl", query: "plz=83052&behoerde=62108693521&gemeinde=292413464668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871220", leaveOnline: "https://www.buergerservice-portal.de/bayern/bruckmuehl/bsp_abmeldung_ausland/" },
  { ags: "09187123", office: "Verwaltungsgemeinschaft Breitbrunn a.Chiemsee - Melde/Passamt und Gewerbeamt", query: "plz=83256&behoerde=17108658529&gemeinde=148080091669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871219" },
  { ags: "09187124", office: "Gemeinde Edling", query: "plz=83533&behoerde=73441947538&gemeinde=701746732669", leaveOnline: "https://www.buergerservice-portal.de/bayern/edling/bsp_abmeldung_ausland/" },
  { ags: "09187125", office: "Gemeinde Eggstätt", query: "plz=83125&behoerde=07664163540&gemeinde=594413450668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871250", leaveOnline: "https://www.buergerservice-portal.de/bayern/eggstaett/bsp_abmeldung_ausland/" },
  { ags: "09187126", office: "Gemeinde Eiselfing", query: "plz=83549&behoerde=59330818542&gemeinde=802413394669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871260", leaveOnline: "https://www.buergerservice-portal.de/bayern/eiselfing/bsp_abmeldung_ausland/" },
  { ags: "09187128", office: "Markt Bad Endorf", query: "plz=83093&behoerde=34664324505&gemeinde=4603773245249", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871280", leaveOnline: "https://serviceportal.komuna.net/badendorf/rsp/abmeldunginsausland/start" },
  { ags: "09187129", office: "Gemeinde Bad Feilnbach", query: "plz=83075&behoerde=51442101505&gemeinde=359524572668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871290", leaveOnline: "https://www.buergerservice-portal.de/bayern/badfeilnbach/bsp_abmeldung_ausland/" },
  { ags: "09187130", office: "Gemeinde Feldkirchen-Westerham", query: "plz=83620&behoerde=66664100553&gemeinde=986968941669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871300", leaveOnline: "https://www.buergerservice-portal.de/bayern/feldkirchenwesterham/bsp_abmeldung_ausland/" },
  { ags: "09187131", office: "Gemeinde Flintsbach a.Inn", query: "plz=83126&behoerde=84775201555&gemeinde=611191227668", leaveOnline: "https://www.buergerservice-portal.de/bayern/flintsbachinn/bsp_abmeldung_ausland/" },
  { ags: "09187132", office: "Gemeinde Frasdorf", query: "plz=83112&behoerde=18997417557&gemeinde=4703550091251", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871320", leaveOnline: "https://serviceportal.komuna.net/frasdorf/rsp/abmeldunginsausland/start" },
  { ags: "09187134", office: "Gemeinde Griesstätt", query: "plz=83556&behoerde=79997340573&gemeinde=852746725669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871340", leaveOnline: "https://serviceportal.komuna.net/griesstaett/rsp/abmeldunginsausland/start" },
  { ags: "09187137", office: "Gemeinde Großkarolinenfeld", query: "plz=83109&behoerde=30997333575&gemeinde=493746788668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871370", leaveOnline: "https://www.buergerservice-portal.de/bayern/grosskarolinenfeld/bsp_abmeldung_ausland/" },
  { ags: "09187138", office: "Verwaltungsgemeinschaft Breitbrunn a.Chiemsee - Melde/Passamt und Gewerbeamt", query: "plz=83257&behoerde=81997326576&gemeinde=164857868669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871219" },
  { ags: "09187139", office: "Verwaltungsgemeinschaft Halfing", query: "plz=83128&behoerde=34997305581&gemeinde=627969004668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871399", leaveOnline: "https://serviceportal.komuna.net/halfing/rsp/abmeldunginsausland/start" },
  { ags: "09187142", office: "Gemeinde Schechen", query: "plz=83135&behoerde=69330048708&gemeinde=711857889668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871420", leaveOnline: "https://serviceportal.komuna.net/schechen/rsp/abmeldunginsausland/start" },
  { ags: "09187145", office: "Verwaltungsgemeinschaft Halfing", query: "plz=83129&behoerde=12108343597&gemeinde=644746781668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871399", leaveOnline: "https://serviceportal.komuna.net/halfing/rsp/abmeldunginsausland/start" },
  { ags: "09187148", office: "Gemeinde Kiefersfelden", query: "plz=83088&behoerde=52997179608&gemeinde=409857903668", leaveOnline: "https://serviceportal.komuna.net/kiefersfelden/rsp/abmeldunginsausland/start" },
  { ags: "09187150", office: "Stadt Kolbermoor - Bürgerbüro", query: "plz=83059&behoerde=77108938468&gemeinde=309191241668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871500", leaveOnline: "https://serviceportal.komuna.net/kolbermoor/rsp/abmeldunginsausland/start" },
  { ags: "09187154", office: "Markt Neubeuern", query: "plz=83115&behoerde=14552537651&gemeinde=527302342668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871540", leaveOnline: "https://formular.komuna.net/intelliform/forms/neubeuern/verwaltung/pool/abmeldung-ausland/index?x=1748084" },
  { ags: "09187156", office: "Gemeinde Nußdorf a.Inn", query: "plz=83131&behoerde=86996941659&gemeinde=661524558668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871560", leaveOnline: "https://www.buergerservice-portal.de/bayern/nussdorfinn/bsp_abmeldung_ausland/" },
  { ags: "09187157", office: "Gemeinde Oberaudorf", query: "plz=83080&behoerde=37330272660&gemeinde=376302349668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871570", leaveOnline: "https://serviceportal.komuna.net/oberaudorf/rsp/abmeldunginsausland/start" },
  { ags: "09187159", office: "Verwaltungsgemeinschaft Pfaffing - Team - Pass- und Meldewesen - Gewerbeamt", query: "plz=83539&behoerde=98330195676&gemeinde=735302286669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871599", leaveOnline: "https://serviceportal.komuna.net/pfaffing/rsp/abmeldunginsausland/start" },
  { ags: "09187162", office: "Markt Prien a.Chiemsee", query: "plz=83209&behoerde=03663491685&gemeinde=762191220668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871620", leaveOnline: "https://serviceportal.komuna.net/prien/rsp/abmeldunginsausland/start" },
  { ags: "09187163", office: "Gemeinde Prutting", query: "plz=83134&behoerde=70774599685&gemeinde=695080112668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871630", leaveOnline: "https://www.buergerservice-portal.de/bayern/prutting/bsp_abmeldung_ausland/" },
  { ags: "09187164", office: "Verwaltungsgemeinschaft Rott a.Inn - Einwohnermeldeamt", query: "plz=83561&behoerde=72107923687&gemeinde=886302279669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871709" },
  { ags: "09187165", office: "Gemeinde Raubling", query: "plz=83064&behoerde=39885693689&gemeinde=325969018668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871650", leaveOnline: "https://www.buergerservice-portal.de/bayern/raubling/bsp_abmeldung_ausland/" },
  { ags: "09187167", office: "Gemeinde Riedering", query: "plz=83083&behoerde=10996773696&gemeinde=393080126668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871670", leaveOnline: "https://www.buergerservice-portal.de/bayern/riedering/bsp_abmeldung_ausland/" },
  { ags: "09187168", office: "Gemeinde Rimsting", query: "plz=83253&behoerde=11663435697&gemeinde=913191213668", leaveOnline: "https://serviceportal.komuna.net/rimsting/rsp/abmeldunginsausland/start" },
  { ags: "09187169", office: "Gemeinde Rohrdorf", query: "plz=83101&behoerde=29774536699&gemeinde=460191234668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871690" },
  { ags: "09187170", office: "Verwaltungsgemeinschaft Rott a.Inn - Einwohnermeldeamt", query: "plz=83543&behoerde=64663414701&gemeinde=752080063669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871709" },
  { ags: "09187172", office: "Gemeinde Samerberg", query: "plz=83122&behoerde=84774501706&gemeinde=560857896668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871720", leaveOnline: "https://serviceportal.komuna.net/samerberg/rsp/abmeldunginsausland/start" },
  { ags: "09187173", office: "Verwaltungsgemeinschaft Halfing", query: "plz=83137&behoerde=90107797714&gemeinde=728635666668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871399", leaveOnline: "https://serviceportal.komuna.net/halfing/rsp/abmeldunginsausland/start" },
  { ags: "09187174", office: "Gemeinde Söchtenau", query: "plz=83139&behoerde=61885539722&gemeinde=745413443668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871740", leaveOnline: "https://www.buergerservice-portal.de/bayern/soechtenau/bsp_abmeldung_ausland/" },
  { ags: "09187176", office: "Gemeinde Soyen", query: "plz=83564&behoerde=29663309724&gemeinde=919857833669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871760" },
  { ags: "09187177", office: "Gemeinde Stephanskirchen", query: "plz=83071&behoerde=99441065728&gemeinde=342746795668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871770", leaveOnline: "https://formular.komuna.net/intelliform/forms/stephanskirchen/verwaltung/pool/abmeldung-ausland/index?x=1748314" },
  { ags: "09187179", office: "Gemeinde Tuntenhausen", query: "plz=83104&behoerde=42329887743&gemeinde=476969011668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871790", leaveOnline: "https://www.buergerservice-portal.de/bayern/tuntenhausen/bsp_abmeldung_ausland/" },
  { ags: "09187181", office: "Gemeinde Vogtareuth", query: "plz=83569&behoerde=31552068752&gemeinde=953413387669", leaveOnline: "https://serviceportal.komuna.net/vogtareuth/rsp/abmeldunginsausland/start" },
  { ags: "09187182", office: "Stadt Wasserburg a.Inn", query: "plz=83512&behoerde=36775537483&gemeinde=634635624669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871820", leaveOnline: "https://serviceportal.komuna.net/wasserburg/rsp/abmeldunginsausland/start" },
  { ags: "09187186", office: "Verwaltungsgemeinschaft Pfaffing - Team - Pass- und Meldewesen - Gewerbeamt", query: "plz=83544&behoerde=75664387491&gemeinde=768857840669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1871599", leaveOnline: "https://serviceportal.komuna.net/pfaffing/rsp/abmeldunginsausland/start" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  if (item.appointment) actions.push({ key: "appointment", kind: "appointment", href: item.appointment });
  if (item.confirmation) actions.push({ key: "confirmation", kind: "pdf", href: item.confirmation });
  return actions;
}

export function landkreisRosenheimRecords(): HousingRecord[] {
  return DISTRICT.flatMap((item) => {
    const registration = `${AN}?${item.query}`;
    const deregistration = `${AB}?${item.query}`;
    const shared = {
      id: item.ags,
      ags: item.ags,
      status: "verified" as const,
      checked: CHECKED,
    };
    const leaveActions: HousingAction[] = [page(deregistration)];
    if (item.appointment) leaveActions.push({ key: "appointment", kind: "appointment", href: item.appointment });
    if (item.leaveOnline) leaveActions.push({ key: "online", kind: "online", href: item.leaveOnline });
    return [
      {
        ...shared,
        situation: "arrival" as const,
        office: item.office,
        localName: "Wohnsitz; Anmeldung",
        sourceUrl: registration,
        sourceTitle: "Wohnsitz; Anmeldung",
        actions: registerActions(item, false),
        withheld: ARRIVAL_WITHHELD,
      },
      {
        ...shared,
        situation: "same" as const,
        office: item.office,
        localName: "Wohnsitz; Anmeldung",
        sourceUrl: registration,
        sourceTitle: "Wohnsitz; Anmeldung",
        actions: registerActions(item, true),
      },
      {
        ...shared,
        situation: "other" as const,
        office: item.office,
        localName: "Wohnsitz; Anmeldung",
        sourceUrl: registration,
        sourceTitle: "Wohnsitz; Anmeldung",
        actions: registerActions(item, true),
      },
      {
        ...shared,
        situation: "leave" as const,
        office: item.leaveOffice ?? item.office,
        localName: "Wohnsitz; Abmeldung",
        sourceUrl: deregistration,
        sourceTitle: "Wohnsitz; Abmeldung",
        actions: leaveActions,
      },
    ];
  });
}
