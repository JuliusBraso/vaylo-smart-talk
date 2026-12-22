import type { HousingAction, HousingLocaleText, HousingRecord } from "./housing-coverage";

const CHECKED = "2026-12-21";
const ARRIVAL_WITHHELD =
  "Die elektronische Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt. Es bleibt die persönliche Anmeldung bei der genannten Stelle.";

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
  arrivalWithheld?: string;
  arrivalRelated?: readonly RelatedLink[];
  otherRelated?: readonly RelatedLink[];
  leaveRelated?: readonly RelatedLink[];
}>;

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function related(link: RelatedLink): HousingAction {
  return { key: "related", kind: "information", href: link.href, label: link.label, note: link.note };
}

const LANDESPORTAL: HousingLocaleText = {
  de: "Landesportal Rheinland-Pfalz öffnen",
  sk: "Otvoriť spolkový portál RLP",
  en: "Open Rhineland-Palatinate state portal",
};

const LUDWIGSHAFEN_CONTACT: RelatedLink = {
  href: "https://service.rlp.de/detail?ags=07314000&area=Ludwigshafen+am+Rhein&areaId=36556&infotype=0&ouId=197333856",
  label: LANDESPORTAL,
  note: {
    de: "Einstieg ins Serviceportal Rheinland-Pfalz für Leistungen der Stadt Ludwigshafen. Beim automatisierten Abruf kann zuerst eine ALTCHA-Sicherheitsprüfung erscheinen; Kontaktdaten sind erst danach sichtbar.",
    sk: "Vstup do štátneho Serviceportalu RLP pre služby mesta Ludwigshafen. Pri automatickom načítaní sa môže zobraziť bezpečnostná kontrola ALTCHA; kontakty až potom.",
    en: "Entry to the Rhineland-Palatinate service portal for Ludwigshafen city services. Automated fetches may hit an ALTCHA security check before contact details appear.",
  },
};

const KREFELD_SPECIAL: RelatedLink = {
  href: "https://service.krefeld.de/anmeldung-wegzuege-drittstaatsangehoerige-eu-staatsangehoerige",
  label: {
    de: "Nur bei EU- oder Drittstaatsangehörigkeit: Anmeldung im Fachbereich Migration und Integration",
    sk: "Len pri štátnej príslušnosti EÚ alebo tretej krajiny: prihlásenie na Fachbereich Migration und Integration",
    en: "Only for EU or third-country nationality: registration at Fachbereich Migration und Integration",
  },
  note: {
    de: "Die Übersicht nennt diese Stelle für EU- und Drittstaatsangehörige. Deutsche Staatsangehörige nutzen die Bürgerbüros.",
    sk: "Prehľad uvádza toto pracovisko pre štátnych príslušníkov EÚ a tretích krajín. Nemeckí štátni príslušníci používajú Bürgerbüros.",
    en: "The overview names this office for EU and third-country nationals. German nationals use the Bürgerbüros.",
  },
};

const HAGEN_EU: RelatedLink = {
  href: "https://www.hagen.de/unser-service/buergerservice/buergeraemter/",
  label: {
    de: "Nur bei EU-Staatsangehörigkeit: Zuzug aus dem In- und Ausland nur im Zentralen Bürgeramt",
    sk: "Len pri štátnej príslušnosti EÚ: prisťahovanie z tuzemska aj zo zahraničia len v Zentralen Bürgeramt",
    en: "Only for EU nationality: moves from Germany or abroad only at the Zentrales Bürgeramt",
  },
  note: {
    de: "Seit dem 15.09.2026 nimmt Hagen Zuzüge von EU-Staatsangehörigen nur noch im Zentralen Bürgeramt vor.",
    sk: "Od 15. 09. 2026 Hagen vybavuje prisťahovanie štátnych príslušníkov EÚ už len v Zentralen Bürgeramt.",
    en: "Since 15.09.2026 Hagen handles moves of EU nationals only at the Zentrales Bürgeramt.",
  },
};

