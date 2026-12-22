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
const CONTACT: HousingLocaleText = {
  de: "Kontakt der örtlichen Meldebehörde öffnen",
  sk: "Otvoriť kontakt na miestnu ohlasovňu",
  en: "Open the local registration office contact",
};
const ONLINE_LEAVE: HousingLocaleText = {
  de: "Online-Abmeldung ins Ausland öffnen",
  sk: "Otvoriť online odhlásenie do zahraničia",
  en: "Open online deregistration when moving abroad",
};
const NAUMBURG_LEAVE_PDF: HousingLocaleText = {
  de: "Kontakte im Amtsblatt öffnen (PDF, S. 3)",
  sk: "Otvoriť kontakty v mestskom vestníku (PDF, str. 3)",
  en: "Open contacts in the municipal gazette (PDF, p. 3)",
};

type CityPages = Readonly<{
  id: string;
  ags: string;
  office: string;
  arrivalUrl?: string;
  sameUrl?: string;
  otherUrl?: string;
  leaveUrl?: string;
  arrivalTitle?: string;
  sameTitle?: string;
  otherTitle?: string;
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

const HALBERSTADT_A =
  "https://www.halberstadt.de/de/leistungdetail/leistung/581/wohnort/6174/zustaendigestellen/171/hauptwohnsitz_anmelden.html";
const LIMBURG_A =
  "https://www.limburg.de/Rathaus-Leben/Anliegen-von-A-bis-Z/Wohnung-Anmeldung-als-Hauptwohnung.php?FID=3252.151.1&ModID=10";
const DIETZENBACH_A =
  "https://verwaltungsportal.hessen.de/leistung?leistung_id=L100001_8966931&regschl=064380001001";
const INGELHEIM_BOOK = "https://termine-reservieren.de/termine/ingelheim/select2?md=1";
const MERSEBURG_PAGE = "https://www.merseburg.de/de/meldeangelegenheiten/an-um-und-abmeldung-eines-wohnsitzes.html";
const ITZEHOE_A =
  "https://www.itzehoe.de/rathaus/rathaus/was-erledige-ich-wo/detail/wohnort-anmeldung-der-alleinigen-wohnung-oder-der-hauptwohnung-820";
const UELZEN_BOOK = "https://terminverwaltung.hansestadt-uelzen.de/select2?md=1";
const NEURUPPIN_PAGE = "https://neuruppin.de/buergerdienste/wohnsitz";
const NAUMBURG_A = "https://www.naumburg.de/de/neue-seite-1473169001.html";
const NAUMBURG_LEAVE = "https://epaper.wittich.de/frontend/catalogs/542258/1/pdf/complete.pdf#page=3";
const MERZIG_PAGE = "https://www.merzig.de/rathaus-buergerservice/rathaus-online/buergerservice/meldeangelegenheiten/";
const BAD_HERSFELD_BOOK = "https://tevis.ekom21.de/bhe/select2?md=1";
const MUEHLHAUSEN_PAGE =
  "https://www.muehlhausen.de/rathaus-erkunden/stadtverwaltung/buergerdienste-sicherheit-ordnung/buergerdienste/";
const ZWEIBRUECKEN_A =
  "https://www.zweibruecken.de/de/buergerservice/leistungen/RLP:entry:8967090:073200000000:ANLR/wohnsitz-anmelden/";
const ZWEIBRUECKEN_B =
  "https://www.zweibruecken.de/de/verwaltung/aemter/ordnungsamt/buergerbuero/einwohnermelde-und-passangelegenheiten/an-ab-und-ummeldungen/";
const STEINFURT_BOOK = "https://termine.steinfurt.de/select2?md=1";
const STEINFURT_A = "https://www.steinfurt.de/Dienstleistungen/Anmeldung-Einwohner-und-Meldewesen.html";
const SUHL_OFFICE = "https://www.suhl.eu/ordnungs-buergeramt";
const BAD_HERSFELD_LEAVE = "https://www.bad-hersfeld.de/buergerbuero/buergerbuero.html";

const CITIES: readonly CityPages[] = [
  {
    id: "halberstadt",
    ags: "15085135",
    office: "3.9 Bürgerbüro, Standesamt der Stadt Halberstadt, Holzmarkt 1",
    arrivalUrl: HALBERSTADT_A,
    sameUrl: HALBERSTADT_A,
    otherUrl: HALBERSTADT_A,
    leaveUrl: "https://www.halberstadt.de/de/leistungdetail/leistung/605/zustaendigestelle/171/wohnsitz_abmelden.html",
    arrivalTitle: "Hauptwohnsitz anmelden",
    sameTitle: "Hauptwohnsitz anmelden",
    otherTitle: "Hauptwohnsitz anmelden",
    leaveTitle: "Wohnsitz abmelden",
    arrivalWithheld:
      "Die Anmeldung gilt unabhängig davon, ob der Zuzug aus einem anderen Wohnort oder innerhalb des bisherigen Wohnortes erfolgt. Zusätzliche Unterlagen nennt die Seite für aus dem Ausland zugezogene Personen. Die Online-Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "cloppenburg",
    ags: "03453004",
    office: "Sachgebiet Bürgeramt der Stadt Cloppenburg, Sevelter Str. 8",
    arrivalUrl: "https://www.cloppenburg.de/buergerservice/dienstleistungen/hauptwohnsitz-anmelden-900000206-0.html?myMedium=1",
    sameUrl: "https://www.cloppenburg.de/buergerservice/dienstleistungen/wohnsitz-ummeldung-900000178-0.html?myMedium=1",
    otherUrl: "https://www.cloppenburg.de/buergerservice/dienstleistungen/hauptwohnsitz-anmelden-900000206-0.html?myMedium=1",
    leaveUrl: "https://www.cloppenburg.de/buergerservice/dienstleistungen/wohnsitz-abmeldung-900000077-0.html?myMedium=1",
    arrivalTitle: "Hauptwohnsitz anmelden",
    sameTitle: "Wohnsitz Ummeldung",
    otherTitle: "Hauptwohnsitz anmelden",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld:
      "Für aus dem Ausland zugezogene Personen nennt die Seite die letzte Wohnanschrift in Deutschland. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "muehlhausen",
    ags: "16064046",
    office: "Bürgerbüro der Stadt Mühlhausen, Obermarkt 21",
    arrivalUrl: MUEHLHAUSEN_PAGE,
    sameUrl: MUEHLHAUSEN_PAGE,
    otherUrl: MUEHLHAUSEN_PAGE,
    leaveUrl: "https://thportal.de/terminverwaltung/muehlhausen/select2?md=1",
    arrivalTitle: "Wohnsitz | Anmeldung Zuzug nach Mühlhausen",
    sameTitle: "Wohnsitz | Ummeldung",
    otherTitle: "Wohnsitz | Anmeldung Zuzug nach Mühlhausen",
    leaveTitle: "Wegzug ins Ausland",
    arrivalWithheld:
      "Öffnen Sie auf der Bürgerbüro-Seite den Abschnitt „Wohnsitz | Anmeldung Zuzug nach Mühlhausen“. Bei Zuzug aus dem Ausland ist die persönliche Vorsprache aller zuziehenden Personen über 18 Jahre erforderlich. Wenn Sie in Deutschland noch nie gewohnt haben, geben Sie keine frühere deutsche Wohnanschrift an. Die elektronische Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht die Hauptaktion.",
    leaveKind: "appointment",
    leaveLabel: APPOINTMENT,
    leaveWithheld:
      "Die Terminbuchung führt den eigenen Anlass „Wegzug ins Ausland“. Die Abmeldung einer Nebenwohnung ist ein anderer Anlass.",
  },
  {
    id: "limburg",
    ags: "06533009",
    office: "Bürgerbüro der Kreisstadt Limburg a. d. Lahn, Werner-Senger-Straße 10",
    arrivalUrl: LIMBURG_A,
    sameUrl: LIMBURG_A,
    otherUrl: LIMBURG_A,
    leaveUrl: "https://www.limburg.de/Rathaus-Leben/Anliegen-von-A-bis-Z/Wohnsitz-Abmeldung.php?FID=358.740.1&ModID=10",
    arrivalTitle: "Wohnung – Anmeldung als Hauptwohnung",
    sameTitle: "Wohnung – Anmeldung als Hauptwohnung",
    otherTitle: "Wohnung – Anmeldung als Hauptwohnung",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld:
      "Die Anmeldung gilt unabhängig davon, ob der Zuzug von einem anderen Wohnort oder innerhalb des bisherigen Wohnorts erfolgt. Zusätzliche Unterlagen nennt die Seite für aus dem Ausland zugezogene Personen. Die Online-Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "dietzenbach",
    ags: "06438001",
    office: "Bürgerservice im Rathaus der Kreisstadt Dietzenbach, Europaplatz 1",
    arrivalUrl: DIETZENBACH_A,
    sameUrl: DIETZENBACH_A,
    otherUrl: DIETZENBACH_A,
    leaveUrl: "https://verwaltungsportal.hessen.de/leistung?leistung_id=L100001_8968283&regschl=064380001001",
    arrivalTitle: "Wohnung Anmeldung",
    sameTitle: "Wohnung Anmeldung",
    otherTitle: "Wohnung Anmeldung",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld:
      "Die Anmeldung gilt unabhängig davon, ob der Zuzug von einem anderen Wohnort oder innerhalb des bisherigen Wohnorts erfolgt. Zusätzliche Unterlagen nennt die Seite für aus dem Ausland zugezogene Personen. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "ingelheim",
    ags: "07339030",
    office: "32/2 Pass- und Meldewesen der Stadt Ingelheim am Rhein, Bahnhofstraße 2",
    arrivalUrl: INGELHEIM_BOOK,
    sameUrl: INGELHEIM_BOOK,
    otherUrl: INGELHEIM_BOOK,
    leaveUrl: "https://www.ingelheim.de/buergerservice/leistungen/RLP:entry:8966482:073390030030:ANLR/wohnsitz-abmeldung/",
    arrivalTitle: "Anmeldung (Zuzug aus dem Ausland)",
    sameTitle: "Ummeldung des Wohnsitzes innerhalb von Ingelheim",
    otherTitle: "Anmeldung (Umzug innerhalb von Deutschland)",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalKind: "appointment",
    arrivalLabel: APPOINTMENT,
    sameKind: "appointment",
    sameLabel: APPOINTMENT,
    otherKind: "appointment",
    otherLabel: APPOINTMENT,
    arrivalWithheld:
      "Die Terminbuchung führt den eigenen Anlass „Anmeldung (Zuzug aus dem Ausland)“. Die Ummeldung innerhalb von Ingelheim erscheint mit zwei staatsangehörigkeitsbezogenen Bezeichnungen; die Wahl bleibt bei der antragstellenden Person.",
  },
  {
    id: "steinfurt",
    ags: "05566084",
    office: "Einwohner- und Meldewesen der Kreisstadt Steinfurt, Emsdettener Straße 40",
    arrivalUrl: STEINFURT_A,
    sameUrl: STEINFURT_BOOK,
    otherUrl: STEINFURT_A,
    leaveUrl: "https://www.steinfurt.de/Dienstleistungen/Abmeldung-Einwohner-und-Meldewesen.html",
    arrivalTitle: "Anmeldung (Einwohner- & Meldewesen)",
    sameTitle: "Anmeldung/Ummeldung",
    otherTitle: "Anmeldung (Einwohner- & Meldewesen)",
    leaveTitle: "Abmeldung (Einwohner- & Meldewesen)",
    sameKind: "appointment",
    sameLabel: APPOINTMENT,
    arrivalWithheld:
      "Die städtische Seite gilt für Personen, die eine Wohnung beziehen. Zuständig ist das Einwohner- und Meldewesen, Rathaus Steinfurt, Emsdettener Straße 40. Die landesweite NRW-Beschreibung „Wohnsitz Anmeldung als Hauptwohnsitz“ nennt für aus dem Ausland zugezogene Personen die letzte Wohnanschrift in Deutschland. Wenn Sie in Deutschland noch nie gewohnt haben, geben Sie keine frühere deutsche Wohnanschrift an. Die Dreimonatsregel für Krankenhäuser und Pflegeheime gilt nicht für die erste eigene Wohnung. Die elektronische Wohnsitzanmeldung ist nicht die Hauptaktion.",
  },
  {
    id: "merseburg",
    ags: "15088220",
    office: "Einwohnermeldewesen der Stadt Merseburg, Burgstraße 1",
    arrivalUrl: MERSEBURG_PAGE,
    sameUrl: MERSEBURG_PAGE,
    otherUrl: MERSEBURG_PAGE,
    leaveUrl: "https://terminvergabe.merseburg.de/book-appointment",
    arrivalTitle: "An-, Um-, und Abmeldung eines Wohnsitzes",
    sameTitle: "An-, Um-, und Abmeldung eines Wohnsitzes",
    otherTitle: "An-, Um-, und Abmeldung eines Wohnsitzes",
    leaveTitle: "Wohnsitz – Abmeldung ins Ausland",
    leaveKind: "appointment",
    leaveLabel: APPOINTMENT,
    arrivalWithheld:
      "Bei Zuzug aus dem Ausland nennt die Seite die letzte Anschrift aus Deutschland. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt. Auf der Seite stehen die Hinweise zur An- und Ummeldung.",
    leaveWithheld:
      "Die Terminbuchung führt den eigenen Anlass „Wohnsitz – Abmeldung ins Ausland“. „Wohnsitz – Zweitwohnsitz“ ist ein anderer Anlass.",
  },
  {
    id: "leer",
    ags: "03457013",
    office: "Bürgerbüro der Stadt Leer (Ostfriesland), Rathausstraße 1",
    arrivalUrl: "https://openrathaus.leer.de/dienstleistungen/-/egov-bis-detail/dienstleistung/72160/show",
    sameUrl: "https://openrathaus.leer.de/dienstleistungen/-/egov-bis-detail/dienstleistung/1511/show",
    otherUrl: "https://openrathaus.leer.de/dienstleistungen/-/egov-bis-detail/dienstleistung/72160/show",
    leaveUrl: "https://openrathaus.leer.de/dienstleistungen/-/egov-bis-detail/dienstleistung/72162/show",
    arrivalTitle: "Hauptwohnsitz anmelden",
    sameTitle: "Wohnsitz Ummeldung",
    otherTitle: "Hauptwohnsitz anmelden",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld:
      "Für aus dem Ausland zugezogene Personen nennt die Seite die letzte Wohnanschrift in Deutschland. Die Online-Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "suhl",
    ags: "16054000",
    office: "Stadtverwaltung Suhl – Einwohner-, Zulassungs- und Fahrerlaubnisbehörde, Friedrich-König-Straße 42",
    arrivalUrl: SUHL_OFFICE,
    sameUrl: "https://buerger.thueringen.de/detail?areaId=13132&ags=16054000&pstId=355404&infotype=0",
    otherUrl: "https://buerger.thueringen.de/detail?areaId=13132&ags=16054000&pstId=214091823&infotype=0",
    leaveUrl: "https://buerger.thueringen.de/detail?areaId=13132&ags=16054000&pstId=354354&infotype=0",
    arrivalTitle: "Ordnungs- und Bürgeramt",
    sameTitle: "Wohnsitz Änderung",
    otherTitle: "Wohnort – Anmeldung der alleinigen Wohnung oder der Hauptwohnung",
    leaveTitle: "Wohnsitz abmelden",
    arrivalKind: "visit",
    arrivalLabel: CONTACT,
    arrivalWithheld:
      "Die städtische Seite nennt das Ordnungs- und Bürgeramt, Friedrich-König-Straße 42, 98527 Suhl, und die Aufgabe „Anmeldung und Abmeldung von Wohnsitzen“. Fragen Sie dort die erste Anmeldung nach dem Zuzug aus dem Ausland. Die Landesbeschreibung „Wohnung anmelden“ für Thüringen nennt für aus dem Ausland zugezogene Personen die letzte Wohnanschrift in Deutschland. Wenn Sie in Deutschland noch nie gewohnt haben, geben Sie keine frühere deutsche Wohnanschrift an. Die Seite ist der Kontakt der örtlichen Meldebehörde.",
    leaveWithheld: "Das Landesportal kann vor dem Öffnen eine Sicherheitsprüfung (ALTCHA) anzeigen.",
  },
  {
    id: "vechta",
    ags: "03460009",
    office: "Bürgerbüro der Stadt Vechta, Burgstraße 6",
    arrivalUrl: "https://www.kommune365.de/stadt-vechta/dienstleistung/1982_wohnsitz-anmeldung?kommune=stadt-vechta",
    sameUrl: "https://www.kommune365.de/stadt-vechta/dienstleistung/1984_wohnsitz-ummeldung",
    otherUrl: "https://www.kommune365.de/stadt-vechta/dienstleistung/1982_wohnsitz-anmeldung?kommune=stadt-vechta",
    leaveUrl: "https://www.kommune365.de/stadt-vechta/dienstleistung/1983_wohnsitz-abmeldung",
    arrivalTitle: "Wohnsitz Anmeldung",
    sameTitle: "Wohnsitz Ummeldung",
    otherTitle: "Wohnsitz Anmeldung",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld:
      "Für aus dem Ausland zugezogene Personen nennt die Seite die letzte Wohnanschrift in Deutschland. Die digitale Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "zweibruecken",
    ags: "07320000",
    office: "Einwohnermeldeamt der Stadt Zweibrücken, Maxstraße 1",
    arrivalUrl: ZWEIBRUECKEN_A,
    sameUrl: ZWEIBRUECKEN_B,
    otherUrl: ZWEIBRUECKEN_A,
    leaveUrl: ZWEIBRUECKEN_B,
    arrivalTitle: "Wohnsitz anmelden",
    sameTitle: "An-, Ab- und Ummeldungen",
    otherTitle: "Wohnsitz anmelden",
    leaveTitle: "An-, Ab- und Ummeldungen",
    arrivalWithheld:
      "Bei Zuzug aus dem Ausland nennt die Anmeldeseite die letzte Wohnanschrift in Deutschland. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "itzehoe",
    ags: "01061046",
    office: "Einwohnermeldeamt der Stadt Itzehoe, Reichenstraße 23",
    arrivalUrl: ITZEHOE_A,
    sameUrl: ITZEHOE_A,
    otherUrl: ITZEHOE_A,
    leaveUrl: "https://www.itzehoe.de/rathaus/rathaus/was-erledige-ich-wo/detail/wohnung-abmeldung-396",
    arrivalTitle: "Wohnort – Anmeldung der alleinigen Wohnung oder der Hauptwohnung",
    sameTitle: "Wohnort – Anmeldung der alleinigen Wohnung oder der Hauptwohnung",
    otherTitle: "Wohnort – Anmeldung der alleinigen Wohnung oder der Hauptwohnung",
    leaveTitle: "Wohnung Abmeldung",
    arrivalWithheld:
      "Die Anmeldung gilt auch für den Umzug innerhalb der Stadt. Zusätzliche Unterlagen nennt die Seite, sofern der Zuzug aus dem Ausland erfolgt. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "uelzen",
    ags: "03360025",
    office: "Bürgeramt der Hansestadt Uelzen, Herzogenplatz 2",
    arrivalUrl: UELZEN_BOOK,
    sameUrl: UELZEN_BOOK,
    otherUrl: UELZEN_BOOK,
    leaveUrl: "https://openrathaus.hansestadt-uelzen.de/dienstleistungen/-/egov-bis-detail/dienstleistung/30221/show",
    arrivalTitle: "Anmeldung aus dem Ausland",
    sameTitle: "Ummeldung innerhalb der Hansestadt Uelzen",
    otherTitle: "Anmeldung aus dem Inland",
    leaveTitle: "Wohnsitz – Abmeldung ins Ausland",
    arrivalKind: "appointment",
    arrivalLabel: APPOINTMENT,
    sameKind: "appointment",
    sameLabel: APPOINTMENT,
    otherKind: "appointment",
    otherLabel: APPOINTMENT,
    arrivalWithheld:
      "Die Terminbuchung führt den eigenen Anlass „Anmeldung aus dem Ausland“. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "nienburg",
    ags: "03256022",
    office: "Stadtkontor der Stadt Nienburg/Weser, Kirchplatz 4",
    arrivalUrl: "https://www.nienburg.de/buergerservice/dienstleistungen/hauptwohnsitz-anmelden-900000113-0.html?myMedium=1",
    sameUrl: "https://www.nienburg.de/buergerservice/dienstleistungen/wohnsitz-ummeldung-900000114-0.html?myMedium=1",
    otherUrl: "https://www.nienburg.de/buergerservice/dienstleistungen/hauptwohnsitz-anmelden-900000113-0.html?myMedium=1",
    leaveUrl: "https://www.nienburg.de/buergerservice/dienstleistungen/wohnsitz-abmeldung-900000112-0.html?myMedium=1",
    arrivalTitle: "Hauptwohnsitz anmelden",
    sameTitle: "Wohnsitz Ummeldung",
    otherTitle: "Hauptwohnsitz anmelden",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld:
      "Für aus dem Ausland zugezogene Personen nennt die Seite die letzte Wohnanschrift in Deutschland. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "neuruppin",
    ags: "12068320",
    office: "Bürgerbüro der Stadt Neuruppin, Karl-Liebknecht-Straße 33",
    arrivalUrl: NEURUPPIN_PAGE,
    sameUrl: NEURUPPIN_PAGE,
    otherUrl: NEURUPPIN_PAGE,
    leaveUrl: "https://termine-reservieren.de/termine/neuruppin/select2?md=1",
    arrivalTitle: "Wohnsitz",
    sameTitle: "Wohnsitz",
    otherTitle: "Wohnsitz",
    leaveTitle: "Abmeldung (Wegzug ins Ausland)",
    leaveKind: "appointment",
    leaveLabel: APPOINTMENT,
    arrivalWithheld:
      "Die Seite nennt den Zuzug aus dem Ausland nach Neuruppin. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt. Auf der Seite stehen die Abschnitte Anmeldung und Ummeldung.",
    leaveWithheld:
      "Die Terminbuchung führt nach der Auswahl von Meldewesen den Anlass „Abmeldung (Wegzug ins Ausland)“. Die Buchung ist ein Termin, keine elektronische Abmeldung.",
  },
  {
    id: "naumburg",
    ags: "15084355",
    office: "Bürgerbüro der Stadtverwaltung Naumburg (Saale), Markt 1",
    arrivalUrl: NAUMBURG_A,
    sameUrl: NAUMBURG_A,
    otherUrl: NAUMBURG_A,
    leaveUrl: NAUMBURG_LEAVE,
    arrivalTitle: "Wohnsitz anmelden",
    sameTitle: "Wohnsitz anmelden",
    otherTitle: "Wohnsitz anmelden",
    leaveTitle: "Kontakt des Bürgerbüros",
    leaveKind: "pdf",
    leaveLabel: NAUMBURG_LEAVE_PDF,
    arrivalWithheld:
      "Die Seite gilt für Zuzüge aus anderen Städten und für Umzüge innerhalb von Naumburg. Bei der erstmaligen Anmeldung aus dem Ausland nennt sie die letzte Wohnanschrift in Deutschland. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "merzig",
    ags: "10042113",
    office: "Bürgerbüro der Kreisstadt Merzig, Brauerstraße 5",
    arrivalUrl: MERZIG_PAGE,
    sameUrl: MERZIG_PAGE,
    otherUrl: MERZIG_PAGE,
    leaveUrl: "https://www.binfo.de/buergerdienste/SL/app/m/kreisstadt-merzig/abmeldunghawaw",
    arrivalTitle: "Meldeangelegenheiten",
    sameTitle: "Meldeangelegenheiten",
    otherTitle: "Meldeangelegenheiten",
    leaveTitle: "Abmeldung ins Ausland",
    leaveKind: "online",
    leaveLabel: ONLINE_LEAVE,
    arrivalWithheld:
      "Bei Zuzug aus dem Ausland nennt die Seite zusätzliche Urkunden. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt. Auf der Seite stehen die Abschnitte Wohnsitzanmeldung und Wohnsitzummeldung.",
    leaveWithheld:
      "Der Online-Antrag „Abmeldung ins Ausland“ verlangt den Identitätsnachweis mit Ausweis und Onlinefunktion oder BundID.",
  },
  {
    id: "altenburg",
    ags: "16077001",
    office: "Meldewesen der Stadt Altenburg, Kornmarkt 1",
    arrivalUrl: "https://www.stadt-altenburg.de/seite/497749/wohnung-anmeldung.html",
    sameUrl: "https://www.stadt-altenburg.de/seite/497741/wohnung-ummeldung.html",
    otherUrl: "https://www.stadt-altenburg.de/seite/497749/wohnung-anmeldung.html",
    leaveUrl: "https://www.stadt-altenburg.de/seite/497750/wohnung-abmeldung.html",
    arrivalTitle: "Wohnung – Anmeldung",
    sameTitle: "Wohnung – Ummeldung",
    otherTitle: "Wohnung – Anmeldung",
    leaveTitle: "Wohnung – Abmeldung",
    arrivalWithheld:
      "Personen mit gewöhnlichem Wohnsitz im Ausland und ohne Inlandsmeldung müssen sich nach drei Monaten anmelden. Die Online-Anmeldung verlangt die Online-Ausweisfunktion und ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "bad-hersfeld",
    ags: "06632002",
    office: "Bürgerbüro der Kreisstadt Bad Hersfeld, Am Markt 1",
    arrivalUrl: BAD_HERSFELD_BOOK,
    sameUrl: BAD_HERSFELD_BOOK,
    otherUrl: BAD_HERSFELD_BOOK,
    leaveUrl: BAD_HERSFELD_LEAVE,
    arrivalTitle: "Anmeldung Wohnsitz (pro Person)",
    sameTitle: "Ummeldung Wohnsitz innerhalb Bad Hersfeld (pro Person)",
    otherTitle: "Anmeldung Wohnsitz (pro Person)",
    leaveTitle: "Abmeldung eines Wohnsitzes",
    arrivalKind: "appointment",
    arrivalLabel: APPOINTMENT,
    sameKind: "appointment",
    sameLabel: APPOINTMENT,
    otherKind: "appointment",
    otherLabel: APPOINTMENT,
    arrivalWithheld:
      "Die Terminbuchung führt „Anmeldung Wohnsitz“ und nennt im Hinweis den Zuzug aus dem Ausland samt letzter inländischer Adresse. Die Buchung ist ein Termin, keine elektronische Anmeldung.",
  },
];

export function districtSeatsBatch5Records(): HousingRecord[] {
  return CITIES.flatMap((item) => {
    const shared = { id: item.id, ags: item.ags, status: "verified" as const, checked: CHECKED };
    const records: HousingRecord[] = [];
    if (item.arrivalUrl && item.arrivalTitle) {
      records.push({
        ...shared,
        situation: "arrival",
        office: item.office,
        localName: item.arrivalTitle,
        sourceUrl: item.arrivalUrl,
        sourceTitle: item.arrivalTitle,
        actions: [page(item.arrivalUrl, item.arrivalLabel ?? INFO_ARRIVAL, item.arrivalKind ?? "information")],
        withheld: item.arrivalWithheld ?? ARRIVAL_WITHHELD,
      });
    }
    if (item.otherUrl && item.otherTitle) {
      records.push({
        ...shared,
        situation: "other",
        office: item.office,
        localName: item.otherTitle,
        sourceUrl: item.otherUrl,
        sourceTitle: item.otherTitle,
        actions: [page(item.otherUrl, item.otherLabel ?? INFO_OTHER, item.otherKind ?? "information")],
      });
    }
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
