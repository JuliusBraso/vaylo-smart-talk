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
  leavePdf?: string;
  appointment?: string;
  confirmation?: string;
}>;

const DISTRICT: readonly DistrictMunicipality[] = [
  { ags: "09189111", office: "Gemeinde Altenmarkt a.d.Alz", query: "plz=83352&behoerde=60886596494&gemeinde=030635652669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891110", leaveOnline: "https://serviceportal.komuna.net/altenmarkt/rsp/abmeldunginsausland/start" },
  { ags: "09189113", office: "Verwaltungsgemeinschaft Bergen", query: "plz=83346&behoerde=88330965510&gemeinde=215191199669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891139", leaveOnline: "https://serviceportal.komuna.net/bergen/rsp/abmeldunginsausland/start" },
  { ags: "09189114", office: "Gemeinde Chieming - Sachgebiet 13 - Amt für öffentliche Sicherheit und Ordnung / Standesamt", query: "plz=83339&behoerde=00330881529&gemeinde=181635645669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891140", leavePdf: "https://www.chieming.de/fileadmin/Gemeinde/Dateien/Formulare/SG_13/Melderecht/Abmeldung_Ausland_neu.pdf" },
  { ags: "09189115", office: "Gemeinde Engelsberg", query: "plz=84549&behoerde=61330804545&gemeinde=486857714672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891150", leaveOnline: "https://www.buergerservice-portal.de/bayern/engelsberg/bsp_abmeldung_ausland/" },
  { ags: "09189118", office: "Gemeinde Fridolfing", query: "plz=83413&behoerde=69997410558&gemeinde=416524523669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891180", leaveOnline: "https://serviceportal.komuna.net/fridolfing/rsp/abmeldunginsausland/start" },
  { ags: "09189119", office: "Gemeinde Grabenstätt", query: "plz=83355&behoerde=77997354570&gemeinde=248746753669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891190", leaveOnline: "https://www.buergerservice-portal.de/bayern/grabenstaett/bsp_abmeldung_ausland/" },
  { ags: "09189120", office: "Markt Grassau", query: "plz=83224&behoerde=62552901572&gemeinde=778968997668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891200", leaveOnline: "https://www.buergerservice-portal.de/bayern/grassau/bsp_abmeldung_ausland/" },
  { ags: "09189124", office: "Gemeinde Inzell", query: "plz=83334&behoerde=31552768601&gemeinde=131302314669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891240" },
  { ags: "09189126", office: "Verwaltungsgemeinschaft Obing", query: "plz=83361&behoerde=69774956608&gemeinde=997080098668", leaveOnline: "https://serviceportal.komuna.net/obing/rsp/abmeldunginsausland/start" },
  { ags: "09189127", office: "Gemeinde Kirchanschöring", query: "plz=83417&behoerde=36886064609&gemeinde=450080077669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891270", leaveOnline: "https://www.buergerservice-portal.de/bayern/kirchanschoering/bsp_abmeldung_ausland/" },
  { ags: "09189129", office: "Verwaltungsgemeinschaft Marquartstein - Einwohnermeldeamt, Passamt, Fundamt", query: "plz=83250&behoerde=22663708638&gemeinde=896413436668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891299" },
  { ags: "09189130", office: "Gemeinde Nußdorf", query: "plz=83365&behoerde=70219164659&gemeinde=282302307669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891300", leaveOnline: "https://www.buergerservice-portal.de/bayern/nussdorfchiemgau/bsp_abmeldung_ausland/" },
  { ags: "09189133", office: "Verwaltungsgemeinschaft Obing", query: "plz=83119&behoerde=59441345668&gemeinde=544080119668", leaveOnline: "https://serviceportal.komuna.net/obing/rsp/abmeldunginsausland/start" },
  { ags: "09189134", office: "Gemeinde Palling", query: "plz=83349&behoerde=62107993672&gemeinde=231968976669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891340", leaveOnline: "https://serviceportal.komuna.net/palling/rsp/abmeldunginsausland/start" },
  { ags: "09189135", office: "Gemeinde Petting", query: "plz=83367&behoerde=14441310676&gemeinde=299080084669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891350", leaveOnline: "https://serviceportal.komuna.net/petting/rsp/abmeldunginsausland/start" },
  { ags: "09189137", office: "Verwaltungsgemeinschaft Obing", query: "plz=83132&behoerde=66774627679&gemeinde=678302335668", leaveOnline: "https://serviceportal.komuna.net/obing/rsp/abmeldunginsausland/start" },
  { ags: "09189139", office: "Markt Reit im Winkl", query: "plz=83242&behoerde=08996787693&gemeinde=862857882668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891390", leaveOnline: "https://serviceportal.komuna.net/reitimwinkl/rsp/abmeldunginsausland/start" },
  { ags: "09189140", office: "Gemeinde Ruhpolding", query: "plz=83324&behoerde=49885623704&gemeinde=080968983669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891400", leaveOnline: "https://www.buergerservice-portal.de/bayern/ruhpolding/bsp_abmeldung_ausland/" },
  { ags: "09189141", office: "Gemeinde Schleching", query: "plz=83259&behoerde=53885595710&gemeinde=946746767668" },
  { ags: "09189142", office: "Gemeinde Schnaitsee", query: "plz=83530&behoerde=71330034711&gemeinde=684968955669", leaveOnline: "https://serviceportal.komuna.net/schnaitsee/rsp/abmeldunginsausland/start" },
  { ags: "09189143", office: "Gemeinde Seeon-Seebruck", query: "plz=83358&behoerde=59885553719&gemeinde=315857861669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891430", leaveOnline: "https://serviceportal.komuna.net/seeon-seebruck/rsp/abmeldunginsausland/start" },
  { ags: "09189145", office: "Gemeinde Siegsdorf", query: "plz=83313&behoerde=27663323721&gemeinde=047413429669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891450", leaveOnline: "https://www.buergerservice-portal.de/bayern/siegsdorf/bsp_abmeldung_ausland/" },
  { ags: "09189146", office: "Verwaltungsgemeinschaft Marquartstein - Einwohnermeldeamt, Passamt, Fundamt", query: "plz=83224&behoerde=98107741726&gemeinde=795746774668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891299" },
  { ags: "09189148", office: "Gemeinde Surberg", query: "plz=83362&behoerde=52441044733&gemeinde=265524530669", leaveOnline: "https://serviceportal.komuna.net/surberg/rsp/abmeldunginsausland/start" },
  { ags: "09189149", office: "Gemeinde Tacherting", query: "plz=83342&behoerde=85996598733&gemeinde=198413422669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891490", leaveOnline: "https://serviceportal.komuna.net/tacherting/rsp/abmeldunginsausland/start" },
  { ags: "09189150", office: "Verwaltungsgemeinschaft Waging a.See", query: "plz=83373&behoerde=02774375734&gemeinde=332635638669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891629", leaveOnline: "https://serviceportal.komuna.net/waging/rsp/abmeldunginsausland/start" },
  { ags: "09189152", office: "Stadt Tittmoning", query: "plz=84529&behoerde=44886708470&gemeinde=319079944672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891520", leaveOnline: "https://serviceportal.komuna.net/tittmoning/rsp/abmeldunginsausland/start" },
  { ags: "09189154", office: "Stadt Traunreut", query: "plz=83301&behoerde=12664478472&gemeinde=980302321668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891540" },
  { ags: "09189155", office: "Große Kreisstadt Traunstein - SG 33 Melde- und Passamt", query: "plz=83278&behoerde=13331140473&gemeinde=963524544668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891550" },
  { ags: "09189157", office: "Stadt Trostberg", query: "plz=83308&behoerde=30775579474&gemeinde=013857875669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891570" },
  { ags: "09189159", office: "Gemeinde Übersee", query: "plz=83236&behoerde=59774326744&gemeinde=846080105668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891590", leaveOnline: "https://www.buergerservice-portal.de/bayern/uebersee/bsp_abmeldung_ausland/" },
  { ags: "09189160", office: "Gemeinde Unterwössen", query: "plz=83246&behoerde=95996528748&gemeinde=879635659668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891600", leaveOnline: "https://formular.komuna.net/intelliform/forms/unterwoessen/verwaltung/pool/abmeldung-ausland/index?x=1768144" },
  { ags: "09189161", office: "Verwaltungsgemeinschaft Bergen", query: "plz=83377&behoerde=30218744750&gemeinde=349413415669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891139", leaveOnline: "https://serviceportal.komuna.net/bergen/rsp/abmeldunginsausland/start" },
  { ags: "09189162", office: "Verwaltungsgemeinschaft Waging a.See", query: "plz=83329&behoerde=99329838753&gemeinde=097746760669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891629", leaveOnline: "https://serviceportal.komuna.net/waging/rsp/abmeldunginsausland/start" },
  { ags: "09189165", office: "Verwaltungsgemeinschaft Waging a.See", query: "plz=83379&behoerde=96551963774&gemeinde=0452227617228", ewa: "https://wohnsitzanmeldung.gov.de/?b=1891629", leaveOnline: "https://serviceportal.komuna.net/waging/rsp/abmeldunginsausland/start" },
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

export function landkreisTraunsteinRecords(): HousingRecord[] {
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
    if (item.leavePdf) leaveActions.push({ key: "abmeldungForm", kind: "pdf", href: item.leavePdf });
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
