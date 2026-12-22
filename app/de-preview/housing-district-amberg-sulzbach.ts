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
  { ags: "09371111", office: "Gemeinde Ammerthal", query: "plz=92260&behoerde=29331028497&gemeinde=825190429685", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711110", leaveOnline: "https://www.buergerservice-portal.de/bayern/ammerthal/bsp_abmeldung_ausland/" },
  { ags: "09371113", office: "Stadt Auerbach i.d.OPf.", query: "plz=91275&behoerde=25553510441&gemeinde=073635001683", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711130", leaveOnline: "https://www.buergerservice-portal.de/bayern/auerbachopf/bsp_abmeldung_ausland/" },
  { ags: "09371116", office: "Verwaltungsgemeinschaft Illschwang", query: "plz=92262&behoerde=24553167515&gemeinde=841968206685", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711319" },
  { ags: "09371118", office: "Gemeinde Ebermannsdorf", query: "plz=92263&behoerde=72108623536&gemeinde=858745983685", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711180", leaveOnline: "https://serviceportal.komuna.net/ebermannsdorf/rsp/abmeldunginsausland/start" },
  { ags: "09371119", office: "Gemeinde Edelsfeld", query: "plz=92265&behoerde=39886393538&gemeinde=875523760685", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711190" },
  { ags: "09371120", office: "Gemeinde Ensdorf", query: "plz=92266&behoerde=94886358545&gemeinde=892301537685", leaveOnline: "https://serviceportal.komuna.net/ensdorf/rsp/abmeldunginsausland/start" },
  { ags: "09371121", office: "Markt Freihung", query: "plz=92271&behoerde=86108525557&gemeinde=942634868685", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711210", leaveOnline: "https://www.buergerservice-portal.de/bayern/freihung/bsp_abmeldung_ausland/" },
  { ags: "09371122", office: "Gemeinde Freudenberg", query: "plz=92272&behoerde=36441856558&gemeinde=959412645685", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711220", leaveOnline: "https://serviceportal.komuna.net/freudenberg/rsp/abmeldunginsausland/start" },
  { ags: "09371123", office: "Verwaltungsgemeinschaft Hahnbach", query: "plz=92274&behoerde=06219612563&gemeinde=976190422685", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711269", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghahnbach/bsp_abmeldung_ausland/" },
  { ags: "09371126", office: "Verwaltungsgemeinschaft Hahnbach", query: "plz=92256&behoerde=67219535579&gemeinde=791634875685", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711269", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghahnbach/bsp_abmeldung_ausland/" },
  { ags: "09371127", office: "Stadt Hirschau", query: "plz=92242&behoerde=83220123452&gemeinde=724523767685", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711270" },
  { ags: "09371128", office: "Verwaltungsgemeinschaft Königstein", query: "plz=92275&behoerde=08108371591&gemeinde=992968199685", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711359", leaveOnline: "https://serviceportal.komuna.net/koenigstein/rsp/abmeldunginsausland/start" },
  { ags: "09371129", office: "Markt Hohenburg", query: "plz=92277&behoerde=92663918592&gemeinde=009745976686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711290", leaveOnline: "https://www.buergerservice-portal.de/bayern/hohenburg/bsp_abmeldung_ausland/" },
  { ags: "09371131", office: "Verwaltungsgemeinschaft Illschwang", query: "plz=92278&behoerde=80552775599&gemeinde=026523753686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711319" },
  { ags: "09371132", office: "Markt Kastl", query: "plz=92280&behoerde=52330517607&gemeinde=043301530686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711320", leaveOnline: "https://serviceportal.komuna.net/kastl/rsp/abmeldunginsausland/start" },
  { ags: "09371135", office: "Verwaltungsgemeinschaft Königstein", query: "plz=92281&behoerde=91886029616&gemeinde=060079307686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711359", leaveOnline: "https://serviceportal.komuna.net/koenigstein/rsp/abmeldunginsausland/start" },
  { ags: "09371136", office: "Gemeinde Kümmersbruck", query: "plz=92245&behoerde=77774900620&gemeinde=741301544685", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711360", leaveOnline: "https://www.buergerservice-portal.de/bayern/kuemmersbruck/bsp_abmeldung_ausland/" },
  { ags: "09371140", office: "Verwaltungsgemeinschaft Neukirchen b.Sulzbach-Rosenberg", query: "plz=92268&behoerde=47886337550&gemeinde=909079314685", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711419", leaveOnline: "https://formular.komuna.net/intelliform/forms/neukirchenbsr/verwaltung/pool/abmeldung-ausland/index?x=3587963" },
  { ags: "09371141", office: "Verwaltungsgemeinschaft Neukirchen b.Sulzbach-Rosenberg", query: "plz=92259&behoerde=33330300654&gemeinde=808412652685", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711419", leaveOnline: "https://formular.komuna.net/intelliform/forms/neukirchenbsr/verwaltung/pool/abmeldung-ausland/index?x=3587963" },
  { ags: "09371144", office: "Gemeinde Poppenricht", query: "plz=92284&behoerde=68774613682&gemeinde=093634861686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711440", leaveOnline: "https://www.buergerservice-portal.de/bayern/poppenricht/bsp_abmeldung_ausland/" },
  { ags: "09371146", office: "Markt Rieden", query: "plz=92286&behoerde=27107888695&gemeinde=110412638686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711460", leaveOnline: "https://serviceportal.komuna.net/rieden/rsp/abmeldunginsausland/start" },
  { ags: "09371148", office: "Markt Schmidmühlen", query: "plz=92287&behoerde=20996703711&gemeinde=127190415686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711480" },
  { ags: "09371150", office: "Stadt Schnaittenbach", query: "plz=92253&behoerde=93886715468&gemeinde=774857098685", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711500" },
  { ags: "09371151", office: "Stadt Sulzbach-Rosenberg", query: "plz=92237&behoerde=60997823469&gemeinde=707745990685", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711510", leaveOnline: "https://serviceportal.komuna.net/sulzbach-rosenberg_stadt/rsp/abmeldunginsausland/start" },
  { ags: "09371154", office: "Gemeinde Ursensollen", query: "plz=92289&behoerde=46329859749&gemeinde=143968192686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711540", leaveOnline: "https://formular.komuna.net/intelliform/forms/ursensollen/verwaltung/pool/abmeldung-ausland/index?x=3588084" },
  { ags: "09371156", office: "Stadt Vilseck", query: "plz=92249&behoerde=80442248473&gemeinde=758079321685", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711560", leaveOnline: "https://formular.komuna.net/intelliform/forms/vilseck/verwaltung/pool/abmeldung-ausland/index?x=3588104" },
  { ags: "09371157", office: "Verwaltungsgemeinschaft Neukirchen b.Sulzbach-Rosenberg", query: "plz=91249&behoerde=87218695760&gemeinde=040079447683", ewa: "https://wohnsitzanmeldung.gov.de/?b=3711419", leaveOnline: "https://formular.komuna.net/intelliform/forms/neukirchenbsr/verwaltung/pool/abmeldung-ausland/index?x=3587963" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisAmbergSulzbachRecords(): HousingRecord[] {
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
