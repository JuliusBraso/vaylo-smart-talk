import type { HousingAction, HousingActionKind, HousingLocaleText, HousingRecord } from "./housing-coverage";

const CHECKED = "2026-12-21";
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

type RelatedLink = Readonly<{
  href: string;
  label: HousingLocaleText;
  note: HousingLocaleText;
}>;

type CityPages = Readonly<{
  id: string;
  ags: string;
  office: string;
  arrivalOffice?: string;
  otherOffice?: string;
  leaveOffice?: string;
  arrivalUrl: string;
  sameUrl: string;
  otherUrl: string;
  leaveUrl: string;
  arrivalTitle: string;
  sameTitle: string;
  otherTitle: string;
  leaveTitle: string;
  arrivalKind?: HousingActionKind;
  arrivalLabel?: HousingLocaleText;
  arrivalWithheld?: string;
  arrivalRelated?: readonly RelatedLink[];
  otherRelated?: readonly RelatedLink[];
  leaveRelated?: readonly RelatedLink[];
}>;

function page(href: string, label: HousingLocaleText, kind: HousingActionKind = "information"): HousingAction {
  return { key: "page", kind, href, label };
}

function related(link: RelatedLink): HousingAction {
  return { key: "related", kind: "information", href: link.href, label: link.label, note: link.note };
}

const PADERBORN_EU: RelatedLink = {
  href: "https://mein-digiport.de/suche/-/vr-bis-detail/dienstleistung/1976466/show",
  label: {
    de: "Nur bei EU-Staatsangehörigkeit und erstem Zuzug aus dem Ausland: Anmeldung im Einwohneramt Bahnhofstraße",
    sk: "Len pri štátnej príslušnosti EÚ a prvom príchode zo zahraničia: prihlásenie v Einwohneramt Bahnhofstraße",
    en: "Only for EU nationality and first arrival from abroad: registration at Einwohneramt Bahnhofstraße",
  },
  note: {
    de: "EU-Bürger, die aus dem Ausland zuziehen, können wegen der Prüfung ihrer Identitätsdokumente nur im Einwohneramt Bahnhofstraße angemeldet werden.",
    sk: "Občania EÚ, ktorí prichádzajú zo zahraničia, sa kvôli kontrole dokladov môžu prihlásiť len v Einwohneramt Bahnhofstraße.",
    en: "EU citizens arriving from abroad can register only at Einwohneramt Bahnhofstraße because their identity documents are checked there.",
  },
};

const GOETTINGEN_ABROAD: RelatedLink = {
  href: "https://www.goettingen.de/buergerservice/dienstleistungen/anmeldung-einer-wohnung-elektronische-wohnsitzanmeldung-900000643-0.html?myMedium=1",
  label: {
    de: "Nur beim Zuzug aus dem Ausland: Termin in der Einwohnermeldestelle, die Online-Anmeldung gilt dafür nicht",
    sk: "Len pri príchode zo zahraničia: termín v Einwohnermeldestelle, online prihlásenie na to neplatí",
    en: "Only when arriving from abroad: appointment at the Einwohnermeldestelle, online registration does not cover this",
  },
  note: {
    de: "Der Online-Dienst ermöglicht keinen Zuzug aus dem Ausland. In diesem Fall ist ein Termin in der Einwohnermeldestelle notwendig.",
    sk: "Online služba neumožňuje príchod zo zahraničia. V tom prípade je potrebný termín v Einwohnermeldestelle.",
    en: "The online service does not cover arrival from abroad. In that case an appointment at the Einwohnermeldestelle is required.",
  },
};

const BOTTROP_NON_EU: RelatedLink = {
  href: "https://www.bottrop.de/vv/produkte/dezernat3/30/113010100000075435.php",
  label: {
    de: "Nur ohne EU- oder EWR-Staatsangehörigkeit: Anmeldung bei der Ausländerbehörde",
    sk: "Len bez štátnej príslušnosti EÚ alebo EHP: prihlásenie na Ausländerbehörde",
    en: "Only without EU or EEA nationality: registration at the Ausländerbehörde",
  },
  note: {
    de: "Die Anmeldung des Wohnsitzes von ausländischen Mitbürgerinnen und Mitbürgern aus Ländern außerhalb der EU sowie der EWR-Staaten erfolgt bei der Ausländerbehörde.",
    sk: "Prihlásenie pobytu cudzincov z krajín mimo EÚ a štátov EHP prebieha na Ausländerbehörde.",
    en: "Residence registration for foreign nationals from outside the EU and the EEA states takes place at the Ausländerbehörde.",
  },
};

