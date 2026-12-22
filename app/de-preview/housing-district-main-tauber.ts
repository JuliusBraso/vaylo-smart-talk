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
  { ags: "08128006", office: "Gemeinde Assamstadt", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=97959&ags=08128006", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=97959&ags=08128006", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=97959&ags=08128006", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08128007", office: "Bürgerbüro [Stadt Bad Mergentheim]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=97980&ags=08128007", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=97980&ags=08128007", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=97980&ags=08128007", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08128014", office: "Stadt Boxberg", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=97944&ags=08128014", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=97944&ags=08128014", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=97944&ags=08128014", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08128020", office: "Bürgeramt [Stadt Creglingen]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=97993&ags=08128020", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=97993&ags=08128020", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=97993&ags=08128020", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08128039", office: "Stadt Freudenberg", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=97896&ags=08128039", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=97896&ags=08128039", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=97896&ags=08128039", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08128045", office: "Bürgerbüro/Standesamt [Gemeinde Großrinderfeld]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=97950&ags=08128045", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=97950&ags=08128045", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=97950&ags=08128045", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08128047", office: "Bürgerbüro [Stadt Grünsfeld]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=97947&ags=08128047", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=97947&ags=08128047", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=97947&ags=08128047", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08128058", office: "Gemeinde Igersheim", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=97999&ags=08128058", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=97999&ags=08128058", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=97999&ags=08128058", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08128061", office: "Gemeinde Königheim", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=97953&ags=08128061", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=97953&ags=08128061", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=97953&ags=08128061", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08128064", office: "Bürgerbüro [Stadt Külsheim]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=97900&ags=08128064", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=97900&ags=08128064", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=97900&ags=08128064", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08128082", office: "Stadt Niederstetten", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=97996&ags=08128082", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=97996&ags=08128082", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=97996&ags=08128082", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08128115", office: "303 - Bürgerbüro [Stadt Tauberbischofsheim]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=97941&ags=08128115", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=97941&ags=08128115", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=97941&ags=08128115", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden", appointment: "https://termin-online-buchen.de/live/booking?cfid=000405000496" },
  { ags: "08128126", office: "Bürgerbüro [Stadt Weikersheim]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=97990&ags=08128126", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=97990&ags=08128126", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=97990&ags=08128126", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08128128", office: "Gemeinde Werbach", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=97956&ags=08128128", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=97956&ags=08128128", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=97956&ags=08128128", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08128131", office: "321 Bürgerservice [Stadt Wertheim]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=97877&ags=08128131", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=97877&ags=08128131", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=97877&ags=08128131", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden", appointment: "https://www.wertheim.de/rathaus-und-service/buergerservice/bsz/terminbuchung" },
  { ags: "08128137", office: "Gemeinde Wittighausen", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=97957&ags=08128137", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=97957&ags=08128137", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=97957&ags=08128137", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08128138", office: "Bürgerbüro [Gemeinde Ahorn]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=74744&ags=08128138", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=74744&ags=08128138", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=74744&ags=08128138", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08128139", office: "Bürgerbüro [Stadt Lauda-Königshofen]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=97922&ags=08128139", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=97922&ags=08128139", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=97922&ags=08128139", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function extras(item: DistrictMunicipality): HousingAction[] {
  return item.appointment ? [{ key: "appointment", kind: "appointment", href: item.appointment }] : [];
}

export function landkreisMainTauberRecords(): HousingRecord[] {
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
