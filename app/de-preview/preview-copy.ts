import type { PlanId, ServiceId, ServiceLinkKey, TopicId } from "./preview-content";
import type { PreviewLocale } from "./preview-locale";
import { FAMILY_COPY, type FamilyCopy } from "./family-copy";
import { MOVE_COPY, type MoveCopy } from "./move-copy";
import { PENSION_COPY, type PensionCopy } from "./pension-copy";
import { HEALTH_COPY, type HealthCopy } from "./health-copy";
import { TAX_COPY, type TaxCopy } from "./tax-copy";
import { WORK_COPY, type WorkCopy } from "./work-copy";

export type PreviewCopy = {
  languageControl: string;
  languageList: string;
  nav: { themes: string; library: string; prices: string; label: string };
  login: string;
  loginUnavailable: string;
  heroTitle: string;
  heroLead: string;
  guideTitle: string;
  guideText: string;
  guideAction: string;
  bookAlt: string;
  assistantTitle: string;
  assistantText: string;
  assistantAction: string;
  ask: string;
  askNote: string;
  assistantLead: string;
  askChoiceText: string;
  textChoiceText: string;
  photoChoiceText: string;
  folderAlt: string;
  topicsTitle: string;
  topicsAll: string;
  topicsLabel: string;
  topicMore: string;
  libraryLead: string;
  situationTitle: string;
  situationLead: string;
  startGuide: string;
  stepPlace: string;
  stepOffice: string;
  stepPosition: string;
  back: string;
  next: string;
  home: string;
  exampleScope: string;
  placeLabel: string;
  placePlaceholder: string;
  placeSuggestions: string;
  placeNotFound: string;
  placeRefine: string;
  placeResultCount: string;
  placeNoProcedure: string;
  districtArrival: string;
  districtSource: string;
  placeSource: string;
  documentsTitle: string;
  choosePlaceFirst: string;
  walkedThrough: string;
  topics: Record<TopicId, { title: string; summary: string }>;
  confirmationName: string;
  confirmationDetail: string;
  confirmationAction: string;
  registrationName: string;
  registrationDetail: string;
  registrationAction: string;
  representativeName: string;
  representativeDetail: string;
  representativeAction: string;
  noFileNote: string;
  serviceLink: string;
  serviceGerman: string;
  links: Record<ServiceLinkKey, { label: string; note: string }>;
  services: Record<ServiceId, { place: string; office: string; note: string; source?: string }>;
  work: WorkCopy;
  tax: TaxCopy;
  health: HealthCopy;
  family: FamilyCopy;
  move: MoveCopy;
  pension: PensionCopy;
  explainTitle: string;
  explainStatus: string;
  explainSample: string;
  explainText: string;
  explainPhoto: string;
  planTitle: string;
  planIncludes: string;
  planOpen: string;
  planNotice: string;
  plans: Record<PlanId, { price: string; cadence: string }>;
};