const REMSCHEID_FOREIGN: RelatedLink = {
  href: "https://www.remscheid.de/vv/produkte/3.32/anmeldung-wohnung-nebenwohnung.php",
  label: {
    de: "Nur bei fehlenden Ausweisdokumenten: Anmeldung in der Ausländerbehörde",
    sk: "Len pri chýbajúcich dokladoch totožnosti: prihlásenie na Ausländerbehörde",
    en: "Only if identity documents are missing: registration at the Ausländerbehörde",
  },
  note: {
    de: "Wenn Ausländer keine Dokumente zur Identifikation vorlegen können, müssen sie die Anmeldung in der Ausländerbehörde durchführen. Die Erstanmeldung aus dem Ausland ist nur persönlich möglich.",
    sk: "Ak cudzinci nemôžu predložiť doklady totožnosti, musia prihlásenie vybaviť na Ausländerbehörde. Prvé prihlásenie zo zahraničia je možné len osobne.",
    en: "If foreign nationals cannot present identity documents, they must register at the Ausländerbehörde. First registration from abroad is possible only in person.",
  },
};

const KOBLENZ_ABROAD: RelatedLink = {
  href: "https://www.koblenz.de/rathaus/verwaltung/aemter-und-abteilungen-a-z/buergeramt-der-stadt-koblenz/",
  label: {
    de: "Nur beim Zuzug aus dem Ausland: Anmeldung aus dem Ausland mit Terminbuchung im Bürgeramt",
    sk: "Len pri príchode zo zahraničia: prihlásenie zo zahraničia s rezerváciou termínu v Bürgeramt",
    en: "Only when arriving from abroad: registration from abroad with appointment booking at the Bürgeramt",
  },
  note: {
    de: "Das Bürgeramt führt die Anmeldung aus dem Ausland als eigene Leistung mit Terminbuchung. Die Informationsseite verlangt bei Zuzug aus dem Ausland immer die persönliche Vorsprache.",
    sk: "Bürgeramt vedie prihlásenie zo zahraničia ako samostatnú službu s rezerváciou termínu. Informačná stránka pri príchode zo zahraničia vždy vyžaduje osobnú návštevu.",
    en: "The Bürgeramt lists registration from abroad as its own service with appointment booking. The information page always requires a personal visit when arriving from abroad.",
  },
};

const BERGISCH_ABROAD: RelatedLink = {
  href: "https://tempus-termine.com/termine/index.php?anlagennr=101",
  label: {
    de: "Nur beim Zuzug aus dem Ausland: Terminreservierung Anmeldung aus dem Ausland",
    sk: "Len pri príchode zo zahraničia: rezervácia termínu Anmeldung aus dem Ausland",
    en: "Only when arriving from abroad: appointment booking for registration from abroad",
  },
  note: {
    de: "Die Terminreservierung unterscheidet Anmeldung von außerhalb und Anmeldung aus dem Ausland.",
    sk: "Rezervácia termínu rozlišuje prihlásenie z inej obce a prihlásenie zo zahraničia.",
    en: "Appointment booking distinguishes registration from elsewhere in Germany and registration from abroad.",
  },
};

const SIEGEN_ABROAD: RelatedLink = {
  href: "https://www.siegen.de/rathaus-politik/stadtverwaltung/dienstleistungen-a-bis-z/detailseite/anmeldung-hauptwohnsitz-nebenwohnsitz-zweitwohnsitz",
  label: {
    de: "Nur beim Zuzug aus dem Ausland: persönliche Anmeldung nur in den Bürgerbüros Siegen und Weidenau",
    sk: "Len pri príchode zo zahraničia: osobné prihlásenie len v Bürgerbüros Siegen a Weidenau",
    en: "Only when arriving from abroad: in-person registration only at the Siegen and Weidenau Bürgerbüros",
  },
  note: {
    de: "Bei einem Zuzug aus dem Ausland müssen alle anzumeldenden Personen persönlich vorsprechen. Eine Anmeldung aus dem Ausland ist nur in den Bürgerbüros Siegen und Weidenau möglich.",
    sk: "Pri príchode zo zahraničia musia všetky prihlasované osoby prísť osobne. Prihlásenie zo zahraničia je možné len v Bürgerbüros Siegen a Weidenau.",
    en: "When arriving from abroad, every person being registered must appear in person. Registration from abroad is possible only at the Siegen and Weidenau Bürgerbüros.",
  },
};

const MOERS_ABROAD: RelatedLink = {
  href: "https://www.moers.de/rathaus-politik/rathaus/dienstleistungen/anmeldung-des-wohnsitzes-online-beantragung",
  label: {
    de: "Informationen zur Anmeldung öffnen: Online-Weg gilt für den Zuzug aus dem Bundesgebiet",
    sk: "Otvoriť informácie o prihlásení: online cesta platí pre príchod zo spolkovej republiky",
    en: "Open registration information: the online path covers arrival from elsewhere in Germany",
  },
  note: {
    de: "Die Informationsseite beschreibt die Anmeldung, wenn eine Wohnung bezogen wird, und den Zuzug aus dem Bundesgebiet. Die Terminreservierung führt die Anmeldung bei Zuzug aus dem Ausland als eigenes Anliegen.",
    sk: "Informačná stránka opisuje prihlásenie pri nasťahovaní a príchod zo spolkovej republiky. Rezervácia termínu vedie prihlásenie pri príchode zo zahraničia ako samostatnú položku.",
    en: "The information page describes registration when taking a dwelling and arrival from elsewhere in Germany. Appointment booking lists registration after arrival from abroad as its own item.",
  },
};

