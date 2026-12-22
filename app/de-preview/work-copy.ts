import type { WorkLinkKey, WorkSituation } from "./work-procedure";

export type WorkCopy = {
  title: string;
  lead: string;
  scope: string;
  chooseLegend: string;
  stepChoose: string;
  stepTask: string;
  walked: string;
  source: string;
  loginNote: string;
  situations: Record<WorkSituation, { label: string; action: string }>;
  tasks: Record<WorkSituation, { who: string; does: string; deadline: string }>;
  links: Record<WorkLinkKey, { label: string; note: string }>;
};

const de: WorkCopy = {
  title: "Mein Arbeitsverhältnis endet",
  lead: "Ein vorbereitetes Beispiel für eine erwachsene Person, die in Deutschland lebt und arbeitet.",
  scope: "Grenzüberschreitende Fälle, die Wirksamkeit einer Kündigung, das Jobcenter und Bürgergeld gehören nicht zu diesem Schritt.",
  chooseLegend: "Was trifft auf Sie zu?",
  stepChoose: "Ihre Lage",
  stepTask: "Der passende Schritt",
  walked: "Sie haben den Ablauf auf dieser Seite durchgesehen. Damit ist bei der Bundesagentur nichts eingereicht.",
  source: "Quelle: Bundesagentur für Arbeit, geprüft am 13. 12. 2026.",
  loginNote: "Die nächste Seite gehört der Bundesagentur für Arbeit. Dort ist zuerst die Anmeldung im Profil nötig.",
  situations: {
    ending: { label: "Die Arbeit dauert noch und ich kenne ihr Ende.", action: "Arbeitsuchend melden" },
    ended: { label: "Die Arbeit ist schon zu Ende und ich habe mich noch nicht arbeitslos gemeldet.", action: "Arbeitslos melden" },
    registered: { label: "Ich habe mich schon arbeitslos gemeldet und möchte die Leistung beantragen.", action: "Arbeitslosengeld beantragen" },
  },
  tasks: {
    ending: {
      who: "Für eine erwachsene Person, die das Ende der Beschäftigung kennt und noch keine anschließende Arbeit hat.",
      does: "Sie melden sich arbeitsuchend: online, telefonisch unter 0800 4 555500 oder persönlich bei der Agentur für Arbeit. Die Arbeitsuchendmeldung ersetzt die Arbeitslosmeldung nicht.",
      deadline: "Spätestens 3 Monate, bevor die Beschäftigung endet. Wenn Sie erst kurzfristig erfahren, dass Sie die Stelle voraussichtlich verlieren, innerhalb von 3 Tagen. Eine verspätete Meldung kann finanzielle Nachteile bringen. Diese Seite rechnet keinen persönlichen Stichtag aus.",
    },
    ended: {
      who: "Für eine Person, deren Beschäftigung schon geendet hat und die sich noch nicht arbeitslos gemeldet hat.",
      does: "Sie melden sich arbeitslos, online oder persönlich. Vor der Online-Meldung müssen Sie sich arbeitsuchend melden oder schon gemeldet sein. Online weisen Sie sich über die BundID aus, mit Personalausweis und freigeschalteter Online-Funktion, elektronischem Aufenthaltstitel, eID-Karte oder einem elektronischen Identitätsnachweis eines EU- oder EWR-Landes. Wenn das nicht geht, finden Sie die zuständige Agentur in der Dienststellensuche und gehen persönlich hin. Bringen Sie den Personalausweis mit aktueller Anschrift mit, oder Reisepass oder Ersatzdokument zusammen mit einer aktuellen Meldebescheinigung.",
      deadline: "Frühestens 3 Monate vor Beginn der Arbeitslosigkeit, spätestens am ersten Tag der Arbeitslosigkeit. Ist die Agentur an diesem Tag geschlossen, melden Sie sich am nächsten Öffnungstag. Die Agentur prüft, ob die Meldung rückwirkend gilt, zum Beispiel wegen eines Wochenendes oder Feiertags.",
    },
    registered: {
      who: "Für eine Person, die sich schon arbeitslos gemeldet hat und Arbeitslosengeld beantragen will.",
      does: "Sie stellen den Antrag auf Arbeitslosengeld. Über den Anspruch entscheidet die zuständige Agentur für Arbeit. Diese Seite rechnet keinen Betrag und keine Dauer aus.",
      deadline: "Den Antrag stellen Sie, nachdem Sie sich arbeitslos gemeldet haben.",
    },
  },
  links: {
    suchendPage: { label: "Wie Sie sich arbeitsuchend melden", note: "Öffnet die Informationsseite der Bundesagentur zu diesem Schritt." },
    suchendOnline: { label: "Arbeitsuchend melden", note: "Öffnet den Online-Start der Arbeitsuchendmeldung." },
    suchendPhone: { label: "0800 4 555500 anrufen", note: "Die kostenfreie Servicenummer für die telefonische Arbeitsuchendmeldung." },
    suchendAppointment: { label: "Termin online vereinbaren", note: "Öffnet die Terminvereinbarung der Agentur für Arbeit für die persönliche Meldung." },
    finder: { label: "Dienststelle finden", note: "Öffnet die Dienststellensuche. Dort suchen Sie die für Sie zuständige Agentur für Arbeit." },
    losPage: { label: "Wie Sie sich arbeitslos melden", note: "Öffnet die Informationsseite der Bundesagentur zu diesem Schritt." },
    losOnline: { label: "Arbeitslos melden", note: "Öffnet den Online-Start der Arbeitslosmeldung." },
    antragOnline: { label: "Arbeitslosengeld beantragen", note: "Öffnet den Arbeitslosengeldantrag der Bundesagentur." },
    stepsPage: { label: "Ihre Schritte, wenn Sie arbeitslos werden", note: "Öffnet den Überblick der drei Schritte bei der Bundesagentur." },
    leaflet: { label: "Merkblatt 1 – Arbeitslosigkeit", note: "Öffnet das Merkblatt 1. Es ist ein Informationsblatt, kein leeres Antragsformular." },
  },
};