const MUELHEIM_FOREIGN: RelatedLink = {
  href: "https://cms.muelheim-ruhr.de/rathaus/aemter-und-einrichtungen/ordnungsamt/auslaenderbehoerde-anmeldungen-abmeldungen-und",
  label: {
    de: "Nur ohne deutsche Staatsangehörigkeit oder bei ausländischem Ehepartner: Ausländeramt",
    sk: "Len bez nemeckej štátnej príslušnosti alebo pri zahraničnom manželovi: Ausländeramt",
    en: "Only without German nationality or with a foreign spouse: Ausländeramt",
  },
  note: {
    de: "Das Bürgeramt bearbeitet die Anmeldung nur bei deutscher Staatsangehörigkeit. Ausländische Personen und deutsche Ehegatten ausländischer Personen gehen zum Ausländeramt.",
    sk: "Bürgeramt vybaví prihlásenie len pri nemeckej štátnej príslušnosti. Cudzie osoby a nemeckí manželia cudzích osôb idú na Ausländeramt.",
    en: "The Bürgeramt handles registration only for German nationals. Foreign nationals and German spouses of foreign nationals go to the Ausländeramt.",
  },
};

const CITIES: readonly CityPages[] = [
  {
    id: "kiel",
    ags: "01002000",
    office: "Stadtamt Rathaus und Stadtteilämter der Landeshauptstadt Kiel",
    arrivalUrl: "https://www.kiel.de/de/politik_verwaltung/service/_leistung.php?id=282803966",
    sameUrl: "https://www.kiel.de/de/politik_verwaltung/service/_leistung.php?id=282803966",
    otherUrl: "https://www.kiel.de/de/politik_verwaltung/service/_leistung.php?id=282803966",
    leaveUrl: "https://www.kiel.de/de/politik_verwaltung/service/_leistung.php?id=8966482",
    arrivalTitle: "Wohnort - Anmeldung der alleinigen Wohnung oder der Hauptwohnung",
    sameTitle: "Wohnort - Anmeldung der alleinigen Wohnung oder der Hauptwohnung",
    otherTitle: "Wohnort - Anmeldung der alleinigen Wohnung oder der Hauptwohnung",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld: "Wer eine Wohnung bezieht, muss sich anmelden. Zusätzliche Unterlagen gelten, sofern die Person aus dem Ausland zuzieht. Die FAQ führt den Zuzug aus dem Ausland zur persönlichen Anmeldung im Rathaus. Die Online-Anmeldung ist für diese erste Anmeldung nicht der belegte Weg.",
  },
  {
    id: "chemnitz",
    ags: "14511000",
    office: "Meldebehörde, Bürgerservice der Stadt Chemnitz",
    arrivalUrl: "https://www.chemnitz.de/de/wirtschaft-und-wissenschaft/welcome-center/ankommen/fristen-und-behoerden",
    sameUrl: "https://amt24.sachsen.de/zufi/leistungen/6000045?ags=14511000",
    otherUrl: "https://amt24.sachsen.de/zufi/leistungen/6007623?ags=14511000",
    leaveUrl: "https://amt24.sachsen.de/zufi/leistungen/6000886?ags=14511000",
    arrivalTitle: "Fristen und Behörden",
    sameTitle: "Meldebehörde, Anmeldung (Umzug innerhalb der Gemeinde)",
    otherTitle: "Wohnsitz – alleinige Wohnung oder Hauptwohnung anmelden",
    leaveTitle: "Meldebehörde, Abmeldung (Nebenwohnung, Umzug ins Ausland)",
    arrivalWithheld: "Wenn Sie aus dem Ausland nach Chemnitz umziehen, erfolgt die Anmeldung im Bürgeramt oder in einer Bürgerservicestelle. Die elektronische Wohnsitzanmeldung gilt für den Umzug innerhalb der Stadt oder den Zuzug aus einer anderen deutschen Kommune.",
  },
  {
    id: "magdeburg",
    ags: "15003000",
    office: "BürgerBüros der Landeshauptstadt Magdeburg",
    arrivalUrl: "https://www.magdeburg.de/B%C3%BCrger-Stadt/Verwaltung-Service/B%C3%BCrgerService/Online-Services/Wohnsitz-anmelden.php?FID=698.1823.1&ModID=10",
    sameUrl: "https://www.magdeburg.de/B%C3%BCrger-Stadt/Verwaltung-Service/B%C3%BCrgerService/Online-Services/Hauptwohnsitz-anmelden.php?FID=37.2174.1&ModID=10",
    otherUrl: "https://www.magdeburg.de/B%C3%BCrger-Stadt/Verwaltung-Service/B%C3%BCrgerService/Online-Services/Wohnsitz-anmelden.php?FID=698.1823.1&ModID=10",
    leaveUrl: "https://www.magdeburg.de/B%C3%BCrger-Stadt/Verwaltung-Service/B%C3%BCrgerService/Online-Services/Wohnsitz-abmelden.php?FID=37.16.1&ModID=10",
    arrivalTitle: "Wohnsitz anmelden",
    sameTitle: "Hauptwohnsitz anmelden",
    otherTitle: "Wohnsitz anmelden",
    leaveTitle: "Wohnsitz abmelden",
    arrivalWithheld: "Bei Zuzug aus dem Ausland ist die persönliche Vorsprache aller meldepflichtigen Personen zwingend. Die eWA kann nicht genutzt werden, wenn die Anmeldung aus dem Ausland erfolgt.",
  },
  {
    id: "krefeld",
    ags: "05114000",
    office: "Bürgerbüros der Stadt Krefeld",
    arrivalOffice: "Bürgerbüros der Stadt Krefeld und Fachbereich Migration und Integration",
    otherOffice: "Bürgerbüros der Stadt Krefeld und Fachbereich Migration und Integration",
    arrivalUrl: "https://service.krefeld.de/wohnsitz-anmelden",
    sameUrl: "https://service.krefeld.de/wohnsitz-ummelden",
    otherUrl: "https://service.krefeld.de/wohnsitz-anmelden",
    leaveUrl: "https://service.krefeld.de/wohnsitz-abmeldung",
    arrivalTitle: "Wohnsitz anmelden: Zuzug nach Krefeld",
    sameTitle: "Wohnsitz ummelden: Umzug innerhalb Krefelds",
    otherTitle: "Wohnsitz anmelden: Zuzug nach Krefeld",
    leaveTitle: "Wohnsitz abmelden: Wegzug aus Krefeld",
    arrivalWithheld: "Die Übersicht gilt für den Zuzug nach Krefeld. EU- und Drittstaatsangehörige sprechen beim Fachbereich Migration und Integration vor. Die elektronische Wohnsitzanmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht der ausgewiesene Weg.",
    arrivalRelated: [KREFELD_SPECIAL],
    otherRelated: [KREFELD_SPECIAL],
  },
  {
    id: "halle",
    ags: "15002000",
    office: "Bürgerservicestellen der Stadt Halle (Saale)",
    arrivalUrl: "https://halle.de/serviceportal/dienstleistungen/leistung/wohnsitz-anmeldung-zuzug/183730",
    sameUrl: "https://halle.de/serviceportal/dienstleistungen/leistung/hauptwohnsitz-anmelden/388857831",
    otherUrl: "https://halle.de/serviceportal/dienstleistungen/leistung/wohnsitz-anmeldung-zuzug/183730",
    leaveUrl: "https://halle.de/serviceportal/dienstleistungen/leistung/wohnsitz-abmelden/183729",
    arrivalTitle: "Wohnsitz anmelden (Zuzug / Umzug)",
    sameTitle: "Hauptwohnsitz anmelden",
    otherTitle: "Wohnsitz anmelden (Zuzug / Umzug)",
    leaveTitle: "Wohnsitz abmelden",
    arrivalWithheld: "Bei Zuzug aus dem Ausland nennt die Seite die letzte Wohnanschrift in Deutschland. Die Online-Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht eigens belegt.",
  },
  {
    id: "mainz",
    ags: "07315000",
    office: "Bürgerservice der Landeshauptstadt Mainz",
    arrivalUrl: "https://mainz.de/vv/produkte/buergeramt/wohnsitz-anmelden",
    sameUrl: "https://www.mainz.de/vv/produkte/buergeramt/wohnsitz-ummelden",
    otherUrl: "https://mainz.de/vv/produkte/buergeramt/wohnsitz-anmelden",
    leaveUrl: "https://www.mainz.de/vv/produkte/buergeramt/wohnsitz-abmelden",
    arrivalTitle: "Wohnsitz anmelden",
    sameTitle: "Wohnsitz ummelden",
    otherTitle: "Wohnsitz anmelden",
    leaveTitle: "Wohnsitz abmelden",
    arrivalWithheld: "Wer zum ersten Mal den Wohnsitz in Deutschland anmeldet, muss persönlich vorsprechen. EU- und ausländische Mitbürgerinnen und Mitbürger melden sich nur im Bürgerservice in der Kaiserstraße an, nicht in den Ortsverwaltungen.",
  },
  {
    id: "erfurt",
    ags: "16051000",
    office: "Bürgerservice Meldeaufgaben der Landeshauptstadt Erfurt",
    arrivalUrl: "https://www.erfurt.de/ef/de/rathaus/bservice/leistungen/leistung-1528.htmc",
    sameUrl: "https://www.erfurt.de/ef/de/rathaus/bservice/leistungen/leistung-1538.htmc",
    otherUrl: "https://www.erfurt.de/ef/de/rathaus/bservice/leistungen/leistung-1528.htmc",
    leaveUrl: "https://www.erfurt.de/ef/de/rathaus/bservice/leistungen/leistung-1673.htmc",
    arrivalTitle: "Anmeldung: Einzug in eine Wohnung",
    sameTitle: "Ummeldung des Wohnsitzes nach Umzug im Stadtgebiet",
    otherTitle: "Anmeldung: Einzug in eine Wohnung",
    leaveTitle: "Abmeldung: Wegzug ins Ausland oder Abmeldung einer Nebenwohnung",
    arrivalWithheld: "Bei Anmeldung einer Wohnung von Personen aus dem Ausland sind alle früheren und aktuellen Personenstandsurkunden vorzulegen. Die Online-Ummeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "luebeck",
    ags: "01003000",
    office: "Bürgerservicebüros der Hansestadt Lübeck",
    arrivalUrl: "https://www.luebeck.de/de/buergerservice/leistungen/leistungen/wohnort-anmeldung-der-alleinigen-wohnung-oder-der-hauptwohnung-225",
    sameUrl: "https://www.luebeck.de/de/buergerservice/leistungen/leistungen/wohnort-anmeldung-der-alleinigen-wohnung-oder-der-hauptwohnung-225",
    otherUrl: "https://www.luebeck.de/de/buergerservice/leistungen/leistungen/wohnort-anmeldung-der-alleinigen-wohnung-oder-der-hauptwohnung-225",
    leaveUrl: "https://www.luebeck.de/de/buergerservice/leistungen/leistungen/wohnsitz-abmeldung-624",
    arrivalTitle: "Wohnort - Anmeldung der alleinigen Wohnung oder der Hauptwohnung",
    sameTitle: "Wohnort - Anmeldung der alleinigen Wohnung oder der Hauptwohnung",
    otherTitle: "Wohnort - Anmeldung der alleinigen Wohnung oder der Hauptwohnung",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld: "Zusätzliche Unterlagen gelten, sofern die Person aus dem Ausland zuzieht. Zur erstmaligen Anmeldung ist der Nationalpass vorzulegen. Die Online-Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht eigens belegt.",
  },
  {
    id: "oberhausen",
    ags: "05119000",
    office: "Bürgerservice der Stadt Oberhausen",
    arrivalUrl: "https://serviceportal.oberhausen.de/suche/-/vr-bis-detail/dienstleistung/26714/show",
    sameUrl: "https://www.oberhausen.de/de/index/rathaus/verwaltung/burgerservice-offentliche-ordnung-personal-und-it/buergerservice/buergerservicestellen/meldeangelegenheiten/ummeldung.php",
    otherUrl: "https://serviceportal.oberhausen.de/suche/-/vr-bis-detail/dienstleistung/26714/show",
    leaveUrl: "https://serviceportal.oberhausen.de/suche/-/vr-bis-detail/dienstleistung/1854647/show",
    arrivalTitle: "Anmeldung einer Wohnung",
    sameTitle: "Ummeldung",
    otherTitle: "Anmeldung einer Wohnung",
    leaveTitle: "Abmeldung einer Wohnung",
    arrivalWithheld: "Bei Zuzügen aus dem Ausland müssen alle Personen persönlich vorsprechen. Die Online-Anmeldung ist für diese erste Anmeldung nicht der ausgewiesene Weg.",
  },
  {
    id: "rostock",
    ags: "13003000",
    office: "Ortsämter der Hanse- und Universitätsstadt Rostock",
    arrivalUrl: "https://rathaus.rostock.de/de/service/dienstleistungen/wohnung_als_alleinige_oder_hauptwohnung_anmelden/399800",
    sameUrl: "https://rathaus.rostock.de/de/ummeldung_einer_wohnung/260128",
    otherUrl: "https://rathaus.rostock.de/de/service/dienstleistungen/wohnung_als_alleinige_oder_hauptwohnung_anmelden/399800",
    leaveUrl: "https://rathaus.rostock.de/de/service/dienstleistungen/hauptwohnung_abmelden/401629",
    arrivalTitle: "Wohnung als alleinige oder Hauptwohnung anmelden",
    sameTitle: "Ummeldung einer Wohnung",
    otherTitle: "Wohnung als alleinige oder Hauptwohnung anmelden",
    leaveTitle: "Hauptwohnung abmelden",
    arrivalWithheld: "Bei Zuzug aus dem Ausland nennt die Seite die letzte Wohnanschrift in Deutschland. Die Online-Anmeldung hat zusätzliche Bedingungen und ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt.",
  },
  {
    id: "kassel",
    ags: "06611000",
    office: "Bürgerbüro der Stadt Kassel",
    arrivalUrl: "https://www.kassel.de/service/produkte/kassel/Buergeramt/Buergerbuero/wohnsitz_anmeldung_8966931.php",
    sameUrl: "https://www.kassel.de/service/produkte/kassel/Buergeramt/Buergerbuero/wohnsitz_ummeldung_8968290.php",
    otherUrl: "https://www.kassel.de/service/produkte/kassel/Buergeramt/Buergerbuero/wohnsitz_anmeldung_8966931.php",
    leaveUrl: "https://www.kassel.de/service/produkte/kassel/Buergeramt/Buergerbuero/wohnsitz_abmeldung_8968283.php",
    arrivalTitle: "Wohnsitz Anmeldung",
    sameTitle: "Wohnsitz Ummeldung",
    otherTitle: "Wohnsitz Anmeldung",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld: "Wer aus einer Stadt, Gemeinde oder aus dem Ausland eine Wohnung in Kassel bezieht, meldet sich im Bürgerbüro an. Der Online-Service ist für Personen mit elektronischem Aufenthaltstitel nicht verfügbar und für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht eigens belegt.",
  },
  {
    id: "hagen",
    ags: "05914000",
    office: "Bürgerämter der Stadt Hagen",
    arrivalOffice: "Bürgerämter der Stadt Hagen, für EU-Staatsangehörige das Zentrale Bürgeramt",
    otherOffice: "Bürgerämter der Stadt Hagen, für EU-Staatsangehörige das Zentrale Bürgeramt",
    arrivalUrl: "https://www.hagen.de/unser-service/buergerservice/buergeraemter/",
    sameUrl: "https://serviceportal.hagen.de/leistung/ummeldung-innerhalb-der-gemeinde-292.html",
    otherUrl: "https://serviceportal.hagen.de/leistung/wohnsitz-anmelden-139.html",
    leaveUrl: "https://serviceportal.hagen.de/leistung/abmeldung-in-der-gemeinde-81.html",
    arrivalTitle: "Bürgerämter",
    sameTitle: "Ummeldung innerhalb der Gemeinde",
    otherTitle: "Wohnsitz anmelden",
    leaveTitle: "Abmeldung in der Gemeinde",
    arrivalWithheld: "Beim Zuzug aus dem Ausland nennt die Bürgerämterseite die Abmeldebestätigung der letzten Wohnsitzgemeinde in Deutschland, falls schon einmal ein Wohnsitz in Deutschland bestand. Seit dem 15.09.2026 erfolgen Zuzüge von EU-Staatsangehörigen aus dem In- und Ausland nur noch im Zentralen Bürgeramt.",
    arrivalRelated: [HAGEN_EU],
    otherRelated: [HAGEN_EU],
  },
  {
    id: "potsdam",
    ags: "12054000",
    office: "Bürgerservicecenter der Landeshauptstadt Potsdam",
    arrivalUrl: "https://serviceportal.dikom-bb.de/landeshauptstadt-potsdam/zentrale-dienstleistung/10402_wohnsitz-anmeldung-als-hauptwohnsitz?kommune=landeshauptstadt-potsdam",
    sameUrl: "https://www.potsdam.de/de/umzug-wohnung-anmelden-und-weitere-dienstleistungen",
    otherUrl: "https://serviceportal.dikom-bb.de/landeshauptstadt-potsdam/zentrale-dienstleistung/10402_wohnsitz-anmeldung-als-hauptwohnsitz?kommune=landeshauptstadt-potsdam",
    leaveUrl: "https://serviceportal.dikom-bb.de/landeshauptstadt-potsdam/zentrale-dienstleistung/4381_wohnsitz-abmeldung?busCommuneId=100009901&kommune=landeshauptstadt-potsdam",
    arrivalTitle: "Wohnsitz Anmeldung als Hauptwohnsitz",
    sameTitle: "Umzug - Wohnung anmelden und weitere Dienstleistungen",
    otherTitle: "Wohnsitz Anmeldung als Hauptwohnsitz",
    leaveTitle: "Wohnsitz Abmeldung",
    arrivalWithheld: "Die Anmeldeseite gilt, wenn eine Wohnung bezogen wird, und nennt bei ausländischen Personen den Pass. Die elektronische Wohnsitzanmeldung kann bei einem Zuzug aus dem Ausland derzeit nicht genutzt werden.",
  },
  {
    id: "saarbruecken",
    ags: "10041100",
    office: "Bürgerämter der Landeshauptstadt Saarbrücken",
    arrivalUrl: "https://www.saarbruecken.de/rathaus/buergerservice/umzug_und_meldeangelegenheiten",
    sameUrl: "https://www.saarbruecken.de/rathaus/buergerservice/umzug_und_meldeangelegenheiten",
    otherUrl: "https://www.saarbruecken.de/rathaus/buergerservice/umzug_und_meldeangelegenheiten",
    leaveUrl: "https://www.saarbruecken.de/dl/start/wohnung_an_melden_ab_melden_um_melden",
    arrivalTitle: "Umzug und Meldeangelegenheiten",
    sameTitle: "Umzug und Meldeangelegenheiten",
    otherTitle: "Umzug und Meldeangelegenheiten",
    leaveTitle: "Wohnung an-melden, ab-melden, um-melden",
    arrivalWithheld: "Die Übersicht nennt die Anmeldung einer Haupt- oder Nebenwohnung. Die Terminvergabe führt die Wohnsitz-Anmeldung bei Zuzug aus dem Ausland als eigenes Anliegen; dabei müssen alle anzumeldenden Personen persönlich vorsprechen.",
  },
  {
    id: "hamm",
    ags: "05915000",
    office: "Bürgerämter der Stadt Hamm",
    arrivalOffice: "Amt für Integration, Ausländer- und Flüchtlingsangelegenheiten der Stadt Hamm",
    arrivalUrl: "https://www.hamm.de/online-terminvergabe",
    sameUrl: "https://serviceportal.hamm.de/detail/-/vr-bis-detail/dienstleistung/2201/show",
    otherUrl: "https://serviceportal.hamm.de/detail/-/vr-bis-detail/dienstleistung/1320/show",
    leaveUrl: "https://serviceportal.hamm.de/detail/-/vr-bis-detail/dienstleistung/2869/show",
    arrivalTitle: "Online-Terminvergabe",
    sameTitle: "Wohnungswechsel (Ummeldung)",
    otherTitle: "Wohnungswechsel (Anmeldung)",
    leaveTitle: "Wohnungswechsel (Abmeldung)",
    arrivalWithheld: "Die Stadt nennt die Anmeldung, wenn jemand neu nach Deutschland eingereist ist, als Anliegen des Amtes für Integration. Die Bürgeramtsseite zur Anmeldung beschreibt den Zuzug aus einer anderen Stadt oder Gemeinde. Der Klick öffnet die Terminübersicht, nicht das elektronische Anmeldeformular.",
  },
  {
    id: "ludwigshafen",
    ags: "07314000",
    office: "Bürgerbüros der Stadt Ludwigshafen am Rhein",
    arrivalUrl: "https://ludwigshafen.de/buergerservice/dienstleistungen/anmeldung-wohnungswechsel",
    sameUrl: "https://ludwigshafen.de/buergerservice/dienstleistungen/anmeldung-wohnungswechsel",
    otherUrl: "https://ludwigshafen.de/buergerservice/dienstleistungen/anmeldung-wohnungswechsel",
    leaveUrl: "https://ludwigshafen.de/buergerservice/dienstleistungen/abmeldung-wohnungswechsel",
    arrivalTitle: "Anmeldung Wohnungswechsel",
    sameTitle: "Anmeldung Wohnungswechsel",
    otherTitle: "Anmeldung Wohnungswechsel",
    leaveTitle: "Abmeldung Wohnungswechsel",
    arrivalWithheld: "Wer eine Wohnung bezieht, muss sich anmelden. Die Terminvergabe führt die Anmeldung bei Zuzug aus dem Ausland als eigenes Anliegen. Die Online-Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht eigens belegt.",
    arrivalRelated: [LUDWIGSHAFEN_CONTACT],
    leaveRelated: [LUDWIGSHAFEN_CONTACT],
  },
  {
    id: "oldenburg",
    ags: "03403000",
    office: "Bürgerbüro Mitte und Bürgerbüro Nord der Stadt Oldenburg",
    arrivalUrl: "https://serviceportal.oldenburg.de/buergerservice/dienstleistungen/wohnsitz-anmeldung-als-hauptwohnsitz-900000389-0.html?vs=1",
    sameUrl: "https://serviceportal.oldenburg.de/buergerservice/dienstleistungen/wohnsitz-ummeldung-900000601-0.html?vs=1",
    otherUrl: "https://serviceportal.oldenburg.de/buergerservice/dienstleistungen/wohnsitz-anmeldung-als-hauptwohnsitz-900000389-0.html?vs=1",
    leaveUrl: "https://serviceportal.oldenburg.de/buergerservice/dienstleistungen/wohnort-abmeldung-der-alleinigen-wohnung-oder-der-hauptwohnung-900000100-0.html?vs=1",
    arrivalTitle: "Hauptwohnsitz anmelden",
    sameTitle: "Wohnsitz Ummeldung",
    otherTitle: "Hauptwohnsitz anmelden",
    leaveTitle: "Wohnort Abmeldung der alleinigen Wohnung oder der Hauptwohnung",
    arrivalWithheld: "Bei Zuzug aus dem Ausland ist eine persönliche Vorsprache notwendig; eine Bevollmächtigung gilt dafür nicht. Die Online-Anmeldung ist für diese erste Anmeldung nicht der ausgewiesene Weg.",
  },
  {
    id: "muelheim",
    ags: "05117000",
    office: "Bürgeramt der Stadt Mülheim an der Ruhr",
    arrivalOffice: "Bürgeramt und Ausländeramt der Stadt Mülheim an der Ruhr",
    otherOffice: "Bürgeramt und Ausländeramt der Stadt Mülheim an der Ruhr",
    leaveOffice: "Bürgeramt und Ausländeramt der Stadt Mülheim an der Ruhr",
    arrivalUrl: "https://service.muelheim-ruhr.de/bauen-wohnen/alleinige-wohnung-oder-hauptwohnung-anmelden",
    sameUrl: "https://cms.muelheim-ruhr.de/rathaus/buergeramt/meldeangelegenheiten-0/wohnsitz-anmeldenummelden-wohnungswechsel",
    otherUrl: "https://service.muelheim-ruhr.de/bauen-wohnen/alleinige-wohnung-oder-hauptwohnung-anmelden",
    leaveUrl: "https://cms.muelheim-ruhr.de/rathaus/buergeramt/meldeangelegenheiten-0/wohnsitz-abmeldung-in-das-ausland",
    arrivalTitle: "Alleinige Wohnung oder Hauptwohnung anmelden",
    sameTitle: "Wohnsitz anmelden/ummelden (Wohnungswechsel)",
    otherTitle: "Alleinige Wohnung oder Hauptwohnung anmelden",
    leaveTitle: "Wohnsitz-Abmeldung in das Ausland",
    arrivalWithheld: "Das Bürgeramt bearbeitet die Anmeldung nur bei deutscher Staatsangehörigkeit. Ausländische Personen und deutsche Ehegatten ausländischer Personen wenden sich an das Ausländeramt. Bei Zuzug aus dem Ausland nennt die Seite die letzte Anschrift in Deutschland.",
    arrivalRelated: [MUELHEIM_FOREIGN],
    otherRelated: [MUELHEIM_FOREIGN],
    leaveRelated: [MUELHEIM_FOREIGN],
  },
  {
    id: "leverkusen",
    ags: "05316000",
    office: "Bürgerbüro der Stadt Leverkusen",
    arrivalUrl: "https://leverkusen.kommunalportal.nrw/detail/-/vr-bis-detail/dienstleistung/60420/show",
    sameUrl: "https://leverkusen.kommunalportal.nrw/detail/-/vr-bis-detail/dienstleistung/60420/show",
    otherUrl: "https://leverkusen.kommunalportal.nrw/detail/-/vr-bis-detail/dienstleistung/60420/show",
    leaveUrl: "https://leverkusen.kommunalportal.nrw/detail/-/vr-bis-detail/dokument/75544/download?_19_WAR_vrportlet_priv_r_p_action=vr-bis-detail-dienstleistung-show",
    arrivalTitle: "Anmeldung oder Ummeldung Ihres Wohnsitzes",
    sameTitle: "Anmeldung oder Ummeldung Ihres Wohnsitzes",
    otherTitle: "Anmeldung oder Ummeldung Ihres Wohnsitzes",
    leaveTitle: "Merkblatt zur Meldepflicht und zum Widerspruchsrecht",
    arrivalWithheld: "Bei Zuzug oder Wiederzuzug aus dem Ausland ist die persönliche Vorsprache zwingend erforderlich. Die elektronische Wohnsitzanmeldung ist für diese erste Anmeldung nicht der ausgewiesene Weg.",
  },
  {
    id: "darmstadt",
    ags: "06411000",
    office: "Meldebehörde der Wissenschaftsstadt Darmstadt",
    arrivalUrl: "https://digitales-rathaus.darmstadt.de/lebensbereiche/einwohnerwesen-und-wahlen/dienstleistungen/anmeldung-ummeldung-des-wohnsitzes",
    sameUrl: "https://digitales-rathaus.darmstadt.de/lebensbereiche/einwohnerwesen-und-wahlen/dienstleistungen/anmeldung-ummeldung-des-wohnsitzes",
    otherUrl: "https://digitales-rathaus.darmstadt.de/lebensbereiche/einwohnerwesen-und-wahlen/dienstleistungen/anmeldung-ummeldung-des-wohnsitzes",
    leaveUrl: "https://digitales-rathaus.darmstadt.de/lebensbereiche/einwohnerwesen-und-wahlen/dienstleistungen/abmeldung-des-wohnsitzes",
    arrivalTitle: "Anmeldung / Ummeldung des Wohnsitzes",
    sameTitle: "Anmeldung / Ummeldung des Wohnsitzes",
    otherTitle: "Anmeldung / Ummeldung des Wohnsitzes",
    leaveTitle: "Abmeldung des Wohnsitzes",
    arrivalWithheld: "Wer eine Wohnung bezieht, muss sich an- oder ummelden. Für aus dem Ausland zugezogene Personen nennt die Seite die letzte Wohnanschrift in Deutschland. Die elektronische Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht eigens belegt.",
  },
];

export function largeCityBatch2Records(): HousingRecord[] {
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
      },
      {
        ...shared,
        situation: "leave" as const,
        office: item.leaveOffice ?? item.office,
        localName: item.leaveTitle,
        sourceUrl: item.leaveUrl,
        sourceTitle: item.leaveTitle,
        actions: [page(item.leaveUrl), ...(item.leaveRelated ?? []).map(related)],
      },
    ];
  });
}