const CITIES: readonly CityPages[] = [
  {
    id: "osnabrueck",
    ags: "03404000",
    office: "Bürgeramt der Stadt Osnabrück, Stadthaus 1",
    arrivalUrl: "https://service.osnabrueck.de/dienstleistungen/-/egov-bis-detail/dienstleistung/5181/show",
    sameUrl: "https://service.osnabrueck.de/dienstleistungen/-/egov-bis-detail/dienstleistung/5521/show",
    otherUrl: "https://service.osnabrueck.de/dienstleistungen/-/egov-bis-detail/dienstleistung/5181/show",
    leaveUrl: "https://service.osnabrueck.de/dienstleistungen/-/egov-bis-detail/dienstleistung/4767/show",
    arrivalTitle: "Anmeldung Hauptwohnsitz (Zuzug)",
    sameTitle: "Ummeldung",
    otherTitle: "Anmeldung Hauptwohnsitz (Zuzug)",
    leaveTitle: "Abmeldung aus Osnabrück (Wegzug)",
    arrivalWithheld: "Die Anmeldung mit Hauptwohnsitz in Osnabrück ist persönlich nach Terminvereinbarung möglich. Bei Zuzug aus dem Ausland gilt die Bevollmächtigung nicht; hier ist eine persönliche Vorsprache notwendig. Die Online-Anmeldung setzt einen Umzug innerhalb Deutschlands voraus.",
  },
  {
    id: "solingen",
    ags: "05122000",
    office: "Bürgerbüros der Stadt Solingen",
    arrivalUrl: "https://solingen.de/inhalt/verzeichnis/product/cthwudckx1vcrvy70gl624yg",
    sameUrl: "https://solingen.de/inhalt/verzeichnis/product/293",
    otherUrl: "https://solingen.de/inhalt/verzeichnis/product/cthwudckx1vcrvy70gl624yg",
    leaveUrl: "https://solingen.de/inhalt/verzeichnis/product/255",
    arrivalTitle: "Wohnung: Neuanmeldung in Solingen",
    sameTitle: "Wohnung: Ummeldung innerhalb Solingens",
    otherTitle: "Wohnung: Neuanmeldung in Solingen",
    leaveTitle: "Wohnung abmelden",
    arrivalWithheld: "Wenn Sie aus einer anderen Stadt oder aus dem Ausland nach Solingen ziehen, müssen Sie sich hier anmelden. Bei Zuzug aus dem Ausland ist die persönliche Vorsprache erforderlich.",
  },
  {
    id: "herne",
    ags: "05916000",
    office: "Einwohner- und Bürgerämter Herne-Mitte und Rathaus Wanne-Eickel",
    arrivalUrl: "https://serviceportal.herne.de/detail/-/vr-bis-detail/dienstleistung/17125/show",
    sameUrl: "https://serviceportal.herne.de/detail/-/vr-bis-detail/dienstleistung/17125/show",
    otherUrl: "https://serviceportal.herne.de/detail/-/vr-bis-detail/dienstleistung/17125/show",
    leaveUrl: "https://serviceportal.herne.de/detail/-/vr-bis-detail/dienstleistung/21594/show",
    arrivalTitle: "Wohnsitzmeldung",
    sameTitle: "Wohnsitzmeldung",
    otherTitle: "Wohnsitzmeldung",
    leaveTitle: "Abmeldung bei der Meldebehörde",
    arrivalWithheld: "Wer eine neue Wohnung bezieht, muss sich anmelden. Handelt es sich um eine Anmeldung von Personen, die aus dem Ausland zuziehen, muss jede Person bei der Anmeldung anwesend sein. Ohne eID oder deutschen Personalausweis ist keine Online-Anmeldung möglich.",
  },
  {
    id: "paderborn",
    ags: "05774032",
    office: "Einwohneramt der Stadt Paderborn",
    arrivalOffice: "Einwohneramt der Stadt Paderborn, für EU-Bürger aus dem Ausland nur Einwohneramt Bahnhofstraße",
    arrivalUrl: "https://mein-digiport.de/suche/-/vr-bis-detail/dienstleistung/20062/show",
    sameUrl: "https://mein-digiport.de/suche/-/vr-bis-detail/dienstleistung/20062/show",
    otherUrl: "https://mein-digiport.de/suche/-/vr-bis-detail/dienstleistung/20062/show",
    leaveUrl: "https://mein-digiport.de/suche/-/vr-bis-detail/dienstleistung/19964/show",
    arrivalTitle: "An- und Ummeldung einer Wohnung",
    sameTitle: "An- und Ummeldung einer Wohnung",
    otherTitle: "An- und Ummeldung einer Wohnung",
    leaveTitle: "Abmeldung ins Ausland / Abmeldung einer Nebenwohnung",
    arrivalWithheld: "Bei Zuzug nach Paderborn bzw. Umzug innerhalb Paderborns besteht die Meldepflicht. Bei Zuzug aus dem Ausland müssen alle meldepflichtigen Personen persönlich vorsprechen. EU-Bürger, die aus dem Ausland zuziehen, können nur im Einwohneramt Bahnhofstraße angemeldet werden.",
    arrivalRelated: [PADERBORN_EU],
  },
  {
    id: "neuss",
    ags: "05162024",
    office: "Bürgeramt der Stadt Neuss",
    arrivalUrl: "https://serviceportal-neuss.de/suche/-/vr-bis-detail/dienstleistung/25303/show",
    sameUrl: "https://serviceportal-neuss.de/suche/-/vr-bis-detail/dienstleistung/25303/show",
    otherUrl: "https://serviceportal-neuss.de/suche/-/vr-bis-detail/dienstleistung/25303/show",
    leaveUrl: "https://serviceportal-neuss.de/suche/-/vr-bis-detail/dienstleistung/25150/show",
    arrivalTitle: "Wohnsitz anmelden und ummelden",
    sameTitle: "Wohnsitz anmelden und ummelden",
    otherTitle: "Wohnsitz anmelden und ummelden",
    leaveTitle: "Wohnsitz abmelden",
    arrivalWithheld: "Für die Ummeldung innerhalb von Neuss gelten dieselben Voraussetzungen wie bei der Anmeldung nach einem Zuzug aus einer anderen Gemeinde oder aus dem Ausland. Die elektronische Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht der ausgewiesene Weg.",
  },
  {
    id: "offenbach",
    ags: "06413000",
    office: "Bürgerbüro der Stadt Offenbach am Main",
    arrivalUrl: "https://www.offenbach.de/vv/produkte/tsabus/wohnsitz_anmeldung_8966931.php",
    sameUrl: "https://www.offenbach.de/vv/produkte/tsabus/185010100000050650.php",
    otherUrl: "https://www.offenbach.de/vv/produkte/tsabus/wohnsitz_anmeldung_8966931.php",
    leaveUrl: "https://www.offenbach.de/vv/produkte/tsabus/wohnsitz_abmeldung_8968283.php",
    arrivalTitle: "Wohnsitz Anmeldung",
    sameTitle: "Wohnsitz Ummeldung",
    otherTitle: "Wohnsitz Anmeldung",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld: "Wer eine Wohnung bezieht, hat sich anzumelden. Aus dem Ausland zugezogene Personen benötigen zusätzlich die letzte Wohnanschrift in Deutschland. Die Online-Anmeldung setzt voraus, dass die Person vorher in Deutschland gemeldet war.",
  },
  {
    id: "goettingen",
    ags: "03159016",
    office: "Einwohnerangelegenheiten der Stadt Göttingen",
    arrivalUrl: "https://www.goettingen.de/buergerservice/dienstleistungen/anmeldung-von-neubuergern-einschliesslich-nebenwohnsitz--900000512-0.html?myMedium=1",
    sameUrl: "https://www.goettingen.de/buergerservice/dienstleistungen/ummeldung-einer-wohnung-900000515-0.html?myMedium=1",
    otherUrl: "https://www.goettingen.de/buergerservice/dienstleistungen/anmeldung-von-neubuergern-einschliesslich-nebenwohnsitz--900000512-0.html?myMedium=1",
    leaveUrl: "https://www.goettingen.de/buergerservice/dienstleistungen/abmeldung-von-einwohnern-900000384-0.html?myMedium=1",
    arrivalTitle: "Anmeldung von Neubürgern (einschließlich Nebenwohnsitz)",
    sameTitle: "Ummeldung einer Wohnung",
    otherTitle: "Anmeldung von Neubürgern (einschließlich Nebenwohnsitz)",
    leaveTitle: "Abmeldung von Einwohnern",
    arrivalWithheld: "Personen, die eine Wohnung beziehen, haben sich anzumelden. Der Online-Dienst ermöglicht keinen Zuzug aus dem Ausland; in diesem Fall ist ein Termin in der Einwohnermeldestelle notwendig.",
    arrivalRelated: [GOETTINGEN_ABROAD],
  },
  {
    id: "wolfsburg",
    ags: "03103000",
    office: "Bürgerdienste der Stadt Wolfsburg, Rathaus B",
    arrivalUrl: "https://www.wolfsburg.de/dienstleistungsbeschreibungen/anmelden-des-wohnsitzes",
    sameUrl: "https://www.wolfsburg.de/dienstleistungsbeschreibungen/ummelden-des-wohnsitzes",
    otherUrl: "https://www.wolfsburg.de/dienstleistungsbeschreibungen/anmelden-des-wohnsitzes",
    leaveUrl: "https://www.wolfsburg.de/de/dienstleistungsbeschreibungen/wohnsitz-abmelden",
    arrivalTitle: "Anmelden des Wohnsitzes",
    sameTitle: "Ummelden des Wohnsitzes",
    otherTitle: "Anmelden des Wohnsitzes",
    leaveTitle: "Wohnsitz abmelden",
    arrivalWithheld: "Eine Anmeldung erfolgt, wenn eine Person aus einer anderen Gemeinde nach Wolfsburg zuzieht. Dies gilt auch, wenn die Person aus dem Ausland zuzieht. Die Anmeldung mit alleiniger Wohnung kann nur mit persönlicher Vorsprache erfolgen.",
  },
  {
    id: "bremerhaven",
    ags: "04012000",
    office: "Bürger- und Ordnungsamt, Bürgerbüro Mitte und Bürgerbüro Nord",
    arrivalUrl: "https://www.bremerhaven.de/de/verwaltung-politik-sicherheit/buergerservice/dienstleistungen/wohnsitz-als-hauptwohnsitz-anmelden.149045.html",
    sameUrl: "https://www.bremerhaven.de/de/verwaltung-politik-sicherheit/buergerservice/dienstleistungen/wohnsitz-als-hauptwohnsitz-anmelden.149045.html",
    otherUrl: "https://www.bremerhaven.de/de/verwaltung-politik-sicherheit/buergerservice/dienstleistungen/wohnsitz-als-hauptwohnsitz-anmelden.149045.html",
    leaveUrl: "https://www.bremerhaven.de/de/verwaltung-politik-sicherheit/buergerservice/dienstleistungen/wohnsitz-abmelden.36516.html",
    arrivalTitle: "Wohnsitz als Hauptwohnsitz anmelden",
    sameTitle: "Wohnsitz als Hauptwohnsitz anmelden",
    otherTitle: "Wohnsitz als Hauptwohnsitz anmelden",
    leaveTitle: "Wohnsitz abmelden",
    arrivalWithheld: "Bei einem Zuzug aus dem Ausland müssen Sie sich persönlich in einem Bürgerbüro anmelden. Alle Personen, die angemeldet werden sollen, müssen dabei sein. Die Online-Anmeldung gilt für den Umzug innerhalb Bremerhavens oder den Zuzug aus einer anderen Stadt in Deutschland.",
  },
  {
    id: "bottrop",
    ags: "05512000",
    office: "Bürgerbüro Bottrop und Bürgerbüro Kirchhellen",
    arrivalOffice: "Bürgerbüros der Stadt Bottrop, für Personen ohne EU- oder EWR-Staatsangehörigkeit die Ausländerbehörde",
    arrivalUrl: "https://www.bottrop.de/vv/produkte/dezernat3/33/Anmeldung-des-Wohnsitzes.php",
    sameUrl: "https://www.bottrop.de/vv/produkte/dezernat3/33/Ummeldung-des-Wohnsitzes.php",
    otherUrl: "https://www.bottrop.de/vv/produkte/dezernat3/33/Anmeldung-des-Wohnsitzes.php",
    leaveUrl: "https://www.bottrop.de/vv/produkte/dezernat3/33/Abmeldung-des-Wohnsitzes.php",
    arrivalTitle: "Anmeldung des Wohnsitzes",
    sameTitle: "Ummeldung des Wohnsitzes (Umzug innerhalb des Stadtgebietes Bottrop)",
    otherTitle: "Anmeldung des Wohnsitzes",
    leaveTitle: "Abmeldung des Wohnsitzes",
    arrivalWithheld: "Wer eine Wohnung bezieht, hat sich anzumelden. Die Anmeldung des Wohnsitzes von ausländischen Mitbürgerinnen und Mitbürgern aus Ländern außerhalb der EU sowie der EWR-Staaten erfolgt im Fachbereich Recht und Ordnung.",
    arrivalRelated: [BOTTROP_NON_EU],
  },
  {
    id: "recklinghausen",
    ags: "05562032",
    office: "Bürgerbüro der Stadt Recklinghausen, Stadthaus A",
    arrivalUrl: "https://www.recklinghausen.de/Inhalte/Startseite/Rathaus_Politik/Buergerservice/Buergerservice/_bso.asp?id=2227&seite=angebot",
    sameUrl: "https://www.recklinghausen.de/Inhalte/Startseite/Rathaus_Politik/Buergerservice/Buergerservice/_bso.asp?id=2578&seite=angebot",
    otherUrl: "https://www.recklinghausen.de/Inhalte/Startseite/Rathaus_Politik/Buergerservice/Buergerservice/_bso.asp?id=2227&seite=angebot",
    leaveUrl: "https://www.recklinghausen.de/Inhalte/Startseite/Rathaus_Politik/Buergerservice/Buergerservice/_bso.asp?id=2200&seite=angebot",
    arrivalTitle: "Anmeldung",
    sameTitle: "Ummeldung",
    otherTitle: "Anmeldung",
    leaveTitle: "Abmeldung",
    arrivalWithheld: "Wenn Sie nach Recklinghausen gezogen sind, müssen Sie sich anmelden. Bei Zuzügen aus dem Ausland haben alle anzumeldenden Personen persönlich vorzusprechen. Zuzüge aus dem Ausland sind online nicht möglich.",
  },
  {
    id: "remscheid",
    ags: "05120000",
    office: "Bürgerservice der Stadt Remscheid",
    arrivalUrl: "https://www.remscheid.de/vv/produkte/3.32/anmeldung-wohnung-nebenwohnung.php",
    sameUrl: "https://www.remscheid.de/vv/produkte/3.32/anmeldung-wohnung-nebenwohnung.php",
    otherUrl: "https://www.remscheid.de/vv/produkte/3.32/anmeldung-wohnung-nebenwohnung.php",
    leaveUrl: "https://www.remscheid.de/vv/produkte/3.32/146380100000022124.php",
    arrivalTitle: "An- Ummeldung Wohnung/Nebenwohnung",
    sameTitle: "An- Ummeldung Wohnung/Nebenwohnung",
    otherTitle: "An- Ummeldung Wohnung/Nebenwohnung",
    leaveTitle: "Abmeldung Wohnung/Nebenwohnung",
    arrivalWithheld: "Alle Anmeldungen werden vom Bürgerservice durchgeführt, auch Zuzüge aus dem Ausland. Die Erstanmeldung aus dem Ausland ist nur persönlich möglich. Wenn Ausländer keine Dokumente zur Identifikation vorlegen können, müssen sie die Anmeldung in der Ausländerbehörde durchführen.",
    arrivalRelated: [REMSCHEID_FOREIGN],
  },
  {
    id: "koblenz",
    ags: "07111000",
    office: "Bürgeramt der Stadt Koblenz",
    arrivalUrl: "https://www.koblenz.de/buergerservice/leistungen/RLP:entry:64790:ANLR-VLR/wohnsitz-anmelden/",
    sameUrl: "https://www.koblenz.de/buergerservice/leistungen/RLP:entry:64790:ANLR-VLR/wohnsitz-anmelden/",
    otherUrl: "https://www.koblenz.de/buergerservice/leistungen/RLP:entry:64790:ANLR-VLR/wohnsitz-anmelden/",
    leaveUrl: "https://www.koblenz.de/buergerservice/leistungen/RLP:entry:65116:ANLR-VLR/wohnsitz-abmeldung/",
    arrivalTitle: "Wohnsitz anmelden",
    sameTitle: "Wohnsitz anmelden",
    otherTitle: "Wohnsitz anmelden",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld: "Wenn Sie aus dem Ausland zuziehen, ist immer eine persönliche Vorsprache im Bürgeramt zur Anmeldung notwendig. Das Bürgeramt führt dafür die eigene Leistung Anmeldung aus dem Ausland mit Terminbuchung.",
    arrivalRelated: [KOBLENZ_ABROAD],
  },
  {
    id: "bergischgladbach",
    ags: "05378004",
    office: "Bürgerbüros der Stadt Bergisch Gladbach",
    arrivalUrl: "https://www.bergischgladbach.de/Dienstleistung.aspx?dlid=1909",
    sameUrl: "https://www.bergischgladbach.de/Dienstleistung.aspx?dlid=1912",
    otherUrl: "https://www.bergischgladbach.de/Dienstleistung.aspx?dlid=1909",
    leaveUrl: "https://www.bergischgladbach.de/Dienstleistung.aspx?dlid=1907",
    arrivalTitle: "Anmeldung",
    sameTitle: "Ummeldung - Wohnungswechsel innerhalb von Bergisch Gladbach",
    otherTitle: "Anmeldung",
    leaveTitle: "Abmeldung",
    arrivalWithheld: "Wenn Sie in Bergisch Gladbach eine Wohnung oder ein Haus beziehen, müssen Sie sich in den Bürgerbüros anmelden. Die Terminreservierung unterscheidet Anmeldung von außerhalb und Anmeldung aus dem Ausland.",
    arrivalRelated: [BERGISCH_ABROAD],
  },
  {
    id: "jena",
    ags: "16053000",
    office: "Bürgerservice der Stadt Jena",
    arrivalUrl: "https://service.jena.de/de/wohnung-anmelden",
    sameUrl: "https://service.jena.de/de/wohnung-ummelden",
    otherUrl: "https://service.jena.de/de/wohnung-anmelden",
    leaveUrl: "https://service.jena.de/de/wohnung-abmelden",
    arrivalTitle: "Wohnung anmelden",
    sameTitle: "Wohnung ummelden",
    otherTitle: "Wohnung anmelden",
    leaveTitle: "Wohnung abmelden",
    arrivalWithheld: "Wenn Sie nach Jena ziehen, müssen Sie sich beim Bürgerservice anmelden. Bei Anmeldung einer Wohnung von Personen aus dem Ausland sind alle früheren und aktuellen Personenstandsurkunden vorzulegen. Die elektronische Anmeldung ist nur bei einem Umzug innerhalb Deutschlands möglich.",
  },
  {
    id: "trier",
    ags: "07211000",
    office: "Bürgerdienste – Pass-/Meldewesen der Stadt Trier",
    arrivalUrl: "https://www.trier.de/service/dienstleistungen-a-z/15768.Lebenslagen-fuer-Buergerinnen-und-Buerger.html?detID=1261",
    sameUrl: "https://www.trier.de/service/dienstleistungen-a-z/15768.Lebenslagen-fuer-Buergerinnen-und-Buerger.html?detID=1261",
    otherUrl: "https://www.trier.de/service/dienstleistungen-a-z/15768.Lebenslagen-fuer-Buergerinnen-und-Buerger.html?detID=1261",
    leaveUrl: "https://www.trier.de/service/dienstleistungen-a-z/17348.Unsere-Online-Leistungen-auf-einen-Blick.html?detID=1227",
    arrivalTitle: "Wohnsitz ändern",
    sameTitle: "Wohnsitz ändern",
    otherTitle: "Wohnsitz ändern",
    leaveTitle: "Wohnsitz abmelden wegen Auswanderung",
    arrivalWithheld: "Ziehen Sie um, müssen Sie sich an Ihrem neuen Wohnsitz anmelden. Den Online-Service können Sie nicht in Anspruch nehmen, wenn Sie aus dem Ausland zuziehen; dann müssen alle zuziehenden Personen vorsprechen.",
  },
  {
    id: "salzgitter",
    ags: "03102000",
    office: "BürgerCenter Salzgitter-Lebenstedt und BürgerCenter Salzgitter-Bad",
    arrivalUrl: "https://service.salzgitter.de/dienstleistungen/-/egov-bis-detail/dienstleistung/83080/show",
    sameUrl: "https://www.salzgitter.de/rathaus/fachdienste/ordnung/buergercenter/ummeldung",
    otherUrl: "https://service.salzgitter.de/dienstleistungen/-/egov-bis-detail/dienstleistung/83080/show",
    leaveUrl: "https://service.salzgitter.de/dienstleistungen/-/egov-bis-detail/dienstleistung/2771/show",
    arrivalTitle: "Wohnsitz Anmeldung als Hauptwohnsitz - Umzug",
    sameTitle: "Anmeldung, Abmeldung und Ummeldung",
    otherTitle: "Wohnsitz Anmeldung als Hauptwohnsitz - Umzug",
    leaveTitle: "Wohnsitz Abmeldung des Hauptwohnsitzes ins Ausland",
    arrivalWithheld: "Wer eine Wohnung bezieht, hat sich anzumelden. Für aus dem Ausland zugezogene Personen nennt die Seite die letzte Wohnanschrift in Deutschland. Die elektronische Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht eigens belegt.",
  },
  {
    id: "siegen",
    ags: "05970040",
    office: "Bürgerbüros der Stadt Siegen",
    arrivalOffice: "Bürgerbüros der Stadt Siegen, bei Zuzug aus dem Ausland nur Bürgerbüro Siegen und Bürgerbüro Weidenau",
    arrivalUrl: "https://www.siegen.de/rathaus-politik/stadtverwaltung/dienstleistungen-a-bis-z/detailseite/anmeldung-hauptwohnsitz-nebenwohnsitz-zweitwohnsitz",
    sameUrl: "https://www.siegen.de/rathaus-politik/stadtverwaltung/dienstleistungen-a-bis-z/detailseite/ummeldung-hauptwohnsitz-nebenwohnsitz-zweitwohnsitz",
    otherUrl: "https://www.siegen.de/rathaus-politik/stadtverwaltung/dienstleistungen-a-bis-z/detailseite/anmeldung-hauptwohnsitz-nebenwohnsitz-zweitwohnsitz",
    leaveUrl: "https://www.siegen.de/rathaus-politik/stadtverwaltung/dienstleistungen-a-bis-z/detailseite/abmeldung-hauptwohnsitz-einziger-wohnsitz",
    arrivalTitle: "Anmeldung Hauptwohnsitz/ Nebenwohnsitz (Zweitwohnsitz)",
    sameTitle: "Ummeldung Hauptwohnsitz/ Nebenwohnsitz (Zweitwohnsitz)",
    otherTitle: "Anmeldung Hauptwohnsitz/ Nebenwohnsitz (Zweitwohnsitz)",
    leaveTitle: "Abmeldung Hauptwohnsitz (einziger Wohnsitz)",
    arrivalWithheld: "Beziehen Sie eine neue Wohnung, müssen Sie sich anmelden. Bei einem Zuzug aus dem Ausland müssen alle anzumeldenden Personen persönlich vorsprechen. Eine Anmeldung aus dem Ausland ist nur in den Bürgerbüros Siegen und Weidenau möglich.",
    arrivalRelated: [SIEGEN_ABROAD],
  },
  {
    id: "moers",
    ags: "05170024",
    office: "Bürgerservice der Stadt Moers",
    arrivalUrl: "https://tevis.krzn.de/tevisweb090/select2?md=1",
    sameUrl: "https://www.moers.de/rathaus-politik/rathaus/dienstleistungen/ummeldung-des-wohnsitzes-online-beantragung",
    otherUrl: "https://www.moers.de/rathaus-politik/rathaus/dienstleistungen/anmeldung-des-wohnsitzes-online-beantragung",
    leaveUrl: "https://www.moers.de/rathaus-politik/rathaus/dienstleistungen/abmeldung-des-wohnsitzes",
    arrivalTitle: "Terminverwaltung Moers – Anmeldung Zuzug aus dem Ausland",
    sameTitle: "Ummeldung des Wohnsitzes - Online Beantragung",
    otherTitle: "Anmeldung des Wohnsitzes - Online Beantragung",
    leaveTitle: "Abmeldung des Wohnsitzes",
    arrivalKind: "appointment",
    arrivalLabel: APPOINTMENT,
    arrivalWithheld: "Die Terminreservierung führt die Anmeldung bei Zuzug aus dem Ausland als eigenes Anliegen. Die Online-Anmeldung beschreibt den Zuzug aus dem Bundesgebiet. Für die erste Anmeldung nach dem Zuzug aus dem Ausland bleibt die persönliche Anmeldung beim Bürgerservice.",
    arrivalRelated: [MOERS_ABROAD],
  },
  {
    id: "kaiserslautern",
    ags: "07312000",
    office: "Bürgercenter der Stadt Kaiserslautern",
    arrivalUrl: "https://www.kaiserslautern.de/serviceportal/dl/020680/",
    sameUrl: "https://www.kaiserslautern.de/serviceportal/dl/020688/index.html.de",
    otherUrl: "https://www.kaiserslautern.de/serviceportal/dl/020680/",
    leaveUrl: "https://kaiserslautern.de/serviceportal/dl/020679/index.html.de",
    arrivalTitle: "Anmeldung nach dem Meldegesetz",
    sameTitle: "Ummeldung nach dem Meldegesetz (Umzug innerhalb des Stadtgebietes)",
    otherTitle: "Anmeldung nach dem Meldegesetz",
    leaveTitle: "Abmeldung nach dem Meldegesetz",
    arrivalWithheld: "Wer eine Wohnung bezieht, hat sich anzumelden. Im Einzelfall kann die Meldebehörde auf persönliches Erscheinen bestehen, zum Beispiel beim Zuzug aus dem Ausland.",
  },
];

