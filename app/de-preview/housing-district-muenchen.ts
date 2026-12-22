import type { HousingAction, HousingRecord } from "./housing-coverage";

const PORTAL = "https://www.bayernportal.de";
const AN = `${PORTAL}/dokumente/leistung/8444082781`;
const AB = `${PORTAL}/dokumente/leistung/846323559210`;
const CHECKED = "2026-12-14";
const ASCHHEIM_APPOINTMENT = "https://www.aschheim.de/rathaus-buergerservice/buergerservice/online-dienste/terminvergabe";
const ASCHHEIM_CONFIRMATION = "https://publish.cmcitymedia.de/data/form/form.71407.1657708257.1475109653.pdf";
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
  { ags: "09184112", office: "Gemeinde Aschheim - Einwohnermeldeamt", query: "plz=85609&behoerde=31331014500&gemeinde=533746508674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841120", leaveOnline: "https://www.buergerservice-portal.de/bayern/aschheim/bsp_abmeldung_ausland/", appointment: ASCHHEIM_APPOINTMENT, confirmation: ASCHHEIM_CONFIRMATION },
  { ags: "09184113", office: "Gemeinde Baierbrunn", query: "plz=82065&behoerde=85664317506&gemeinde=648191318666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841130", leaveOnline: "https://serviceportal.komuna.net/baierbrunn/rsp/abmeldunginsausland/start" },
  { ags: "09184114", office: "Gemeinde Brunnthal - Bürgerbüro", query: "plz=85649&behoerde=12442024522&gemeinde=735079832674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841140" },
  { ags: "09184118", office: "Gemeinde Feldkirchen - Einwohnermeldeamt, Gewerbeamt", query: "plz=85622&behoerde=33108546553&gemeinde=600857616674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841180" },
  { ags: "09184119", office: "Stadt Garching b.München", query: "plz=85748&behoerde=62442374446&gemeinde=969968710674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841190" },
  { ags: "09184120", office: "Gemeinde Gräfelfing - Bürgeramt / Einwohnermeldeamt", query: "plz=82166&behoerde=94775131570&gemeinde=782413534666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841200" },
  { ags: "09184121", office: "Gemeinde Grasbrunn", query: "plz=85630&behoerde=45775124572&gemeinde=651190947674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841210" },
  { ags: "09184122", office: "Gemeinde Grünwald", query: "plz=82031&behoerde=65219549576&gemeinde=547524656666" },
  { ags: "09184123", office: "Stadt Haar", query: "plz=85540&behoerde=66552873578&gemeinde=365968738674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841230" },
  { ags: "09184127", office: "Gemeinde Höhenkirchen-Siegertsbrunn", query: "plz=85635&behoerde=59775026593&gemeinde=667968724674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841270" },
  { ags: "09184129", office: "Gemeinde Hohenbrunn - Sachgebiet 2.2 - Bürgerbüro und Standesamt", leaveOffice: "Gemeinde Hohenbrunn - Sachgebiet 2.1 - Ordnungsamt", query: "plz=85662&behoerde=75886141592&gemeinde=852524271674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841290", leaveOnline: "https://www.buergerservice-portal.de/bayern/hohenbrunn/bsp_abmeldung_ausland/" },
  { ags: "09184130", office: "Gemeinde Ismaning", query: "plz=85737&behoerde=65774984602&gemeinde=953190933674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841300", leaveOnline: "https://www.buergerservice-portal.de/bayern/ismaning/bsp_abmeldung_ausland/" },
  { ags: "09184131", office: "Gemeinde Kirchheim b.München", query: "plz=85551&behoerde=05330496612&gemeinde=382746515674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841310", leaveOnline: "https://serviceportal.komuna.net/kirchheim/rsp/abmeldunginsausland/start" },
  { ags: "09184132", office: "Gemeinde Neuried", query: "plz=82061&behoerde=50774739655&gemeinde=631413541666", leaveOnline: "https://serviceportal.komuna.net/neuried/rsp/abmeldunginsausland/start" },
  { ags: "09184134", office: "Gemeinde Oberhaching", query: "plz=82041&behoerde=88330265661&gemeinde=564302433666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841340", leaveOnline: "https://www.buergerservice-portal.de/bayern/oberhaching/bsp_abmeldung_ausland/" },
  { ags: "09184135", office: "Gemeinde Oberschleißheim", query: "plz=85764&behoerde=07774690666&gemeinde=003524264675" },
  { ags: "09184136", office: "Gemeinde Ottobrunn - Sachgebiet 22: Melde- und Passwesen", query: "plz=85521&behoerde=78219108671&gemeinde=349190961674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841360", leaveOnline: "https://www.buergerservice-portal.de/bayern/ottobrunn/bsp_abmeldung_ausland/" },
  { ags: "09184137", office: "Gemeinde Aying", query: "plz=85653&behoerde=99775446502&gemeinde=768635386674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841370", leaveOnline: "https://serviceportal.komuna.net/aying/rsp/abmeldunginsausland/start" },
  { ags: "09184138", office: "Gemeinde Planegg - Bürgerbüro", query: "plz=82152&behoerde=83552404679&gemeinde=748857980666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841380" },
  { ags: "09184139", office: "Gemeinde Pullach i.Isartal", query: "plz=82049&behoerde=21107930686&gemeinde=581080210666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841390", leaveOnline: "https://www.buergerservice-portal.de/bayern/pullachisartal/bsp_abmeldung_ausland/" },
  { ags: "09184140", office: "Gemeinde Putzbrunn", query: "plz=85640&behoerde=88219038686&gemeinde=684746501674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841400", leaveOnline: "https://serviceportal.komuna.net/putzbrunn/rsp/abmeldunginsausland/start" },
  { ags: "09184141", office: "Gemeinde Sauerlach", query: "plz=82054&behoerde=85441163707&gemeinde=597857987666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841410", leaveOnline: "https://www.buergerservice-portal.de/bayern/sauerlach/bsp_abmeldung_ausland/" },
  { ags: "09184142", office: "Gemeinde Schäftlarn", query: "plz=82069&behoerde=18996717708&gemeinde=681746872666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841420" },
  { ags: "09184144", office: "Gemeinde Straßlach-Dingharting", query: "plz=82064&behoerde=17552166731&gemeinde=664969095666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841440", leaveOnline: "https://serviceportal.komuna.net/strasslachdingharting/rsp/abmeldunginsausland/start" },
  { ags: "09184145", office: "Gemeinde Taufkirchen - Fachbereich Bürgerservice", query: "plz=82024&behoerde=20218814735&gemeinde=530746879666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841450", leaveOnline: "https://serviceportal.komuna.net/taufkirchenbm/rsp/abmeldunginsausland/start" },
  { ags: "09184146", office: "Gemeinde Neubiberg", query: "plz=85579&behoerde=31330314651&gemeinde=483413177674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841460", leaveOnline: "https://www.buergerservice-portal.de/bayern/neubiberg/bsp_abmeldung_ausland/" },
  { ags: "09184147", office: "Gemeinde Unterföhring", query: "plz=85774&behoerde=44329873746&gemeinde=020302041675", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841470" },
  { ags: "09184148", office: "Gemeinde Unterhaching", query: "plz=82008&behoerde=77885427746&gemeinde=513969102666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841480", leaveOnline: "https://www.buergerservice-portal.de/bayern/unterhaching/bsp_abmeldung_ausland/" },
  { ags: "09184149", office: "Stadt Unterschleißheim", query: "plz=85716&behoerde=12107643748&gemeinde=936413156674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1841490" },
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

export function landkreisMuenchenRecords(): HousingRecord[] {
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