const de: PreviewCopy = {
  languageControl: "Sprache",
  languageList: "Sprache wählen",
  nav: { themes: "Themen", library: "Bibliothek", prices: "Preise", label: "Hauptnavigation" },
  login: "Anmelden",
  loginUnavailable: "Die Anmeldung des Kontos ist in dieser lokalen Vorschau nicht verfügbar.",
  heroTitle: "Was möchten Sie erledigen?",
  heroLead: "Ihr Wegweiser für Behördenwege in Deutschland.",
  guideTitle: "Behördenwegweiser",
  guideText: "Wählen Sie Ihre Situation und folgen Sie der Anleitung Schritt für Schritt.",
  guideAction: "Wegweiser öffnen",
  bookAlt: "Aufgeschlagenes Buch mit einem Behördenformular",
  assistantTitle: "Behördenassistent",
  assistantText: "Online-Hilfe für Ihr Anliegen.",
  assistantAction: "Assistenten öffnen",
  ask: "Frag Birello",
  askNote: "Frag Birello öffnet die vorhandene Frage. Diese Navigation sendet keine Frage ab.",
  assistantLead: "Wählen Sie, wobei Birello helfen soll. Das Öffnen sendet keine Frage ab.",
  askChoiceText: "Die vorhandene Frage öffnen.",
  textChoiceText: "Eine lokale Vorschau, ohne Texterkennung.",
  photoChoiceText: "Eine lokale Vorschau, ohne Kamera und ohne Upload.",
  folderAlt: "Grüne Dokumentenmappe mit Schlüsseln",
  topicsTitle: "Themen im Alltag",
  topicsAll: "Alle Themen ansehen",
  topicsLabel: "Themen",
  topicMore: "Weitere Inhalte werden vorbereitet. Eine vollständige Abdeckung liegt nicht vor.",
  libraryLead: "Wählen Sie eine Situation und folgen Sie der Anleitung.",
  situationTitle: "Erste Wohnung in Deutschland – Anmeldung des Wohnsitzes",
  situationLead: "Ein vorbereitetes Beispiel. Sie gehen den Ablauf auf dieser Seite durch.",
  startGuide: "Anleitung öffnen",
  stepPlace: "Gemeinde wählen",
  stepOffice: "Zuständige Stelle",
  stepPosition: "Schritt {n} von {total}",
  back: "Zurück",
  next: "Weiter",
  home: "Startseite",
  exampleScope: "Es genügt der Name der Gemeinde. Ein örtliches Verfahren ist bisher für Berlin, Hamburg, München, Markt Weiltingen und die Gemeinden in den Landkreisen München, Ebersberg und Dachau vorbereitet.",
  placeLabel: "Stadt oder Gemeinde",
  placePlaceholder: "Z. B. Berlin oder Weiltingen",
  placeSuggestions: "Vorschläge",
  placeNotFound: "Die Gemeinde steht nicht in der Liste. Prüfen Sie den Namen.",
  placeRefine: "Es gibt weitere Treffer. Bitte den Namen genauer eingeben.",
  placeResultCount: "{n} Vorschläge",
  placeNoProcedure: "Für {name} haben wir noch kein örtliches Verfahren zur Anmeldung des Wohnsitzes.",
  districtArrival: "Die Seite heißt „{title}“. Für den Zuzug aus dem Ausland beschreibt sie die persönliche Anmeldung bei der genannten Stelle.",
  districtSource: "Quelle: {title}, örtliche Zuständigkeit geprüft am {date}.",
  placeSource: "Quelle: Statistisches Bundesamt (Destatis), Gemeindeverzeichnis, Gebietsstand 30.09.2026.",
  documentsTitle: "Unterlagen und Formulare",
  choosePlaceFirst: "Wählen Sie eine Gemeinde. Danach erscheint die zuständige Stelle.",
  walkedThrough: "Sie haben den Ablauf auf dieser Seite durchgesehen. Die Anmeldung beim Amt ist damit nicht erledigt.",
  topics: {
    wohnen: {
      title: "Wohnen & Umzug",
      summary: "Zwei vorbereitete Beispiele: Anmeldung der ersten Wohnung und Umzug aus der bisherigen einzigen Wohnung.",
    },
    arbeit: {
      title: "Arbeit & neuer Job",
      summary: "Ein vorbereitetes Beispiel: Das Arbeitsverhältnis endet. Weitere Inhalte werden vorbereitet.",
    },
    steuern: {
      title: "Steuern",
      summary: "Ein vorbereitetes Beispiel: die Steuerliche Identifikationsnummer (IdNr.). Weitere Inhalte werden vorbereitet.",
    },
    gesundheit: {
      title: "Gesundheit & Versicherung",
      summary: "Ein vorbereitetes Beispiel: der Start in eine Beschäftigung und die Krankenkasse. Weitere Inhalte werden vorbereitet.",
    },
    familie: {
      title: "Familie & Kinder",
      summary: "Ein vorbereitetes Beispiel: die erste Kindergeld-Antragstellung für ein neugeborenes Kind. Weitere Inhalte werden vorbereitet.",
    },
    rente: {
      title: "Rente & Pflege",
      summary: "Ein vorbereitetes Beispiel: die eigene Altersrente. Weitere Inhalte, auch zur Pflege, werden vorbereitet.",
    },
  },
  confirmationName: "Wohnungsgeberbestätigung",
  confirmationDetail: "Stellt der Wohnungsgeber aus.",
  confirmationAction: "Wohnungsgeberbestätigung öffnen (PDF)",
  registrationName: "Anmeldung",
  registrationDetail: "Die Anmeldung des Wohnsitzes nehmen Sie bei der Meldebehörde vor.",
  registrationAction: "Anmeldeformular öffnen (PDF)",
  representativeName: "Anmeldeformular und Vollmacht",
  representativeDetail: "Die Stadt nennt diese Datei, wenn eine bevollmächtigte Person die Anmeldung abgibt. Das PDF enthält den Meldeschein und auf der nächsten Seite die Vollmacht.",
  representativeAction: "Anmeldeformular und Vollmacht öffnen (PDF)",
  noFileNote: "Ein geprüftes Formular zum Herunterladen liegt für dieses Beispiel nicht vor.",
  serviceLink: "Offizielle Serviceseite öffnen",
  serviceGerman: "Die amtliche Seite ist auf Deutsch.",
  links: {
    appointment: {
      label: "Termin reservieren",
      note: "Öffnet die Online-Terminbuchung der Behörde. Es wird kein Termin abgeschickt.",
    },
    family: {
      label: "Wohnsitzanmeldung – Familie",
      note: "Öffnet die Seite der Stadt für Familien beim Bürgerbüro Ruppertstraße.",
    },
  },
  services: {
    berlin: {
      place: "Berlin",
      office: "Netz der Berliner Bürgerämter",
      note: "Dienstleistung 120686 zur Anmeldung des Wohnsitzes. Die Seite beschreibt das Netz der Bürgerämter und die persönliche Anmeldung im Bürgeramt nach einem Termin.",
    },
    weiltingen: {
      place: "Markt Weiltingen",
      office: "Verwaltungsgemeinschaft Wilburgstetten – Bürgerbüro",
      note: "Serviceseite der Anmeldung für Markt Weiltingen.",
    },
    muenchen: {
      place: "München",
      office: "Bürgerbüros der Landeshauptstadt München",
      note: "Persönliche Anmeldung einer erwachsenen Person für die eigene erste Wohnung. Die Beschreibung nennt eines der Bürgerbüros. Der Abschnitt Kontakt dieser Seite nennt das Bürgerbüro Scheidplatz: Besuchsadresse Belgradstraße 77, 80804 München, nur nach Terminvereinbarung. Postanschrift Ruppertstraße 19, 80466 München.",
      source: "Quelle: Landeshauptstadt München, Wohnsitzanmeldung, Bürgerbüro Scheidplatz, geprüft am 13. 12. 2026. Umfang: persönliche Anmeldung einer erwachsenen Person für die eigene erste Wohnung in der Stadt München.",
    },
    hamburg: {
      place: "Hamburg",
      office: "Hamburg Service – Einwohnerangelegenheiten",
      note: "Die Seite heißt „Umzug nach Hamburg aus dem Ausland melden“. Alle zuziehenden Personen erscheinen persönlich zu einem Termin. Die Seite verlinkt für diesen Fall keinen Online-Dienst.",
      source: "Quelle: Freie und Hansestadt Hamburg, Umzug nach Hamburg aus dem Ausland melden, geprüft am 14. 12. 2026.",
    },
  },
  work: WORK_COPY.de,
  tax: TAX_COPY.de,
  health: HEALTH_COPY.de,
  family: FAMILY_COPY.de,
  move: MOVE_COPY.de,
  pension: PENSION_COPY.de,
  explainTitle: "Text erklären und Dokument fotografieren",
  explainStatus: "Vorschau, nicht verfügbar. Es gibt kein Foto, keinen Upload und keine Texterkennung.",
  explainSample:
    "Fiktives Beispiel, nur zur Ansicht: „Bitte reichen Sie die Unterlagen für Ihre Anmeldung nach.“ Eine Erklärung würde den nächsten Schritt in einfachen Worten sagen. Diese Vorschau nimmt den Text nicht entgegen.",
  explainText: "Text erklären",
  explainPhoto: "Dokument fotografieren",
  planTitle: "Birello im Abo",
  planIncludes: "10 persönliche Fragen pro Monat.",
  planOpen: "Grenzen für Text erklären und Dokument fotografieren sind noch offen.",
  planNotice: "Darstellung zur Orientierung. Kein Abschluss und keine Abrechnung.",
  plans: {
    month: { price: "14,99 € / Monat", cadence: "Monatlich kündbar" },
    year: { price: "129,99 € / Jahr", cadence: "Jährliche Zahlung, nur als Darstellung" },
  },
};

