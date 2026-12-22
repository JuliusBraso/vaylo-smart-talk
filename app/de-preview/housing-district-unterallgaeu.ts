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
  { ags: "09778111", office: "Verwaltungsgemeinschaft Türkheim - Einwohnermeldeamt", query: "plz=86854&behoerde=62219920496&gemeinde=604079699677", leaveOnline: "https://serviceportal.komuna.net/tuerkheim/rsp/abmeldunginsausland/start" },
  { ags: "09778113", office: "Verwaltungsgemeinschaft Dirlewang - Einwohnermeldeamt", query: "plz=87742&behoerde=46775467498&gemeinde=818746263679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781279", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdirlewang/bsp_abmeldung_ausland/" },
  { ags: "09778115", office: "Verwaltungsgemeinschaft Babenhausen - Einwohnermeldeamt", query: "plz=87727&behoerde=66886554503&gemeinde=892523991680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781159", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgbabenhausen/bsp_abmeldung_ausland/" },
  { ags: "09778116", office: "Stadt Bad Wörishofen - Einwohnermeldeamt", query: "plz=86825&behoerde=77886827444&gemeinde=419524152677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781160", leaveOnline: "https://www.buergerservice-portal.de/bayern/badwoerishofen/bsp_abmeldung_ausland/" },
  { ags: "09778118", office: "Verwaltungsgemeinschaft Memmingerberg - Einwohnermeldeamt", query: "plz=87734&behoerde=70886526509&gemeinde=734857378679", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmemmingerberg/bsp_abmeldung_ausland/" },
  { ags: "09778119", office: "Verwaltungsgemeinschaft Ottobeuren - Bürgerbüro", query: "plz=87736&behoerde=43330930518&gemeinde=751635155679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781869" },
  { ags: "09778120", office: "Verwaltungsgemeinschaft Boos - Einwohnermelde- / Passamt", query: "plz=87737&behoerde=10442038519&gemeinde=768412932679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781209", leaveOnline: "https://serviceportal.komuna.net/boos/rsp/abmeldunginsausland/start" },
  { ags: "09778121", office: "Verwaltungsgemeinschaft Pfaffenhausen", query: "plz=87739&behoerde=27886477520&gemeinde=785190709679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781879", leaveOnline: "https://serviceportal.komuna.net/pfaffenhausen/rsp/abmeldunginsausland/start" },
  { ags: "09778123", office: "Gemeinde Buxheim - Bürgerbüro", query: "plz=87740&behoerde=33219773528&gemeinde=801968486679", leaveOnline: "https://serviceportal.komuna.net/buxheim/rsp/abmeldunginsausland/start" },
  { ags: "09778127", office: "Verwaltungsgemeinschaft Dirlewang - Einwohnermeldeamt", query: "plz=87742&behoerde=53330860533&gemeinde=835524040679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781279", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdirlewang/bsp_abmeldung_ausland/" },
  { ags: "09778130", office: "Verwaltungsgemeinschaft Babenhausen - Einwohnermeldeamt", query: "plz=87743&behoerde=23775278539&gemeinde=852301817679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781159", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgbabenhausen/bsp_abmeldung_ausland/" },
  { ags: "09778134", office: "Verwaltungsgemeinschaft Kirchheim i.Schw. - Einwohnermeldeamt", query: "plz=87745&behoerde=28441912546&gemeinde=869079594679", leaveOnline: "https://formular.komuna.net/intelliform/forms/kirchheimschwaben/verwaltung/pool/abmeldung-ausland/index?x=7658133" },
  { ags: "09778136", office: "Verwaltungsgemeinschaft Erkheim - Einwohnermeldeamt", query: "plz=87746&behoerde=62664128547&gemeinde=885857371679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781369", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgerkheim/bsp_abmeldung_ausland/" },
  { ags: "09778137", office: "Gemeinde Ettringen - Einwohnermeldeamt", query: "plz=86833&behoerde=31108560550&gemeinde=453079706677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781370", leaveOnline: "https://serviceportal.komuna.net/ettringen/rsp/abmeldunginsausland/start" },
  { ags: "09778139", office: "Verwaltungsgemeinschaft Boos - Einwohnermelde- / Passamt", query: "plz=87748&behoerde=00219654554&gemeinde=902635148679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781209", leaveOnline: "https://serviceportal.komuna.net/boos/rsp/abmeldunginsausland/start" },
  { ags: "09778144", office: "Verwaltungsgemeinschaft Bad Grönenbach - Einwohnermeldeamt", query: "plz=87730&behoerde=84997655505&gemeinde=1280438675252", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781449" },
  { ags: "09778149", office: "Verwaltungsgemeinschaft Ottobeuren - Bürgerbüro", query: "plz=87749&behoerde=36997291584&gemeinde=919412925679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781869" },
  { ags: "09778150", office: "Verwaltungsgemeinschaft Boos - Einwohnermelde- / Passamt", query: "plz=87751&behoerde=71219507585&gemeinde=936190702679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781209", leaveOnline: "https://serviceportal.komuna.net/boos/rsp/abmeldunginsausland/start" },
  { ags: "09778151", office: "Verwaltungsgemeinschaft Memmingerberg - Einwohnermeldeamt", query: "plz=87752&behoerde=27552796595&gemeinde=952968479679", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmemmingerberg/bsp_abmeldung_ausland/" },
  { ags: "09778157", office: "Verwaltungsgemeinschaft Babenhausen - Einwohnermeldeamt", query: "plz=87755&behoerde=71774942611&gemeinde=986524033679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781159", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgbabenhausen/bsp_abmeldung_ausland/" },
  { ags: "09778158", office: "Verwaltungsgemeinschaft Kirchheim i.Schw. - Einwohnermeldeamt", query: "plz=87757&behoerde=22108273612&gemeinde=003301810680", leaveOnline: "https://formular.komuna.net/intelliform/forms/kirchheimschwaben/verwaltung/pool/abmeldung-ausland/index?x=7658133" },
  { ags: "09778161", office: "Verwaltungsgemeinschaft Illerwinkel - Einwohnermeldeamt", query: "plz=87758&behoerde=43552684619&gemeinde=020079587680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781659", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgillerwinkel/bsp_abmeldung_ausland/" },
  { ags: "09778162", office: "Verwaltungsgemeinschaft Memmingerberg - Einwohnermeldeamt", query: "plz=87760&behoerde=11997116622&gemeinde=053635141680", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmemmingerberg/bsp_abmeldung_ausland/" },
  { ags: "09778163", office: "Verwaltungsgemeinschaft Erkheim - Einwohnermeldeamt", query: "plz=87761&behoerde=30774879625&gemeinde=070412918680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781369", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgerkheim/bsp_abmeldung_ausland/" },
  { ags: "09778164", office: "Verwaltungsgemeinschaft Illerwinkel - Einwohnermeldeamt", query: "plz=87763&behoerde=64997095626&gemeinde=036857364680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781659", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgillerwinkel/bsp_abmeldung_ausland/" },
  { ags: "09778165", office: "Verwaltungsgemeinschaft Illerwinkel - Einwohnermeldeamt", query: "plz=87764&behoerde=98552649626&gemeinde=087190695680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781659", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgillerwinkel/bsp_abmeldung_ausland/" },
  { ags: "09778168", office: "Markt Markt Rettenbach - Einwohnermeldeamt", query: "plz=87733&behoerde=70997053635&gemeinde=718079601679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781680", leaveOnline: "https://serviceportal.komuna.net/marktrettenbach/rsp/abmeldunginsausland/start" },
  { ags: "09778169", office: "Markt Markt Wald - Einwohneramt, Passamt, Gewerbeamt", query: "plz=86865&behoerde=21330384636&gemeinde=721524138677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781690", leaveOnline: "https://www.buergerservice-portal.de/bayern/marktwald/bsp_abmeldung_ausland/" },
  { ags: "09778171", office: "Verwaltungsgemeinschaft Memmingerberg - Einwohnermeldeamt", query: "plz=87766&behoerde=07885917641&gemeinde=238190688680", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmemmingerberg/bsp_abmeldung_ausland/" },
  { ags: "09778173", office: "Stadt Mindelheim - Sachgebiet 13 - Einwohnerwesen, Wahlen, Fundamt", query: "plz=87719&behoerde=18664436481&gemeinde=667746270679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781730", leaveOnline: "https://serviceportal.komuna.net/mindelheim/rsp/abmeldunginsausland/start" },
  { ags: "09778177", office: "Verwaltungsgemeinschaft Boos - Einwohnermelde- / Passamt", query: "plz=87767&behoerde=52108063657&gemeinde=103968472680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781209", leaveOnline: "https://serviceportal.komuna.net/boos/rsp/abmeldunginsausland/start" },
  { ags: "09778180", office: "Verwaltungsgemeinschaft Erkheim - Einwohnermeldeamt", query: "plz=87754&behoerde=01330524606&gemeinde=969746256679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781369", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgerkheim/bsp_abmeldung_ausland/" },
  { ags: "09778183", office: "Verwaltungsgemeinschaft Pfaffenhausen", query: "plz=87769&behoerde=57441359665&gemeinde=120746249680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781879", leaveOnline: "https://serviceportal.komuna.net/pfaffenhausen/rsp/abmeldunginsausland/start" },
  { ags: "09778184", office: "Verwaltungsgemeinschaft Babenhausen - Einwohnermeldeamt", query: "plz=87770&behoerde=41330244666&gemeinde=137524026680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781159", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgbabenhausen/bsp_abmeldung_ausland/" },
  { ags: "09778186", office: "Verwaltungsgemeinschaft Ottobeuren - Bürgerbüro", query: "plz=87724&behoerde=61441331671&gemeinde=684524047679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781869" },
  { ags: "09778187", office: "Verwaltungsgemeinschaft Pfaffenhausen", query: "plz=87772&behoerde=47996864676&gemeinde=154301803680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781879", leaveOnline: "https://serviceportal.komuna.net/pfaffenhausen/rsp/abmeldunginsausland/start" },
  { ags: "09778188", office: "Verwaltungsgemeinschaft Boos - Einwohnermelde- / Passamt", query: "plz=87773&behoerde=67441289680&gemeinde=171079580680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781209", leaveOnline: "https://serviceportal.komuna.net/boos/rsp/abmeldunginsausland/start" },
  { ags: "09778190", office: "Verwaltungsgemeinschaft Pfaffenhausen", query: "plz=87775&behoerde=34441170706&gemeinde=187857357680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781879", leaveOnline: "https://serviceportal.komuna.net/pfaffenhausen/rsp/abmeldunginsausland/start" },
  { ags: "09778196", office: "Gemeinde Sontheim - Meldebehörde", query: "plz=87776&behoerde=12885532724&gemeinde=204635134680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781960", leaveOnline: "https://serviceportal.komuna.net/sontheim/rsp/abmeldunginsausland/start" },
  { ags: "09778199", office: "Verwaltungsgemeinschaft Dirlewang - Einwohnermeldeamt", query: "plz=87778&behoerde=32996619729&gemeinde=221412911680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781279", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdirlewang/bsp_abmeldung_ausland/" },
  { ags: "09778202", office: "Verwaltungsgemeinschaft Memmingerberg - Einwohnermeldeamt", query: "plz=87779&behoerde=91996556742&gemeinde=254968465680", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmemmingerberg/bsp_abmeldung_ausland/" },
  { ags: "09778203", office: "Verwaltungsgemeinschaft Türkheim - Einwohnermeldeamt", query: "plz=86842&behoerde=75885441743&gemeinde=6046217159250", leaveOnline: "https://serviceportal.komuna.net/tuerkheim/rsp/abmeldunginsausland/start" },
  { ags: "09778204", office: "Markt Tussenhausen - Einwohnermeldeamt / Passamt / Gewerbeamt", query: "plz=86874&behoerde=92663218743&gemeinde=822190800677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7782040", leaveOnline: "https://serviceportal.komuna.net/tussenhausen/rsp/abmeldunginsausland/start" },
  { ags: "09778205", office: "Verwaltungsgemeinschaft Memmingerberg - Einwohnermeldeamt", query: "plz=87781&behoerde=43663211745&gemeinde=271746242680", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmemmingerberg/bsp_abmeldung_ausland/" },
  { ags: "09778207", office: "Verwaltungsgemeinschaft Dirlewang - Einwohnermeldeamt", query: "plz=87782&behoerde=27552096746&gemeinde=288524019680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781279", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdirlewang/bsp_abmeldung_ausland/" },
  { ags: "09778209", office: "Verwaltungsgemeinschaft Türkheim - Einwohnermeldeamt", query: "plz=86871&behoerde=88885700687&gemeinde=788635246677", leaveOnline: "https://serviceportal.komuna.net/tuerkheim/rsp/abmeldunginsausland/start" },
  { ags: "09778214", office: "Verwaltungsgemeinschaft Erkheim - Einwohnermeldeamt", query: "plz=87784&behoerde=73774228765&gemeinde=305301796680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781369", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgerkheim/bsp_abmeldung_ausland/" },
  { ags: "09778216", office: "Verwaltungsgemeinschaft Türkheim - Einwohnermeldeamt", query: "plz=86879&behoerde=74440890766&gemeinde=872524131677", leaveOnline: "https://serviceportal.komuna.net/tuerkheim/rsp/abmeldunginsausland/start" },
  { ags: "09778217", office: "Verwaltungsgemeinschaft Babenhausen - Einwohnermeldeamt", query: "plz=87785&behoerde=44885308772&gemeinde=322079573680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781159", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgbabenhausen/bsp_abmeldung_ausland/" },
  { ags: "09778218", office: "Verwaltungsgemeinschaft Bad Grönenbach - Einwohnermeldeamt", query: "plz=87787&behoerde=12663078774&gemeinde=338857350680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781449" },
  { ags: "09778219", office: "Verwaltungsgemeinschaft Bad Grönenbach - Einwohnermeldeamt", query: "plz=87789&behoerde=30107517775&gemeinde=355635127680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781449" },
  { ags: "09778221", office: "Verwaltungsgemeinschaft Babenhausen - Einwohnermeldeamt", query: "plz=86498&behoerde=36219402608&gemeinde=758524229675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7781159", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgbabenhausen/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisUnterallgaeuRecords(): HousingRecord[] {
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
