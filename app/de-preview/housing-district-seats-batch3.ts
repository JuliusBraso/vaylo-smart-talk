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
  de: "Kontakt zum Bürgerbüro öffnen",
  sk: "Otvoriť kontakt na Bürgerbüro",
  en: "Open the Bürgerbüro contact",
};
const PDF_LEAVE: HousingLocaleText = {
  de: "Abmeldeformular öffnen (PDF)",
  sk: "Otvoriť tlačivo na odhlásenie (PDF)",
  en: "Open the deregistration form (PDF)",
};

type CityPages = Readonly<{
  id: string;
  ags: string;
  office: string;
  arrivalUrl: string;
  sameUrl: string;
  otherUrl: string;
  leaveUrl?: string;
  arrivalTitle: string;
  sameTitle: string;
  otherTitle: string;
  leaveTitle?: string;
  sameKind?: HousingActionKind;
  sameLabel?: HousingLocaleText;
  leaveKind?: HousingActionKind;
  leaveLabel?: HousingLocaleText;
  leaveWithheld?: string;
  arrivalWithheld?: string;
}>;

function page(href: string, label: HousingLocaleText, kind: HousingActionKind = "information"): HousingAction {
  return { key: "page", kind, href, label };
}

const CITIES: readonly CityPages[] = [
  {
    id: "wetzlar",
    ags: "06532023",
    office: "Stadtbüro der Stadt Wetzlar",
    arrivalUrl: "https://www.wetzlar.de/vv/produkte/tsabus/wohnung_anmeldung_neu_8966931.php",
    sameUrl: "https://www.wetzlar.de/vv/produkte/tsabus/wohnung_anmeldung_neu_8966931.php",
    otherUrl: "https://www.wetzlar.de/vv/produkte/tsabus/wohnung_anmeldung_neu_8966931.php",
    leaveUrl: "https://www.wetzlar.de/vv/produkte/tsabus/wohnung_abmeldung_neu_8968283.php",
    arrivalTitle: "Wohnung Anmeldung",
    sameTitle: "Wohnung Anmeldung",
    otherTitle: "Wohnung Anmeldung",
    leaveTitle: "Wohnung Abmeldung",
    arrivalWithheld: "Die Anmeldung gilt unabhängig davon, ob der Zuzug von einem anderen Wohnort oder innerhalb des bisherigen Wohnorts erfolgt. Zusätzliche Unterlagen nennt die Seite für aus dem Ausland zugezogene Personen. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "bad-kreuznach",
    ags: "07133006",
    office: "Sachgebiet Einwohnermeldewesen der Stadt Bad Kreuznach",
    arrivalUrl: "https://www.bad-kreuznach.de/buergerservice/buergerservice/leistungen/RLP:entry:10470/anmeldung-wohnsitz/",
    sameUrl: "https://www.bad-kreuznach.de/buergerservice/buergerservice/leistungen/RLP:entry:10473/wohnsitz-aendern/",
    otherUrl: "https://www.bad-kreuznach.de/buergerservice/buergerservice/leistungen/RLP:entry:10470/anmeldung-wohnsitz/",
    leaveUrl: "https://www.bad-kreuznach.de/buergerservice/buergerservice/leistungen/RLP:entry:10476/abmeldung/",
    arrivalTitle: "Anmeldung Wohnsitz",
    sameTitle: "Wohnsitz ändern",
    otherTitle: "Anmeldung Wohnsitz",
    leaveTitle: "Abmeldung",
    arrivalWithheld: "Eine Anmeldung liegt vor, wenn der Zuzug von außerhalb Bad Kreuznachs erfolgt. An- oder Ummeldungen sind in der Regel nur persönlich möglich.",
  },
  {
    id: "kleve",
    ags: "05154036",
    office: "Bürgerbüro der Stadt Kleve",
    arrivalUrl: "https://www.kleve.de/stadt-kleve/service-bieten/dienstleistungen/anmeldung-haupt-oder-nebenwohnsitz",
    sameUrl: "https://tevis.krzn.de/tevisweb540/select2?md=1",
    otherUrl: "https://www.kleve.de/stadt-kleve/service-bieten/dienstleistungen/anmeldung-haupt-oder-nebenwohnsitz",
    leaveUrl: "https://www.kleve.de/stadt-kleve/service-bieten/dienstleistungen/abmeldung-haupt-oder-nebenwohnsitz",
    arrivalTitle: "Anmeldung Haupt- oder Nebenwohnsitz",
    sameTitle: "Ummeldung / Umzug innerhalb von Kleve",
    otherTitle: "Anmeldung Haupt- oder Nebenwohnsitz",
    leaveTitle: "Abmeldung Haupt- oder Nebenwohnsitz",
    sameKind: "appointment",
    sameLabel: APPOINTMENT,
    arrivalWithheld: "Bei Zuzug aus dem Ausland haben alle zuziehenden Personen bei der Anmeldung persönlich zu erscheinen. Die Online-Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "neustadt-weinstrasse",
    ags: "07316000",
    office: "Bürgerbüro der Stadt Neustadt an der Weinstraße",
    arrivalUrl: "https://www.neustadt.eu/Service/Online-Serviceportal/Dienstleistungen-A-Z/Wohnsitz-anmelden.php?FID=2636.2895.1&ModID=10",
    sameUrl: "https://www.neustadt.eu/Service/Online-Serviceportal/Dienstleistungen-A-Z/Wohnsitz-%C3%A4ndern.php?FID=2636.2880.1&ModID=10",
    otherUrl: "https://www.neustadt.eu/Service/Online-Serviceportal/Dienstleistungen-A-Z/Wohnsitz-anmelden.php?FID=2636.2895.1&ModID=10",
    leaveUrl: "https://www.neustadt.eu/Service/Online-Serviceportal/Dienstleistungen-A-Z/Wohnsitz-Abmeldung.php?FID=2636.2881.1&ModID=10",
    arrivalTitle: "Wohnsitz anmelden",
    sameTitle: "Wohnsitz ändern",
    otherTitle: "Wohnsitz anmelden",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld: "Bei Zuzug aus dem Ausland nennt die Seite die letzte Wohnanschrift in Deutschland. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "wolfenbuettel",
    ags: "03158037",
    office: "Sachgebiet Bürgerdienste der Stadt Wolfenbüttel",
    arrivalUrl: "https://www.wolfenbuettel.de/B%C3%BCrgerservice/Was-erledige-ich-wo-/Dienstleistungen-von-A-bis-Z/Ausgabe-Dienstleistung/Hauptwohnsitz-anmelden.php?FID=2672.501.1&ModID=10",
    sameUrl: "https://www.wolfenbuettel.de/B%C3%BCrgerservice/Was-erledige-ich-wo-/Dienstleistungen-von-A-bis-Z/Ausgabe-Dienstleistung/Wohnsitz-Ummeldung.php?FID=2672.355.1&ModID=10",
    otherUrl: "https://www.wolfenbuettel.de/B%C3%BCrgerservice/Was-erledige-ich-wo-/Dienstleistungen-von-A-bis-Z/Ausgabe-Dienstleistung/Hauptwohnsitz-anmelden.php?FID=2672.501.1&ModID=10",
    leaveUrl: "https://www.wolfenbuettel.de/B%C3%BCrgerservice/Was-erledige-ich-wo-/Dienstleistungen-von-A-bis-Z/Ausgabe-Dienstleistung/Wohnsitz-Abmeldung-des-Hauptwohnsitzes.php?FID=2672.287.1&ModID=10",
    arrivalTitle: "Hauptwohnsitz anmelden",
    sameTitle: "Wohnsitz Ummeldung",
    otherTitle: "Hauptwohnsitz anmelden",
    leaveTitle: "Wohnsitz Abmeldung des Hauptwohnsitzes",
    arrivalWithheld: "Zusätzliche Unterlagen nennt die Seite für aus dem Ausland zugezogene Personen. Die elektronische Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "elmshorn",
    ags: "01056015",
    office: "Bürgerbüro der Stadt Elmshorn",
    arrivalUrl: "https://elmshorn.buergerportal.sh/buergerportal/details/dienste/ansicht/wohnsitz-anmelden-395901",
    sameUrl: "https://elmshorn.buergerportal.sh/buergerportal/details/dienste/ansicht/wohnsitz-anmelden-395901",
    otherUrl: "https://elmshorn.buergerportal.sh/buergerportal/details/dienste/ansicht/wohnsitz-anmelden-395901",
    leaveUrl: "https://elmshorn.buergerportal.sh/buergerportal/details/dienste/ansicht/abmeldung-ins-ausland-227729",
    arrivalTitle: "Wohnsitz anmelden",
    sameTitle: "Wohnsitz anmelden",
    otherTitle: "Wohnsitz anmelden",
    leaveTitle: "Abmeldung ins Ausland",
    arrivalWithheld: "Zusätzliche Unterlagen nennt die Seite, sofern der Zuzug aus dem Ausland erfolgt. Die elektronische Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "gummersbach",
    ags: "05374012",
    office: "BürgerService der Stadt Gummersbach",
    arrivalUrl: "https://www.gummersbach.de/de/rathaus/buergerservice/serviceangebot/anmeldung-ummeldung-abmeldung.html",
    sameUrl: "https://www.gummersbach.de/de/rathaus/buergerservice/serviceangebot/anmeldung-ummeldung-abmeldung.html",
    otherUrl: "https://www.gummersbach.de/de/rathaus/buergerservice/serviceangebot/anmeldung-ummeldung-abmeldung.html",
    leaveUrl: "https://www.gummersbach.de/_Resources/Persistent/2/b/8/e/2b8e3250734ce49d135038c78616453acbabd7e5/09_abmeldeformular.pdf",
    arrivalTitle: "Anmeldung, Ummeldung, Abmeldung nach dem Bundesmeldegesetz",
    sameTitle: "Anmeldung, Ummeldung, Abmeldung nach dem Bundesmeldegesetz",
    otherTitle: "Anmeldung, Ummeldung, Abmeldung nach dem Bundesmeldegesetz",
    leaveTitle: "Abmeldeformular",
    leaveKind: "pdf",
    leaveLabel: PDF_LEAVE,
    arrivalWithheld: "Bei Zuzug aus dem Ausland müssen alle anzumeldenden Personen persönlich vorsprechen. Eine bevollmächtigte Person ist in diesem Fall nicht möglich.",
  },
  {
    id: "peine",
    ags: "03157006",
    office: "Bürgerbüro der Stadt Peine",
    arrivalUrl: "https://www.peine.de/de/buergerservice/lebenslagen/umzug/Anmeldung.php",
    sameUrl: "https://www.peine.de/de/buergerservice/lebenslagen/umzug/Ummeldung.php",
    otherUrl: "https://www.peine.de/de/buergerservice/lebenslagen/umzug/Anmeldung.php",
    leaveUrl: "https://www.peine.de/de/buergerservice/lebenslagen/umzug/Abmeldung.php",
    arrivalTitle: "Anmeldung/Ummeldung",
    sameTitle: "Ummeldung",
    otherTitle: "Anmeldung/Ummeldung",
    leaveTitle: "Abmeldung",
    arrivalWithheld: "Wenn der Zuzug von außerhalb nach Peine erfolgt, ist die Anmeldung im Bürgerbüro der Stadt Peine vorzunehmen. Das persönliche Erscheinen ist grundsätzlich notwendig.",
  },
  {
    id: "oranienburg",
    ags: "12065256",
    office: "Bürgeramt der Stadt Oranienburg",
    arrivalUrl: "https://openrathaus.oranienburg.de/dienstleistungen/-/egov-bis-detail/dienstleistung/3290/show",
    sameUrl: "https://openrathaus.oranienburg.de/dienstleistungen/-/egov-bis-detail/dienstleistung/5218/show",
    otherUrl: "https://openrathaus.oranienburg.de/dienstleistungen/-/egov-bis-detail/dienstleistung/3290/show",
    leaveUrl: "https://stadt-oranienburg.termine-reservieren.online/select2?md=2",
    arrivalTitle: "Wohnsitz Anmeldung (Hauptwohnsitz)",
    sameTitle: "Wohnsitz Ummeldung (Hauptwohnsitz)",
    otherTitle: "Wohnsitz Anmeldung (Hauptwohnsitz)",
    leaveTitle: "Wohnsitz Anmeldung/Ummeldung/Abmeldung",
    leaveKind: "appointment",
    leaveLabel: APPOINTMENT,
    leaveWithheld: "Beim Wegzug ohne neue Wohnung im Inland öffnen Sie die Terminreservierung des Bürgeramts. Unter Meldewesen wählen Sie die passende Zeile Wohnsitz Anmeldung/Ummeldung/Abmeldung. Staatsangehörigkeit und Personenzahl wählen Sie selbst. Die Buchung ist ein Termin, keine elektronische Abmeldung.",
    arrivalWithheld: "Die Anmeldung ist nur vor Ort möglich. Die elektronische Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "cuxhaven",
    ags: "03352011",
    office: "7.11 Bürgerbüro der Stadt Cuxhaven",
    arrivalUrl: "https://serviceportal.cuxhaven.de/buergerservice/dienstleistungen/hauptwohnsitz-anmelden-900000588-0.html",
    sameUrl: "https://serviceportal.cuxhaven.de/buergerservice/dienstleistungen/wohnsitz-ummeldung-900000591-0.html",
    otherUrl: "https://serviceportal.cuxhaven.de/buergerservice/dienstleistungen/hauptwohnsitz-anmelden-900000588-0.html",
    leaveUrl: "https://serviceportal.cuxhaven.de/buergerservice/dienstleistungen/wohnsitz-abmeldung-des-hauptwohnsitzes-900000585-0.html",
    arrivalTitle: "Hauptwohnsitz anmelden",
    sameTitle: "Wohnsitz Ummeldung",
    otherTitle: "Hauptwohnsitz anmelden",
    leaveTitle: "Wohnsitz Abmeldung des Hauptwohnsitzes",
    arrivalWithheld: "Zusätzliche Unterlagen nennt die Seite für aus dem Ausland zugezogene Personen. Die elektronische Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "speyer",
    ags: "07318000",
    office: "Bürgerbüro der Stadt Speyer",
    arrivalUrl: "https://www.speyer.de/de/buergerservice/leistungen/RLP:entry:219041/wohnsitz-anmelden/",
    sameUrl: "https://www.speyer.de/de/buergerservice/leistungen/RLP:entry:73890/wohnsitz-aendern/",
    otherUrl: "https://www.speyer.de/de/buergerservice/leistungen/RLP:entry:219041/wohnsitz-anmelden/",
    leaveUrl: "https://www.speyer.de/de/buergerservice/leistungen/RLP:entry:73905/wohnsitz-abmeldung/",
    arrivalTitle: "Wohnsitz anmelden",
    sameTitle: "Wohnsitz ändern",
    otherTitle: "Wohnsitz anmelden",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld: "Bei Zuzug aus dem Ausland nennt die Seite die letzte Wohnanschrift in Deutschland. Die elektronische Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "emden",
    ags: "03402000",
    office: "Bürgerbüro der Stadt Emden",
    arrivalUrl: "https://www.emden.de/rathaus/verwaltung/fb-400-oeffentliche-sicherheit-buergerservice/fd-433-buergerbuero-und-standesamt/meldewesen/anmeldung-einer-wohnung",
    sameUrl: "https://www.emden.de/rathaus/verwaltung/fb-400-oeffentliche-sicherheit-buergerservice/fd-433-buergerbuero-und-standesamt/meldewesen/ummeldung-einer-wohnung",
    otherUrl: "https://www.emden.de/rathaus/verwaltung/fb-400-oeffentliche-sicherheit-buergerservice/fd-433-buergerbuero-und-standesamt/meldewesen/anmeldung-einer-wohnung",
    leaveUrl: "https://www.emden.de/rathaus/verwaltung/fb-400-oeffentliche-sicherheit-buergerservice/fd-433-buergerbuero-und-standesamt/meldewesen/abmeldung-einer-wohnung",
    arrivalTitle: "Anmeldung einer Wohnung",
    sameTitle: "Ummeldung einer Wohnung",
    otherTitle: "Anmeldung einer Wohnung",
    leaveTitle: "Abmeldung einer Wohnung",
    arrivalWithheld: "Zieht eine Person nach Emden, muss sie sich im Bürgerbüro anmelden. Die elektronische Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "stade",
    ags: "03359038",
    office: "Meldeamt der Hansestadt Stade",
    arrivalUrl: "https://www.stadt-stade.info/buergerservice/dienstleistungen/wohnsitz-anmelden-904001248-0.html",
    sameUrl: "https://www.stadt-stade.info/buergerservice/dienstleistungen/wohnsitz-ummeldung-904000854-0.html?myMedium=1",
    otherUrl: "https://www.stadt-stade.info/buergerservice/dienstleistungen/wohnsitz-anmelden-904001248-0.html",
    leaveUrl: "https://www.stadt-stade.info/buergerservice/dienstleistungen/wohnsitz-abmeldung-904000852-0.html?myMedium=1",
    arrivalTitle: "Wohnsitz anmelden",
    sameTitle: "Wohnsitz Ummeldung",
    otherTitle: "Wohnsitz anmelden",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld: "Bei Zuzug aus dem Ausland nennt die Seite die letzte Wohnanschrift in Deutschland. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "landau",
    ags: "07313000",
    office: "Ordnungsamt, Abteilung Bürgerbüro der Stadt Landau in der Pfalz",
    arrivalUrl: "https://www.landau.de/Verwaltung-Politik/%C3%96ffentliche-Informationen/%C3%84mter-und-Abteilungen/index.php?FID=288.722.1&ModID=10&object=tx%7C2644.2",
    sameUrl: "https://www.landau.de/Verwaltung-Politik/Was-erledige-ich-wo-/Dienstleistungen/Wohnsitz-%C3%A4ndern.php?FID=2644.177.1",
    otherUrl: "https://www.landau.de/Verwaltung-Politik/%C3%96ffentliche-Informationen/%C3%84mter-und-Abteilungen/index.php?FID=288.722.1&ModID=10&object=tx%7C2644.2",
    leaveUrl: "https://www.landau.de/Verwaltung-Politik/index.php?FID=288.720.1&ModID=10&object=tx%7C2644.2",
    arrivalTitle: "Wohnsitz anmelden",
    sameTitle: "Wohnsitz ändern",
    otherTitle: "Wohnsitz anmelden",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld: "Wenn der Zuzug aus dem Ausland erfolgt, benötigt die Meldebehörde gegebenenfalls Heirats- oder Geburtsurkunden. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "frankenthal",
    ags: "07311000",
    office: "Abteilung Bürgerservice der Stadt Frankenthal (Pfalz)",
    arrivalUrl: "https://www.frankenthal.de/stadt-frankenthal/de/buergerservice-views/leistungen/RLP:entry:70200/wohnsitz-anmelden/",
    sameUrl: "https://www.frankenthal.de/stadt-frankenthal/de/buergerservice-views/leistungen/RLP:entry:70200/wohnsitz-anmelden/",
    otherUrl: "https://www.frankenthal.de/stadt-frankenthal/de/buergerservice-views/leistungen/RLP:entry:70200/wohnsitz-anmelden/",
    leaveUrl: "https://www.frankenthal.de/stadt-frankenthal/de/buergerservice-views/leistungen/RLP:entry:70218/wohnsitz-abmeldung/",
    arrivalTitle: "Wohnsitz anmelden",
    sameTitle: "Wohnsitz anmelden",
    otherTitle: "Wohnsitz anmelden",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld: "Bei Zuzug aus dem Ausland nennt die Seite die letzte Wohnanschrift in Deutschland. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "soest",
    ags: "05974040",
    office: "Bürger Büro der Stadt Soest",
    arrivalUrl: "https://www.soest.de/politik-verwaltung/dienstleistungen-a-z/anmeldung-ummeldung-am-wohnort",
    sameUrl: "https://www.soest.de/politik-verwaltung/dienstleistungen-a-z/anmeldung-ummeldung-am-wohnort",
    otherUrl: "https://www.soest.de/politik-verwaltung/dienstleistungen-a-z/anmeldung-ummeldung-am-wohnort",
    leaveUrl: "https://www.soest.de/politik-verwaltung/dienstleistungen-a-z/abmeldung-vom-wohnort",
    arrivalTitle: "Anmeldung \\ Ummeldung am Wohnort",
    sameTitle: "Anmeldung \\ Ummeldung am Wohnort",
    otherTitle: "Anmeldung \\ Ummeldung am Wohnort",
    leaveTitle: "Abmeldung vom Wohnort",
    arrivalWithheld: "Für eine Anmeldung direkt aus dem Ausland ist eine persönliche Vorsprache weiterhin unumgänglich. Die Online-Wohnsitzanmeldung gilt nur für Umzüge innerhalb von Soest bzw. Anmeldungen innerhalb von Deutschland.",
  },
  {
    id: "goslar",
    ags: "03153017",
    office: "Bürgerbüro der Stadt Goslar",
    arrivalUrl: "https://www.goslar.de/stadt-und-verwaltung/buergerbuero-vor-ort/was-wird-benoetigt",
    sameUrl: "https://www.goslar.de/stadt-und-verwaltung/buergerbuero-vor-ort/was-wird-benoetigt",
    otherUrl: "https://www.goslar.de/stadt-und-verwaltung/buergerbuero-vor-ort/was-wird-benoetigt",
    leaveUrl: "https://www.goslar.de/stadt-und-verwaltung/buergerbuero-vor-ort",
    arrivalTitle: "Was wird benötigt?",
    sameTitle: "Was wird benötigt?",
    otherTitle: "Was wird benötigt?",
    leaveTitle: "Bürgerbüro der Stadt Goslar",
    leaveKind: "visit",
    leaveLabel: CONTACT,
    arrivalWithheld: "Wohnsitz anmelden gilt für den Zuzug aus einer anderen Gemeinde oder aus dem Ausland. Die Anmeldung ist persönlich vorzunehmen.",
  },
  {
    id: "gotha",
    ags: "16067029",
    office: "Bürgerbüro der Stadt Gotha",
    arrivalUrl: "https://www.gotha.de/de/leistung/leistung/348/wohnort/3744/zustaendigestelle/50/wohnung_anmelden.html",
    sameUrl: "https://www.gotha.de/de/leistung/leistung/364/wohnort/3744/zustaendigestelle/50/wohnsitz_%C3%84nderung.html",
    otherUrl: "https://www.gotha.de/de/leistung/leistung/348/wohnort/3744/zustaendigestelle/50/wohnung_anmelden.html",
    leaveUrl: "https://www.gotha.de/de/leistung/leistung/383/wohnort/3744/zustaendigestelle/50/wohnsitz_abmelden.html",
    arrivalTitle: "Wohnung anmelden",
    sameTitle: "Wohnsitz Änderung",
    otherTitle: "Wohnung anmelden",
    leaveTitle: "Wohnsitz abmelden",
    arrivalWithheld: "Zusätzliche Unterlagen nennt die Seite für aus dem Ausland zugezogene Personen. Die elektronische Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "wittenberg",
    ags: "15091375",
    office: "Bürgerservice der Lutherstadt Wittenberg",
    arrivalUrl: "https://www.wittenberg.de/buergerservice/dienstleistungen/wohnsitz-anmelden-900000031-0.html?myMedium=1",
    sameUrl: "https://www.wittenberg.de/portal/seiten/herzlich-willkommen-im-buergerbuero-900000016-36670.html",
    otherUrl: "https://www.wittenberg.de/buergerservice/dienstleistungen/wohnsitz-anmelden-900000031-0.html?myMedium=1",
    leaveUrl: "https://www.wittenberg.de/buergerservice/dienstleistungen/wohnsitz-abmelden-900000029-0.html?myMedium=1",
    arrivalTitle: "Wohnsitz anmelden",
    sameTitle: "Herzlich willkommen im Bürgerbüro",
    otherTitle: "Wohnsitz anmelden",
    leaveTitle: "Wohnsitz abmelden",
    arrivalWithheld: "Bei Zuzug aus dem Ausland nennt die Anmeldeseite die letzte Wohnanschrift in Deutschland. Die Bürgerbüro-Seite verlangt bei Zuzug aus dem Ausland das persönliche Erscheinen aller anzumeldenden Personen.",
  },
  {
    id: "homburg",
    ags: "10045114",
    office: "Bürgeramt der Kreisstadt Homburg",
    arrivalUrl: "https://www.homburg.de/rathaus/stadtverwaltung/recht-und-ordnung/burgeramt/burgerburo-einwohnermelde-und-passwesen/anmeldungen-abmeldungen-und-ummeldungen/",
    sameUrl: "https://www.homburg.de/rathaus/stadtverwaltung/recht-und-ordnung/burgeramt/burgerburo-einwohnermelde-und-passwesen/anmeldungen-abmeldungen-und-ummeldungen/",
    otherUrl: "https://www.homburg.de/rathaus/stadtverwaltung/recht-und-ordnung/burgeramt/burgerburo-einwohnermelde-und-passwesen/anmeldungen-abmeldungen-und-ummeldungen/",
    leaveUrl: "https://termine-reservieren.de/termine/homburg/select2?md=1",
    arrivalTitle: "Anmeldungen, Abmeldungen und Ummeldungen",
    sameTitle: "Anmeldungen, Abmeldungen und Ummeldungen",
    otherTitle: "Anmeldungen, Abmeldungen und Ummeldungen",
    leaveTitle: "Wohnsitz Abmeldung",
    leaveKind: "appointment",
    leaveLabel: APPOINTMENT,
    arrivalWithheld: "Bei einem Zuzug aus dem Ausland ist die Anmeldung nur persönlich unter Vorlage der Ausweisdokumente im Bürgeramt möglich.",
  },
];

export function districtSeatsBatch3Records(): HousingRecord[] {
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
        actions: [page(item.arrivalUrl, INFO_ARRIVAL)],
        withheld: item.arrivalWithheld ?? ARRIVAL_WITHHELD,
      },
      {
        ...shared,
        situation: "same",
        office: item.office,
        localName: item.sameTitle,
        sourceUrl: item.sameUrl,
        sourceTitle: item.sameTitle,
        actions: [page(item.sameUrl, item.sameLabel ?? INFO_SAME, item.sameKind ?? "information")],
      },
      {
        ...shared,
        situation: "other",
        office: item.office,
        localName: item.otherTitle,
        sourceUrl: item.otherUrl,
        sourceTitle: item.otherTitle,
        actions: [page(item.otherUrl, INFO_OTHER)],
      },
    ];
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