const sk: PreviewCopy = {
  languageControl: "Jazyk",
  languageList: "Výber jazyka",
  nav: { themes: "Témy", library: "Knižnica", prices: "Ceny", label: "Hlavná navigácia" },
  login: "Prihlásiť sa",
  loginUnavailable: "Prihlásenie do účtu v tomto miestnom náhľade nie je dostupné.",
  heroTitle: "Čo potrebujete vybaviť?",
  heroLead: "Sprievodca úradnými postupmi v Nemecku.",
  guideTitle: "Byrokratický manuál",
  guideText: "Vyber si situáciu a prejdi si postup krok za krokom.",
  guideAction: "Otvoriť manuál",
  bookAlt: "Otvorená kniha s úradným formulárom",
  assistantTitle: "Byrokratický asistent",
  assistantText: "Online pomoc s tvojou situáciou.",
  assistantAction: "Otvoriť asistenta",
  ask: "Opýtať sa Birella",
  askNote: "Opýtať sa Birella otvorí existujúcu otázku. Toto prekliknutie otázku neodošle.",
  assistantLead: "Vyberte, s čím má Birello pomôcť. Otvorenie neodošle otázku.",
  askChoiceText: "Otvoriť existujúcu otázku.",
  textChoiceText: "Miestna ukážka, bez rozpoznania textu.",
  photoChoiceText: "Miestna ukážka, bez fotoaparátu a bez nahrávania.",
  folderAlt: "Zelená obálka s dokumentmi a kľúčmi",
  topicsTitle: "Témy v bežnom živote",
  topicsAll: "Zobraziť všetky témy",
  topicsLabel: "Témy",
  topicMore: "Ďalší obsah sa pripravuje. Úplné pokrytie tu nie je.",
  libraryLead: "Vyberte situáciu a prejdite postup.",
  situationTitle: "Prvý byt v Nemecku – prihlásenie pobytu",
  situationLead: "Pripravený príklad. Postup prejdete na tejto stránke.",
  startGuide: "Otvoriť postup",
  stepPlace: "Obec",
  stepOffice: "Príslušný úrad",
  stepPosition: "Krok {n} z {total}",
  back: "Späť",
  next: "Ďalej",
  home: "Úvod",
  exampleScope: "Stačí názov obce. Miestny postup je zatiaľ pripravený pre Berlín, Hamburg, Mníchov, Markt Weiltingen a obce v okresoch Landkreis München, Landkreis Ebersberg a Landkreis Dachau.",
  placeLabel: "Mesto alebo obec",
  placePlaceholder: "Napr. Berlin alebo Weiltingen",
  placeSuggestions: "Návrhy obcí",
  placeNotFound: "Obec sme v zozname nenašli. Skontrolujte názov.",
  placeRefine: "Zhôd je viac. Spresnite názov.",
  placeResultCount: "{n} návrhov",
  placeNoProcedure: "Pre obec {name} zatiaľ nemáme miestny postup pre prihlásenie pobytu.",
  districtArrival: "Stránka sa volá „{title}“. Pri príchode zo zahraničia opisuje osobné prihlásenie na uvedenom mieste.",
  districtSource: "Zdroj: {title}, miestna príslušnosť skontrolovaná {date}.",
  placeSource: "Zdroj: Statistisches Bundesamt (Destatis), Gemeindeverzeichnis, územný stav 30.09.2026.",
  documentsTitle: "Doklady a formuláre",
  choosePlaceFirst: "Vyberte obec. Potom sa zobrazí príslušný úrad.",
  walkedThrough: "Prešli ste postup na tejto stránke. Prihlásenie na úrade tým nie je vybavené.",
  topics: {
    wohnen: {
      title: "Bývanie a sťahovanie",
      summary: "Dva pripravené príklady: prihlásenie prvého bytu a sťahovanie z doterajšieho jediného bytu.",
    },
    arbeit: {
      title: "Práca a nové zamestnanie",
      summary: "Pripravený príklad: končí zamestnanie. Ďalší obsah sa pripravuje.",
    },
    steuern: {
      title: "Dane",
      summary: "Pripravený príklad: Steuerliche Identifikationsnummer (IdNr.). Ďalší obsah sa pripravuje.",
    },
    gesundheit: {
      title: "Zdravie a poistenie",
      summary: "Pripravený príklad: nástup do zamestnania a Krankenkasse. Ďalší obsah sa pripravuje.",
    },
    familie: {
      title: "Rodina a deti",
      summary: "Pripravený príklad: prvá žiadosť o Kindergeld na novorodenca. Ďalší obsah sa pripravuje.",
    },
    rente: {
      title: "Dôchodok a opatera",
      summary: "Pripravený príklad: vlastná Altersrente. Ďalší obsah, aj o opatere, sa pripravuje.",
    },
  },
  confirmationName: "Wohnungsgeberbestätigung",
  confirmationDetail: "Vydáva ho poskytovateľ bývania.",
  confirmationAction: "Otvoriť potvrdenie poskytovateľa bývania (PDF)",
  registrationName: "Anmeldung",
  registrationDetail: "Prihlásenie pobytu podávate na ohlasovacom úrade (Meldebehörde).",
  registrationAction: "Otvoriť prihlasovací hárok (PDF)",
  representativeName: "Anmeldeformular und Vollmacht",
  representativeDetail: "Mesto uvádza tento súbor, keď prihlásenie podáva splnomocnená osoba. PDF obsahuje Meldeschein a na ďalšej strane Vollmacht.",
  representativeAction: "Otvoriť Anmeldeformular und Vollmacht (PDF)",
  noFileNote: "Overený súbor na stiahnutie pre tento príklad nie je.",
  serviceLink: "Otvoriť úradnú stránku",
  serviceGerman: "Úradná stránka je po nemecky.",
  links: {
    appointment: {
      label: "Rezervovať termín",
      note: "Otvorí online rezerváciu termínu úradu. Termín sa neodosiela.",
    },
    family: {
      label: "Wohnsitzanmeldung – Familie",
      note: "Otvorí mestskú stránku pre rodiny, Bürgerbüro Ruppertstraße.",
    },
  },
  services: {
    berlin: {
      place: "Berlin",
      office: "Sieť Berliner Bürgerämter",
      note: "Služba 120686 na prihlásenie pobytu. Stránka opisuje sieť občianskych úradov (Bürgeramt) a osobnú návštevu po termíne.",
    },
    weiltingen: {
      place: "Markt Weiltingen",
      office: "Verwaltungsgemeinschaft Wilburgstetten – Bürgerbüro",
      note: "Stránka služby na prihlásenie pobytu pre Markt Weiltingen.",
    },
    muenchen: {
      place: "Mníchov",
      office: "Bürgerbüros Landeshauptstadt München",
      note: "Osobná návšteva dospelej osoby pri prihlásení vlastného prvého bytu. Opis hovorí o jednom z Bürgerbüros. Časť Kontakt na tejto stránke uvádza Bürgerbüro Scheidplatz: návšteva Belgradstraße 77, 80804 München, len po dohode termínu. Poštová adresa Ruppertstraße 19, 80466 München.",
      source: "Zdroj: Landeshauptstadt München, Wohnsitzanmeldung, Bürgerbüro Scheidplatz, skontrolované 13. 12. 2026. Rozsah: osobná návšteva dospelej osoby pri vlastnom prvom byte v meste Mníchov.",
    },
    hamburg: {
      place: "Hamburg",
      office: "Hamburg Service – Einwohnerangelegenheiten",
      note: "Stránka sa volá „Umzug nach Hamburg aus dem Ausland melden“. Všetky sťahujúce sa osoby prídu osobne na termín. Pre tento prípad stránka neponúka online službu.",
      source: "Zdroj: Freie und Hansestadt Hamburg, Umzug nach Hamburg aus dem Ausland melden, skontrolované 14. 12. 2026.",
    },
  },
  work: WORK_COPY.sk,
  tax: TAX_COPY.sk,
  health: HEALTH_COPY.sk,
  family: FAMILY_COPY.sk,
  move: MOVE_COPY.sk,
  pension: PENSION_COPY.sk,
  explainTitle: "Vysvetliť text a odfotiť dokument",
  explainStatus: "Náhľad, nie je dostupné. Nie je tu fotografia, nahrávanie ani rozpoznanie textu.",
  explainSample:
    "Vymyslený príklad, len na ukážku: „Bitte reichen Sie die Unterlagen für Ihre Anmeldung nach.“ Vysvetlenie by ďalší krok povedalo jednoduchými slovami. Tento náhľad text neprijíma.",
  explainText: "Vysvetliť text",
  explainPhoto: "Odfotiť dokument",
  planTitle: "Birello v predplatnom",
  planIncludes: "10 osobných otázok mesačne.",
  planOpen: "Limity pre vysvetlenie textu a odfotenie dokumentu sú ešte otvorené.",
  planNotice: "Zobrazenie na orientáciu. Žiadne uzavretie zmluvy a žiadna platba.",
  plans: {
    month: { price: "14,99 € mesačne", cadence: "Výpoveď každý mesiac" },
    year: { price: "129,99 € ročne", cadence: "Ročná platba, len ako zobrazenie" },
  },
};

