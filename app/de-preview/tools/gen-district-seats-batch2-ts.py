# Generates housing-district-seats-batch2.ts from frozen batch2 selection.
from pathlib import Path

HEADER = r'''import type { HousingAction, HousingActionKind, HousingLocaleText, HousingRecord } from "./housing-coverage";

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
const ONLINE_LEAVE: HousingLocaleText = {
  de: "Online-Abmeldung ins Ausland öffnen",
  sk: "Otvoriť online odhlásenie do zahraničia",
  en: "Open online deregistration when moving abroad",
};
const PDF_LEAVE: HousingLocaleText = {
  de: "Abmeldeformular öffnen (PDF)",
  sk: "Otvoriť tlačivo na odhlásenie (PDF)",
  en: "Open the deregistration form (PDF)",
};
const EWA: HousingLocaleText = {
  de: "Elektronische Wohnsitzanmeldung öffnen",
  sk: "Otvoriť elektronické prihlásenie pobytu",
  en: "Open electronic residence registration",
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
  sameRelated?: readonly RelatedLink[];
  otherRelated?: readonly RelatedLink[];
  leaveRelated?: readonly RelatedLink[];
  leaveKind?: HousingActionKind;
  leaveLabel?: HousingLocaleText;
  gap?: string;
}>;

function page(href: string, label: HousingLocaleText, kind: HousingActionKind = "information"): HousingAction {
  return { key: "page", kind, href, label };
}

function related(link: RelatedLink): HousingAction {
  return { key: "related", kind: "information", href: link.href, label: link.label, note: link.note };
}

const FULDA_LEAVE_ONLINE: RelatedLink = {
  href: "https://onlinedienste.ekom21.de/buergerdienste/app/m/fulda/abmeldunghawaw",
  label: ONLINE_LEAVE,
  note: {
    de: "Wer ins Ausland verzieht, kann die Abmeldung zusätzlich über den Onlinedienst „Abmeldung ins Ausland“ erledigen.",
    sk: "Pri sťahovaní do zahraničia je možné odhlásenie aj cez online službu „Abmeldung ins Ausland“.",
    en: "When moving abroad you can also deregister through the online service “Abmeldung ins Ausland”.",
  },
};

const CITIES: readonly CityPages[] = [
'''

FOOTER = r'''];

export function districtSeatsBatch2Records(): HousingRecord[] {
  return CITIES.flatMap((item) => {
    const shared = { id: item.id, ags: item.ags, status: "verified" as const, checked: CHECKED };
    const gap = item.gap;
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
        gap,
      },
      {
        ...shared,
        situation: "same" as const,
        office: item.office,
        localName: item.sameTitle,
        sourceUrl: item.sameUrl,
        sourceTitle: item.sameTitle,
        actions: [page(item.sameUrl, INFO_SAME), ...(item.sameRelated ?? []).map(related)],
        gap,
      },
      {
        ...shared,
        situation: "other" as const,
        office: item.office,
        localName: item.otherTitle,
        sourceUrl: item.otherUrl,
        sourceTitle: item.otherTitle,
        actions: [page(item.otherUrl, INFO_OTHER), ...(item.otherRelated ?? []).map(related)],
        gap,
      },
      {
        ...shared,
        situation: "leave" as const,
        office: item.office,
        localName: item.leaveTitle,
        sourceUrl: item.leaveUrl,
        sourceTitle: item.leaveTitle,
        actions: [page(item.leaveUrl, item.leaveLabel ?? INFO_LEAVE, item.leaveKind ?? "information"), ...(item.leaveRelated ?? []).map(related)],
        gap,
      },
    ];
  });
}
'''