const sk: WorkCopy = {
  title: "Končí mi zamestnanie",
  lead: "Pripravený príklad pre dospelú osobu, ktorá žije a pracuje v Nemecku.",
  scope: "Cezhraničné prípady, platnosť výpovede, Jobcenter a Bürgergeld do tohto kroku nepatria.",
  chooseLegend: "Čo platí pre vás?",
  stepChoose: "Vaša situácia",
  stepTask: "Zodpovedajúci úkon",
  walked: "Prešli ste postup na tejto stránke. Na Bundesagentur tým nič nie je podané.",
  source: "Zdroj: Bundesagentur für Arbeit, skontrolované 13. 12. 2026.",
  loginNote: "Ďalšia stránka patrí Bundesagentur für Arbeit. Najprv je tam potrebné prihlásenie do profilu.",
  situations: {
    ending: { label: "Práca ešte trvá a poznám jej koniec.", action: "Arbeitsuchend melden" },
    ended: { label: "Práca už skončila a zatiaľ som sa neprihlásil ako nezamestnaný.", action: "Arbeitslos melden" },
    registered: { label: "Už som sa prihlásil ako nezamestnaný a chcem požiadať o dávku.", action: "Arbeitslosengeld beantragen" },
  },
  tasks: {
    ending: {
      who: "Pre dospelú osobu, ktorá pozná koniec zamestnania a zatiaľ nemá nadväzujúcu prácu.",
      does: "Prihlásite sa ako osoba hľadajúca prácu: online, telefonicky na 0800 4 555500 alebo osobne na Agentur für Arbeit. Arbeitsuchendmeldung nenahrádza Arbeitslosmeldung.",
      deadline: "Najneskôr 3 mesiace predtým, ako zamestnanie skončí. Ak sa o pravdepodobnej strate miesta dozviete až krátko vopred, do 3 dní. Oneskorené oznámenie môže priniesť finančné nevýhody. Táto stránka nepočíta osobný posledný deň.",
    },
    ended: {
      who: "Pre osobu, ktorej zamestnanie už skončilo a ktorá sa ešte neprihlásila ako nezamestnaná.",
      does: "Prihlásite sa ako nezamestnaný, online alebo osobne. Pred online prihlásením musíte mať Arbeitsuchendmeldung, alebo ju ešte urobiť. Online sa preukážete cez BundID: Personalausweis so zapnutou online funkciou, elektronický Aufenthaltstitel, eID-Karte alebo elektronický doklad totožnosti z krajiny EÚ alebo EHP. Ak to nejde, v Dienststellensuche nájdete svoju Agentur für Arbeit a prídete osobne. Na osobné prihlásenie prineste Personalausweis s aktuálnou adresou, alebo cestovný pas či náhradný doklad spolu s aktuálnym potvrdením o pobyte (Meldebescheinigung).",
      deadline: "Najskôr 3 mesiace pred začiatkom nezamestnanosti, najneskôr v prvý deň nezamestnanosti. Ak je úrad v ten deň zatvorený, prihláste sa v najbližší otvárací deň. Úrad posúdi, či prihlásenie platí spätne, napríklad pre víkend alebo sviatok.",
    },
    registered: {
      who: "Pre osobu, ktorá sa už prihlásila ako nezamestnaná a chce požiadať o Arbeitslosengeld.",
      does: "Podáte žiadosť o Arbeitslosengeld. O nároku rozhoduje príslušná Agentur für Arbeit. Táto stránka nepočíta sumu ani dĺžku.",
      deadline: "Žiadosť podávate až po Arbeitslosmeldung.",
    },
  },
  links: {
    suchendPage: { label: "Wie Sie sich arbeitsuchend melden", note: "Otvorí informačnú stránku Bundesagentur k tomuto kroku." },
    suchendOnline: { label: "Arbeitsuchend melden", note: "Otvorí online začiatok Arbeitsuchendmeldung." },
    suchendPhone: { label: "Zavolať 0800 4 555500", note: "Bezplatné servisné číslo na telefonické Arbeitsuchendmeldung." },
    suchendAppointment: { label: "Dohodnúť termín online", note: "Otvorí dohodu termínu Agentur für Arbeit na osobné prihlásenie." },
    finder: { label: "Dienststelle finden", note: "Otvorí Dienststellensuche. Tam nájdete svoju Agentur für Arbeit." },
    losPage: { label: "Wie Sie sich arbeitslos melden", note: "Otvorí informačnú stránku Bundesagentur k tomuto kroku." },
    losOnline: { label: "Arbeitslos melden", note: "Otvorí online začiatok Arbeitslosmeldung." },
    antragOnline: { label: "Arbeitslosengeld beantragen", note: "Otvorí žiadosť o Arbeitslosengeld na Bundesagentur." },
    stepsPage: { label: "Ihre Schritte, wenn Sie arbeitslos werden", note: "Otvorí prehľad troch krokov na Bundesagentur." },
    leaflet: { label: "Merkblatt 1 – Arbeitslosigkeit", note: "Otvorí informačný leták Merkblatt 1. Nie je to prázdne tlačivo žiadosti." },
  },
};