export function largeCityBatch3Records(): HousingRecord[] {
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
        actions: [page(item.arrivalUrl, item.arrivalLabel ?? INFO_ARRIVAL, item.arrivalKind ?? "information"), ...(item.arrivalRelated ?? []).map(related)],
        withheld: item.arrivalWithheld ?? ARRIVAL_WITHHELD,
      },
      {
        ...shared,
        situation: "same" as const,
        office: item.office,
        localName: item.sameTitle,
        sourceUrl: item.sameUrl,
        sourceTitle: item.sameTitle,
        actions: [page(item.sameUrl, INFO_SAME)],
      },
      {
        ...shared,
        situation: "other" as const,
        office: item.otherOffice ?? item.office,
        localName: item.otherTitle,
        sourceUrl: item.otherUrl,
        sourceTitle: item.otherTitle,
        actions: [page(item.otherUrl, INFO_OTHER), ...(item.otherRelated ?? []).map(related)],
      },
      {
        ...shared,
        situation: "leave" as const,
        office: item.leaveOffice ?? item.office,
        localName: item.leaveTitle,
        sourceUrl: item.leaveUrl,
        sourceTitle: item.leaveTitle,
        actions: [page(item.leaveUrl, INFO_LEAVE), ...(item.leaveRelated ?? []).map(related)],
      },
    ];
  });
}
