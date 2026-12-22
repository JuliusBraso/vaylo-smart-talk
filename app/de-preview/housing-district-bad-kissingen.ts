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
  { ags: "09672111", office: "Verwaltungsgemeinschaft Euerdorf - SG 108 - Melde- und Ausweiswesen, Öffentliche Sicherheit und Ordnung, Verkehrsrecht, Gewerbe", query: "plz=97717&behoerde=15886561502&gemeinde=626634280698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721229", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgeuerdorf/bsp_abmeldung_ausland/" },
  { ags: "09672112", office: "Markt Bad Bocklet", query: "plz=97708&behoerde=17886547505&gemeinde=559523172698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721120" },
  { ags: "09672113", office: "Stadt Bad Brückenau - Einwohnermeldeamt", query: "plz=97769&behoerde=42331287441&gemeinde=827967604698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721132", leaveOnline: "https://www.buergerservice-portal.de/bayern/badbrueckenau/bsp_abmeldung_ausland/" },
  { ags: "09672114", office: "Große Kreisstadt Bad Kissingen - Sachgebiet II-2a Bürgerbüro", query: "plz=97688&behoerde=09442395442&gemeinde=509189841698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721140" },
  { ags: "09672117", office: "Markt Burkardroth - Meldeamt", query: "plz=97705&behoerde=32553111527&gemeinde=542745395698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721170", leaveOnline: "https://serviceportal.komuna.net/burkardroth/rsp/abmeldunginsausland/start" },
  { ags: "09672121", office: "Verwaltungsgemeinschaft Elfershausen - Einwohnermeldeamt", query: "plz=97725&behoerde=76775257543&gemeinde=727300942698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721219", leaveOnline: "https://serviceportal.komuna.net/elfershausen/rsp/abmeldunginsausland/start" },
  { ags: "09672122", office: "Verwaltungsgemeinschaft Euerdorf - SG 108 - Melde- und Ausweiswesen, Öffentliche Sicherheit und Ordnung, Verkehrsrecht, Gewerbe", query: "plz=97717&behoerde=98219668550&gemeinde=643412057698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721229", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgeuerdorf/bsp_abmeldung_ausland/" },
  { ags: "09672124", office: "Verwaltungsgemeinschaft Elfershausen - Einwohnermeldeamt", query: "plz=97727&behoerde=53886295559&gemeinde=744078719698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721219", leaveOnline: "https://serviceportal.komuna.net/elfershausen/rsp/abmeldunginsausland/start" },
  { ags: "09672126", office: "Verwaltungsgemeinschaft Bad Brückenau - Pass und Meldeamt", query: "plz=97779&behoerde=91441821565&gemeinde=928634266698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721139", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgbadbrueckenau/bsp_abmeldung_ausland/" },
  { ags: "09672127", office: "Stadt Hammelburg", query: "plz=97762&behoerde=67109008453&gemeinde=811189827698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721270" },
  { ags: "09672131", office: "Verwaltungsgemeinschaft Maßbach - Melde- und Passamt", query: "plz=97711&behoerde=89774816638&gemeinde=576300949698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721319" },
  { ags: "09672134", office: "Gemeinde Motten - Einwohnermeldeamt", query: "plz=97786&behoerde=78996997647&gemeinde=012523151699", leaveOnline: "https://serviceportal.komuna.net/motten/rsp/abmeldunginsausland/start" },
  { ags: "09672135", office: "Stadt Münnerstadt", query: "plz=97702&behoerde=86553433457&gemeinde=525967618698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721350" },
  { ags: "09672136", office: "Gemeinde Nüdlingen", query: "plz=97720&behoerde=53441387659&gemeinde=676967611698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721360", leaveOnline: "https://www.buergerservice-portal.de/bayern/nuedlingen/bsp_abmeldung_ausland/" },
  { ags: "09672138", office: "Verwaltungsgemeinschaft Bad Brückenau - Pass und Meldeamt", query: "plz=97789&behoerde=88996927662&gemeinde=046078705699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721139", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgbadbrueckenau/bsp_abmeldung_ausland/" },
  { ags: "09672139", office: "Markt Oberthulba - Meldeamt, Gewerbeamt, Marktwesen, VHS", query: "plz=97723&behoerde=09108014668&gemeinde=693745388698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721390", leaveOnline: "https://www.buergerservice-portal.de/bayern/oberthulba/bsp_abmeldung_ausland/" },
  { ags: "09672140", office: "Gemeinde Oerlenbach - Pass- und Meldeamt - Gemeindenachrichten - Gewerbeamt - Fischereirecht - Schlüsselverwaltung", query: "plz=97714&behoerde=92996899668&gemeinde=609856503698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721400", leaveOnline: "https://formular.komuna.net/intelliform/forms/oerlenbach/verwaltung/pool/abmeldung-ausland/index?x=6597944" },
  { ags: "09672142", office: "Verwaltungsgemeinschaft Euerdorf - SG 108 - Melde- und Ausweiswesen, Öffentliche Sicherheit und Ordnung, Verkehrsrecht, Gewerbe", query: "plz=97729&behoerde=22441254688&gemeinde=760856496698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721229", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgeuerdorf/bsp_abmeldung_ausland/" },
  { ags: "09672143", office: "Verwaltungsgemeinschaft Maßbach - Melde- und Passamt", query: "plz=97517&behoerde=55996808688&gemeinde=670300991697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721319" },
  { ags: "09672145", office: "Verwaltungsgemeinschaft Bad Brückenau - Pass und Meldeamt", query: "plz=97792&behoerde=77441219695&gemeinde=079634259699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721139", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgbadbrueckenau/bsp_abmeldung_ausland/" },
  { ags: "09672149", office: "Verwaltungsgemeinschaft Bad Brückenau - Pass und Meldeamt", query: "plz=97795&behoerde=56552243714&gemeinde=113189813699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721139", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgbadbrueckenau/bsp_abmeldung_ausland/" },
  { ags: "09672155", office: "Verwaltungsgemeinschaft Euerdorf - SG 108 - Melde- und Ausweiswesen, Öffentliche Sicherheit und Ordnung, Verkehrsrecht, Gewerbe", query: "plz=97717&behoerde=18885490733&gemeinde=660189834698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721229", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgeuerdorf/bsp_abmeldung_ausland/" },
  { ags: "09672157", office: "Verwaltungsgemeinschaft Maßbach - Melde- und Passamt", query: "plz=97711&behoerde=72552131738&gemeinde=593078726698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721319" },
  { ags: "09672161", office: "Gemeinde Wartmannsroth - Einwohnermeldeamt", query: "plz=97797&behoerde=35552040758&gemeinde=129967590699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721610", leaveOnline: "https://serviceportal.komuna.net/wartmannsroth/rsp/abmeldunginsausland/start" },
  { ags: "09672163", office: "Markt Wildflecken - Bürgerbüro", query: "plz=97772&behoerde=42885322769&gemeinde=844745381698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721630", leaveOnline: "https://www.buergerservice-portal.de/bayern/wildflecken/bsp_abmeldung_ausland/" },
  { ags: "09672166", office: "Markt Zeitlofs", query: "plz=97799&behoerde=64996395777&gemeinde=146745367699", ewa: "https://wohnsitzanmeldung.gov.de/?b=6721660", leaveOnline: "https://www.buergerservice-portal.de/bayern/zeitlofs/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisBadKissingenRecords(): HousingRecord[] {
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