const en: WorkCopy = {
  title: "My employment is ending",
  lead: "A prepared example for an adult who lives and works in Germany.",
  scope: "Cross-border cases, whether a dismissal is valid, the Jobcenter, and Bürgergeld are outside this step.",
  chooseLegend: "Which describes you?",
  stepChoose: "Your situation",
  stepTask: "The matching step",
  walked: "You have walked through the steps on this page. Nothing has been filed with the Bundesagentur.",
  source: "Source: Bundesagentur für Arbeit, checked on 13 December 2026.",
  loginNote: "The next page belongs to the Bundesagentur für Arbeit. You need to sign in to your profile there first.",
  situations: {
    ending: { label: "The job is still going and I know when it ends.", action: "Arbeitsuchend melden" },
    ended: { label: "The job has already ended and I have not registered as unemployed yet.", action: "Arbeitslos melden" },
    registered: { label: "I have already registered as unemployed and I want to apply for the benefit.", action: "Arbeitslosengeld beantragen" },
  },
  tasks: {
    ending: {
      who: "For an adult who knows when the employment ends and has no follow-up job.",
      does: "You register as looking for work: online, by phone on 0800 4 555500, or in person at the Agentur für Arbeit. Arbeitsuchendmeldung does not replace Arbeitslosmeldung.",
      deadline: "At the latest 3 months before the employment ends. If you only learn at short notice that you will probably lose the job, within 3 days. A late registration can bring financial disadvantages. This page does not calculate a personal last day.",
    },
    ended: {
      who: "For a person whose employment has already ended and who has not yet registered as unemployed.",
      does: "You register as unemployed, online or in person. Before the online registration you must complete Arbeitsuchendmeldung, or have done it already. Online you identify through BundID, with a Personalausweis and the online function switched on, an electronic residence title, an eID card, or an electronic identity from an EU or EEA country. If you cannot do that, use the Dienststellensuche to find your Agentur für Arbeit and go in person. For the visit, bring a Personalausweis with your current address, or a passport or substitute document together with a current registration certificate (Meldebescheinigung).",
      deadline: "At the earliest 3 months before unemployment begins, and at the latest on the first day of unemployment. If the agency is closed that day, register on the next day it is open. The agency checks whether the registration applies back to the first day, for example because of a weekend or a public holiday.",
    },
    registered: {
      who: "For a person who has already registered as unemployed and wants to apply for Arbeitslosengeld.",
      does: "You file the application for Arbeitslosengeld. The responsible Agentur für Arbeit decides the claim. This page does not calculate an amount or a duration.",
      deadline: "You file the application after Arbeitslosmeldung.",
    },
  },
  links: {
    suchendPage: { label: "Wie Sie sich arbeitsuchend melden", note: "Opens the Bundesagentur information page for this step." },
    suchendOnline: { label: "Arbeitsuchend melden", note: "Opens the online start of Arbeitsuchendmeldung." },
    suchendPhone: { label: "Call 0800 4 555500", note: "The free service number for registering as looking for work by phone." },
    suchendAppointment: { label: "Book an appointment online", note: "Opens the Agentur für Arbeit appointment booking for a visit in person." },
    finder: { label: "Dienststelle finden", note: "Opens the Dienststellensuche. There you look up the Agentur für Arbeit responsible for you." },
    losPage: { label: "Wie Sie sich arbeitslos melden", note: "Opens the Bundesagentur information page for this step." },
    losOnline: { label: "Arbeitslos melden", note: "Opens the online start of Arbeitslosmeldung." },
    antragOnline: { label: "Arbeitslosengeld beantragen", note: "Opens the Bundesagentur application for Arbeitslosengeld." },
    stepsPage: { label: "Ihre Schritte, wenn Sie arbeitslos werden", note: "Opens the Bundesagentur overview of the three steps." },
    leaflet: { label: "Merkblatt 1 – Arbeitslosigkeit", note: "Opens the information leaflet Merkblatt 1. It is not a blank application form." },
  },
};

export const WORK_COPY = { de, sk, en };
