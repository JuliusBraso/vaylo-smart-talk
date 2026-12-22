# Generates housing-district-seats-batch1.ts from frozen batch1 selection.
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

const DETMOLD_LEAVE_OFFLINE: RelatedLink = {
  href: "https://serviceportal-detmold.de/detail/-/vr-bis-detail/dokument/1029594/download?_19_WAR_vrportlet_priv_r_p_action=vr-bis-detail-dienstleistung-show",
  label: {
    de: "Formular Abmeldung eines Nebenwohnsitzes (offline) öffnen",
    sk: "Otvoriť offline formulár na odhlásenie vedľajšieho pobytu",
    en: "Open offline secondary residence deregistration form",
  },
  note: {
    de: "Wenn der Online-Dienst „Abmeldung ins Ausland“ nicht verfügbar ist, nennt das Serviceportal persönliche Wege und dieses Formular.",
    sk: "Ak online služba nie je dostupná, portál uvádza osobný postup a tento formulár.",
    en: "If the online service is unavailable, the portal lists in-person steps and this form.",
  },
};

const HANAU_LEAVE_ONLINE: RelatedLink = {
  href: "https://onlinedienste.ekom21.de/buergerdienste/app/m/hanau/abmeldunghawaw",
  label: ONLINE_LEAVE,
  note: {
    de: "Wer ins Ausland verzieht, kann die Abmeldung über den Onlinedienst „Wohnsitz, Abmeldung ins Ausland“ erledigen.",
    sk: "Pri sťahovaní do zahraničia je možné odhlásenie cez online službu „Wohnsitz, Abmeldung ins Ausland“.",
    en: "When moving abroad you can deregister through the online service “Wohnsitz, Abmeldung ins Ausland”.",
  },
};

const VIERSEN_EWA: RelatedLink = {
  href: "https://www.viersen.de/serviceportal/dienstleistungen/elektronische-wohnsitzanmeldung-ewa",
  label: EWA,
  note: {
    de: "Die Dienstleistungen Wohnsitzanmeldung und Wohnsitzummeldung können Sie auch digital nutzen.",
    sk: "Prihlásenie a prehlásenie pobytu je možné vybaviť aj digitálne.",
    en: "Registration and intra-city reregistration can also be done digitally.",
  },
};

const COTTBUS_EWA: RelatedLink = {
  href: "https://wohnsitzanmeldung.gov.de/",
  label: EWA,
  note: {
    de: "Elektronische Wohnsitzanmeldung über das Bürgerportal Brandenburg; nicht nutzbar beim Zuzug aus dem Ausland oder bei Pseudonym in der Signatur.",
    sk: "Elektronické prihlásenie cez portál; pri príchode zo zahraničia sa nepoužíva.",
    en: "Electronic registration via the portal; not for arrival from abroad or when using a pseudonym in the signature.",
  },
};

const CITIES: readonly CityPages[] = [
'''

FOOTER = r'''];

