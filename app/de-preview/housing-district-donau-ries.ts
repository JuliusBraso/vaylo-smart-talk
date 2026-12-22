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
  { ags: "09779111", office: "Verwaltungsgemeinschaft Ries", query: "plz=86733&behoerde=25997718492&gemeinde=083968612677", leaveOnline: "https://formular.komuna.net/intelliform/forms/ries/verwaltung/pool/abmeldung-ausland/index?x=7668493" },
  { ags: "09779112", office: "Verwaltungsgemeinschaft Ries", query: "plz=86735&behoerde=95775474496&gemeinde=100746389677", leaveOnline: "https://formular.komuna.net/intelliform/forms/ries/verwaltung/pool/abmeldung-ausland/index?x=7668493" },
  { ags: "09779115", office: "Gemeinde Asbach-Bäumenheim - Sachgebiet 15 - Bürgerbüro, Ausweis-, Pass- und Melderecht", query: "plz=86663&behoerde=64219906499&gemeinde=513524194676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7791150", leaveOnline: "https://serviceportal.komuna.net/asbachbaeumenheim/rsp/abmeldunginsausland/start" },
  { ags: "09779117", office: "Verwaltungsgemeinschaft Oettingen i.Bay. - Einwohnerwesen", query: "plz=86736&behoerde=99108784501&gemeinde=134301943677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7791979", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgoettingen/bsp_abmeldung_ausland/" },
  { ags: "09779126", office: "Verwaltungsgemeinschaft Monheim - Bürgerbüro (mit Einwohnermelde-, Pass- und Ordnungsamt)", query: "plz=86675&behoerde=63442017523&gemeinde=630968633676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7791869", leaveOnline: "https://formular.komuna.net/intelliform/forms/monheim/verwaltung/pool/abmeldung-ausland/index?x=7668413" },
  { ags: "09779129", office: "Verwaltungsgemeinschaft Monheim - Bürgerbüro (mit Einwohnermelde-, Pass- und Ordnungsamt)", query: "plz=86653&behoerde=84219766529&gemeinde=429635309676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7791869", leaveOnline: "https://formular.komuna.net/intelliform/forms/monheim/verwaltung/pool/abmeldung-ausland/index?x=7668413" },
  { ags: "09779130", office: "Verwaltungsgemeinschaft Ries", query: "plz=86738&behoerde=51330874530&gemeinde=151079720677", leaveOnline: "https://formular.komuna.net/intelliform/forms/ries/verwaltung/pool/abmeldung-ausland/index?x=7668493" },
  { ags: "09779131", office: "Große Kreisstadt Donauwörth", query: "plz=86609&behoerde=85220109455&gemeinde=312190870676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7791310", leaveOnline: "https://www.buergerservice-portal.de/bayern/donauwoerth/bsp_abmeldung_ausland/" },
  { ags: "09779136", office: "Verwaltungsgemeinschaft Ries", query: "plz=86739&behoerde=56664170538&gemeinde=167857497677", leaveOnline: "https://formular.komuna.net/intelliform/forms/ries/verwaltung/pool/abmeldung-ausland/index?x=7668493" },
  { ags: "09779138", office: "Verwaltungsgemeinschaft Oettingen i.Bay. - Einwohnerwesen", query: "plz=86741&behoerde=92219710541&gemeinde=184635274677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7791979", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgoettingen/bsp_abmeldung_ausland/" },
  { ags: "09779146", office: "Verwaltungsgemeinschaft Ries", query: "plz=86735&behoerde=35108532556&gemeinde=117524166677", leaveOnline: "https://formular.komuna.net/intelliform/forms/ries/verwaltung/pool/abmeldung-ausland/index?x=7668493" },
  { ags: "09779147", office: "Gemeinde Fremdingen - Einwohnermeldeamt", query: "plz=86742&behoerde=02886302558&gemeinde=201413051677", leaveOnline: "https://serviceportal.komuna.net/fremdingen/rsp/abmeldunginsausland/start" },
  { ags: "09779148", office: "Verwaltungsgemeinschaft Wemding - Einwohnermeldeamt", query: "plz=86681&behoerde=87441849559&gemeinde=698079741676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7792289", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwemding/bsp_abmeldung_ausland/" },
  { ags: "09779149", office: "Verwaltungsgemeinschaft Rain", query: "plz=86682&behoerde=57219605564&gemeinde=714857518676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7792019", leaveOnline: "https://serviceportal.komuna.net/rainalech/rsp/abmeldunginsausland/start" },
  { ags: "09779154", office: "Verwaltungsgemeinschaft Oettingen i.Bay. - Einwohnerwesen", query: "plz=86744&behoerde=67886197580&gemeinde=218190828677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7791979", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgoettingen/bsp_abmeldung_ausland/" },
  { ags: "09779155", office: "Stadt Harburg (Schwaben) - Amt für öffentliche Sicherheit und Ordnung", query: "plz=86655&behoerde=63664471473&gemeinde=463190863676", leaveOnline: "https://serviceportal.komuna.net/harburg/rsp/abmeldunginsausland/start" },
  { ags: "09779162", office: "Verwaltungsgemeinschaft Ries", query: "plz=86745&behoerde=42330587592&gemeinde=234968605677", leaveOnline: "https://formular.komuna.net/intelliform/forms/ries/verwaltung/pool/abmeldung-ausland/index?x=7668493" },
  { ags: "09779163", office: "Verwaltungsgemeinschaft Rain", query: "plz=86684&behoerde=77886127595&gemeinde=731635295676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7792019", leaveOnline: "https://serviceportal.komuna.net/rainalech/rsp/abmeldunginsausland/start" },
  { ags: "09779167", office: "Verwaltungsgemeinschaft Wemding - Einwohnermeldeamt", query: "plz=86685&behoerde=62441674597&gemeinde=748413072676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7792289", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwemding/bsp_abmeldung_ausland/" },
  { ags: "09779169", office: "Markt Kaisheim - Einwohnermeldeamt", query: "plz=86687&behoerde=00663862605&gemeinde=765190849676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7791690", leaveOnline: "https://serviceportal.komuna.net/kaisheim/rsp/abmeldunginsausland/start" },
  { ags: "09779176", office: "Verwaltungsgemeinschaft Wallerstein - Einwohnermeldeamt", query: "plz=86747&behoerde=01885959632&gemeinde=251746382677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7792249", leaveOnline: "https://serviceportal.komuna.net/wallerstein/rsp/abmeldunginsausland/start" },
  { ags: "09779177", office: "Verwaltungsgemeinschaft Wallerstein - Einwohnermeldeamt", query: "plz=86748&behoerde=05219269637&gemeinde=268524159677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7792249", leaveOnline: "https://serviceportal.komuna.net/wallerstein/rsp/abmeldunginsausland/start" },
  { ags: "09779178", office: "Gemeinde Marxheim", query: "plz=86688&behoerde=56219262638&gemeinde=781968626676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7791780", leaveOnline: "https://serviceportal.komuna.net/marxheim/rsp/abmeldunginsausland/start" },
  { ags: "09779180", office: "Verwaltungsgemeinschaft Oettingen i.Bay. - Einwohnerwesen", query: "plz=86750&behoerde=07219255640&gemeinde=285301936677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7791979", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgoettingen/bsp_abmeldung_ausland/" },
  { ags: "09779181", office: "Gemeinde Mertingen", query: "plz=86690&behoerde=74997025641&gemeinde=798746403676" },
  { ags: "09779184", office: "Verwaltungsgemeinschaft Ries", query: "plz=86751&behoerde=27997004646&gemeinde=302079713677", leaveOnline: "https://formular.komuna.net/intelliform/forms/ries/verwaltung/pool/abmeldung-ausland/index?x=7668493" },
  { ags: "09779185", office: "Gemeinde Möttingen - Einwohnermeldewesen", query: "plz=86753&behoerde=95774774647&gemeinde=318857490677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7791850", leaveOnline: "https://serviceportal.komuna.net/moettingen/rsp/abmeldunginsausland/start" },
  { ags: "09779186", office: "Verwaltungsgemeinschaft Monheim - Bürgerbüro (mit Einwohnermelde-, Pass- und Ordnungsamt)", query: "plz=86653&behoerde=70997753484&gemeinde=446413086676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7791869", leaveOnline: "https://formular.komuna.net/intelliform/forms/monheim/verwaltung/pool/abmeldung-ausland/index?x=7668413" },
  { ags: "09779187", office: "Verwaltungsgemeinschaft Rain", query: "plz=86692&behoerde=46774767649&gemeinde=815524180676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7792019", leaveOnline: "https://serviceportal.komuna.net/rainalech/rsp/abmeldunginsausland/start" },
  { ags: "09779188", office: "Verwaltungsgemeinschaft Oettingen i.Bay. - Einwohnerwesen", query: "plz=86754&behoerde=13219213649&gemeinde=335635267677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7791979", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgoettingen/bsp_abmeldung_ausland/" },
  { ags: "09779192", office: "Verwaltungsgemeinschaft Rain", query: "plz=86694&behoerde=68885840657&gemeinde=832301957676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7792019", leaveOnline: "https://serviceportal.komuna.net/rainalech/rsp/abmeldunginsausland/start" },
  { ags: "09779194", office: "Große Kreisstadt Nördlingen - 031 Ordnungswesen, Einwohnerwesen", query: "plz=86720&behoerde=21331084485&gemeinde=050413058677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7791942" },
  { ags: "09779196", office: "Gemeinde Oberndorf a.Lech - Meldestelle", query: "plz=86698&behoerde=72885812663&gemeinde=899413065676" },
  { ags: "09779197", office: "Verwaltungsgemeinschaft Oettingen i.Bay. - Einwohnerwesen", query: "plz=86732&behoerde=54886638485&gemeinde=067190835677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7791979", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgoettingen/bsp_abmeldung_ausland/" },
  { ags: "09779198", office: "Verwaltungsgemeinschaft Wemding - Einwohnermeldeamt", query: "plz=86700&behoerde=44663554671&gemeinde=916190842676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7792289", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwemding/bsp_abmeldung_ausland/" },
  { ags: "09779201", office: "Stadt Rain - Bürgeramt", query: "plz=86641&behoerde=05219969486&gemeinde=362524201676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7792011", leaveOnline: "https://serviceportal.komuna.net/rain_stadt/rsp/abmeldunginsausland/start" },
  { ags: "09779203", office: "Verwaltungsgemeinschaft Ries", query: "plz=86756&behoerde=58663456692&gemeinde=352413044677", leaveOnline: "https://formular.komuna.net/intelliform/forms/ries/verwaltung/pool/abmeldung-ausland/index?x=7668493" },
  { ags: "09779206", office: "Verwaltungsgemeinschaft Monheim - Bürgerbüro (mit Einwohnermelde-, Pass- und Ordnungsamt)", query: "plz=86703&behoerde=62663428698&gemeinde=949746396676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7791869", leaveOnline: "https://formular.komuna.net/intelliform/forms/monheim/verwaltung/pool/abmeldung-ausland/index?x=7668413" },
  { ags: "09779217", office: "Verwaltungsgemeinschaft Monheim - Bürgerbüro (mit Einwohnermelde-, Pass- und Ordnungsamt)", query: "plz=86704&behoerde=19552152734&gemeinde=966524173676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7791869", leaveOnline: "https://formular.komuna.net/intelliform/forms/monheim/verwaltung/pool/abmeldung-ausland/index?x=7668413" },
  { ags: "09779218", office: "Gemeinde Tapfheim - Einwohnermeldeamt, Passamt, Soziale Angelegenheiten", query: "plz=86660&behoerde=69885483734&gemeinde=496746417676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7792180", leaveOnline: "https://serviceportal.komuna.net/tapfheim/rsp/abmeldunginsausland/start" },
  { ags: "09779224", office: "Verwaltungsgemeinschaft Wallerstein - Einwohnermeldeamt", query: "plz=86757&behoerde=50996493756&gemeinde=369190821677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7792249", leaveOnline: "https://serviceportal.komuna.net/wallerstein/rsp/abmeldunginsausland/start" },
  { ags: "09779226", office: "Verwaltungsgemeinschaft Ries", query: "plz=86759&behoerde=02663148759&gemeinde=385968598677", leaveOnline: "https://formular.komuna.net/intelliform/forms/ries/verwaltung/pool/abmeldung-ausland/index?x=7668493" },
  { ags: "09779228", office: "Verwaltungsgemeinschaft Wemding - Einwohnermeldeamt", query: "plz=86650&behoerde=05886631487&gemeinde=412857532676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7792289", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwemding/bsp_abmeldung_ausland/" },
  { ags: "09779231", office: "Verwaltungsgemeinschaft Wemding - Einwohnermeldeamt", query: "plz=86709&behoerde=95885301773&gemeinde=033635281677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7792289", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwemding/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisDonauRiesRecords(): HousingRecord[] {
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
