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
  { ags: "09276111", office: "Verwaltungsgemeinschaft Ruhmannsfelden", query: "plz=94250&behoerde=72997739487&gemeinde=237745780690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761429", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgruhmannsfelden/bsp_abmeldung_ausland/" },
  { ags: "09276113", office: "Gemeinde Arnbruck", query: "plz=93471&behoerde=97108798498&gemeinde=979412505688", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761130", leaveOnline: "https://www.buergerservice-portal.de/bayern/arnbruck/bsp_abmeldung_ausland/" },
  { ags: "09276115", office: "Gemeinde Bayerisch Eisenstein", query: "plz=94252&behoerde=53442087508&gemeinde=254523557690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761150", leaveOnline: "https://www.buergerservice-portal.de/bayern/bayerischeisenstein/bsp_abmeldung_ausland/" },
  { ags: "09276116", office: "Gemeinde Bischofsmais", query: "plz=94253&behoerde=08442052516&gemeinde=271301334690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761160" },
  { ags: "09276117", office: "Markt Bodenmais", query: "plz=94249&behoerde=92997599517&gemeinde=204190226690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761170", leaveOnline: "https://www.buergerservice-portal.de/bayern/bodenmais/bsp_abmeldung_ausland/" },
  { ags: "09276118", office: "Gemeinde Böbrach", query: "plz=94255&behoerde=42664268517&gemeinde=288079111690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761180", leaveOnline: "https://www.buergerservice-portal.de/bayern/boebrach/bsp_abmeldung_ausland/" },
  { ags: "09276120", office: "Gemeinde Drachselsried", query: "plz=94256&behoerde=37886407535&gemeinde=304856888690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761200", leaveOnline: "https://www.buergerservice-portal.de/bayern/drachselsried/bsp_abmeldung_ausland/" },
  { ags: "09276121", office: "Gemeinde Frauenau", query: "plz=94258&behoerde=35775194557&gemeinde=321634665690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761210", leaveOnline: "https://www.buergerservice-portal.de/bayern/frauenau/bsp_abmeldung_ausland/" },
  { ags: "09276122", office: "Gemeinde Geiersthal - Meldeamt", query: "plz=94244&behoerde=39775166563&gemeinde=170634672690", leaveOnline: "https://www.buergerservice-portal.de/bayern/geiersthal/bsp_abmeldung_ausland/" },
  { ags: "09276123", office: "Verwaltungsgemeinschaft Ruhmannsfelden", query: "plz=94239&behoerde=27664023570&gemeinde=120301341690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761429", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgruhmannsfelden/bsp_abmeldung_ausland/" },
  { ags: "09276126", office: "Gemeinde Kirchberg i.Wald", query: "plz=94259&behoerde=70441618609&gemeinde=338412442690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761260", leaveOnline: "https://www.buergerservice-portal.de/bayern/kirchbergimwald/bsp_abmeldung_ausland/" },
  { ags: "09276127", office: "Gemeinde Kirchdorf i.Wald", query: "plz=94261&behoerde=54330503610&gemeinde=355190219690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761270", leaveOnline: "https://www.buergerservice-portal.de/bayern/kirchdorfiwald/bsp_abmeldung_ausland/" },
  { ags: "09276128", office: "Gemeinde Kollnburg", query: "plz=94262&behoerde=24774921616&gemeinde=371967996690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761280", leaveOnline: "https://www.buergerservice-portal.de/bayern/kollnburg/bsp_abmeldung_ausland/" },
  { ags: "09276129", office: "Gemeinde Langdorf", query: "plz=94264&behoerde=12663778623&gemeinde=388745773690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761290", leaveOnline: "https://www.buergerservice-portal.de/bayern/langdorf/bsp_abmeldung_ausland/" },
  { ags: "09276130", office: "Gemeinde Lindberg", query: "plz=94227&behoerde=50219304629&gemeinde=069968010690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761300", leaveOnline: "https://www.buergerservice-portal.de/bayern/lindberg/bsp_abmeldung_ausland/" },
  { ags: "09276134", office: "Gemeinde Patersdorf", query: "plz=94265&behoerde=45996878673&gemeinde=405523550690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761340", leaveOnline: "https://www.buergerservice-portal.de/bayern/patersdorf/bsp_abmeldung_ausland/" },
  { ags: "09276135", office: "Gemeinde Prackenbach", query: "plz=94267&behoerde=02996829684&gemeinde=422301327690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761350", leaveOnline: "https://www.buergerservice-portal.de/bayern/prackenbach/bsp_abmeldung_ausland/" },
  { ags: "09276138", office: "Stadt Regen - Einwohnermeldeamt, Passamt, Fundbüro", query: "plz=94209&behoerde=54331203459&gemeinde=053190233690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761380" },
  { ags: "09276139", office: "Gemeinde Rinchnach", query: "plz=94269&behoerde=28441212697&gemeinde=439079104690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761390", leaveOnline: "https://www.buergerservice-portal.de/bayern/rinchnach/bsp_abmeldung_ausland/" },
  { ags: "09276142", office: "Verwaltungsgemeinschaft Ruhmannsfelden", query: "plz=94239&behoerde=33107846704&gemeinde=137079118690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761429", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgruhmannsfelden/bsp_abmeldung_ausland/" },
  { ags: "09276143", office: "Markt Teisnach", query: "plz=94244&behoerde=04107699736&gemeinde=187412449690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761430", leaveOnline: "https://www.buergerservice-portal.de/bayern/teisnach/bsp_abmeldung_ausland/" },
  { ags: "09276144", office: "Stadt Viechtach", query: "plz=94234&behoerde=90553405463&gemeinde=103523564690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761440", leaveOnline: "https://serviceportal.komuna.net/viechtach/rsp/abmeldunginsausland/start" },
  { ags: "09276146", office: "Verwaltungsgemeinschaft Ruhmannsfelden", query: "plz=94239&behoerde=64329733776&gemeinde=153856895690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761429", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgruhmannsfelden/bsp_abmeldung_ausland/" },
  { ags: "09276148", office: "Stadt Zwiesel", query: "plz=94227&behoerde=42886722467&gemeinde=086745787690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2761480", leaveOnline: "https://www.buergerservice-portal.de/bayern/zwiesel/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisRegenRecords(): HousingRecord[] {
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
