import type { HousingAction, HousingRecord } from "./housing-coverage";

const CHECKED = "2026-12-21";
const ARRIVAL_WITHHELD =
  "Die elektronische Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt. Es bleibt die persönliche Anmeldung bei der genannten Stelle.";

type RelatedLink = Readonly<{
  href: string;
  label: NonNullable<HousingAction["label"]>;
  note: NonNullable<HousingAction["note"]>;
}>;

type CityPages = Readonly<{
  id: string;
  ags: string;
  office: string;
  arrivalOffice?: string;
  otherOffice?: string;
  arrivalUrl: string;
  sameUrl: string;
  otherUrl: string;
  leaveUrl: string;
  arrivalTitle: string;
  sameTitle: string;
  otherTitle: string;
  leaveTitle: string;
  arrivalWithheld?: string;
  otherWithheld?: string;
  arrivalRelated?: readonly RelatedLink[];
  otherRelated?: readonly RelatedLink[];
}>;

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function related(link: RelatedLink): HousingAction {
  return { key: "related", kind: "information", href: link.href, label: link.label, note: link.note };
}

const DORTMUND_EU: RelatedLink = {
  href: "https://www.dortmund.de/services/freizuegigkeitsangelegenheiten-38-2-3.html",
  label: {
    de: "Nur für Staatsangehörige anderer EU-Staaten: Freizügigkeitsangelegenheiten (38/2-3)",
    sk: "Len pre štátnych príslušníkov iných štátov EÚ: Freizügigkeitsangelegenheiten (38/2-3)",
    en: "Only for nationals of other EU states: Freizügigkeitsangelegenheiten (38/2-3)",
  },
  note: {
    de: "Die Übersicht bestimmt diesen Weg ausschließlich für Staatsangehörige anderer EU-Staaten.",
    sk: "Prehľad určuje túto cestu výlučne pre štátnych príslušníkov iných štátov EÚ.",
    en: "The overview assigns this path exclusively to nationals of other EU states.",
  },
};

const DORTMUND_NON_EU: RelatedLink = {
  href: "https://www.dortmund.de/services/familiaere-und-unbefristete-aufenthalte-38-4-1.html",
  label: {
    de: "Nur für Staatsangehörige von Nicht-EU-Staaten: Bürgerdienste International",
    sk: "Len pre štátnych príslušníkov štátov mimo EÚ: Bürgerdienste International",
    en: "Only for nationals of non-EU states: Bürgerdienste International",
  },
  note: {
    de: "Die Übersicht bestimmt die Bürgerdienste International für Nicht-EU-Staatsangehörige. Diese Seite nennt die Anmeldung von Drittstaatsangehörigen.",
    sk: "Prehľad určuje Bürgerdienste International pre štátnych príslušníkov mimo EÚ. Táto stránka uvádza prihlásenie štátnych príslušníkov tretích krajín.",
    en: "The overview assigns Bürgerdienste International to non-EU nationals. This page names registration of third-country nationals.",
  },
};

const GELSENKIRCHEN_EU: RelatedLink = {
  href: "https://www.gelsenkirchen.de/de/_meta/buergerservice/1651-anmeldung-aus-dem-eu-ausland-nur-eu-buergerinnen-und-buerger",
  label: {
    de: "Nur für ausländische EU-Staatsangehörige, die direkt aus dem (EU-)Ausland zuziehen: EUROPAcenter",
    sk: "Len pre zahraničných štátnych príslušníkov EÚ, ktorí prichádzajú priamo z (EÚ) zahraničia: EUROPAcenter",
    en: "Only for foreign EU nationals arriving directly from (EU) abroad: EUROPAcenter",
  },
  note: {
    de: "Das EUROPAcenter gilt ausschließlich für EU-Bürgerinnen und EU-Bürger, die direkt aus dem (EU-)Ausland zuziehen.",
    sk: "EUROPAcenter platí výlučne pre občanov EÚ, ktorí sa prisťahujú priamo z (EÚ) zahraničia.",
    en: "The EUROPAcenter applies exclusively to EU citizens arriving directly from (EU) abroad.",
  },
};

