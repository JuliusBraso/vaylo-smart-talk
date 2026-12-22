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
  { ags: "08135010", office: "Gemeinde Dischingen", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=89561&ags=08135010", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=89561&ags=08135010", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=89561&ags=08135010", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08135015", office: "Gemeinde Gerstetten", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=89547&ags=08135015", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=89547&ags=08135015", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=89547&ags=08135015", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08135016", office: "Stadt Giengen an der Brenz", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=89537&ags=08135016", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=89537&ags=08135016", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=89537&ags=08135016", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08135019", office: "Bürger- und Standesamt (Bürgeramt) [Stadt Heidenheim]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=89522&ags=08135019", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=89522&ags=08135019", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=89522&ags=08135019", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden", appointment: "https://termin-online-buchen.de/live/booking?cfid=000421000526" },
  { ags: "08135020", office: "Bürgerbüro [Stadt Herbrechtingen]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=89542&ags=08135020", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=89542&ags=08135020", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=89542&ags=08135020", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08135021", office: "Gemeinde Hermaringen", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=89568&ags=08135021", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=89568&ags=08135021", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=89568&ags=08135021", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08135025", office: "Gemeinde Königsbronn", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=89551&ags=08135025", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=89551&ags=08135025", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=89551&ags=08135025", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08135026", office: "Gemeinde Nattheim", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=89564&ags=08135026", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=89564&ags=08135026", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=89564&ags=08135026", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08135027", office: "Hauptverwaltung [Stadt Niederstotzingen]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/6020109?plz=89168&ags=08135027", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=89168&ags=08135027", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=89168&ags=08135027", arrivalTitle: "Wohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08135031", office: "Gemeinde Sontheim an der Brenz", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=89567&ags=08135031", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=89567&ags=08135031", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=89567&ags=08135031", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
  { ags: "08135032", office: "Bürgerbüro [Gemeinde Steinheim am Albuch]", arrivalUrl: "https://www.service-bw.de/zufi/leistungen/112?plz=89555&ags=08135032", sameUrl: "https://www.service-bw.de/zufi/leistungen/884?plz=89555&ags=08135032", leaveUrl: "https://www.service-bw.de/zufi/leistungen/344?plz=89555&ags=08135032", arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden", sameTitle: "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden", leaveTitle: "Wohnsitz abmelden" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function extras(item: DistrictMunicipality): HousingAction[] {
  return item.appointment ? [{ key: "appointment", kind: "appointment", href: item.appointment }] : [];
}

export function landkreisHeidenheimRecords(): HousingRecord[] {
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
