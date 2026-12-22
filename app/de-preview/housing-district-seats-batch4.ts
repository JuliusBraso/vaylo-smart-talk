import type { HousingAction, HousingActionKind, HousingLocaleText, HousingRecord } from "./housing-coverage";

const CHECKED = "2026-12-22";
const ARRIVAL_WITHHELD =
  "Die elektronische Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt. Es bleibt die persönliche Anmeldung bei der genannten Stelle.";

const INFO_ARRIVAL: HousingLocaleText = {
  de: "Informationen zur Anmeldung öffnen",
  sk: "Otvoriť informácie o prihlásení",
  en: "Open registration information",
};
const INFO_SAME: HousingLocaleText = {
  de: "Informationen zur Ummeldung öffnen",
  sk: "Otvoriť informácie o prehlásení v tom istom meste",
  en: "Open intra-city reregistration information",
};
const INFO_OTHER: HousingLocaleText = {
  de: "Informationen zur Anmeldung der neuen Adresse öffnen",
  sk: "Otvoriť informácie o prihlásení novej adresy",
  en: "Open information on registering the new address",
};
const INFO_LEAVE: HousingLocaleText = {
  de: "Informationen zur Abmeldung öffnen",
  sk: "Otvoriť informácie o odhlásení",
  en: "Open deregistration information",
};
const APPOINTMENT: HousingLocaleText = {
  de: "Terminreservierung öffnen",
  sk: "Otvoriť rezerváciu termínu",
  en: "Open appointment booking",
};
const PDF_LEAVE: HousingLocaleText = {
  de: "Abmeldeformular öffnen (PDF)",
  sk: "Otvoriť tlačivo na odhlásenie (PDF)",
  en: "Open the deregistration form (PDF)",
};
const ONLINE_LEAVE: HousingLocaleText = {
  de: "Online-Abmeldung ins Ausland öffnen",
  sk: "Otvoriť online odhlásenie do zahraničia",
  en: "Open online deregistration when moving abroad",
};

type CityPages = Readonly<{
  id: string;
  ags: string;
  office: string;
  arrivalUrl: string;
  sameUrl?: string;
  otherUrl: string;
  leaveUrl?: string;
  arrivalTitle: string;
  sameTitle?: string;
  otherTitle: string;
  leaveTitle?: string;
  arrivalKind?: HousingActionKind;
  arrivalLabel?: HousingLocaleText;
  sameKind?: HousingActionKind;
  sameLabel?: HousingLocaleText;
  otherKind?: HousingActionKind;
  otherLabel?: HousingLocaleText;
  leaveKind?: HousingActionKind;
  leaveLabel?: HousingLocaleText;
  arrivalWithheld?: string;
  leaveWithheld?: string;
}>;

function page(href: string, label: HousingLocaleText, kind: HousingActionKind = "information"): HousingAction {
  return { key: "page", kind, href, label };
}

const BORKEN_BOOK =
  "https://kreisstadt-borken.saas.smartcjm.com/m/stadt-borken/extern/calendar/?uid=fb578106-88a5-469c-830c-9bdd5c314dec";
const HEINSBERG_BOOK =
  "https://stadt-heinsberg.saas.smartcjm.com/m/einwohnermeldeamt/extern/calendar/?uid=782429b9-5678-4af7-96f4-3765bfe08e0a";
const WISMAR_BOOK = "https://tevis-online.mvnet.de/wismar/select2?md=1";
const AURICH_BOOK = "https://termine-reservieren.de/termine/stadt-aurich/select2?md=1";
const EBERSWALDE_BOOK = "https://termine-reservieren.de/termine/stadt-eberswalde/select2?md=1";
const NORDHAUSEN_BOOK = "https://tevis.svndh.de/select2?md=2";
const COESFELD_BOOK =
  "https://stadt-coesfeld.saas.smartcjm.com/m/rathaus/extern/calendar/?uid=9393cdcf-9682-41b5-bcc0-645c49c5ba19";
const WARENDORF_BOOK = "https://warendorf.meinenterminvereinbaren.de/";
const SAARLOUIS_BOOK = "https://www.etermin.net/rathaussaarlouis";