const CITIES: readonly CityPages[] = [
  {
    id: "koeln",
    ags: "05315000",
    office: "Kundenzentren der Stadt Köln",
    arrivalUrl: "https://www.stadt-koeln.de/service/produkte/00415/index.html",
    sameUrl: "https://www.stadt-koeln.de/service/produkte/00437/index.html",
    otherUrl: "https://www.stadt-koeln.de/service/produkte/00415/index.html",
    leaveUrl: "https://www.stadt-koeln.de/service/produkte/00414/index.html",
    arrivalTitle: "Anmeldung Ihres Wohnsitzes",
    sameTitle: "Ummeldung Ihres Wohnsitzes",
    otherTitle: "Anmeldung Ihres Wohnsitzes",
    leaveTitle: "Abmeldung Ihres Wohnsitzes",
    arrivalWithheld: "Bei Zuzug aus dem Ausland müssen alle meldepflichtigen Personen selbst im Kundenzentrum vorsprechen. Die Online-Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "frankfurt",
    ags: "06412000",
    office: "Bürgerämter der Stadt Frankfurt am Main",
    arrivalUrl: "https://frankfurt.de/leistungen/Umzug-8958631/Abmeldungen-Ummeldungen-Anmeldungen-8958634/Anmeldung-einer-Wohnung",
    sameUrl: "https://frankfurt.de/Leistungen/Umzug-8958631/Abmeldungen-Ummeldungen-Anmeldungen-8958634/Ummeldung-einer-Wohnung",
    otherUrl: "https://frankfurt.de/leistungen/Umzug-8958631/Abmeldungen-Ummeldungen-Anmeldungen-8958634/Anmeldung-einer-Wohnung",
    leaveUrl: "https://frankfurt.de/leistungen/Umzug-8958631/Abmeldungen-Ummeldungen-Anmeldungen-8958634/Abmeldung-einer-Wohnung",
    arrivalTitle: "Anmeldung einer Wohnung",
    sameTitle: "Ummeldung einer Wohnung",
    otherTitle: "Anmeldung einer Wohnung",
    leaveTitle: "Abmeldung einer Wohnung",
    arrivalWithheld: "Die Frankfurter Anmeldeseite schließt die Online-Anmeldung aus dem Ausland aus. Für die erste Anmeldung nach dem Zuzug aus dem Ausland bleibt die persönliche Anmeldung in einem Bürgeramt.",
  },
  {
    id: "duesseldorf",
    ags: "05111000",
    office: "Bürgerbüros der Stadt Düsseldorf",
    arrivalUrl: "https://service.duesseldorf.de/suche/-/vr-bis-detail/dienstleistung/227/show",
    sameUrl: "https://service.duesseldorf.de/suche/-/vr-bis-detail/dienstleistung/208/show",
    otherUrl: "https://service.duesseldorf.de/suche/-/vr-bis-detail/dienstleistung/227/show",
    leaveUrl: "https://service.duesseldorf.de/suche/-/vr-bis-detail/dienstleistung/240/show",
    arrivalTitle: "Anmeldung eines Wohnsitzes",
    sameTitle: "Ummeldung eines Wohnsitzes",
    otherTitle: "Anmeldung eines Wohnsitzes",
    leaveTitle: "Abmeldung eines Wohnsitzes",
    arrivalWithheld: "Das Onlineverfahren setzt voraus, dass alle Personen bereits im Melderegister verknüpft sind. Für die erste Anmeldung nach dem Zuzug aus dem Ausland bleibt die persönliche Anmeldung in einem Bürgerbüro.",
  },
  {
    id: "leipzig",
    ags: "14713000",
    office: "Bürgerbüros der Stadt Leipzig",
    arrivalUrl: "https://www.leipzig.de/leben-in-leipzig/soziales/migration-und-integration/willkommenszentrum/erste-schritte-in-leipzig",
    sameUrl: "https://www.leipzig.de/service-portal/dienstleistung/wohnung-an-oder-ummelden-5333e768c725b",
    otherUrl: "https://www.leipzig.de/service-portal/dienstleistung/wohnung-an-oder-ummelden-5333e768c725b",
    leaveUrl: "https://www.leipzig.de/service-portal/dienstleistung/wohnung-abmelden-5334167600657",
    arrivalTitle: "Erste Schritte in Leipzig für neu zugewanderte Migrant/-innen",
    sameTitle: "Wohnung an- oder ummelden",
    otherTitle: "Wohnung an- oder ummelden",
    leaveTitle: "Abmeldung ins Ausland",
    arrivalWithheld: "Die Willkommensseite verlangt die Anmeldung im Bürgerbüro nach dem Zuzug nach Leipzig. Der digitale Dienst gilt für den Zuzug aus einer anderen deutschen Kommune und ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "dortmund",
    ags: "05913000",
    office: "Bürgerdienste der Stadt Dortmund",
    arrivalOffice: "Bürgerdienste der Stadt Dortmund, für EU-Staatsangehörige das Amt für Migration, für Nicht-EU-Staatsangehörige die Bürgerdienste International",
    otherOffice: "Bürgerdienste der Stadt Dortmund, für EU-Staatsangehörige das Amt für Migration, für Nicht-EU-Staatsangehörige die Bürgerdienste International",
    arrivalUrl: "https://www.dortmund.de/services/wohnsitzanmeldung.html",
    sameUrl: "https://www.dortmund.de/services/ummeldung-einer-wohnung-innerhalb-dortmunds.html",
    otherUrl: "https://www.dortmund.de/services/wohnsitzanmeldung.html",
    leaveUrl: "https://www.dortmund.de/services/wohnsitzabmeldung.html",
    arrivalTitle: "Wohnsitz in Dortmund anmelden",
    sameTitle: "Wohnung innerhalb Dortmunds ummelden",
    otherTitle: "Wohnsitz in Dortmund anmelden",
    leaveTitle: "Wohnsitz abmelden",
    arrivalWithheld: "Deutsche Staatsangehörige melden sich bei den Bürgerdiensten an. Staatsangehörige anderer EU-Staaten melden sich ausschließlich über das Amt für Migration, Team Freizügigkeitsangelegenheiten (38/2-3). Nicht-EU-Staatsangehörige melden sich bei den Bürgerdiensten International. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht der gemeinsame Weg aller Fälle. Die Sprache der Oberfläche bestimmt weder die Staatsangehörigkeit noch das Herkunftsland.",
    otherWithheld: "Die Übersicht gilt für den Zuzug aus einer anderen Gemeinde oder aus dem Ausland. Deutsche Staatsangehörige nutzen die Bürgerdienste. EU-Staatsangehörige und Nicht-EU-Staatsangehörige haben die jeweils ausgewiesene Stelle.",
    arrivalRelated: [DORTMUND_EU, DORTMUND_NON_EU],
    otherRelated: [DORTMUND_EU, DORTMUND_NON_EU],
  },
  {
    id: "bremen",
    ags: "04011000",
    office: "BürgerServiceCenter der Stadt Bremen",
    arrivalUrl: "https://www.service.bremen.de/dienstleistungen/wohnsitz-bei-zuzug-aus-dem-ausland-anmelden-123039",
    sameUrl: "https://www.service.bremen.de/dienstleistungen/wohnsitz-als-alleinige-wohnung-oder-hauptwohnung-anmelden-204128",
    otherUrl: "https://www.service.bremen.de/dienstleistungen/wohnsitz-als-alleinige-wohnung-oder-hauptwohnung-anmelden-204128",
    leaveUrl: "https://www.service.bremen.de/dienstleistungen/wohnsitz-abmelden-8374",
    arrivalTitle: "Wohnsitz bei Zuzug aus dem Ausland anmelden",
    sameTitle: "Wohnsitz als alleinige Wohnung oder Hauptwohnung anmelden",
    otherTitle: "Wohnsitz als alleinige Wohnung oder Hauptwohnung anmelden",
    leaveTitle: "Wohnsitz abmelden",
    arrivalWithheld: "Bei Zuzug aus dem Ausland ist die Anmeldung über den Onlinedienst nicht möglich. Alle anzumeldenden Personen müssen persönlich in einem BürgerServiceCenter erscheinen.",
  },
  {
    id: "essen",
    ags: "05113000",
    office: "Bürgerämter der Stadt Essen",
    arrivalUrl: "https://service.essen.de/detail/-/vr-bis-detail/dienstleistung/41483/show",
    sameUrl: "https://service.essen.de/detail/-/vr-bis-detail/dienstleistung/41861/show",
    otherUrl: "https://service.essen.de/detail/-/vr-bis-detail/dienstleistung/41483/show",
    leaveUrl: "https://service.essen.de/detail/-/vr-bis-detail/dienstleistung/41480/show",
    arrivalTitle: "Anmeldung Wohnsitz",
    sameTitle: "Ummeldung Wohnsitz",
    otherTitle: "Anmeldung Wohnsitz",
    leaveTitle: "Abmeldung Wohnsitz",
    arrivalWithheld: "Bei Anmeldungen aus dem Ausland müssen alle anzumeldenden Personen im Bürgeramt anwesend sein. Staatsangehörige der EU- bzw. EWR-Staaten können sich in jedem Bürgeramt anmelden.",
  },
  {
    id: "dresden",
    ags: "14612000",
    office: "Bürgerbüros der Landeshauptstadt Dresden",
    arrivalUrl: "https://welcome.dresden.de/de/zuwanderer/leben-dresden/wohnung-finden.php",
    sameUrl: "https://www.dresden.de/de/rathaus/dienstleistungen/Wohnung-an-und-ummelden.php",
    otherUrl: "https://www.dresden.de/de/rathaus/dienstleistungen/Wohnung-an-und-ummelden.php",
    leaveUrl: "https://www.dresden.de/de/rathaus/dienstleistungen/Wohnung-abmelden.php",
    arrivalTitle: "Wohnen in Dresden",
    sameTitle: "Wohnung an- und ummelden",
    otherTitle: "Wohnung an- und ummelden",
    leaveTitle: "Wohnung abmelden",
    arrivalWithheld: "Die Willkommensseite verlangt nach dem Einzug die Anmeldung im Bürgerbüro mit Reisepass und Wohnungsgeberbestätigung. Die Online-Anmeldung setzt einen Online-Ausweis voraus und ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "hannover",
    ags: "03241001",
    office: "Bürgerämter der Landeshauptstadt Hannover",
    arrivalUrl: "https://hannover.gov.de/buergerservice/dienstleistungen/anmeldung-einer-wohnung-zuzug-nach-hannover-900000016-0.html?myMedium=1",
    sameUrl: "https://hannover.gov.de/buergerservice/dienstleistungen/anmeldung-einer-wohnung-umzug-innerhalb-hannovers-900000006-0.html?myMedium=1",
    otherUrl: "https://hannover.gov.de/buergerservice/dienstleistungen/anmeldung-einer-wohnung-zuzug-nach-hannover-900000016-0.html?myMedium=1",
    leaveUrl: "https://hannover.gov.de/buergerservice/dienstleistungen/abmeldung-einer-wohnung-wegzug-aus-hannover-900000020-0.html?myMedium=1",
    arrivalTitle: "Anmeldung einer Wohnung: Zuzug nach Hannover",
    sameTitle: "Anmeldung einer Wohnung: Umzug innerhalb Hannovers",
    otherTitle: "Anmeldung einer Wohnung: Zuzug nach Hannover",
    leaveTitle: "Abmeldung einer Wohnung: Wegzug aus Hannover",
    arrivalWithheld: "Die Zuzugsseite verlangt grundsätzlich die persönliche Vorsprache im Bürgeramt. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "duisburg",
    ags: "05112000",
    office: "Bürger-Service-Stationen der Stadt Duisburg",
    arrivalUrl: "https://service.duisburg.de/suche/-/vr-bis-detail/dienstleistung/73265/show",
    sameUrl: "https://www.duisburg.de/vv/produkte/pro_du/dez_ob/90/Ummeldungen_von_einwohnern_mit_deutscher_oder_eu_staatsangehoerigkeit",
    otherUrl: "https://service.duisburg.de/suche/-/vr-bis-detail/dienstleistung/73265/show",
    leaveUrl: "https://service.duisburg.de/suche/-/vr-bis-detail/dienstleistung/73266/show",
    arrivalTitle: "Anmeldung von Einwohnern mit deutscher Staatsangehörigkeit oder EU-Staatsangehörigkeit",
    sameTitle: "Ummeldungen von Einwohnern mit deutscher oder EU-Staatsangehörigkeit",
    otherTitle: "Anmeldung von Einwohnern mit deutscher Staatsangehörigkeit oder EU-Staatsangehörigkeit",
    leaveTitle: "Abmeldung von Einwohnern mit deutscher Staatsangehörigkeit oder EU-Staatsangehörigkeit",
    arrivalWithheld: "Einwohner mit deutscher oder EU-Staatsangehörigkeit melden sich nach dem Zuzug aus einer anderen Stadt oder aus dem Ausland in den Bürger-Service-Stationen an. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "bochum",
    ags: "05911000",
    office: "Bürgerbüros der Stadt Bochum",
    arrivalUrl: "https://www.bochum.de/Welcome-Office-Bochum/Ankommen-in-Bochum",
    sameUrl: "https://www.bochum.de/Buergerbuero/Dienstleistungen-und-Infos/Anmeldung-in-Bochum",
    otherUrl: "https://www.bochum.de/Buergerbuero/Dienstleistungen-und-Infos/Anmeldung-in-Bochum",
    leaveUrl: "https://www.bochum.de/Buergerbuero/Dienstleistungen-und-Infos/Abmeldung-aus-Bochum",
    arrivalTitle: "Ankommen in Bochum",
    sameTitle: "Anmeldung in Bochum",
    otherTitle: "Anmeldung in Bochum",
    leaveTitle: "Abmeldung aus Bochum",
    arrivalWithheld: "Die Willkommensseite verlangt nach dem Zuzug nach Bochum die Wohnsitzanmeldung im Bürgerbüro. Der Onlinedienst ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "wuppertal",
    ags: "05124000",
    office: "Einwohnermeldeamt der Stadt Wuppertal",
    arrivalUrl: "https://www.wuppertal.de/vv/produkte/003/102370100000770429.php",
    sameUrl: "https://www.wuppertal.de/vv/produkte/003/Ummelden.php",
    otherUrl: "https://www.wuppertal.de/vv/produkte/003/102370100000770429.php",
    leaveUrl: "https://www.wuppertal.de/vv/produkte/003/Abmeldung.php",
    arrivalTitle: "Anmeldung in eine Wohnung",
    sameTitle: "Ummeldung in eine Wohnung",
    otherTitle: "Anmeldung in eine Wohnung",
    leaveTitle: "Abmeldung aus einer Wohnung",
    arrivalWithheld: "Bei Zuzug aus dem Ausland müssen alle anzumeldenden Personen persönlich vorsprechen. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "bielefeld",
    ags: "05711000",
    office: "Bürgerberatungen der Stadt Bielefeld",
    arrivalUrl: "https://service.bielefeld.de/detail/-/vr-bis-detail/dienstleistung/8420/show",
    sameUrl: "https://service.bielefeld.de/detail/-/vr-bis-detail/dienstleistung/8382/show",
    otherUrl: "https://service.bielefeld.de/detail/-/vr-bis-detail/dienstleistung/8420/show",
    leaveUrl: "https://service.bielefeld.de/detail/-/vr-bis-detail/dienstleistung/8487/show",
    arrivalTitle: "Wohnsitz anmelden",
    sameTitle: "Wohnsitz ummelden",
    otherTitle: "Wohnsitz anmelden",
    leaveTitle: "Wohnsitz abmelden - Wegzug ins Ausland",
    arrivalWithheld: "Bei Zuzug aus dem Ausland ist eine Bevollmächtigung nicht möglich; alle meldepflichtigen Personen müssen persönlich in einer Bürgerberatung vorsprechen. Die Online-Anmeldung setzt einen Umzug innerhalb Deutschlands voraus.",
  },
  {
    id: "bonn",
    ags: "05314000",
    office: "Dienstleistungszentrum und Bezirksrathäuser der Bundesstadt Bonn",
    arrivalUrl: "https://www.bonn.de/vv/produkte/Anmeldung-nach-dem-Meldegesetz",
    sameUrl: "https://www.bonn.de/vv/produkte/Ummeldung-nach-dem-Meldegesetz-Umzug-innerhalb-des-Stadtgebietes.php",
    otherUrl: "https://www.bonn.de/vv/produkte/Anmeldung-nach-dem-Meldegesetz",
    leaveUrl: "https://www.bonn.de/vv/produkte/Abmeldung-nach-dem-Meldegesetz.php",
    arrivalTitle: "Anmeldung nach dem Meldegesetz",
    sameTitle: "Ummeldung nach dem Meldegesetz (Umzug innerhalb des Stadtgebietes)",
    otherTitle: "Anmeldung nach dem Meldegesetz",
    leaveTitle: "Abmeldung nach dem Meldegesetz",
    arrivalWithheld: "Bei Zuzug aus dem Ausland verlangt die Anmeldeseite Personenstandsurkunden und die persönliche Anmeldung. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "muenster",
    ags: "05515000",
    office: "Bürgerbüros der Stadt Münster",
    arrivalUrl: "https://www.stadt-muenster.de/muenster-fuer-mich/neu-in-muenster",
    sameUrl: "https://www.stadt-muenster.de/buergerservice/meldeangelegenheiten",
    otherUrl: "https://www.stadt-muenster.de/buergerservice/meldeangelegenheiten/anmeldung",
    leaveUrl: "https://www.stadt-muenster.de/buergerservice/meldeangelegenheiten/abmeldung",
    arrivalTitle: "Neu in Münster",
    sameTitle: "Meldeangelegenheiten",
    otherTitle: "Anmeldung",
    leaveTitle: "Abmeldung",
    arrivalWithheld: "Die Seite für Neubürger verlangt nach dem Zuzug die Anmeldung in einem der Bürgerbüros. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "wiesbaden",
    ags: "06414000",
    office: "Bürgerbüro und Ortsverwaltungen der Landeshauptstadt Wiesbaden",
    arrivalUrl: "https://www.wiesbaden.de/vv/produkte/34/Wohnungsanmeldung",
    sameUrl: "https://www.wiesbaden.de/vv/produkte/34/Wohnungsummeldung",
    otherUrl: "https://www.wiesbaden.de/vv/produkte/34/Wohnungsanmeldung",
    leaveUrl: "https://www.wiesbaden.de/vv/produkte/34/Wohnungsabmeldung",
    arrivalTitle: "Wohnungsanmeldung in Wiesbaden",
    sameTitle: "Wohnungsummeldung innerhalb Wiesbadens",
    otherTitle: "Wohnungsanmeldung in Wiesbaden",
    leaveTitle: "Wohnungsabmeldung",
    arrivalWithheld: "Die Anmeldeseite nennt zusätzliche Angaben für aus dem Ausland zugezogene Personen. Die elektronische Wohnsitzanmeldung setzt einen Online-Ausweis voraus und ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "moenchengladbach",
    ags: "05116000",
    office: "Meldestellen des Fachbereiches Bürgerservice der Stadt Mönchengladbach",
    arrivalUrl: "https://service.moenchengladbach.de/suche/-/vr-bis-detail/dienstleistung/1084/show",
    sameUrl: "https://service.moenchengladbach.de/suche/-/vr-bis-detail/dienstleistung/1084/show",
    otherUrl: "https://service.moenchengladbach.de/suche/-/vr-bis-detail/dienstleistung/1084/show",
    leaveUrl: "https://service.moenchengladbach.de/suche/-/vr-bis-detail/dienstleistung/610/show",
    arrivalTitle: "Anmeldung der Wohnung",
    sameTitle: "Anmeldung der Wohnung",
    otherTitle: "Anmeldung der Wohnung",
    leaveTitle: "Abmeldung der Wohnung",
    arrivalWithheld: "Die Terminvergabe führt die Anmeldung bei Zuzug aus dem Ausland als eigenes Anliegen der Meldestellen. Die Online-Anmeldung setzt einen Umzug innerhalb Deutschlands voraus.",
  },
  {
    id: "gelsenkirchen",
    ags: "05513000",
    office: "BÜRGERcenter der Stadt Gelsenkirchen",
    arrivalOffice: "BÜRGERcenter und EUROPAcenter der Stadt Gelsenkirchen",
    arrivalUrl: "https://www.gelsenkirchen.de/de/_meta/buergerservice/535-anmeldung-beim-bezug-einer-wohnung",
    sameUrl: "https://www.gelsenkirchen.de/de/_meta/buergerservice/540-ummelden-des-wohnsitzes-in-einer-gemeinde",
    otherUrl: "https://www.gelsenkirchen.de/de/_meta/buergerservice/535-anmeldung-beim-bezug-einer-wohnung-bei-umzuegen-innerhalb-deutschlands-oder-dem-nicht-eu-raum-sowie-fuer-eu-zuzuege-ohne-auslaendische-eu-staatsbuergerschaft",
    leaveUrl: "https://www.gelsenkirchen.de/de/_meta/buergerservice/537-abmeldung-einer-wohnung",
    arrivalTitle: "Anmeldung beim Bezug einer Wohnung (bei Umzügen innerhalb Deutschlands oder dem Nicht-EU-Raum sowie für EU-Zuzüge ohne ausländische EU-Staatsbürgerschaft)",
    sameTitle: "Ummelden des Wohnsitzes in einer Gemeinde",
    otherTitle: "Anmeldung beim Bezug einer Wohnung (bei Umzügen innerhalb Deutschlands oder dem Nicht-EU-Raum sowie für EU-Zuzüge ohne ausländische EU-Staatsbürgerschaft)",
    leaveTitle: "Abmeldung einer Wohnung",
    arrivalWithheld: "Hauptlink BÜRGERcenter: Zuzug aus dem Nicht-EU-Ausland sowie Zuzug aus dem EU-Ausland mit deutscher oder Nicht-EU-Staatsangehörigkeit. EUROPAcenter: nur ausländische EU-Staatsangehörige, die direkt aus dem (EU-)Ausland zuziehen. Eine Online-Anmeldung ist für den Zuzug aus dem Ausland nicht vorgesehen. Die Sprache der Oberfläche bestimmt weder die Staatsangehörigkeit noch das Herkunftsland.",
    arrivalRelated: [GELSENKIRCHEN_EU],
  },
  {
    id: "aachen",
    ags: "05334002",
    office: "Bürger*innenbüro und Bezirksämter der Stadt Aachen",
    arrivalUrl: "https://serviceportal.aachen.de/suche/-/vr-bis-detail/dienstleistung/4599/show",
    sameUrl: "https://serviceportal.aachen.de/suche/-/vr-bis-detail/dienstleistung/2704/show",
    otherUrl: "https://serviceportal.aachen.de/suche/-/vr-bis-detail/dienstleistung/4599/show",
    leaveUrl: "https://serviceportal.aachen.de/suche/-/vr-bis-detail/dienstleistung/2705/show",
    arrivalTitle: "Wohnsitz: Anmeldung",
    sameTitle: "Wohnsitz: Ummeldung",
    otherTitle: "Wohnsitz: Anmeldung",
    leaveTitle: "Wohnsitz: Abmeldung",
    arrivalWithheld: "Wer aus dem Ausland nach Aachen gezogen ist, muss persönlich vorsprechen. Die elektronische Wohnsitzanmeldung ist für diese erste Anmeldung nicht möglich.",
  },
  {
    id: "braunschweig",
    ags: "03101000",
    office: "Bezirksgeschäftsstellen und Bürgerservice der Stadt Braunschweig",
    arrivalUrl: "https://www.braunschweig.de/vv/produkte/II/32/32_4/32_41/anmeldung.php",
    sameUrl: "https://www.braunschweig.de/vv/produkte/II/32/32_4/32_41/ummeldung.php",
    otherUrl: "https://www.braunschweig.de/vv/produkte/II/32/32_4/32_41/anmeldung.php",
    leaveUrl: "https://www.braunschweig.de/vv/produkte/II/32/32_4/32_41/wohnsitz-abmeldung-des-hauptwohnsitzes.php",
    arrivalTitle: "Hauptwohnsitz anmelden",
    sameTitle: "Hauptwohnsitz ummelden",
    otherTitle: "Hauptwohnsitz anmelden",
    leaveTitle: "Hauptwohnsitz abmelden",
    arrivalWithheld: "Bei einem Zuzug aus dem Ausland müssen alle Mitglieder einer Familie anwesend sein; eine Anmeldung durch einen Bevollmächtigten ist nicht möglich.",
  },
];

