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
  { ags: "08237002", office: "Stadt Alpirsbach", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72275&ags=08237002", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72275&ags=08237002", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72275&ags=08237002", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08237004", office: "Ordnungsamt / Bürgerbüro [Gemeinde Baiersbronn]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/6025975?plz=72270&ags=08237004", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72270&ags=08237004", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72270&ags=08237004", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08237019", office: "Einwohnermeldeamt / Passamt [Stadt Dornstetten]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72280&ags=08237019", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72280&ags=08237019", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72280&ags=08237019", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08237024", office: "Gemeinde Empfingen", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72186&ags=08237024", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72186&ags=08237024", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72186&ags=08237024", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08237027", office: "Gemeinde Eutingen im Gäu", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72184&ags=08237027", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72184&ags=08237027", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72184&ags=08237027", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08237028", office: "Bürgerdienste [Stadt Freudenstadt]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72250&ags=08237028", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72250&ags=08237028", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72250&ags=08237028", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08237030", office: "Gemeinde Glatten", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72293&ags=08237030", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72293&ags=08237030", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72293&ags=08237030", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08237032", office: "Gemeinde Grömbach", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72294&ags=08237032", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72294&ags=08237032", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72294&ags=08237032", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08237040", office: "Bürgerbüro [Stadt Horb am Neckar]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72160&ags=08237040", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72160&ags=08237040", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72160&ags=08237040", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08237045", office: "Bürgerbüro [Gemeinde Loßburg]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72290&ags=08237045", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72290&ags=08237045", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72290&ags=08237045", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08237054", office: "Gemeinde Pfalzgrafenweiler", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72285&ags=08237054", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72285&ags=08237054", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72285&ags=08237054", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08237061", office: "Hauptamt [Gemeinde Schopfloch]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72296&ags=08237061", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72296&ags=08237061", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72296&ags=08237061", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08237072", office: "Gemeinde Wörnersberg", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72299&ags=08237072", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72299&ags=08237072", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72299&ags=08237072", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08237073", office: "Gemeinde Seewald", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72297&ags=08237073", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72297&ags=08237073", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72297&ags=08237073", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08237074", office: "Bürgerbüro [Gemeinde Waldachtal]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=72178&ags=08237074", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=72178&ags=08237074", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=72178&ags=08237074", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08237075", office: "Gemeinde Bad Rippoldsau-Schapbach", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=77776&ags=08237075", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=77776&ags=08237075", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=77776&ags=08237075", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function extras(item: DistrictMunicipality): HousingAction[] {
  return item.appointment ? [{ key: "appointment", kind: "appointment", href: item.appointment }] : [];
}

export function landkreisFreudenstadtRecords(): HousingRecord[] {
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