const CITIES: readonly CityPages[] = [
  {
    id: "borken",
    ags: "05554012",
    office: "Bürgerbüro der Stadt Borken, Im Piepershagen 17",
    arrivalUrl: BORKEN_BOOK,
    sameUrl: "https://www.borken.de/de/Leichte-Sprache/Wohnsitz/Wohnsitz-zu-einer-anderen-Adresse-in-Borken-ummelden.php",
    otherUrl: "https://www.borken.de/de/optigov/?ansicht=dienstleistung&eintrag=73",
    leaveUrl: "https://www.borken.de/de/Leichte-Sprache/Wohnsitz/Wohnsitz-in-Borken-abmelden.php",
    arrivalTitle: "Zuzug aus dem Ausland",
    sameTitle: "Wohnsitz zu einer anderen Adresse in Borken ummelden",
    otherTitle: "Führung des Melderegisters Anmelden",
    leaveTitle: "Wohnsitz in Borken abmelden",
    arrivalKind: "appointment",
    arrivalLabel: APPOINTMENT,
    arrivalWithheld:
      "Die Terminbuchung führt den eigenen Anlass „Zuzug aus dem Ausland“. Die Online-Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "heinsberg",
    ags: "05370016",
    office: "Ordnungsamt – Sachgebiet Einwohnermeldewesen der Stadt Heinsberg, Apfelstraße 60",
    arrivalUrl: "https://service.heinsberg.de/detail/-/vr-bis-detail/dienstleistung/9032/show",
    sameUrl: "https://service.heinsberg.de/detail/-/vr-bis-detail/dienstleistung/9032/show",
    otherUrl: "https://service.heinsberg.de/detail/-/vr-bis-detail/dienstleistung/9032/show",
    leaveUrl: HEINSBERG_BOOK,
    arrivalTitle: "An-, Ab- oder Ummeldung (Wohnsitz)",
    sameTitle: "An-, Ab- oder Ummeldung (Wohnsitz)",
    otherTitle: "An-, Ab- oder Ummeldung (Wohnsitz)",
    leaveTitle: "Wohnsitz an- , um- bzw. abmelden",
    leaveKind: "appointment",
    leaveLabel: APPOINTMENT,
    arrivalWithheld:
      "Bei einem erstmaligen Zuzug aus dem Ausland müssen alle Familienmitglieder anwesend sein. Die elektronische Wohnsitzanmeldung ab 1. November 2026 ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "wismar",
    ags: "13074087",
    office: "BürgerServiceCenter der Hansestadt Wismar, Stadthaus, Am Markt 11",
    arrivalUrl: WISMAR_BOOK,
    sameUrl: WISMAR_BOOK,
    otherUrl: WISMAR_BOOK,
    leaveUrl:
      "https://www.wismar.de/B%C3%BCrgerservice/Dienstleistungen-nach-Kategorien/Hauptwohnung-abmelden.php?FID=2634.1179.1&ModID=10",
    arrivalTitle: "Wohnsitzanmeldung/Ummeldung",
    sameTitle: "Wohnsitzanmeldung/Ummeldung",
    otherTitle: "Wohnsitzanmeldung/Ummeldung",
    leaveTitle: "Hauptwohnung abmelden",
    arrivalKind: "appointment",
    arrivalLabel: APPOINTMENT,
    sameKind: "appointment",
    sameLabel: APPOINTMENT,
    otherKind: "appointment",
    otherLabel: APPOINTMENT,
    arrivalWithheld:
      "Die Terminbuchung nennt den Zuzug aus dem Ausland nach Wismar. Die Online-Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "gifhorn",
    ags: "03151009",
    office: "Bürgerbüro der Stadt Gifhorn, Marktplatz 1",
    arrivalUrl: "https://service.stadt-gifhorn.de/dienstleistungen/-/egov-bis-detail/dienstleistung/23600/show",
    sameUrl: "https://service.stadt-gifhorn.de/dienstleistungen/-/egov-bis-detail/dienstleistung/2451/show",
    otherUrl: "https://service.stadt-gifhorn.de/dienstleistungen/-/egov-bis-detail/dienstleistung/23600/show",
    leaveUrl: "https://service.stadt-gifhorn.de/dienstleistungen/-/egov-bis-detail/dienstleistung/19520/show",
    arrivalTitle: "Wohnen - Hauptwohnsitz anmelden",
    sameTitle: "Wohnen - Wohnsitz ummelden (Umzug in Gifhorn)",
    otherTitle: "Wohnen - Hauptwohnsitz anmelden",
    leaveTitle: "Wohnsitz - Abmeldung ins Ausland",
    arrivalWithheld:
      "Für aus dem Ausland zugezogene Personen nennt die Seite die letzte Wohnanschrift in Deutschland. Der Onlinedienst verlangt Onlineausweis, BundID und AusweisApp und ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "aurich",
    ags: "03452001",
    office: "Bürgerbüro der Stadt Aurich, Bürgermeister-Hippen-Platz 1",
    arrivalUrl: AURICH_BOOK,
    sameUrl: AURICH_BOOK,
    otherUrl:
      "https://service.niedersachsen.de/detail?ags=03452001&areaId=32307&infotype=0&ouId=454393270&pstCatId=454393270&pstGroupId=&pstId=8664121",
    leaveUrl: "https://service.niedersachsen.de/detail?ags=03452001&areaId=32307&infotype=0&pstId=312777667",
    arrivalTitle: "Anmeldung aus dem Ausland",
    sameTitle: "Ummeldung innerhalb von Aurich",
    otherTitle: "Hauptwohnsitz anmelden",
    leaveTitle: "Wohnsitz Abmeldung des Hauptwohnsitzes",
    arrivalKind: "appointment",
    arrivalLabel: APPOINTMENT,
    sameKind: "appointment",
    sameLabel: APPOINTMENT,
    arrivalWithheld:
      "Die Terminbuchung führt „Anmeldung aus dem Ausland“ und verlangt ein Anliegen je Person. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt. Das Landesportal kann vor dem Öffnen eine Sicherheitsprüfung (ALTCHA) anzeigen.",
    leaveWithheld: "Das Landesportal kann vor dem Öffnen eine Sicherheitsprüfung (ALTCHA) anzeigen.",
  },
  {
    id: "siegburg",
    ags: "05382060",
    office: "Bürgerservice der Kreisstadt Siegburg, Nogenter Platz 10",
    arrivalUrl: "https://siegburg.de/buergerservice-views/leistungen/NRW:entry:41725-VLR/wohnsitz-anmelden/",
    sameUrl: "https://siegburg.de/buergerservice-views/leistungen/NRW:entry:41731-VLR/wohnsitz-ummelden/",
    otherUrl: "https://siegburg.de/buergerservice-views/leistungen/NRW:entry:41725-VLR/wohnsitz-anmelden/",
    leaveUrl: "https://siegburg.de/buergerservice-views/leistungen/NRW:entry:41716-VLR/wohnsitz-abmelden/",
    arrivalTitle: "Wohnsitz anmelden",
    sameTitle: "Wohnsitz ummelden",
    otherTitle: "Wohnsitz anmelden",
    leaveTitle: "Wohnsitz abmelden",
    arrivalWithheld:
      "Die Anmeldung gilt bei Zuzug aus einer anderen Gemeinde oder aus dem Ausland. Die Wohnsitzmeldung über BundID ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "eberswalde",
    ags: "12060052",
    office: "Bürgeramt der Stadt Eberswalde, Breite Straße 41–44",
    arrivalUrl: EBERSWALDE_BOOK,
    sameUrl: "https://www.eberswalde.de/buergerservice/dienstleistungen",
    otherUrl: "https://www.eberswalde.de/buergerservice/dienstleistungen",
    leaveUrl: "https://www.eberswalde.de/downloads/Pass-und-Meldewesen/Abmeldung-ins-Ausland.pdf",
    arrivalTitle: "Anmeldung (aus dem Ausland)",
    sameTitle: "Dienstleistungen",
    otherTitle: "Dienstleistungen",
    leaveTitle: "Abmeldung ins Ausland",
    arrivalKind: "appointment",
    arrivalLabel: APPOINTMENT,
    leaveKind: "pdf",
    leaveLabel: PDF_LEAVE,
    arrivalWithheld:
      "Die Terminbuchung führt den eigenen Anlass „Anmeldung (aus dem Ausland)“. Die Seite Dienstleistungen bleibt der Weg für die Ummeldung innerhalb der Stadt und den Zuzug von außerhalb.",
  },
  {
    id: "freiberg",
    ags: "14522180",
    office: "Pass- und Meldebehörde der Stadt Freiberg, Obermarkt 21",
    arrivalUrl: "https://amt24.sachsen.de/zufi/leistungen/6007623?plz=09599&ags=14522180",
    sameUrl:
      "https://www.freiberg.de/stadt-und-buerger/buergerservice/anliegen-von-a-z/meldebehoerde-anmeldung-umzug-innerhalb-der-gemeinde",
    otherUrl:
      "https://www.freiberg.de/stadt-und-buerger/buergerservice/anliegen-von-a-z/meldebehoerde-anmeldung-umzug-in-eine-andere-gemeinde",
    leaveUrl: "https://www.freiberg.de/stadt-und-buerger/buergerservice/anliegen-von-a-z/abmeldung-bei-der-meldebehoerde",
    arrivalTitle: "Wohnsitz – alleinige Wohnung oder Hauptwohnung anmelden",
    sameTitle: "Ummeldung bei der Meldebehörde (Umzug innerhalb der Gemeinde)",
    otherTitle: "Anmeldung bei der Meldebehörde (Umzug aus einer anderen Gemeinde)",
    leaveTitle: "Abmeldung bei der Meldebehörde",
    arrivalWithheld:
      "Amt24 nennt für Freiberg bei Zuzug aus dem Ausland die letzte Wohnanschrift in Deutschland. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "nordhausen",
    ags: "16062041",
    office: "Bürgerservice der Stadt Nordhausen, Markt 1",
    arrivalUrl: NORDHAUSEN_BOOK,
    sameUrl: NORDHAUSEN_BOOK,
    otherUrl: NORDHAUSEN_BOOK,
    leaveUrl: "https://www.binfo.de/buergerdienste/app/m/stadt-nordhausen/abmeldunghawaw",
    arrivalTitle: "Anmeldung des Wohnsitzes",
    sameTitle: "Ummeldung innerhalb von Nordhausen",
    otherTitle: "Anmeldung des Wohnsitzes",
    leaveTitle: "Abmeldung ins Ausland",
    arrivalKind: "appointment",
    arrivalLabel: APPOINTMENT,
    sameKind: "appointment",
    sameLabel: APPOINTMENT,
    otherKind: "appointment",
    otherLabel: APPOINTMENT,
    leaveKind: "online",
    leaveLabel: ONLINE_LEAVE,
    arrivalWithheld:
      "Die Terminbuchung unterscheidet „Anmeldung des Wohnsitzes (deutsche Staatsangehörige)“ und „Anmeldung des Wohnsitzes (ausländische Staatsangehörige)“. Die Wahl bleibt bei der antragstellenden Person. Die städtischen Leistungsseiten endeten auf 404.",
    leaveWithheld:
      "Der Online-Antrag „Abmeldung ins Ausland“ verlangt den Identitätsnachweis mit Ausweis und Onlinefunktion oder BundID; ohne BundID ist die Gastanmeldung mit Ausweisdaten möglich.",
  },
  {
    id: "pirna",
    ags: "14628270",
    office: "Bürgerbüro der Stadt Pirna, Am Markt 1/2",
    arrivalUrl: "https://amt24.sachsen.de/zufi/leistungen/6007623?plz=01796&ags=14628270",
    sameUrl: "https://amt24.sachsen.de/zufi/leistungen/6000045?plz=01796&ags=14628270",
    otherUrl: "https://www.pirna.de/rathaus-online/dienstleistungen-a-z/wohnsitzanmeldung/",
    leaveUrl: "https://amt24.sachsen.de/zufi/leistungen/6000886?plz=01796&ags=14628270",
    arrivalTitle: "Wohnsitz – alleinige Wohnung oder Hauptwohnung anmelden",
    sameTitle: "Meldebehörde, Anmeldung (Umzug innerhalb der Gemeinde)",
    otherTitle: "Wohnsitzanmeldung",
    leaveTitle: "Meldebehörde, Abmeldung (Nebenwohnung, Umzug ins Ausland)",
    arrivalWithheld:
      "Amt24 nennt für Pirna bei Zuzug aus dem Ausland die letzte Wohnanschrift in Deutschland. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "mettmann",
    ags: "05158024",
    office: "Bürgerservice der Kreisstadt Mettmann, Neanderstraße 85",
    arrivalUrl:
      "https://www.mettmann.de/web/organisationsaufbau/dezernat-1/rechts-und-ordnungsamt/buergerservice/an-ab-und-ummeldungen/",
    sameUrl:
      "https://www.mettmann.de/web/organisationsaufbau/dezernat-1/rechts-und-ordnungsamt/buergerservice/an-ab-und-ummeldungen/",
    otherUrl:
      "https://www.mettmann.de/web/organisationsaufbau/dezernat-1/rechts-und-ordnungsamt/buergerservice/an-ab-und-ummeldungen/",
    arrivalTitle: "An-, Ab- und Ummeldungen",
    sameTitle: "An-, Ab- und Ummeldungen",
    otherTitle: "An-, Ab- und Ummeldungen",
    leaveUrl:
      "https://www.mettmann.de/web/organisationsaufbau/dezernat-1/rechts-und-ordnungsamt/buergerservice/an-ab-und-ummeldungen/",
    leaveTitle: "Abmeldung",
    arrivalWithheld:
      "Bei Zuzügen aus dem Ausland müssen alle Personen persönlich vorsprechen.",
  },
  {
    id: "pirmasens",
    ags: "07317000",
    office: "Bürgerservice und Standesamt der Stadt Pirmasens, Exerzierplatzstraße 17",
    arrivalUrl: "https://www.pirmasens.de/buergerservice/leistungen/RLP:entry:8967090:073170000000:ANLR/wohnsitz-anmelden/",
    sameUrl: "https://www.pirmasens.de/leben-in-ps/buergerservice/buerger-service-center/",
    otherUrl: "https://www.pirmasens.de/buergerservice/leistungen/RLP:entry:8967090:073170000000:ANLR/wohnsitz-anmelden/",
    leaveUrl: "https://www.pirmasens.de/buergerservice/leistungen/RLP:entry:8966482:073170000000:ANLR/wohnsitz-abmeldung/",
    arrivalTitle: "Wohnsitz anmelden",
    sameTitle: "Bürger-Service-Center",
    otherTitle: "Wohnsitz anmelden",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld:
      "Bei Zuzug aus dem Ausland nennt die Anmeldeseite die letzte Wohnanschrift in Deutschland. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "hofheim-am-taunus",
    ags: "06436007",
    office: "Bürgerdienste und Statistik der Stadt Hofheim am Taunus",
    arrivalUrl: "https://www.hofheim.de/dienstleistung-finder/lokale-anliegen/anliegen/wohnung-anmeldung-8966931/",
    sameUrl: "https://www.hofheim.de/dienstleistung-finder/lokale-anliegen/anliegen/wohnung-anmeldung-8966931/",
    otherUrl: "https://www.hofheim.de/dienstleistung-finder/lokale-anliegen/anliegen/wohnung-anmeldung-8966931/",
    leaveUrl: "https://www.hofheim.de/dienstleistung-finder/lokale-anliegen/anliegen/wohnsitz-abmeldung-8968283/",
    arrivalTitle: "Wohnung Anmeldung",
    sameTitle: "Wohnung Anmeldung",
    otherTitle: "Wohnung Anmeldung",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld:
      "Die Anmeldung gilt unabhängig davon, ob der Zuzug von einem anderen Wohnort oder innerhalb des bisherigen Wohnorts erfolgt. Zusätzliche Unterlagen nennt die Seite für aus dem Ausland zugezogene Personen. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "coesfeld",
    ags: "05558012",
    office: "Bürgerbüro der Stadt Coesfeld, Markt 8",
    arrivalUrl: COESFELD_BOOK,
    sameUrl: "https://serviceportal.coesfeld.de/detail/-/vr-bis-detail/dienstleistung/593/show",
    otherUrl: "https://serviceportal.coesfeld.de/detail/-/vr-bis-detail/dienstleistung/593/show",
    leaveUrl: "https://serviceportal.coesfeld.de/detail/-/vr-bis-detail/dienstleistung/399462/show",
    arrivalTitle: "Anmeldung bei Zuzug aus dem Ausland",
    sameTitle: "Wohnsitz anmelden oder ummelden",
    otherTitle: "Wohnsitz anmelden oder ummelden",
    leaveTitle: "Wohnsitz oder Nebenwohnung abmelden",
    arrivalKind: "appointment",
    arrivalLabel: APPOINTMENT,
    arrivalWithheld:
      "Die Terminbuchung führt „Anmeldung bei Zuzug aus dem Ausland“. Die Online-Wohnsitzmeldung mit Online-Ausweis ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "stendal",
    ags: "15090535",
    office: "Einwohnermeldewesen der Hansestadt Stendal, Arneburger Straße 24",
    arrivalUrl:
      "https://buerger.sachsen-anhalt.de/detail?ags=15090535&areaId=14892&infotype=0&pstCatId=395397192&pstGroupId=&pstId=183730",
    sameUrl:
      "https://buerger.sachsen-anhalt.de/detail?areaId=14880&pstGroupId=&pstCatId=395397193&pstId=388857831&infotype=0&ags=15090535",
    otherUrl:
      "https://buerger.sachsen-anhalt.de/detail?ags=15090535&areaId=14892&infotype=0&pstCatId=395397192&pstGroupId=&pstId=183730",
    leaveUrl: "https://buerger.sachsen-anhalt.de/detail?ags=15090535&areaId=14880&infotype=0&pstId=183729",
    arrivalTitle: "Wohnsitz anmelden",
    sameTitle: "Hauptwohnsitz anmelden",
    otherTitle: "Wohnsitz anmelden",
    leaveTitle: "Wohnsitz abmelden",
    arrivalWithheld:
      "Bei Zuzug aus dem Ausland nennt die Anmeldeseite die letzte Wohnanschrift in Deutschland. Das Landesportal kann vor dem Öffnen eine Sicherheitsprüfung (ALTCHA) anzeigen. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
    leaveWithheld: "Das Landesportal kann vor dem Öffnen eine Sicherheitsprüfung (ALTCHA) anzeigen.",
  },
  {
    id: "warendorf",
    ags: "05570052",
    office: "Team Bürgerbüro der Stadt Warendorf, Lange Kesselstraße 4-6",
    arrivalUrl: WARENDORF_BOOK,
    sameUrl: "https://serviceportal.warendorf.de/detail/-/vr-bis-detail/dienstleistung/29709/show",
    otherUrl: "https://serviceportal.warendorf.de/detail/-/vr-bis-detail/dienstleistung/27343/show",
    leaveUrl: "https://serviceportal.warendorf.de/detail/-/vr-bis-detail/dienstleistung/662/show",
    arrivalTitle: "Anmeldung aus dem AUSLAND",
    sameTitle: "Ummeldungen",
    otherTitle: "Anmeldung",
    leaveTitle: "Abmeldung",
    arrivalKind: "appointment",
    arrivalLabel: APPOINTMENT,
    arrivalWithheld:
      "Die Terminbuchung führt den eigenen Anlass „Anmeldung aus dem AUSLAND“. Die Anmeldeseite beschreibt den Zuzug nach Warendorf, nicht den Erstzuzug aus dem Ausland.",
  },
  {
    id: "saarlouis",
    ags: "10044115",
    office: "Bürgerbüro der Kreisstadt Saarlouis, Großer Markt 1",
    arrivalUrl: SAARLOUIS_BOOK,
    sameUrl: SAARLOUIS_BOOK,
    otherUrl: SAARLOUIS_BOOK,
    leaveUrl: "https://www.saarlouis.de/service/leichte-sprache/wohnung-ab-melden-an-melden-oder-um-melden/",
    arrivalTitle: "Anmeldung bei Zuzug aus dem Ausland",
    sameTitle: "Ummeldung (nur bei Wohnungswechsel INNERHALB von Saarlouis)",
    otherTitle: "Anmeldung bei Zuzug aus einer anderen Gemeinde",
    leaveTitle: "Wohnung ab-melden, an-melden oder um-melden",
    arrivalKind: "appointment",
    arrivalLabel: APPOINTMENT,
    sameKind: "appointment",
    sameLabel: APPOINTMENT,
    otherKind: "appointment",
    otherLabel: APPOINTMENT,
    arrivalWithheld:
      "Die Terminbuchung führt „Anmeldung bei Zuzug aus dem Ausland“ und verlangt das persönliche Erscheinen aller Personen.",
  },
  {
    id: "bautzen",
    ags: "14625020",
    office: "Einwohnermeldeamt der Stadt Bautzen, Innere Lauenstraße 1",
    arrivalUrl: "https://amt24.sachsen.de/zufi/leistungen/6007623?plz=02625&ags=14625020",
    sameUrl: "https://www.bautzen.de/anliegen/umzug",
    otherUrl: "https://www.bautzen.de/anliegen/umzug",
    leaveUrl: "https://amt24.sachsen.de/zufi/leistungen/6000886?plz=02625&ags=14625020",
    arrivalTitle: "Wohnsitz – alleinige Wohnung oder Hauptwohnung anmelden",
    sameTitle: "Umzug",
    otherTitle: "Umzug",
    leaveTitle: "Meldebehörde, Abmeldung (Nebenwohnung, Umzug ins Ausland)",
    arrivalWithheld:
      "Amt24 nennt für die Stadt Bautzen bei Zuzug aus dem Ausland die letzte Wohnanschrift in Deutschland. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "winsen-luhe",
    ags: "03353040",
    office: "GB II Meldewesen der Stadt Winsen (Luhe), Schloßplatz 1",
    arrivalUrl: "https://www.winsen.de/buergerservice/dienstleistungen/wohnsitz-anmelden-901004409-0.html?myMedium=1",
    sameUrl: "https://www.winsen.de/buergerservice/dienstleistungen/wohnsitz-ummeldung-993-0.html?myMedium=1",
    otherUrl: "https://www.winsen.de/buergerservice/dienstleistungen/wohnsitz-anmelden-901004409-0.html?myMedium=1",
    leaveUrl:
      "https://www.winsen.de/buergerservice/dienstleistungen/wohnsitz-abmeldung-des-hauptwohnsitzes-901001791-0.html?myMedium=1",
    arrivalTitle: "Wohnsitz anmelden",
    sameTitle: "Wohnsitz Ummeldung",
    otherTitle: "Wohnsitz anmelden",
    leaveTitle: "Wohnsitz Abmeldung des Hauptwohnsitzes",
    arrivalWithheld:
      "Bei Zuzug aus dem Ausland nennt die Anmeldeseite die letzte Wohnanschrift in Deutschland. Die Online-Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "meppen",
    ags: "03454035",
    office: "Bürgeramt der Stadt Meppen, Markt 43",
    arrivalUrl: "https://www.meppen.de/buergerservice/dienstleistungen/hauptwohnsitz-anmelden-900000404-0.html?myMedium=1",
    sameUrl: "https://www.meppen.de/buergerservice/dienstleistungen/wohnsitz-ummeldung-900000316-0.html?myMedium=1",
    otherUrl: "https://www.meppen.de/buergerservice/dienstleistungen/hauptwohnsitz-anmelden-900000404-0.html?myMedium=1",
    leaveUrl: "https://www.meppen.de/buergerservice/dienstleistungen/wohnsitz-abmeldung-900000313-0.html?myMedium=1",
    arrivalTitle: "Hauptwohnsitz anmelden",
    sameTitle: "Wohnsitz Ummeldung",
    otherTitle: "Hauptwohnsitz anmelden",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld:
      "Für aus dem Ausland zugezogene Personen nennt die Seite die letzte Wohnanschrift in Deutschland. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
];

export function districtSeatsBatch4Records(): HousingRecord[] {
  return CITIES.flatMap((item) => {
    const shared = { id: item.id, ags: item.ags, status: "verified" as const, checked: CHECKED };
    const records: HousingRecord[] = [
      {
        ...shared,
        situation: "arrival",
        office: item.office,
        localName: item.arrivalTitle,
        sourceUrl: item.arrivalUrl,
        sourceTitle: item.arrivalTitle,
        actions: [page(item.arrivalUrl, item.arrivalLabel ?? INFO_ARRIVAL, item.arrivalKind ?? "information")],
        withheld: item.arrivalWithheld ?? ARRIVAL_WITHHELD,
      },
      {
        ...shared,
        situation: "other",
        office: item.office,
        localName: item.otherTitle,
        sourceUrl: item.otherUrl,
        sourceTitle: item.otherTitle,
        actions: [page(item.otherUrl, item.otherLabel ?? INFO_OTHER, item.otherKind ?? "information")],
      },
    ];
    if (item.sameUrl && item.sameTitle) {
      records.push({
        ...shared,
        situation: "same",
        office: item.office,
        localName: item.sameTitle,
        sourceUrl: item.sameUrl,
        sourceTitle: item.sameTitle,
        actions: [page(item.sameUrl, item.sameLabel ?? INFO_SAME, item.sameKind ?? "information")],
      });
    }
    if (item.leaveUrl && item.leaveTitle) {
      records.push({
        ...shared,
        situation: "leave",
        office: item.office,
        localName: item.leaveTitle,
        sourceUrl: item.leaveUrl,
        sourceTitle: item.leaveTitle,
        actions: [page(item.leaveUrl, item.leaveLabel ?? INFO_LEAVE, item.leaveKind ?? "information")],
        withheld: item.leaveWithheld,
      });
    }
    return records;
  });
}