export function districtSeatsBatch1Records(): HousingRecord[] {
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
    id="guetersloh",
    ags="05754008",
    office="Bürgerbüro der Stadt Gütersloh",
    arrivalUrl="https://www.guetersloh.de/de/optigov/?ansicht=dienstleistung&eintrag=99",
    sameUrl="https://www.guetersloh.de/de/optigov/?ansicht=dienstleistung&eintrag=99",
    otherUrl="https://www.guetersloh.de/de/optigov/?ansicht=dienstleistung&eintrag=99",
    leaveUrl="https://www.guetersloh.de/de/optigov/?ansicht=dienstleistung&eintrag=97",
    arrivalTitle="Wohnung an- oder ummelden",
    sameTitle="Wohnung an- oder ummelden",
    otherTitle="Wohnung an- oder ummelden",
    leaveTitle="Wohnung abmelden",
    arrivalWithheld="Wenn Sie in Gütersloh bereits eine Nebenwohnung angemeldet haben und diese nun in eine Hauptwohnung umwandeln möchten, ist eine persönliche Vorsprache im Bürgerbüro erforderlich. Die elektronische Wohnsitzanmeldung ist als Online-Dienst verfügbar, die erste Anmeldung nach dem Zuzug aus dem Ausland ist darauf nicht eigens belegt.",
  ),
  dict(
    id="hanau",
    ags="06415000",
    office="Bürgerservice (Stadtladen) der Stadt Hanau",
    arrivalUrl="https://www.hanau-digital.de/digital.de/dienstleistung/172630/index.html",
    sameUrl="https://www.hanau-digital.de/digital.de/dienstleistung/173167/index.html",
    otherUrl="https://www.hanau-digital.de/digital.de/dienstleistung/172630/index.html",
    leaveUrl="https://www.hanau-digital.de/digital.de/dienstleistung/173356/index.html",
    arrivalTitle="Wohnung Anmeldung",
    sameTitle="Wohnung - Ummeldung Wohnsitz innerhalb Hanau",
    otherTitle="Wohnung Anmeldung",
    leaveTitle="Wohnung Abmeldung",
    arrivalWithheld="Seit dem 01.08.2024 können Sie eine Haupt- bzw. alleinige Wohnung online an- bzw. ummelden. Für die Anmeldung bei Zuzug aus dem Ausland verweist die Terminvergabe auf ein eigenes Anliegen mit persönlicher Vorsprache.",
    leaveRelated="HANAU_LEAVE_ONLINE",
  ),
  dict(
    id="hildesheim",
    ags="03254021",
    office="Stadtbüro / Wahlen der Stadt Hildesheim",
    arrivalUrl="https://www.stadt-hildesheim.de/buergerservice/dienstleistungen/hauptwohnsitz-anmelden-900000034-0.html?myMedium=1",
    sameUrl="https://www.stadt-hildesheim.de/buergerservice/dienstleistungen/wohnsitz-ummeldung-900000036-0.html?myMedium=1",
    otherUrl="https://www.stadt-hildesheim.de/buergerservice/dienstleistungen/hauptwohnsitz-anmelden-900000034-0.html?myMedium=1",
    leaveUrl="https://www.stadt-hildesheim.de/buergerservice/dienstleistungen/wohnsitz-abmeldung-900000031-0.html?myMedium=1",
    arrivalTitle="Hauptwohnsitz anmelden",
    sameTitle="Wohnsitz Ummeldung",
    otherTitle="Hauptwohnsitz anmelden",
    leaveTitle="Wohnsitz Abmeldung",
  ),
  dict(
    id="schwerin",
    ags="13004000",
    office="Fachgruppe BürgerBüro der Landeshauptstadt Schwerin",
    arrivalUrl="https://serviceportal.schwerin.de/dienstleistungen/-/egov-bis-detail/dienstleistung/410223/show",
    sameUrl="https://serviceportal.schwerin.de/dienstleistungen/-/egov-bis-detail/dienstleistung/410223/show",
    otherUrl="https://serviceportal.schwerin.de/dienstleistungen/-/egov-bis-detail/dienstleistung/410223/show",
    leaveUrl="https://www.mv-serviceportal.de/leistung/9579459/gebiet/4378",
    arrivalTitle="Meldeangelegenheiten - elektronische Wohnsitzanmeldung",
    sameTitle="Meldeangelegenheiten - elektronische Wohnsitzanmeldung",
    otherTitle="Meldeangelegenheiten - elektronische Wohnsitzanmeldung",
    leaveTitle="Hauptwohnung abmelden",
    arrivalWithheld="Ältere Unterseiten auf www.schwerin.de lieferten beim Abruf 404. Maßgeblich sind das Serviceportal Schwerin für die elektronische Wohnsitzanmeldung und das MV-Serviceportal für die Abmeldung bei Wegzug ohne neue Wohnung im Inland.",
  ),
  dict(
    id="flensburg",
    ags="01001000",
    office="Bürgerbüro der Stadt Flensburg",
    arrivalUrl="https://www.flensburg.de/Leben-Soziales/B%C3%BCrgerservice/Wohnort-Anmeldung-der-alleinigen-Wohnung-oder-der-Hauptwohnung.php?FID=2306.2278.1&ModID=10",
    sameUrl="https://www.flensburg.de/Leben-Soziales/B%C3%BCrgerservice/Wohnsitz-Ummeldung.php",
    otherUrl="https://www.flensburg.de/Leben-Soziales/B%C3%BCrgerservice/Wohnort-Anmeldung-der-alleinigen-Wohnung-oder-der-Hauptwohnung.php?FID=2306.2278.1&ModID=10",
    leaveUrl="https://www.flensburg.de/Leben-Soziales/B%C3%BCrgerservice/Wohnsitz-Abmeldung.php?FID=2306.1314.1&ModID=10",
    arrivalTitle="Wohnort - Anmeldung der alleinigen Wohnung oder der Hauptwohnung",
    sameTitle="Wohnsitz-Ummeldung",
    otherTitle="Wohnort - Anmeldung der alleinigen Wohnung oder der Hauptwohnung",
    leaveTitle="Wohnsitz Abmeldung",
    arrivalWithheld="Die Informationen stammen aus dem Zuständigkeitsfinder für Schleswig-Holstein. Dies gilt auch für den Umzug innerhalb der Stadt; die Anmeldung kann elektronisch oder persönlich erfolgen.",
  ),
  dict(
    id="gera",
    ags="16052000",
    office="StadtService H35 – Einwohnermeldeamt der Stadt Gera",
    arrivalUrl="https://www.gera.de/serviceportal/wohnung-anmelden-l354394",
    sameUrl="https://www.gera.de/verwaltung-buergerservice/stadtverwaltung/dezernate-aemter-abteilungen/dezernat-sicherheit-und-buergerservice/einwohnermeldeamt/stadtservice-h35/umzug-und-aenderung-der-anschrift",
    otherUrl="https://www.gera.de/serviceportal/wohnung-anmelden-l354394",
    leaveUrl="https://www.gera.de/serviceportal/wohnsitz-abmelden-l354354",
    arrivalTitle="Wohnung anmelden",
    sameTitle="Umzug und Änderung der Anschrift",
    otherTitle="Wohnung anmelden",
    leaveTitle="Wohnsitz abmelden",
    arrivalWithheld="Wenn Sie nach Gera oder innerhalb der Stadt Gera umgezogen sind, müssen Sie sich im StadtService H35 an- bzw. ummelden. Die elektronische Wohnsitzanmeldung gilt für Haupt- oder alleinige Wohnung online; bei Zuzug aus dem Ausland bleibt die persönliche Anmeldung vorbehalten.",
  ),
  dict(
    id="cottbus",
    ags="12052000",
    office="Stadtbüro – Fachbereich 33 Bürgerservice der Stadt Cottbus/Chóśebuz",
    arrivalUrl="https://verwaltung.brandenburg.de/verwalt/de/detail/?bus_areaId=10843&bus_id=108321434&bus_lng=de_DE&bus_type=pst",
    sameUrl="https://verwaltung.brandenburg.de/verwalt/de/detail/?bus_areaId=10843&bus_id=100036846&bus_lng=de_DE&bus_type=pst",
    otherUrl="https://verwaltung.brandenburg.de/verwalt/de/detail/?bus_areaId=10843&bus_id=112263586&bus_lng=de_DE&bus_type=pst",
    leaveUrl="https://verwaltung.brandenburg.de/verwalt/de/detail/?bus_areaId=10843&bus_id=107580796&bus_lng=de_DE&bus_type=pst",
    arrivalTitle="Wohnsitz Anmeldung",
    sameTitle="Wohnsitz Änderung",
    otherTitle="Wohnsitz Anmeldung als Hauptwohnsitz",
    leaveTitle="Wohnsitz Abmeldung",
    arrivalWithheld="Diesen Service können Sie nicht in Anspruch nehmen, wenn Sie aus dem Ausland zuziehen. Zuständig ist das Stadtbüro, Karl-Marx-Straße 67.",
    arrivalRelated="COTTBUS_EWA",
    otherRelated="COTTBUS_EWA",
  ),
  dict(
    id="dueren",
    ags="05358008",
    office="Meldebehörde / Bürgerportal der Stadt Düren",
    arrivalUrl="https://onlinedienste.dueren.de/suche/-/vr-bis-detail/dienstleistung/560860/show",
    sameUrl="https://www.dueren.de/leichte-sprache/wohnen/wohnung-ummelden",
    otherUrl="https://onlinedienste.dueren.de/suche/-/vr-bis-detail/dienstleistung/560860/show",
    leaveUrl="https://www.dueren.de/leichte-sprache/wohnen/wohnung-abmelden",
    arrivalTitle="Wohnsitz an- und abmelden bei der Meldebehörde",
    sameTitle="Wohnung ummelden",
    otherTitle="Wohnsitz an- und abmelden bei der Meldebehörde",
    leaveTitle="Wohnung abmelden",
  ),
  dict(
    id="giessen",
    ags="06531005",
    office="Stadtbüro der Universitätsstadt Gießen",
    arrivalUrl="https://www.giessen.de/Rathaus/Ich-will-meinen-Wohnsitz-anmelden.php?object=tx%2C2874.76692.1",
    sameUrl="https://www.giessen.de/Leben/Bildung/Studieren-in-Gie%C3%9Fen/Wohnung-Anmeldung.php?FID=640.3045.1&La=1&ModID=10&NavID=1894.118&NavID=1894.77&object=tx%2C2874.2&ort=640.11",
    otherUrl="https://www.giessen.de/Leben/Bildung/Studieren-in-Gie%C3%9Fen/Wohnung-Anmeldung.php?FID=640.3045.1&La=1&ModID=10&NavID=1894.118&NavID=1894.77&object=tx%2C2874.2&ort=640.11",
    leaveUrl="https://www.giessen.de/index.php?FID=640.3044.1&ModID=10&NavID=1894.118&object=tx%2C2874.2&ort=640.11",
    arrivalTitle="Ich will meinen Wohnsitz anmelden",
    sameTitle="Wohnung Anmeldung",
    otherTitle="Wohnung Anmeldung",
    leaveTitle="Wohnsitz Abmeldung",
    arrivalWithheld="Wenn Sie früher bereits in Deutschland gewohnt haben, halten Sie die Adresse Ihrer letzten Wohnung bereit. Für die Anmeldung benötigen Sie einen Termin im Stadtbüro.",
  ),
  dict(
    id="worms",
    ags="07319000",
    office="Bürgerbüro der Stadt Worms",
    arrivalUrl="https://www.worms.de/neu-de/buergerservice/dienstleistung.php?id=0a968494151b49b56.47528626",
    sameUrl="https://www.worms.de/neu-de/buergerservice/dienstleistung.php?id=59fad91fe42491.69105662",
    otherUrl="https://www.worms.de/neu-de/buergerservice/dienstleistung.php?id=59fad91fe42491.69105662",
    leaveUrl="https://www.worms.de/neu-de/buergerservice/dienstleistung.php?id=1163",
    arrivalTitle="Wohnsitzanmeldung aus dem Ausland",
    sameTitle="Wohnsitz An- und Ummeldung",
    otherTitle="Wohnsitz An- und Ummeldung",
    leaveTitle="Wohnsitz Abmeldung",
  ),
  dict(
    id="zwickau",
    ags="14524330",
    office="Bürgeramt / Bürgerservice im Rathaus der Stadt Zwickau",
    arrivalUrl="https://www.zwickau.de/de/politik/verwaltung/aemter/dezernat1/einwohnerstandesamt/bsimrathaus/dl/01anmeldung.php",
    sameUrl="https://www.zwickau.de/de/politik/verwaltung/aemter/dezernat1/einwohnerstandesamt/bsimrathaus/dl/13_2ummeldung.php",
    otherUrl="https://www.zwickau.de/de/politik/verwaltung/aemter/dezernat1/einwohnerstandesamt/bsimrathaus/dl/01anmeldung.php",
    leaveUrl="https://www.zwickau.de/de/politik/verwaltung/aemter/dezernat1/einwohnerstandesamt/bsimrathaus/dl/02abmeldung.php",
    arrivalTitle="Anmeldung eines Wohnsitzes in Zwickau",
    sameTitle="Ummeldung eines Wohnsitzes",
    otherTitle="Anmeldung eines Wohnsitzes in Zwickau",
    leaveTitle="Abmeldung eines Wohnsitzes",
  ),
  dict(
    id="minden",
    ags="05770024",
    office="Bürgerbüro der Stadt Minden",
    arrivalUrl="https://www.minden.de/buergerservice/leistungen/NRW:entry:901/wohnsitz-anmelden/",
    sameUrl="https://www.minden.de/buergerservice/leistungen/NRW:entry:903/wohnsitz-ummelden/",
    otherUrl="https://www.minden.de/buergerservice/leistungen/NRW:entry:901/wohnsitz-anmelden/",
    leaveUrl="https://www.minden.de/buergerservice/leistungen/NRW:entry:902/wohnsitz-abmelden/",
    arrivalTitle="Wohnsitz anmelden",
    sameTitle="Wohnsitz ummelden",
    otherTitle="Wohnsitz anmelden",
    leaveTitle="Wohnsitz abmelden",
  ),
  dict(
    id="delmenhorst",
    ags="03401000",
    office="Bürgerbüro der Stadt Delmenhorst",
    arrivalUrl="https://delmenhorst.de/vv/produkte/10/wohnsitz_anmeldung_8664121.php",
    sameUrl="https://delmenhorst.de/vv/produkte/10/wohnsitz_anmeldung_8664121.php",
    otherUrl="https://delmenhorst.de/vv/produkte/10/wohnsitz_anmeldung_8664121.php",
    leaveUrl="https://www.delmenhorst.de/vv/produkte/10/144010100000057795.php",
    arrivalTitle="Wohnsitz: Anmeldung und Ummeldung",
    sameTitle="Wohnsitz: Anmeldung und Ummeldung",
    otherTitle="Wohnsitz: Anmeldung und Ummeldung",
    leaveTitle="Wohnsitz: Abmeldung des Hauptwohnsitzes",
  ),
  dict(
    id="neumuenster",
    ags="01004000",
    office="Bürgerbüro der Stadt Neumünster",
    arrivalUrl="https://www.neumuenster.de/buergerservice/dienstleistungen-a-z/detail/wohnort-anmeldung-der-alleinigen-wohnung-oder-der-hauptwohnung-282803966",
    sameUrl="https://www.neumuenster.de/buergerservice/dienstleistungen-a-z/detail/wohnort-anmeldung-der-alleinigen-wohnung-oder-der-hauptwohnung-282803966",
    otherUrl="https://www.neumuenster.de/buergerservice/dienstleistungen-a-z/detail/wohnort-anmeldung-der-alleinigen-wohnung-oder-der-hauptwohnung-282803966",
    leaveUrl="https://www.neumuenster.de/buergerservice/dienstleistungen-a-z/detail/wohnsitz-abmeldung-8966482",
    arrivalTitle="Wohnort - Anmeldung der alleinigen Wohnung oder der Hauptwohnung",
    sameTitle="Wohnort - Anmeldung der alleinigen Wohnung oder der Hauptwohnung",
    otherTitle="Wohnort - Anmeldung der alleinigen Wohnung oder der Hauptwohnung",
    leaveTitle="Wohnsitz Abmeldung",
    arrivalWithheld="Dies gilt auch für den Umzug innerhalb der Stadt. Zuständig ist das Bürgerbüro, Kuhberg 18.",
  ),
  dict(
    id="viersen",
    ags="05166032",
    office="Bürgerbüro der Stadt Viersen",
    arrivalUrl="https://www.viersen.de/serviceportal/dienstleistungen/wohnsitz-anmelden",
    sameUrl="https://www.viersen.de/serviceportal/dienstleistungen/wohnsitz-ummelden",
    otherUrl="https://www.viersen.de/serviceportal/dienstleistungen/wohnsitz-anmelden",
    leaveUrl="https://www.viersen.de/serviceportal/dienstleistungen/wohnsitz-abmelden",
    arrivalTitle="Wohnsitz anmelden",
    sameTitle="Wohnsitz ummelden",
    otherTitle="Wohnsitz anmelden",
    leaveTitle="Wohnsitz abmelden",
    arrivalRelated="VIERSEN_EWA",
    sameRelated="VIERSEN_EWA",
  ),
  dict(
    id="wilhelmshaven",
    ags="03405000",
    office="Bürgeramt der Stadt Wilhelmshaven",
    arrivalUrl="https://portal.wilhelmshaven.de/dienstleistungen/-/egov-bis-detail/dienstleistung/10742/show",
    sameUrl="https://portal.wilhelmshaven.de/dienstleistungen/-/egov-bis-detail/dienstleistung/10748/show",
    otherUrl="https://portal.wilhelmshaven.de/dienstleistungen/-/egov-bis-detail/dienstleistung/10742/show",
    leaveUrl="https://portal.wilhelmshaven.de/dienstleistungen/-/egov-bis-detail/dienstleistung/10741/show",
    arrivalTitle="Wohnsitz: Anmeldung als Hauptwohnsitz",
    sameTitle="Ummeldung (Umzug innerhalb der Stadt Wilhelmshaven)",
    otherTitle="Wohnsitz: Anmeldung als Hauptwohnsitz",
    leaveTitle="Wohnsitz – Abmeldung (auch Nebenwohnsitz)",
    arrivalWithheld="Wer eine Wohnung in Wilhelmshaven bezieht, hat sich innerhalb von zwei Wochen nach Einzug grundsätzlich persönlich im Bürgeramt anzumelden.",
  ),
  dict(
    id="dessau-rosslau",
    ags="15001000",
    office="Bürgeramt der Stadt Dessau-Roßlau",
    arrivalUrl="https://terminvereinbarung.dessau-rosslau.de/tvweb/select2&md=1&lang=de_DE",
    sameUrl="https://verwaltung.dessau-rosslau.de/stadt-buerger/buergerservice/leistungen-des-buergerametes/ummeldung-wohnsitz.html",
    otherUrl="https://terminvereinbarung.dessau-rosslau.de/tvweb/select2&md=1&lang=de_DE",
    leaveUrl="https://verwaltung.dessau-rosslau.de/stadt-buerger/buergerservice/leistungen-des-buergerametes.html",
    arrivalTitle="Onlineterminvereinbarung Bürgeramt – Anmeldung",
    sameTitle="Ummeldung Wohnsitz",
    otherTitle="Onlineterminvereinbarung Bürgeramt – Anmeldung",
    leaveTitle="Leistungen des Bürgeramtes",
    arrivalKind="appointment",
    arrivalLabel="APPOINTMENT",
    arrivalWithheld="Für die Anmeldung nach dem Zuzug ist ein Termin im Bürgeramt erforderlich. Direkte HTML-Unterseiten Anmeldung/Abmeldung lieferten 404; die Ummeldung innerhalb der Stadt hat innerhalb von 14 Tagen nach dem Umzug zu erfolgen. Kontakt: buergeramt@dessau-rosslau.de.",
  ),
  dict(
    id="lueneburg",
    ags="03355022",
    office="Einwohnermeldeamt / Bürgeramt der Hansestadt Lüneburg",
    arrivalUrl="https://service.hansestadt-lueneburg.de/buergerservice/dienstleistungen/wohnsitz-anmelden-900001060-0.html",
    sameUrl="https://service.hansestadt-lueneburg.de/buergerservice/dienstleistungen/wohnsitz-ummeldung-900000052-0.html?myMedium=1&selected_kommune=36330",
    otherUrl="https://service.hansestadt-lueneburg.de/buergerservice/dienstleistungen/wohnsitz-anmelden-900001060-0.html",
    leaveUrl="https://service.hansestadt-lueneburg.de/buergerservice/dienstleistungen/wohnsitz-abmeldung-des-hauptwohnsitzes-900000060-0.html?myMedium=1&selected_kommune=36330",
    arrivalTitle="Wohnsitz anmelden",
    sameTitle="Wohnsitz Ummeldung",
    otherTitle="Wohnsitz anmelden",
    leaveTitle="Wohnsitz Abmeldung des Hauptwohnsitzes",
    arrivalWithheld="Bei Zuzug aus dem Ausland verlangt die Leistungsbeschreibung die letzte Wohnanschrift in Deutschland (Anmeldebestätigung, Ein- und Auszugstag).",
  ),
  dict(
    id="detmold",
    ags="05766020",
    office="Bürgerberatung (4.0.10) der Stadt Detmold",
    arrivalUrl="https://serviceportal-detmold.de/detail/-/vr-bis-detail/dienstleistung/11733/show",
    sameUrl="https://serviceportal-detmold.de/detail/-/vr-bis-detail/dienstleistung/11733/show",
    otherUrl="https://serviceportal-detmold.de/detail/-/vr-bis-detail/dienstleistung/11733/show",
    leaveUrl="https://onlinedienste-owl.de/Detmold/Abmeldung-ins-Ausland/#/",
    arrivalTitle="Wohnsitz anmelden/ummelden/abmelden",
    sameTitle="Wohnsitz anmelden/ummelden/abmelden",
    otherTitle="Wohnsitz anmelden/ummelden/abmelden",
    leaveTitle="Abmeldung ins Ausland online",
    arrivalWithheld="Anmeldung aus einer anderen Stadt und Ummeldung innerhalb Detmold können über wohnsitzanmeldung.gov.de erfolgen; die erste Anmeldung nach dem Zuzug aus dem Ausland bleibt persönlich in der Bürgerberatung.",
    leaveRelated="DETMOLD_LEAVE_OFFLINE",
    leaveLabel="ONLINE_LEAVE",
    leaveKind="online",
  ),
  dict(
    id="brandenburg-havel",
    ags="12051000",
    office="BürgerServiceCenter der Stadt Brandenburg an der Havel",
    arrivalUrl="https://service.stadt-brandenburg.de/dienstleistungen/-/egov-bis-detail/dienstleistung/245231/show",
    sameUrl="https://service.stadt-brandenburg.de/dienstleistungen/-/egov-bis-detail/dienstleistung/245232/show",
    otherUrl="https://service.stadt-brandenburg.de/dienstleistungen/-/egov-bis-detail/dienstleistung/245231/show",
    leaveUrl="https://service.stadt-brandenburg.de/dienstleistungen/-/egov-bis-detail/dienstleistung/4831/show",
    arrivalTitle="Wohnsitz - Anmeldung als Hauptwohnung/ alleinige Wohnung",
    sameTitle="Wohnsitz - Ummeldung einer Hauptwohnung/alleiniger Wohnung/Nebenwohnung",
    otherTitle="Wohnsitz - Anmeldung als Hauptwohnung/ alleinige Wohnung",
    leaveTitle="Wohnsitz - Abmeldung ins Ausland",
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
  out = Path(__file__).resolve().parent.parent / "housing-district-seats-batch1.ts"
  body = HEADER + "\n".join(emit_city(c) for c in CITIES) + "\n" + FOOTER
  out.write_text(body, encoding="utf-8")
  print(f"Wrote {out} ({len(CITIES)} cities)")


if __name__ == "__main__":
  main()