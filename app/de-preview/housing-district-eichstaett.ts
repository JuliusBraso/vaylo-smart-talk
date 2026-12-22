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
  { ags: "09176111", office: "Verwaltungsgemeinschaft Nassenfels", query: "plz=85111&behoerde=89775516487&gemeinde=040524355673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761499", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgnassenfels/bsp_abmeldung_ausland/" },
  { ags: "09176112", office: "Markt Altmannstein", query: "plz=93336&behoerde=11886589496&gemeinde=509634749688", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761120", leaveOnline: "https://serviceportal.komuna.net/altmannstein/rsp/abmeldunginsausland/start" },
  { ags: "09176114", office: "Stadt Beilngries", query: "plz=92339&behoerde=92664618441&gemeinde=0845106289250", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761140", leaveOnline: "https://serviceportal.komuna.net/beilngries/rsp/abmeldunginsausland/start" },
  { ags: "09176116", office: "Verwaltungsgemeinschaft Eitensheim", query: "plz=85113&behoerde=60108707518&gemeinde=057302132673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761249", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgeitensheim/bsp_abmeldung_ausland/" },
  { ags: "09176118", office: "Gemeinde Buxheim", query: "plz=85114&behoerde=16441996528&gemeinde=074079909673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761180" },
  { ags: "09176120", office: "Gemeinde Denkendorf", query: "plz=85095&behoerde=84886428530&gemeinde=939857693672", leaveOnline: "https://serviceportal.komuna.net/denkendorf/rsp/abmeldunginsausland/start" },
  { ags: "09176121", office: "Markt Dollnstein", query: "plz=91795&behoerde=20441968534&gemeinde=523190443685", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761210" },
  { ags: "09176122", office: "Verwaltungsgemeinschaft Nassenfels", query: "plz=85116&behoerde=25108602541&gemeinde=090857686673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761499", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgnassenfels/bsp_abmeldung_ausland/" },
  { ags: "09176123", office: "Große Kreisstadt Eichstätt", query: "plz=85072&behoerde=47664583449&gemeinde=839191031672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761232" },
  { ags: "09176124", office: "Verwaltungsgemeinschaft Eitensheim", query: "plz=85117&behoerde=26441926543&gemeinde=107635463673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761249", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgeitensheim/bsp_abmeldung_ausland/" },
  { ags: "09176126", office: "Markt Gaimersheim", query: "plz=85080&behoerde=21664065561&gemeinde=872746585672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761260" },
  { ags: "09176129", office: "Gemeinde Großmehring - Einwohnermeldeamt, Sicherheit und Ordnung", query: "plz=85098&behoerde=64552887575&gemeinde=956635470672" },
  { ags: "09176131", office: "Gemeinde Hepberg", query: "plz=85120&behoerde=38997277587&gemeinde=141191017673" },
  { ags: "09176132", office: "Gemeinde Hitzhofen", query: "plz=85122&behoerde=24886148591&gemeinde=157968794673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761320", leaveOnline: "https://www.buergerservice-portal.de/bayern/hitzhofen/bsp_abmeldung_ausland/" },
  { ags: "09176137", office: "Markt Kinding", query: "plz=85125&behoerde=86552733608&gemeinde=191524348673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761370", leaveOnline: "https://formular.komuna.net/intelliform/forms/kinding/verwaltung/pool/abmeldung-ausland/index?x=1637914" },
  { ags: "09176138", office: "Markt Kipfenberg", query: "plz=85110&behoerde=20108287609&gemeinde=023746578673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761380" },
  { ags: "09176139", office: "Markt Kösching", query: "plz=85092&behoerde=58997137617&gemeinde=923079916672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761390" },
  { ags: "09176143", office: "Gemeinde Lenting", query: "plz=85101&behoerde=49552642628&gemeinde=973413247672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761430", leaveOnline: "https://www.buergerservice-portal.de/bayern/lenting/bsp_abmeldung_ausland/" },
  { ags: "09176147", office: "Verwaltungsgemeinschaft Pförring", query: "plz=93349&behoerde=25997018643&gemeinde=627079188688" },
  { ags: "09176148", office: "Markt Mörnsheim", query: "plz=91804&behoerde=62219220647&gemeinde=623857105685", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761480" },
  { ags: "09176149", office: "Verwaltungsgemeinschaft Nassenfels", query: "plz=85128&behoerde=30663652650&gemeinde=225079902673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761499", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgnassenfels/bsp_abmeldung_ausland/" },
  { ags: "09176150", office: "Verwaltungsgemeinschaft Pförring", query: "plz=85129&behoerde=21219157661&gemeinde=241857679673" },
  { ags: "09176153", office: "Verwaltungsgemeinschaft Pförring", query: "plz=85104&behoerde=98996857677&gemeinde=990191024672" },
  { ags: "09176155", office: "Verwaltungsgemeinschaft Eichstätt", query: "plz=85131&behoerde=51330174681&gemeinde=258635456673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761239", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgeichstaett/bsp_abmeldung_ausland/" },
  { ags: "09176160", office: "Verwaltungsgemeinschaft Eichstätt", query: "plz=85132&behoerde=02885602709&gemeinde=275413233673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761239", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgeichstaett/bsp_abmeldung_ausland/" },
  { ags: "09176161", office: "Gemeinde Stammham", query: "plz=85134&behoerde=64552187726&gemeinde=292191010673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761610", leaveOnline: "https://formular.komuna.net/intelliform/forms/stammham/verwaltung/pool/abmeldung-ausland/index?x=1638154" },
  { ags: "09176164", office: "Markt Titting", query: "plz=85135&behoerde=23552124740&gemeinde=308968787673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761640" },
  { ags: "09176165", office: "Verwaltungsgemeinschaft Eichstätt", query: "plz=85137&behoerde=51663155757&gemeinde=325746564673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761239", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgeichstaett/bsp_abmeldung_ausland/" },
  { ags: "09176166", office: "Markt Wellheim - Melde- Passamt", query: "plz=91809&behoerde=89218681763&gemeinde=674190436685", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761660" },
  { ags: "09176167", office: "Gemeinde Wettstetten - Meldeamt", query: "plz=85139&behoerde=40885336766&gemeinde=342524341673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1761670" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisEichstaettRecords(): HousingRecord[] {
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
