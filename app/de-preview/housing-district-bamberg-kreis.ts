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
  { ags: "09471111", office: "Gemeinde Altendorf - Einwohnermeldeamt", query: "plz=96146&behoerde=27331042494&gemeinde=180523375694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711110", leaveOnline: "https://www.buergerservice-portal.de/bayern/altendorf/bsp_abmeldung_ausland/" },
  { ags: "09471115", office: "Verwaltungsgemeinschaft Baunach - Einwohnermeldeamt", query: "plz=96148&behoerde=26886834443&gemeinde=197301152694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711159", leaveOnline: "https://serviceportal.komuna.net/baunach/rsp/abmeldunginsausland/start" },
  { ags: "09471117", office: "Gemeinde Bischberg", query: "plz=96120&behoerde=58108721515&gemeinde=012745605694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711170", leaveOnline: "https://www.buergerservice-portal.de/bayern/bischberg/bsp_abmeldung_ausland/" },
  { ags: "09471119", office: "Gemeinde Breitengüßbach - Einwohnermeldewesen, Passwesen, Fundbüro", query: "plz=96149&behoerde=44664254520&gemeinde=214078929694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711190", leaveOnline: "https://www.buergerservice-portal.de/bayern/breitenguessbach/bsp_abmeldung_ausland/" },
  { ags: "09471120", office: "Verwaltungsgemeinschaft Burgebrach - SG 31 Soziales - Einwohnermeldeamt", query: "plz=96138&behoerde=97664233524&gemeinde=130190044694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711209", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgburgebrach/bsp_abmeldung_ausland/" },
  { ags: "09471122", office: "Verwaltungsgemeinschaft Ebrach - Einwohnermeldeamt", query: "plz=96154&behoerde=98997557526&gemeinde=264412260694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711289", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgebrach/bsp_abmeldung_ausland/" },
  { ags: "09471123", office: "Markt Buttenheim - Bürgeramt", query: "plz=96155&behoerde=66108665527&gemeinde=281190037694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711230", leaveOnline: "https://www.buergerservice-portal.de/bayern/buttenheim/bsp_abmeldung_ausland/" },
  { ags: "09471128", office: "Verwaltungsgemeinschaft Ebrach - Einwohnermeldeamt", query: "plz=96157&behoerde=39219731537&gemeinde=297967814694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711289", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgebrach/bsp_abmeldung_ausland/" },
  { ags: "09471131", office: "Gemeinde Frensdorf - Einwohnermeldeamt", query: "plz=96158&behoerde=19664079558&gemeinde=314745591694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711310", leaveOnline: "https://www.buergerservice-portal.de/bayern/frensdorf/bsp_abmeldung_ausland/" },
  { ags: "09471133", office: "Verwaltungsgemeinschaft Baunach - Einwohnermeldeamt", query: "plz=96161&behoerde=07552936565&gemeinde=348301145694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711159", leaveOnline: "https://serviceportal.komuna.net/baunach/rsp/abmeldunginsausland/start" },
  { ags: "09471137", office: "Gemeinde Gundelsheim - Einwohnermeldeamt", query: "plz=96163&behoerde=98775103576&gemeinde=365078922694", leaveOnline: "https://www.buergerservice-portal.de/bayern/gundelsheim/bsp_abmeldung_ausland/" },
  { ags: "09471140", office: "Stadt Hallstadt", query: "plz=96103&behoerde=55664527461&gemeinde=928856720693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711400", leaveOnline: "https://www.buergerservice-portal.de/bayern/hallstadt/bsp_abmeldung_ausland/" },
  { ags: "09471142", office: "Markt Heiligenstadt i.OFr. - Einwohnermeldeamt", query: "plz=91332&behoerde=20886176585&gemeinde=325301656683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711420", leaveOnline: "https://www.buergerservice-portal.de/bayern/heiligenstadtofr/bsp_abmeldung_ausland/" },
  { ags: "09471145", office: "Markt Hirschaid - Bürgerbüro", query: "plz=96114&behoerde=91330594590&gemeinde=979190051693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711450", leaveOnline: "https://www.buergerservice-portal.de/bayern/hirschaid/bsp_abmeldung_ausland/" },
  { ags: "09471150", office: "Gemeinde Kemmern", query: "plz=96164&behoerde=19441625608&gemeinde=381856699694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711500" },
  { ags: "09471151", office: "Verwaltungsgemeinschaft Steinfeld - Einwohnermeldeamt, Mitteilungsblatt, Allg. Verwaltung", query: "plz=96167&behoerde=58330475616&gemeinde=415412253694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711899", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsteinfeld/bsp_abmeldung_ausland/" },
  { ags: "09471152", office: "Verwaltungsgemeinschaft Baunach - Einwohnermeldeamt", query: "plz=96169&behoerde=14663764626&gemeinde=432190030694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711159", leaveOnline: "https://serviceportal.komuna.net/baunach/rsp/abmeldunginsausland/start" },
  { ags: "09471154", office: "Verwaltungsgemeinschaft Lisberg - Sachgebiet 11, Hauptverwaltung und Bürgerbüro", query: "plz=96170&behoerde=66997081629&gemeinde=448967807694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711549", leaveOnline: "https://www.buergerservice-portal.de/bayern/vglisberg/bsp_abmeldung_ausland/" },
  { ags: "09471155", office: "Gemeinde Litzendorf", query: "plz=96123&behoerde=83774858629&gemeinde=029523382694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711550", leaveOnline: "https://www.buergerservice-portal.de/bayern/litzendorf/bsp_abmeldung_ausland/" },
  { ags: "09471159", office: "Gemeinde Memmelsdorf - Einwohnermeldeamt, Passamt, Fundbüro", query: "plz=96117&behoerde=91108140640&gemeinde=995967828693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711590", leaveOnline: "https://www.buergerservice-portal.de/bayern/memmelsdorf/bsp_abmeldung_ausland/" },
  { ags: "09471165", office: "Gemeinde Oberhaid - Sachgebiet 11: Bürgerbüro", query: "plz=96173&behoerde=05108042662&gemeinde=499301138694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711650", leaveOnline: "https://www.buergerservice-portal.de/bayern/oberhaid/bsp_abmeldung_ausland/" },
  { ags: "09471169", office: "Gemeinde Pettstadt", query: "plz=96175&behoerde=31219087676&gemeinde=516078915694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711690", leaveOnline: "https://www.buergerservice-portal.de/bayern/pettstadt/bsp_abmeldung_ausland/" },
  { ags: "09471172", office: "Gemeinde Pommersfelden - Einwohnermeldeamt", query: "plz=96178&behoerde=35219059682&gemeinde=549634469694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711720", leaveOnline: "https://serviceportal.komuna.net/pommersfelden/rsp/abmeldunginsausland/start" },
  { ags: "09471173", office: "Verwaltungsgemeinschaft Lisberg - Sachgebiet 11, Hauptverwaltung und Bürgerbüro", query: "plz=96170&behoerde=20441268685&gemeinde=465745584694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711549", leaveOnline: "https://www.buergerservice-portal.de/bayern/vglisberg/bsp_abmeldung_ausland/" },
  { ags: "09471174", office: "Markt Rattelsdorf - Pass- und Einwohnerwesen", query: "plz=96179&behoerde=72774585688&gemeinde=566412246694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711740", leaveOnline: "https://formular.komuna.net/intelliform/forms/rattelsdorf/verwaltung/pool/abmeldung-ausland/index?x=4588284" },
  { ags: "09471175", office: "Verwaltungsgemeinschaft Baunach - Einwohnermeldeamt", query: "plz=96182&behoerde=06996801690&gemeinde=599967800694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711159", leaveOnline: "https://serviceportal.komuna.net/baunach/rsp/abmeldunginsausland/start" },
  { ags: "09471185", office: "Stadt Scheßlitz", query: "plz=96110&behoerde=37442199484&gemeinde=962412274693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711850" },
  { ags: "09471186", office: "Verwaltungsgemeinschaft Burgebrach - SG 31 Soziales - Einwohnermeldeamt", query: "plz=96185&behoerde=22996689714&gemeinde=633523354694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711209", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgburgebrach/bsp_abmeldung_ausland/" },
  { ags: "09471189", office: "Verwaltungsgemeinschaft Steinfeld - Einwohnermeldeamt, Mitteilungsblatt, Allg. Verwaltung", query: "plz=96187&behoerde=47107748725&gemeinde=650301131694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711899", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsteinfeld/bsp_abmeldung_ausland/" },
  { ags: "09471191", office: "Gemeinde Stegaurach - Fachbereich Bürgerservice", query: "plz=96135&behoerde=14885518727&gemeinde=113412267694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711910" },
  { ags: "09471195", office: "Gemeinde Strullendorf - Einwohnermeldeamt", query: "plz=96129&behoerde=34329943731&gemeinde=079856713694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711950" },
  { ags: "09471207", office: "Gemeinde Viereth-Trunstadt - Einwohnermeldeamt", query: "plz=96191&behoerde=47663183751&gemeinde=700634462694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4712070", leaveOnline: "https://www.buergerservice-portal.de/bayern/vierethtrunstadt/bsp_abmeldung_ausland/" },
  { ags: "09471208", office: "Gemeinde Walsdorf", query: "plz=96194&behoerde=01329824757&gemeinde=734190016694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4712080", leaveOnline: "https://serviceportal.komuna.net/walsdorf/rsp/abmeldunginsausland/start" },
  { ags: "09471209", office: "Verwaltungsgemeinschaft Steinfeld - Einwohnermeldeamt, Mitteilungsblatt, Allg. Verwaltung", query: "plz=96196&behoerde=85885371758&gemeinde=750967793694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4711899", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsteinfeld/bsp_abmeldung_ausland/" },
  { ags: "09471214", office: "Markt Zapfendorf - FB 1 - Bürgerdienstleistungen", query: "plz=96199&behoerde=14663064777&gemeinde=784523347694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4712140", leaveOnline: "https://serviceportal.komuna.net/zapfendorf/rsp/abmeldunginsausland/start" },
  { ags: "09471220", office: "Stadt Schlüsselfeld - Einwohnermeldeamt", query: "plz=96132&behoerde=55553300486&gemeinde=096634490694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4712200", leaveOnline: "https://www.buergerservice-portal.de/bayern/schluesselfeld/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisBambergRecords(): HousingRecord[] {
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
