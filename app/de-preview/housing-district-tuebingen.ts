import type { HousingAction, HousingRecord } from "./housing-coverage";

const CHECKED = "2026-12-19";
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
  { ags: "08416006", office: "Bürgerservice [Gemeinde Bodelshausen]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72411&ags=08416006", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72411&ags=08416006", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72411&ags=08416006", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08416009", office: "Gemeinde Dettenhausen", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72135&ags=08416009", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72135&ags=08416009", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72135&ags=08416009", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08416011", office: "Gemeinde Dußlingen", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72144&ags=08416011", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72144&ags=08416011", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72144&ags=08416011", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08416015", office: "Einwohnermelde-, Pass- und Ausweiswesen, Gewerbe [Gemeinde Gomaringen]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72810&ags=08416015", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72810&ags=08416015", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72810&ags=08416015", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08416018", office: "Hauptamt [Gemeinde Hirrlingen]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72145&ags=08416018", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72145&ags=08416018", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72145&ags=08416018", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08416022", office: "Gemeinde Kirchentellinsfurt", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72138&ags=08416022", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72138&ags=08416022", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72138&ags=08416022", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08416023", office: "Ordnungsamt [Gemeinde Kusterdingen]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72127&ags=08416023", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72127&ags=08416023", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72127&ags=08416023", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08416025", office: "Bürgerbüro [Stadt Mössingen]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72116&ags=08416025", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72116&ags=08416025", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72116&ags=08416025", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08416026", office: "Bürgerbüro [Gemeinde Nehren]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72147&ags=08416026", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72147&ags=08416026", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72147&ags=08416026", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08416031", office: "Bürgerbüro [Gemeinde Ofterdingen]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72131&ags=08416031", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72131&ags=08416031", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72131&ags=08416031", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08416036", office: "Abteilung Bürgerservice [Stadt Rottenburg am Neckar]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72108&ags=08416036", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72108&ags=08416036", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72108&ags=08416036", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08416041", office: "Bürgerbüro Stadtmitte", arrivalUrl: "https://www.tuebingen.de/verwaltung/verfahren/anmeldung_wohnsitz", sameUrl: "https://www.tuebingen.de/verwaltung/verfahren/ummeldung_innerhalb_gemeinde", leaveUrl: "https://www.tuebingen.de/verwaltung/verfahren/abmeldung_bei_meldebehoerde", arrivalTitle: "Anmeldung in Tübingen", sameTitle: "Ummeldung innerhalb von Tübingen", leaveTitle: "Wohnsitz abmelden", appointment: "https://tempus-termine.com/termine/index.php?anlagennr=107&anwendung=1&allestandorte=1" },
  { ags: "08416048", office: "Bürgerbüro [Gemeinde Ammerbuch]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72119&ags=08416048", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72119&ags=08416048", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72119&ags=08416048", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08416049", office: "Gemeinde Neustetten", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72149&ags=08416049", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72149&ags=08416049", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72149&ags=08416049", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08416050", office: "Bürgerbüro und Gewerbeamt [Gemeinde Starzach]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72181&ags=08416050", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72181&ags=08416050", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72181&ags=08416050", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function extras(item: DistrictMunicipality): HousingAction[] {
  return item.appointment ? [{ key: "appointment", kind: "appointment", href: item.appointment }] : [];
}

export function landkreisTuebingenRecords(): HousingRecord[] {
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
