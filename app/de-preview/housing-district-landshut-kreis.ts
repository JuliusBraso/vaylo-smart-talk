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
  { ags: "09274111", office: "Gemeinde Adlkofen", query: "plz=84166&behoerde=90442178488&gemeinde=127857777671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741110", leaveOnline: "https://www.buergerservice-portal.de/bayern/adlkofen/bsp_abmeldung_ausland/" },
  { ags: "09274112", office: "Verwaltungsgemeinschaft Gerzen", query: "plz=84168&behoerde=23997732489&gemeinde=144635554671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741359", leaveOnline: "https://serviceportal.komuna.net/gerzen/rsp/abmeldunginsausland/start" },
  { ags: "09274113", office: "Markt Altdorf", query: "plz=84032&behoerde=60219934493&gemeinde=490302251670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741130", leaveOnline: "https://serviceportal.komuna.net/altdorf/rsp/abmeldunginsausland/start" },
  { ags: "09274114", office: "Verwaltungsgemeinschaft Altfraunhofen", query: "plz=84169&behoerde=78331035495&gemeinde=161413331671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741149", leaveOnline: "https://serviceportal.komuna.net/altfraunhofen/rsp/abmeldunginsausland/start" },
  { ags: "09274118", office: "Verwaltungsgemeinschaft Altfraunhofen", query: "plz=84171&behoerde=68886540506&gemeinde=178191108671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741149", leaveOnline: "https://serviceportal.komuna.net/altfraunhofen/rsp/abmeldunginsausland/start" },
  { ags: "09274119", office: "Verwaltungsgemeinschaft Ergoldsbach", query: "plz=84092&behoerde=36664310508&gemeinde=758746683670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741279", leaveOnline: "https://serviceportal.komuna.net/ergoldsbach/rsp/abmeldunginsausland/start" },
  { ags: "09274120", office: "Gemeinde Bodenkirchen", query: "plz=84155&behoerde=76219822517&gemeinde=060746669671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741200", leaveOnline: "https://www.buergerservice-portal.de/bayern/bodenkirchen/bsp_abmeldung_ausland/" },
  { ags: "09274121", office: "Gemeinde Buch a.Erlbach", query: "plz=84172&behoerde=96330909522&gemeinde=194968885671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741210", leaveOnline: "https://serviceportal.komuna.net/buchamerlbach/rsp/abmeldunginsausland/start" },
  { ags: "09274124", office: "Gemeinde Eching - Einwohnermelde-, Pass- u. Gewerbeamt", query: "plz=84174&behoerde=72775285537&gemeinde=211746662671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741240", leaveOnline: "https://www.buergerservice-portal.de/bayern/echingindb/bsp_abmeldung_ausland/" },
  { ags: "09274126", office: "Markt Ergolding", query: "plz=84030&behoerde=95553020546&gemeinde=473524474670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741260" },
  { ags: "09274127", office: "Verwaltungsgemeinschaft Ergoldsbach", query: "plz=84061&behoerde=12330797547&gemeinde=574191136670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741279", leaveOnline: "https://serviceportal.komuna.net/ergoldsbach/rsp/abmeldunginsausland/start" },
  { ags: "09274128", office: "Markt Essenbach - Einwohnermeldeamt", query: "plz=84051&behoerde=47219675549&gemeinde=540635582670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741280", leaveOnline: "https://www.buergerservice-portal.de/bayern/essenbach/bsp_abmeldung_ausland/" },
  { ags: "09274132", office: "Verwaltungsgemeinschaft Furth", query: "plz=84095&behoerde=54552957560&gemeinde=792302237670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741329", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgfurth/bsp_abmeldung_ausland/" },
  { ags: "09274134", office: "Markt Geisenhausen", query: "plz=84144&behoerde=90108497563&gemeinde=010413338671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741340", leaveOnline: "https://www.buergerservice-portal.de/bayern/geisenhausen/bsp_abmeldung_ausland/" },
  { ags: "09274135", office: "Verwaltungsgemeinschaft Gerzen", query: "plz=84175&behoerde=75330706566&gemeinde=228524439671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741359", leaveOnline: "https://serviceportal.komuna.net/gerzen/rsp/abmeldunginsausland/start" },
  { ags: "09274141", office: "Gemeinde Hohenthann", query: "plz=84098&behoerde=43663911594&gemeinde=825857791670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741410", leaveOnline: "https://www.buergerservice-portal.de/bayern/hohenthann/bsp_abmeldung_ausland/" },
  { ags: "09274145", office: "Verwaltungsgemeinschaft Gerzen", query: "plz=84178&behoerde=60330461619&gemeinde=278857770671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741359", leaveOnline: "https://serviceportal.komuna.net/gerzen/rsp/abmeldunginsausland/start" },
  { ags: "09274146", office: "Gemeinde Kumhausen", query: "plz=84036&behoerde=60997123620&gemeinde=507080028670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741460", leaveOnline: "https://www.buergerservice-portal.de/bayern/kumhausen/bsp_abmeldung_ausland/" },
  { ags: "09274153", office: "Gemeinde Neufahrn i.NB", query: "plz=84088&behoerde=99108084652&gemeinde=708413352670", leaveOnline: "https://www.buergerservice-portal.de/bayern/neufahrninb/bsp_abmeldung_ausland/" },
  { ags: "09274154", office: "Verwaltungsgemeinschaft Velden - Sachgebiet 12 - Einwohnermeldeamt/Passamt/Soziales/Gewerbeamt", query: "plz=84181&behoerde=15885861653&gemeinde=312413324671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741839", leaveOnline: "https://serviceportal.komuna.net/veldenvils/rsp/abmeldunginsausland/start" },
  { ags: "09274156", office: "Gemeinde Niederaichbach", query: "plz=84100&behoerde=34663624656&gemeinde=842635568670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741560", leaveOnline: "https://www.buergerservice-portal.de/bayern/niederaichbach/bsp_abmeldung_ausland/" },
  { ags: "09274165", office: "Verwaltungsgemeinschaft Furth", query: "plz=84101&behoerde=75552460667&gemeinde=859413345670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741329", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgfurth/bsp_abmeldung_ausland/" },
  { ags: "09274172", office: "Markt Pfeffenhausen", query: "plz=84076&behoerde=65441303677&gemeinde=641302244670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741720", leaveOnline: "https://serviceportal.komuna.net/pfeffenhausen/rsp/abmeldunginsausland/start" },
  { ags: "09274174", office: "Verwaltungsgemeinschaft Wörth a.d.Isar - Einwohnermeldeamt", query: "plz=84103&behoerde=19107944683&gemeinde=876191122670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741919", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwoerthisar/bsp_abmeldung_ausland/" },
  { ags: "09274176", office: "Stadt Rottenburg a.d.Laaber", query: "plz=84056&behoerde=02553321482&gemeinde=557413359670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741760", leaveOnline: "https://serviceportal.komuna.net/rottenburg/rsp/abmeldunginsausland/start" },
  { ags: "09274179", office: "Verwaltungsgemeinschaft Gerzen", query: "plz=84175&behoerde=35774494708&gemeinde=245302216671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741359", leaveOnline: "https://serviceportal.komuna.net/gerzen/rsp/abmeldunginsausland/start" },
  { ags: "09274182", office: "Gemeinde Tiefenbach", query: "plz=84184&behoerde=73218793739&gemeinde=345968878671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741820", leaveOnline: "https://www.buergerservice-portal.de/bayern/tiefenbach/bsp_abmeldung_ausland/" },
  { ags: "09274183", office: "Verwaltungsgemeinschaft Velden - Sachgebiet 12 - Einwohnermeldeamt/Passamt/Soziales/Gewerbeamt", query: "plz=84149&behoerde=14107629751&gemeinde=027191115671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741839", leaveOnline: "https://serviceportal.komuna.net/veldenvils/rsp/abmeldunginsausland/start" },
  { ags: "09274184", office: "Stadt Vilsbiburg - 44 - Einwohnermeldeamt/Pass- und Fundamt", query: "plz=84137&behoerde=87108868483&gemeinde=976857784670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741840", leaveOnline: "https://serviceportal.komuna.net/vilsbiburg/rsp/abmeldunginsausland/start" },
  { ags: "09274185", office: "Gemeinde Vilsheim", query: "plz=84186&behoerde=14774291752&gemeinde=362746655671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741850", leaveOnline: "https://serviceportal.komuna.net/vilsheim/rsp/abmeldunginsausland/start" },
  { ags: "09274187", office: "Verwaltungsgemeinschaft Furth", query: "plz=84107&behoerde=54329803761&gemeinde=926524453670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741329", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgfurth/bsp_abmeldung_ausland/" },
  { ags: "09274188", office: "Verwaltungsgemeinschaft Wörth a.d.Isar - Einwohnermeldeamt", query: "plz=84187&behoerde=22774235764&gemeinde=379524432671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741919", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwoerthisar/bsp_abmeldung_ausland/" },
  { ags: "09274191", office: "Verwaltungsgemeinschaft Wörth a.d.Isar - Einwohnermeldeamt", query: "plz=84109&behoerde=80440848775&gemeinde=943302230670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741919", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwoerthisar/bsp_abmeldung_ausland/" },
  { ags: "09274193", office: "Verwaltungsgemeinschaft Velden - Sachgebiet 12 - Einwohnermeldeamt/Passamt/Soziales/Gewerbeamt", query: "plz=84189&behoerde=47551956776&gemeinde=396302209671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741839", leaveOnline: "https://serviceportal.komuna.net/veldenvils/rsp/abmeldunginsausland/start" },
  { ags: "09274194", office: "Gemeinde Bruckberg", query: "plz=84079&behoerde=28553139521&gemeinde=658080021670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2741940" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisLandshutRecords(): HousingRecord[] {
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