export function largeCityRecords(): HousingRecord[] {
  return CITIES.flatMap((item) => {
    const shared = { id: item.id, ags: item.ags, status: "verified" as const, checked: CHECKED };
    return [
      {
        ...shared,
        situation: "arrival" as const,
        office: item.arrivalOffice ?? item.office,
        localName: item.arrivalTitle,
        sourceUrl: item.arrivalUrl,
        sourceTitle: item.arrivalTitle,
        actions: [page(item.arrivalUrl), ...(item.arrivalRelated ?? []).map(related)],
        withheld: item.arrivalWithheld ?? ARRIVAL_WITHHELD,
      },
      {
        ...shared,
        situation: "same" as const,
        office: item.office,
        localName: item.sameTitle,
        sourceUrl: item.sameUrl,
        sourceTitle: item.sameTitle,
        actions: [page(item.sameUrl)],
      },
      {
        ...shared,
        situation: "other" as const,
        office: item.otherOffice ?? item.office,
        localName: item.otherTitle,
        sourceUrl: item.otherUrl,
        sourceTitle: item.otherTitle,
        actions: [page(item.otherUrl), ...(item.otherRelated ?? []).map(related)],
        withheld: item.otherWithheld,
      },
      {
        ...shared,
        situation: "leave" as const,
        office: item.office,
        localName: item.leaveTitle,
        sourceUrl: item.leaveUrl,
        sourceTitle: item.leaveTitle,
        actions: [page(item.leaveUrl)],
      },
    ];
  });
}