const en: PreviewCopy = {
  languageControl: "Language",
  languageList: "Choose a language",
  nav: { themes: "Topics", library: "Library", prices: "Prices", label: "Main navigation" },
  login: "Sign in",
  loginUnavailable: "Account sign-in is not available in this local preview.",
  heroTitle: "What would you like to take care of?",
  heroLead: "Your guide to administrative procedures in Germany.",
  guideTitle: "Guide to German public services",
  guideText: "Choose your situation and follow the steps.",
  guideAction: "Open the guide",
  bookAlt: "Open book with an official form",
  assistantTitle: "Bureaucracy assistant",
  assistantText: "Online help with your situation.",
  assistantAction: "Open the assistant",
  ask: "Ask Birello",
  askNote: "Ask Birello opens the existing question. This navigation does not send a question.",
  assistantLead: "Choose what Birello should help with. Opening this does not send a question.",
  askChoiceText: "Open the existing question.",
  textChoiceText: "A local preview, with no text recognition.",
  photoChoiceText: "A local preview, with no camera and no upload.",
  folderAlt: "Green document folder with keys",
  topicsTitle: "Everyday topics",
  topicsAll: "View all topics",
  topicsLabel: "Topics",
  topicMore: "Further content is being prepared. Full coverage is not available here.",
  libraryLead: "Choose a situation and follow the guide.",
  situationTitle: "First home in Germany – residence registration",
  situationLead: "A prepared example. You walk through the steps on this page.",
  startGuide: "Open guide",
  stepPlace: "Choose the municipality",
  stepOffice: "Responsible office",
  stepPosition: "Step {n} of {total}",
  back: "Back",
  next: "Next",
  home: "Home",
  exampleScope: "The municipality name is enough. A local procedure is prepared so far for Berlin, Hamburg, Munich, Markt Weiltingen and the municipalities in Landkreis München, Landkreis Ebersberg and Landkreis Dachau.",
  placeLabel: "Town or municipality",
  placePlaceholder: "For example, Berlin or Weiltingen",
  placeSuggestions: "Suggestions",
  placeNotFound: "We did not find that municipality in the list. Check the name.",
  placeRefine: "More matches remain. Refine the name.",
  placeResultCount: "{n} suggestions",
  placeNoProcedure: "For {name} we do not yet have a local procedure for residence registration.",
  districtArrival: "The page is titled “{title}”. For a move from abroad it describes registering in person at the office named here.",
  districtSource: "Source: {title}, local competence checked on {date}.",
  placeSource: "Source: Statistisches Bundesamt (Destatis), municipality register, territorial status 30.09.2026.",
  documentsTitle: "Documents and forms",
  choosePlaceFirst: "Choose a municipality. The responsible office appears after that.",
  walkedThrough: "You have walked through the steps on this page. This does not complete the registration at the office.",
  topics: {
    wohnen: {
      title: "Housing and moving",
      summary: "Two prepared examples: registering a first home and moving out of the current only home.",
    },
    arbeit: {
      title: "Work and a new job",
      summary: "A prepared example: employment is ending. Further content is being prepared.",
    },
    steuern: {
      title: "Taxes",
      summary: "A prepared example: the Steuerliche Identifikationsnummer (IdNr.). Further content is being prepared.",
    },
    gesundheit: {
      title: "Health and insurance",
      summary: "A prepared example: starting a job and the Krankenkasse. Further content is being prepared.",
    },
    familie: {
      title: "Family and children",
      summary: "A prepared example: the first Kindergeld application for a newborn. Further content is being prepared.",
    },
    rente: {
      title: "Pension and care",
      summary: "A prepared example: your own Altersrente. Further content, including care, is being prepared.",
    },
  },
  confirmationName: "Wohnungsgeberbestätigung",
  confirmationDetail: "Comes from the housing provider.",
  confirmationAction: "Open the housing-provider confirmation (PDF)",
  registrationName: "Anmeldung",
  registrationDetail: "You file the residence registration at the registration office (Meldebehörde).",
  registrationAction: "Open the registration form (PDF)",
  representativeName: "Anmeldeformular und Vollmacht",
  representativeDetail: "The city lists this file when a representative files the registration. The PDF contains the Meldeschein and, on the next page, the Vollmacht.",
  representativeAction: "Open Anmeldeformular und Vollmacht (PDF)",
  noFileNote: "A verified file to download is not available for this example.",
  serviceLink: "Open official service page",
  serviceGerman: "The official page is in German.",
  links: {
    appointment: {
      label: "Reserve an appointment",
      note: "Opens the authority’s online appointment booking. No appointment is submitted.",
    },
    family: {
      label: "Wohnsitzanmeldung – Familie",
      note: "Opens the city’s page for families at Bürgerbüro Ruppertstraße.",
    },
  },
  services: {
    berlin: {
      place: "Berlin",
      office: "Berliner Bürgerämter service network",
      note: "Service 120686 for registering a residence. The page describes the Bürgeramt network and a personal visit after booking an appointment.",
    },
    weiltingen: {
      place: "Markt Weiltingen",
      office: "Verwaltungsgemeinschaft Wilburgstetten – Bürgerbüro",
      note: "Service page for residence registration in Markt Weiltingen.",
    },
    muenchen: {
      place: "Munich",
      office: "Bürgerbüros of Landeshauptstadt München",
      note: "A personal visit by an adult registering their own first home. The description refers to one of the Bürgerbüros. The contact section of this page names Bürgerbüro Scheidplatz: visit Belgradstraße 77, 80804 München, by appointment only. Postal address Ruppertstraße 19, 80466 München.",
      source: "Source: Landeshauptstadt München, Wohnsitzanmeldung, Bürgerbüro Scheidplatz, checked on 13 December 2026. Scope: a personal visit by an adult registering their own first home in the city of Munich.",
    },
    hamburg: {
      place: "Hamburg",
      office: "Hamburg Service – Einwohnerangelegenheiten",
      note: "The page is titled “Umzug nach Hamburg aus dem Ausland melden”. Everyone moving in attends in person by appointment. This page does not link an online service for this case.",
      source: "Source: Freie und Hansestadt Hamburg, Umzug nach Hamburg aus dem Ausland melden, checked on 14 December 2026.",
    },
  },
  work: WORK_COPY.en,
  tax: TAX_COPY.en,
  health: HEALTH_COPY.en,
  family: FAMILY_COPY.en,
  move: MOVE_COPY.en,
  pension: PENSION_COPY.en,
  explainTitle: "Explain a text and photograph a document",
  explainStatus: "Preview, not available. There is no photo, no upload, and no text recognition.",
  explainSample:
    "Fictional example, for viewing only: „Bitte reichen Sie die Unterlagen für Ihre Anmeldung nach.“ An explanation would state the next step in plain words. This preview does not accept the text.",
  explainText: "Explain text",
  explainPhoto: "Photograph a document",
  planTitle: "Birello subscription",
  planIncludes: "10 personal questions per month.",
  planOpen: "Limits for explaining text and photographing a document are still open.",
  planNotice: "Shown for orientation. No checkout and no billing.",
  plans: {
    month: { price: "€14.99 per month", cadence: "Cancel any month" },
    year: { price: "€129.99 per year", cadence: "Annual payment, shown only" },
  },
};

export const PREVIEW_COPY: Record<PreviewLocale, PreviewCopy> = { de, sk, en };
