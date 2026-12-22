import type { HousingAction, HousingRecord } from "./housing-coverage";

const CHECKED = "2026-12-21";
const ARRIVAL_WITHHELD = "Die elektronische Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt. Es bleibt die persönliche Anmeldung bei der genannten Stelle.";

type DistrictMunicipality = Readonly<{
  ags: string;
  office: string;
  arrivalUrl: string;
  sameUrl: string;
  leaveUrl: string;
  arrivalTitle: string;
  sameTitle: string;
  leaveTitle: string;
  appointment?: string;
}>;

const DISTRICT: readonly DistrictMunicipality[] = [
  { ags: "08326003", office: "2.3 Bürgerdienste & Zentrale [Stadt Bad Dürrheim]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78073&ags=08326003", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78073&ags=08326003", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78073&ags=08326003", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326005", office: "Bürgerservice [Stadt Blumberg]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78176&ags=08326005", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78176&ags=08326005", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78176&ags=08326005", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326006", office: "Einwohnermeldeamt [Stadt Bräunlingen]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78199&ags=08326006", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78199&ags=08326006", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78199&ags=08326006", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326010", office: "Gemeinde Dauchingen", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78083&ags=08326010", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78083&ags=08326010", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78083&ags=08326010", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326012", office: "Bürgerservice [Stadt Donaueschingen]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78166&ags=08326012", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78166&ags=08326012", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78166&ags=08326012", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326017", office: "Stadt Furtwangen im Schwarzwald", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78120&ags=08326017", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78120&ags=08326017", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78120&ags=08326017", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326020", office: "Gemeinde Gütenbach", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78148&ags=08326020", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78148&ags=08326020", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78148&ags=08326020", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326027", office: "Einwohnermeldeamt [Stadt Hüfingen]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78183&ags=08326027", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78183&ags=08326027", leaveUrl: "https://www.huefingen.de/leistung/Wohnsitz-abmelden-service4337", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326031", office: "Gemeinde Königsfeld im Schwarzwald", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78126&ags=08326031", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78126&ags=08326031", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78126&ags=08326031", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326037", office: "Bürgerbüro [Gemeinde Mönchweiler]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78087&ags=08326037", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78087&ags=08326037", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78087&ags=08326037", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326041", office: "Bürgerbüro [Gemeinde Niedereschach]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78078&ags=08326041", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78078&ags=08326041", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78078&ags=08326041", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326052", office: "Einwohnermeldeamt [Stadt St. Georgen im Schwarzwald]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78112&ags=08326052", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78112&ags=08326052", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78112&ags=08326052", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326054", office: "Gemeinde Schönwald im Schwarzwald", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78141&ags=08326054", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78141&ags=08326054", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78141&ags=08326054", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326055", office: "Gemeinde Schonach im Schwarzwald", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78136&ags=08326055", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78136&ags=08326055", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78136&ags=08326055", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326060", office: "Stadt Triberg im Schwarzwald", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78098&ags=08326060", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78098&ags=08326060", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78098&ags=08326060", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326061", office: "Bürgerservice [Gemeinde Tuningen]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78609&ags=08326061", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78609&ags=08326061", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78609&ags=08326061", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326065", office: "Fachbereich Bürgerservice [Gemeinde Unterkirnach]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78089&ags=08326065", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78089&ags=08326065", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78089&ags=08326065", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326068", office: "Bürgermeisteramt [Stadt Vöhrenbach]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78147&ags=08326068", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78147&ags=08326068", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78147&ags=08326068", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326074", office: "Bürgeramt, Abt. Bürgerservice [Stadt Villingen-Schwenningen]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78050&ags=08326074", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78050&ags=08326074", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78050&ags=08326074", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08326075", office: "Bürgerservice [Gemeinde Brigachtal]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=78086&ags=08326075", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=78086&ags=08326075", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=78086&ags=08326075", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function extras(item: DistrictMunicipality): HousingAction[] {
  return item.appointment ? [{ key: "appointment", kind: "appointment", href: item.appointment }] : [];
}

export function landkreisSchwarzwaldBaarRecords(): HousingRecord[] {
  return DISTRICT.flatMap((item) => {
    const shared = { id: item.ags, ags: item.ags, status: "verified" as const, office: item.office, checked: CHECKED };
    return [
      { ...shared, situation: "arrival" as const, localName: item.arrivalTitle, sourceUrl: item.arrivalUrl, sourceTitle: item.arrivalTitle, actions: [page(item.arrivalUrl)], withheld: ARRIVAL_WITHHELD },
      { ...shared, situation: "same" as const, localName: item.sameTitle, sourceUrl: item.sameUrl, sourceTitle: item.sameTitle, actions: [page(item.sameUrl), ...extras(item)] },
      { ...shared, situation: "other" as const, localName: item.arrivalTitle, sourceUrl: item.arrivalUrl, sourceTitle: item.arrivalTitle, actions: [page(item.arrivalUrl), ...extras(item)] },
      { ...shared, situation: "leave" as const, localName: item.leaveTitle, sourceUrl: item.leaveUrl, sourceTitle: item.leaveTitle, actions: [page(item.leaveUrl), ...extras(item)] },
    ];
  });
}
