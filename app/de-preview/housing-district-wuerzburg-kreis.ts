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
  { ags: "09679114", office: "Verwaltungsgemeinschaft Aub", query: "plz=97239&behoerde=59775726442&gemeinde=807967744695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791149", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgaub/bsp_abmeldung_ausland/" },
  { ags: "09679117", office: "Verwaltungsgemeinschaft Bergtheim", query: "plz=97241&behoerde=88997627511&gemeinde=824745521695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791179" },
  { ags: "09679118", office: "Verwaltungsgemeinschaft Röttingen", query: "plz=97243&behoerde=57442059514&gemeinde=858301075695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791829", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgroettingen/bsp_abmeldung_ausland/" },
  { ags: "09679122", office: "Verwaltungsgemeinschaft Giebelstadt", query: "plz=97244&behoerde=99664219527&gemeinde=875078852695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791389", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggiebelstadt/bsp_abmeldung_ausland/" },
  { ags: "09679124", office: "Verwaltungsgemeinschaft Eibelstadt", query: "plz=97246&behoerde=65109022450&gemeinde=891856629695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791249" },
  { ags: "09679126", office: "Gemeinde Eisingen", query: "plz=97249&behoerde=09664149543&gemeinde=925412183695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791260", leaveOnline: "https://www.buergerservice-portal.de/bayern/eisingen/bsp_abmeldung_ausland/" },
  { ags: "09679128", office: "Verwaltungsgemeinschaft Margetshöchheim", query: "plz=97250&behoerde=79441905547&gemeinde=942189960695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791619" },
  { ags: "09679130", office: "Verwaltungsgemeinschaft Estenfeld", query: "plz=97230&behoerde=80775229549&gemeinde=724078859695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791309" },
  { ags: "09679131", office: "Verwaltungsgemeinschaft Eibelstadt", query: "plz=97252&behoerde=53219633558&gemeinde=958967737695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791249" },
  { ags: "09679134", office: "Gemeinde Gaukönigshofen", query: "plz=97253&behoerde=72664058562&gemeinde=975745514695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791340" },
  { ags: "09679135", office: "Verwaltungsgemeinschaft Aub", query: "plz=97255&behoerde=06886274564&gemeinde=992523291695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791149", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgaub/bsp_abmeldung_ausland/" },
  { ags: "09679136", office: "Gemeinde Gerbrunn", query: "plz=97218&behoerde=41108490565&gemeinde=656967751695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791360", leaveOnline: "https://www.buergerservice-portal.de/bayern/gerbrunn/bsp_abmeldung_ausland/" },
  { ags: "09679137", office: "Verwaltungsgemeinschaft Kirchheim", query: "plz=97256&behoerde=24997375566&gemeinde=026078845696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791539", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkirchheimufr/bsp_abmeldung_ausland/" },
  { ags: "09679138", office: "Verwaltungsgemeinschaft Giebelstadt", query: "plz=97232&behoerde=59219591567&gemeinde=740856636695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791389", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggiebelstadt/bsp_abmeldung_ausland/" },
  { ags: "09679141", office: "Verwaltungsgemeinschaft Hettstadt - SG12 - Bürgerbüro, Standesamt", query: "plz=97259&behoerde=63219563573&gemeinde=109967730696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791469", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghettstadt/bsp_abmeldung_ausland/" },
  { ags: "09679142", office: "Gemeinde Güntersleben", query: "plz=97261&behoerde=32330657577&gemeinde=126745507696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791420", leaveOnline: "https://www.buergerservice-portal.de/bayern/guentersleben/bsp_abmeldung_ausland/" },
  { ags: "09679143", office: "Gemeinde Hausen b.Würzburg", query: "plz=97262&behoerde=03441737584&gemeinde=529412155696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791430", leaveOnline: "https://www.buergerservice-portal.de/bayern/hausenwuerzburg/bsp_abmeldung_ausland/" },
  { ags: "09679144", office: "Verwaltungsgemeinschaft Helmstadt", query: "plz=97264&behoerde=38330615586&gemeinde=143523284696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791449" },
  { ags: "09679146", office: "Verwaltungsgemeinschaft Hettstadt - SG12 - Bürgerbüro, Standesamt", query: "plz=97265&behoerde=23552824589&gemeinde=160301061696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791469", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghettstadt/bsp_abmeldung_ausland/" },
  { ags: "09679147", office: "Markt Höchberg", query: "plz=97204&behoerde=41663925591&gemeinde=573078866695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791470" },
  { ags: "09679149", office: "Verwaltungsgemeinschaft Helmstadt", query: "plz=97292&behoerde=28219458596&gemeinde=495856601696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791449" },
  { ags: "09679153", office: "Verwaltungsgemeinschaft Kirchheim", query: "plz=97268&behoerde=88552719611&gemeinde=193856615696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791539", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkirchheimufr/bsp_abmeldung_ausland/" },
  { ags: "09679154", office: "Verwaltungsgemeinschaft Kist", query: "plz=97270&behoerde=39552712613&gemeinde=210634392696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791549", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkist/bsp_abmeldung_ausland/" },
  { ags: "09679155", office: "Gemeinde Kleinrinderfeld", query: "plz=97271&behoerde=40219374614&gemeinde=227412169696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791550" },
  { ags: "09679156", office: "Gemeinde Kürnach", query: "plz=97273&behoerde=44886008621&gemeinde=244189946696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791560" },
  { ags: "09679161", office: "Verwaltungsgemeinschaft Margetshöchheim", query: "plz=97276&behoerde=19997060634&gemeinde=277745500696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791619" },
  { ags: "09679164", office: "Markt Neubrunn", query: "plz=97277&behoerde=48108091651&gemeinde=294523277696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791640", leaveOnline: "https://www.buergerservice-portal.de/bayern/neubrunn/bsp_abmeldung_ausland/" },
  { ags: "09679165", office: "Verwaltungsgemeinschaft Kist", query: "plz=97237&behoerde=61553258495&gemeinde=791189967695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791549", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkist/bsp_abmeldung_ausland/" },
  { ags: "09679167", office: "Verwaltungsgemeinschaft Estenfeld", query: "plz=97247&behoerde=92886372542&gemeinde=908634406695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791309" },
  { ags: "09679169", office: "Verwaltungsgemeinschaft Bergtheim", query: "plz=97241&behoerde=90330251664&gemeinde=841523298695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791179" },
  { ags: "09679170", office: "Stadt Ochsenfurt", query: "plz=97199&behoerde=51553328480&gemeinde=556301089695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791700" },
  { ags: "09679174", office: "Verwaltungsgemeinschaft Estenfeld", query: "plz=97279&behoerde=53996822685&gemeinde=311301054696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791309" },
  { ags: "09679175", office: "Markt Randersacker", query: "plz=97236&behoerde=39219031688&gemeinde=774412190695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791750", leaveOnline: "https://www.buergerservice-portal.de/bayern/randersacker/bsp_abmeldung_ausland/" },
  { ags: "09679176", office: "Markt Reichenberg", query: "plz=97234&behoerde=41219017691&gemeinde=757634413695", leaveOnline: "https://www.buergerservice-portal.de/bayern/reichenberg/bsp_abmeldung_ausland/" },
  { ags: "09679177", office: "Verwaltungsgemeinschaft Helmstadt", query: "plz=97280&behoerde=25774564693&gemeinde=328078831696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791449" },
  { ags: "09679179", office: "Verwaltungsgemeinschaft Röttingen", query: "plz=97283&behoerde=94218996695&gemeinde=361634385696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791829", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgroettingen/bsp_abmeldung_ausland/" },
  { ags: "09679180", office: "Markt Rimpar - Bürgeramt", query: "plz=97222&behoerde=94885658696&gemeinde=673745528695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791800" },
  { ags: "09679182", office: "Verwaltungsgemeinschaft Röttingen", query: "plz=97285&behoerde=53553314483&gemeinde=378412162696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791829", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgroettingen/bsp_abmeldung_ausland/" },
  { ags: "09679185", office: "Gemeinde Rottendorf - Bürgerbüro", query: "plz=97228&behoerde=48552299702&gemeinde=707301082695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791850" },
  { ags: "09679187", office: "Verwaltungsgemeinschaft Eibelstadt", query: "plz=97286&behoerde=12218870723&gemeinde=411967716696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791249" },
  { ags: "09679188", office: "Verwaltungsgemeinschaft Aub", query: "plz=97255&behoerde=45774424723&gemeinde=009301068696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791149", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgaub/bsp_abmeldung_ausland/" },
  { ags: "09679192", office: "Verwaltungsgemeinschaft Röttingen", query: "plz=97285&behoerde=86663260734&gemeinde=395189939696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791829", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgroettingen/bsp_abmeldung_ausland/" },
  { ags: "09679193", office: "Gemeinde Theilheim", query: "plz=97288&behoerde=71885469737&gemeinde=445523270696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791930", leaveOnline: "https://www.buergerservice-portal.de/bayern/theilheim/bsp_abmeldung_ausland/" },
  { ags: "09679194", office: "Gemeinde Thüngersheim", query: "plz=97291&behoerde=06107685739&gemeinde=479078824696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791940" },
  { ags: "09679196", office: "Verwaltungsgemeinschaft Helmstadt", query: "plz=97292&behoerde=10107657745&gemeinde=512634378696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791449" },
  { ags: "09679200", office: "Gemeinde Leinach", query: "plz=97274&behoerde=65663757627&gemeinde=260967723696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6792000", leaveOnline: "https://serviceportal.komuna.net/leinach/rsp/abmeldunginsausland/start" },
  { ags: "09679201", office: "Gemeinde Unterpleichfeld", query: "plz=97294&behoerde=61774312747&gemeinde=546189932696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6792010", leaveOnline: "https://www.buergerservice-portal.de/bayern/unterpleichfeld/bsp_abmeldung_ausland/" },
  { ags: "09679202", office: "Gemeinde Veitshöchheim", query: "plz=97209&behoerde=97329852750&gemeinde=589856643695", ewa: "https://wohnsitzanmeldung.gov.de/?b=6792020" },
  { ags: "09679204", office: "Gemeinde Waldbrunn", query: "plz=97295&behoerde=16774277755&gemeinde=562967709696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6792040" },
  { ags: "09679205", office: "Gemeinde Waldbüttelbrunn - Bürgerbüro", query: "plz=97297&behoerde=33552054755&gemeinde=579745486696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6792050", leaveOnline: "https://www.buergerservice-portal.de/bayern/waldbuettelbrunn/bsp_abmeldung_ausland/" },
  { ags: "09679206", office: "Verwaltungsgemeinschaft Eibelstadt", query: "plz=97286&behoerde=28107531772&gemeinde=428745493696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6791249" },
  { ags: "09679209", office: "Markt Zell a.Main - Bürgerbüro", query: "plz=97299&behoerde=15329726778&gemeinde=596523263696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6792090" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisWuerzburgRecords(): HousingRecord[] {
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