# Each entry: Python dict with optional *Withheld, *Related names, gap
CITIES = [
  dict(
    id="marburg",
    ags="06534014",
    office="Bürgerbüro der Universitätsstadt Marburg",
    arrivalUrl="https://www.marburg.de/buergerservice/dienstleistungen/wohnung-anmeldung-900000582-0.html?myMedium=1",
    sameUrl="https://www.marburg.de/buergerservice/dienstleistungen/wohnung-ummeldung-900000711-0.html?myMedium=1",
    otherUrl="https://www.marburg.de/buergerservice/dienstleistungen/wohnung-anmeldung-900000582-0.html?myMedium=1",
    leaveUrl="https://www.marburg.de/buergerservice/dienstleistungen/wohnsitz-abmeldung-900000146-0.html?myMedium=1",
    arrivalTitle="Wohnung - Anmeldung",
    sameTitle="Wohnung Ummeldung",
    otherTitle="Wohnung - Anmeldung",
    leaveTitle="Wohnsitz Abmeldung",
    arrivalWithheld="Die Leistungsbeschreibung Wohnung – Anmeldung adressiert den Zuzug aus einer anderen Gemeinde. Für die erste Anmeldung nach dem Zuzug aus dem Ausland bleibt die persönliche Vorsprache im Bürgerbüro maßgeblich.",
  ),
  dict(
    id="luedenscheid",
    ags="05962032",
    office="Bürgeramt der Stadt Lüdenscheid",
    arrivalUrl="https://www.luedenscheid.de/rathaus-und-buerger/buergerportal/dienstleistungen-der-stadtverwaltung/detailseite/dienstleistung/show/anmeldung-eines-wohnsitzes-bei-zuzug-aus-einer-anderen-gemeinde",
    sameUrl="https://www.luedenscheid.de/rathaus-und-buerger/buergerportal/dienstleistungen-der-stadtverwaltung/detailseite/dienstleistung/show/ummeldung-des-wohnsitzes-innerhalb-von-luedenscheid",
    otherUrl="https://www.luedenscheid.de/rathaus-und-buerger/buergerportal/dienstleistungen-der-stadtverwaltung/detailseite/dienstleistung/show/anmeldung-eines-wohnsitzes-bei-zuzug-aus-einer-anderen-gemeinde",
    leaveUrl="https://www.luedenscheid.de/rathaus-und-buerger/buergerportal/dienstleistungen-der-stadtverwaltung/detailseite/dienstleistung/show/abmeldung-des-luedenscheider-wohnsitzes-1",
    arrivalTitle="Anmeldung eines Wohnsitzes bei Zuzug aus einer anderen Gemeinde",
    sameTitle="Ummeldung des Wohnsitzes innerhalb von Lüdenscheid",
    otherTitle="Anmeldung eines Wohnsitzes bei Zuzug aus einer anderen Gemeinde",
    leaveTitle="Abmeldung des Lüdenscheider Wohnsitzes",
    arrivalWithheld="Die veröffentlichte Dienstleistung beschreibt den Zuzug aus einer anderen Gemeinde, nicht den Erstzuzug aus dem Ausland; dafür verweist das Bürgeramt auf die persönliche Anmeldung.",
  ),
  dict(
    id="neuwied",
    ags="07138045",
    office="Bürgerbüro der Stadt Neuwied",
    arrivalUrl="https://service.rlp.de/detail?areaId=40566&ags=07138045&pstId=8967090",
    sameUrl="https://service.rlp.de/detail?areaId=40566&ags=07138045&pstId=8966453",
    otherUrl="https://service.rlp.de/detail?areaId=40566&ags=07138045&pstId=8967090",
    leaveUrl="https://service.rlp.de/detail?areaId=40566&ags=07138045&pstId=8966482",
    arrivalTitle="Wohnsitz anmelden",
    sameTitle="Wohnsitz ändern",
    otherTitle="Wohnsitz anmelden",
    leaveTitle="Wohnsitz abmelden",
    arrivalWithheld="Beim Zuzug aus dem Ausland ist persönliches Erscheinen mit gültigem Pass bzw. Aufenthaltstitel und Wohnungsgeberbestätigung erforderlich; das Landesportal kann vor dem Öffnen eine Sicherheitsprüfung (ALTCHA) anzeigen.",
  ),
  dict(
    id="herford",
    ags="05758012",
    office="BürgerBüro der Hansestadt Herford",
    arrivalUrl="https://www.herford.de/nc/verwaltung-politik/buergerbuero/anmeldung-wohnsitz.html",
    sameUrl="https://www.herford.de/nc/verwaltung-politik/buergerbuero/ummeldung-wohnsitz.html",
    otherUrl="https://www.herford.de/nc/verwaltung-politik/buergerbuero/anmeldung-wohnsitz.html",
    leaveUrl="https://www.herford.de/nc/verwaltung-politik/buergerbuero/abmeldung-ins-ausland.html",
    arrivalTitle="Wohnsitzanmeldung",
    sameTitle="Wohnsitzummeldung",
    otherTitle="Wohnsitzanmeldung",
    leaveTitle="Abmeldung ins Ausland",
  ),
  dict(
    id="celle",
    ags="03351006",
    office="Bürgerdienste der Stadt Celle",
    arrivalUrl="https://portal.celle.de/lokale-dienstleistungen/-/egov-bis-detail/dienstleistung/16741/show",
    sameUrl="https://portal.celle.de/lokale-dienstleistungen/-/egov-bis-detail/dienstleistung/16741/show",
    otherUrl="https://portal.celle.de/lokale-dienstleistungen/-/egov-bis-detail/dienstleistung/16741/show",
    leaveUrl="https://portal.celle.de/lokale-dienstleistungen/-/egov-bis-detail/dokument/20810/download?_9_WAR_vrportlet_priv_r_p_action=bisview-dienstleistung-show",
    arrivalTitle="Meldepflicht",
    sameTitle="Meldepflicht",
    otherTitle="Meldepflicht",
    leaveTitle="Abmeldung bei der Meldebehörde",
    leaveKind="pdf",
    leaveLabel="PDF_LEAVE",
  ),
  dict(
    id="fulda",
    ags="06631009",
    office="Bürgerbüro der Stadt Fulda",
    arrivalUrl="https://www.fulda.de/serviceportal/eintrag/aenderung-wohnsitz",
    sameUrl="https://www.fulda.de/serviceportal/eintrag/aenderung-wohnsitz",
    otherUrl="https://www.fulda.de/serviceportal/eintrag/aenderung-wohnsitz",
    leaveUrl="https://onlinedienste.ekom21.de/buergerdienste/app/m/fulda/abmeldunghawaw",
    arrivalTitle="Änderung Wohnsitz - Anmeldung & Ummeldung",
    sameTitle="Änderung Wohnsitz - Anmeldung & Ummeldung",
    otherTitle="Änderung Wohnsitz - Anmeldung & Ummeldung",
    leaveTitle="Abmeldung ins Ausland",
    arrivalWithheld="Die elektronische Wohnsitzanmeldung über wohnsitzanmeldung.de gilt für Zuzug innerhalb Deutschlands; beim Zuzug aus dem Ausland verweist das Bürgerbüro auf die persönliche Anmeldung mit Termin.",
    leaveRelated="FULDA_LEAVE_ONLINE",
    leaveKind="online",
    leaveLabel="ONLINE_LEAVE",
  ),
  dict(
    id="weimar",
    ags="16055000",
    office="Bürgerservice (Melde-, Kfz- und Fahrerlaubniswesen) der Stadt Weimar",
    arrivalUrl="https://stadt.weimar.de/de/leistung/verwaltung/organe/amt_allgemeine_verwaltung/wohnort_-_anmeldung_der_alleinigen_wohnung_oder_der_hauptwohnung.html",
    sameUrl="https://stadt.weimar.de/de/ummeldung.html",
    otherUrl="https://stadt.weimar.de/de/leistung/verwaltung/organe/amt_allgemeine_verwaltung/wohnort_-_anmeldung_der_alleinigen_wohnung_oder_der_hauptwohnung.html",
    leaveUrl="https://stadt.weimar.de/de/leistung/verwaltung/organe/amt_allgemeine_verwaltung/wohnort_abmeldung_der_alleinigen_wohnung_oder_der_hauptwohnung.html",
    arrivalTitle="Wohnort - Anmeldung der alleinigen Wohnung oder der Hauptwohnung",
    sameTitle="Ummeldung",
    otherTitle="Wohnort - Anmeldung der alleinigen Wohnung oder der Hauptwohnung",
    leaveTitle="Wohnort - Abmeldung der alleinigen Wohnung oder der Hauptwohnung",
    arrivalWithheld="Für die erste Anmeldung nach dem Zuzug aus dem Ausland sind Ausweisdokumente und Wohnungsgeberbestätigung vorzulegen; die Online-Ummeldung innerhalb Weimar setzt bereits einen inländischen Wohnsitz voraus.",
  ),
  dict(
    id="plauen",
    ags="14523320",
    office="Bürgerbüro / Einwohnermeldeamt der Stadt Plauen",
    arrivalUrl="https://www.plauen.de/de/politik/verwaltung/aemter/dezernat1/einwohnerstandesamt/anliegen/01anmeldung.php",
    sameUrl="https://www.plauen.de/de/politik/verwaltung/aemter/dezernat1/einwohnerstandesamt/anliegen/13_2ummeldung.php",
    otherUrl="https://www.plauen.de/de/politik/verwaltung/aemter/dezernat1/einwohnerstandesamt/anliegen/01anmeldung.php",
    leaveUrl="https://www.plauen.de/de/politik/verwaltung/aemter/dezernat1/einwohnerstandesamt/anliegen/02abmeldung.php",
    arrivalTitle="Anmeldung",
    sameTitle="Ummeldung",
    otherTitle="Anmeldung",
    leaveTitle="Abmeldung",
  ),
  dict(
    id="bergheim",
    ags="05362008",
    office="Einwohnermeldewesen der Kreisstadt Bergheim",
    arrivalUrl="https://www.bergheim.de/vv/produkte/einwohnermeldewesen/meldeangelegenheiten/wohnsitz-anmeldung.php",
    sameUrl="https://www.bergheim.de/vv/produkte/einwohnermeldewesen/meldeangelegenheiten/wohnsitz-anmeldung.php",
    otherUrl="https://www.bergheim.de/vv/produkte/einwohnermeldewesen/meldeangelegenheiten/wohnsitz-anmeldung.php",
    leaveUrl="https://www.bergheim.de/vv/produkte/einwohnermeldewesen/meldeangelegenheiten/wohnsitz-abmeldung.php",
    arrivalTitle="Wohnsitz Anmeldung",
    sameTitle="Wohnsitz Anmeldung",
    otherTitle="Wohnsitz Anmeldung",
    leaveTitle="Wohnsitz Abmeldung",
    arrivalWithheld="An-, Um- und Abmeldungen erfolgen im Einwohnermeldewesen, Bethlehemer Straße 9–11; beim Zuzug aus dem Ausland sind Personalausweis/Reisepass und Wohnungsgeberbestätigung mitzubringen.",
  ),
  dict(
    id="wesel",
    ags="05170048",
    office="Bürgerbüro der Stadt Wesel (Team Bürgerdienste / Standesamt)",
    arrivalUrl="https://www.wesel.de/buergerbuero/meldeangelegenheiten/wohnsitz-anmeldung",
    sameUrl="https://www.wesel.de/buergerbuero/meldeangelegenheiten/wohnsitz-anmeldung",
    otherUrl="https://www.wesel.de/buergerbuero/meldeangelegenheiten/wohnsitz-anmeldung",
    leaveUrl="https://formulare.krzn.de/forms/frm/dQj3rqxTPNxNXQHj3KCkQXrrdNz3AQ",
    arrivalTitle="An-, Ab- und Ummeldung",
    sameTitle="An-, Ab- und Ummeldung",
    otherTitle="An-, Ab- und Ummeldung",
    leaveTitle="Meldeschein gemäß § 23 Absatz 1 Bundesmeldegesetz – Abmeldung",
  ),
  dict(
    id="euskirchen",
    ags="05366016",
    office="Bürgerbüro der Stadt Euskirchen",
    arrivalUrl="https://www.euskirchen.de/service/buergerbuero/anmeldung-und-abmeldung",
    sameUrl="https://www.euskirchen.de/service/buergerbuero/anmeldung-und-abmeldung",
    otherUrl="https://www.euskirchen.de/service/buergerbuero/anmeldung-und-abmeldung",
    leaveUrl="https://www.euskirchen.de/fileadmin/user_upload/PDF/service/buergerbuero/abmeldung.pdf",
    arrivalTitle="Anmeldung und Abmeldung",
    sameTitle="Anmeldung und Abmeldung",
    otherTitle="Anmeldung und Abmeldung",
    leaveTitle="Abmeldeformular",
    leaveKind="pdf",
  ),
  dict(
    id="neubrandenburg",
    ags="13071107",
    office="Bürgerbüro der Vier-Tore-Stadt Neubrandenburg",
    arrivalUrl="https://www.neubrandenburg.de/Politik-Verwaltung/Onlineservice/Wohnsitzanmeldung/",
    sameUrl="https://www.neubrandenburg.de/Politik-Verwaltung/Onlineservice/Wohnsitzanmeldung/",
    otherUrl="https://www.neubrandenburg.de/Politik-Verwaltung/Onlineservice/Wohnsitzanmeldung/",
    leaveUrl="https://www.mv-serviceportal.de/leistung/9579459/gebiet/5219",
    arrivalTitle="Elektronische Wohnsitzanmeldung",
    sameTitle="Elektronische Wohnsitzanmeldung",
    otherTitle="Elektronische Wohnsitzanmeldung",
    leaveTitle="Hauptwohnung abmelden",
    arrivalWithheld="Die digitale Wohnsitzanmeldung setzt Zuzug innerhalb Deutschlands voraus; bei Erstzuzug aus dem Ausland bleibt die persönliche Anmeldung im Bürgerbüro erforderlich.",
  ),
  dict(
    id="hameln",
    ags="03252006",
    office="Bürgeramt der Rattenfängerstadt Hameln",
    arrivalUrl="https://www.hameln.de/de/buergerservice-verwaltung/buergeranliegen/buergeramt/anmeldung-ummeldung-und-co/anmeldung",
    sameUrl="https://www.hameln.de/de/buergerservice-verwaltung/buergeranliegen/buergeramt/anmeldung-ummeldung-und-co/ummeldung",
    otherUrl="https://www.hameln.de/de/buergerservice-verwaltung/buergeranliegen/buergeramt/anmeldung-ummeldung-und-co/anmeldung",
    leaveUrl="https://www.hameln.de/de/buergerservice-verwaltung/buergeranliegen/buergeramt/anmeldung-ummeldung-und-co/abmeldung",
    arrivalTitle="Anmeldung",
    sameTitle="Ummeldung",
    otherTitle="Anmeldung",
    leaveTitle="Abmeldung",
    arrivalWithheld="Neu in Hameln nach dem Zuzug aus dem Ausland: persönliche Anmeldung im Bürgeramt mit Ausweisdokument und Wohnungsgeberbestätigung innerhalb von zwei Wochen.",
  ),
  dict(
    id="unna",
    ags="05978036",
    office="Bürgerbüro der Kreisstadt Unna",
    arrivalUrl="https://serviceportal.unna.de/detail/-/vr-bis-detail/dienstleistung/74665/show",
    sameUrl="https://serviceportal.unna.de/detail/-/vr-bis-detail/dienstleistung/74665/show",
    otherUrl="https://serviceportal.unna.de/detail/-/vr-bis-detail/dienstleistung/74665/show",
    leaveUrl="https://serviceportal.unna.de/detail/-/vr-bis-detail/dienstleistung/74663/show",
    arrivalTitle="Wohnung an- oder ummelden",
    sameTitle="Wohnung an- oder ummelden",
    otherTitle="Wohnung an- oder ummelden",
    leaveTitle="Wohnung abmelden",
    arrivalWithheld="Der Onlinedienst „Wohnung an- oder ummelden“ setzt einen vorherigen Wohnsitz in Deutschland voraus; bei Zuzug aus dem Ausland ist persönliches Erscheinen im Bürgerbüro nötig.",
  ),
  dict(
    id="nordhorn",
    ags="03456015",
    office="Bürgeramt der Stadt Nordhorn",
    arrivalUrl="https://www.nordhorn.de/buergerservice/dienstleistungen/hauptwohnsitz-anmelden-900000367-0.html?myMedium=1",
    sameUrl="https://www.nordhorn.de/buergerservice/dienstleistungen/wohnsitz-ummeldung-900000365-0.html?myMedium=1",
    otherUrl="https://www.nordhorn.de/buergerservice/dienstleistungen/hauptwohnsitz-anmelden-900000367-0.html?myMedium=1",
    leaveUrl="https://www.nordhorn.de/buergerservice/dienstleistungen/wohnsitz-abmeldung-900000360-0.html?myMedium=1",
    arrivalTitle="Hauptwohnsitz anmelden",
    sameTitle="Wohnsitz Ummeldung",
    otherTitle="Hauptwohnsitz anmelden",
    leaveTitle="Wohnsitz Abmeldung",
  ),
  dict(
    id="bad-homburg",
    ags="06434001",
    office="Stadtbüro der Stadt Bad Homburg v. d. Höhe",
    arrivalUrl="https://www.bad-homburg.de/de/stadt/rathaus/online-services/wohnung-anmeldung-ummeldung~lOV8EzX65Kn",
    sameUrl="https://www.bad-homburg.de/de/stadt/rathaus/online-services/wohnung-anmeldung-ummeldung~lOV8EzX65Kn",
    otherUrl="https://www.bad-homburg.de/de/stadt/rathaus/online-services/wohnung-anmeldung-ummeldung~lOV8EzX65Kn",
    leaveUrl="https://verwaltungsportal.hessen.de/leistung?leistung_id=L100001_8968283&regschl=064340001001",
    arrivalTitle="Wohnung - Anmeldung / Ummeldung",
    sameTitle="Wohnung - Anmeldung / Ummeldung",
    otherTitle="Wohnung - Anmeldung / Ummeldung",
    leaveTitle="Wohnsitz Abmeldung",
    arrivalWithheld="Bei Zuzug aus dem Ausland müssen alle zugezogenen Personen persönlich im Stadtbüro erscheinen; Termine nur nach vorheriger Online-Vereinbarung.",
  ),
  dict(
    id="frankfurt-oder",
    ags="12053000",
    office="Bürgerservice der Stadt Frankfurt (Oder)",
    arrivalUrl="https://www.frankfurt-oder.de/Verwaltung-Stadtpolitik/Verwaltung/Buergerservice/Wohnsitz-Anmeldung.php?FID=2616.1476.1",
    sameUrl="https://www.frankfurt-oder.de/Verwaltung-Stadtpolitik/Verwaltung/Buergerservice/Wohnsitz-Ummeldung-Umzug-innerhalb-von-Frankfurt-Oder-.php?FID=2616.393.1",
    otherUrl="https://www.frankfurt-oder.de/Verwaltung-Stadtpolitik/Verwaltung/Buergerservice/Wohnsitz-Anmeldung.php?FID=2616.1476.1",
    leaveUrl="https://www.frankfurt-oder.de/Verwaltung-Stadtpolitik/Verwaltung/Buergerservice/Wohnsitz-Abmeldung.php?FID=2616.1282.1",
    arrivalTitle="Wohnsitz Anmeldung",
    sameTitle="Wohnsitz Ummeldung (Umzug innerhalb von Frankfurt (Oder))",
    otherTitle="Wohnsitz Anmeldung",
    leaveTitle="Wohnsitz Abmeldung",
  ),
  dict(
    id="greifswald",
    ags="13075039",
    office="32.3.0 Einwohnermeldeamt der Universitäts- und Hansestadt Greifswald",
    arrivalUrl="https://www.greifswald.de/de/mein-greifswald/wohnen/elektronische-wohnsitzanmeldung",
    sameUrl="https://www.greifswald.de/de/mein-greifswald/wohnen/elektronische-wohnsitzanmeldung",
    otherUrl="https://www.greifswald.de/de/mein-greifswald/wohnen/elektronische-wohnsitzanmeldung",
    leaveUrl="https://www.mv-serviceportal.de/leistung/9579459/gebiet/6365",
    arrivalTitle="Elektronische Wohnsitzanmeldung",
    sameTitle="Elektronische Wohnsitzanmeldung",
    otherTitle="Elektronische Wohnsitzanmeldung",
    leaveTitle="Hauptwohnung abmelden",
    arrivalWithheld="Die elektronische Wohnsitzanmeldung über wohnsitzanmeldung.gov.de gilt nicht für den ersten Zuzug aus dem Ausland ohne vorherigen inländischen Wohnsitz.",
  ),
  dict(
    id="stralsund",
    ags="13073088",
    office="Meldewesen / Bürgerbüro der Hansestadt Stralsund",
    arrivalUrl="https://www.stralsund.de/buerger/rathaus/verwaltung/Aemteruebersicht/ordnungsamt/abt_gewerbe_und_ordnungsangelegenheiten/Meldewesen/Anmeldung/",
    sameUrl="https://www.stralsund.de/buerger/rathaus/verwaltung/Aemteruebersicht/ordnungsamt/abt_gewerbe_und_ordnungsangelegenheiten/Meldewesen/Ummeldung/",
    otherUrl="https://www.stralsund.de/buerger/rathaus/verwaltung/Aemteruebersicht/ordnungsamt/abt_gewerbe_und_ordnungsangelegenheiten/Meldewesen/Anmeldung/",
    leaveUrl="https://www.mv-serviceportal.de/leistung/9579459/gebiet/49855",
    arrivalTitle="Anmeldung",
    sameTitle="Ummeldung",
    otherTitle="Anmeldung",
    leaveTitle="Hauptwohnung abmelden",
  ),
  dict(
    id="goerlitz",
    ags="14626110",
    office="Einwohnermeldeamt der Stadt Görlitz",
    arrivalUrl="https://www.goerlitz.de/aemter/anliegen/22-Anmeldung-Zuzug",
    sameUrl="https://www.goerlitz.de/aemter/anliegen/25-Ummeldung-Umzug-innerhalb-der-Gemeinde",
    otherUrl="https://www.goerlitz.de/aemter/anliegen/22-Anmeldung-Zuzug",
    leaveUrl="https://www.goerlitz.de/aemter/anliegen/23-Abmeldung-Wegzug",
    arrivalTitle="Anmeldung: Zuzug",
    sameTitle="Ummeldung: Umzug innerhalb der Gemeinde",
    otherTitle="Anmeldung: Zuzug",
    leaveTitle="Abmeldung: Wegzug",
  ),
]
def emit_city(c: dict) -> str:
  keys = [
    "id", "ags", "office", "arrivalOffice", "arrivalUrl", "sameUrl", "otherUrl", "leaveUrl",
    "arrivalTitle", "sameTitle", "otherTitle", "leaveTitle", "arrivalKind", "arrivalLabel",
    "arrivalWithheld",     "arrivalRelated", "sameRelated", "otherRelated", "leaveRelated", "leaveKind", "leaveLabel", "gap",
  ]
  lines = ["  {"]
  for key in keys:
    if key not in c:
      continue
    val = c[key]
    if key in ("arrivalRelated", "sameRelated", "otherRelated", "leaveRelated"):
      lines.append(f"    {key}: [{val}],")
    elif key in ("arrivalLabel", "leaveLabel"):
      lines.append(f"    {key}: {val},")
    elif key in ("arrivalKind", "leaveKind"):
      lines.append(f'    {key}: "{val}",')
    elif key in ("arrivalWithheld", "gap"):
      esc = val.replace("\\", "\\\\").replace('"', '\\"')
      lines.append(f'    {key}: "{esc}",')
    else:
      esc = str(val).replace("\\", "\\\\").replace('"', '\\"')
      lines.append(f'    {key}: "{esc}",')
  lines.append("  },")
  return "\n".join(lines)


def main() -> None:
  out = Path(__file__).resolve().parent.parent / "housing-district-seats-batch2.ts"
  body = HEADER + "\n".join(emit_city(c) for c in CITIES) + "\n" + FOOTER
  out.write_text(body, encoding="utf-8")
  print(f"Wrote {out} ({len(CITIES)} cities)")


if __name__ == "__main__":
  main()