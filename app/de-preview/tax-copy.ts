import type { TaxLinkKey, TaxSituation } from "./tax-procedure";

export type TaxCopy = {
  title: string;
  lead: string;
  concept: string;
  distinction: string;
  scope: string;
  chooseLegend: string;
  stepChoose: string;
  stepTask: string;
  walked: string;
  source: string;
  situations: Record<TaxSituation, { label: string; action: string }>;
  tasks: Record<TaxSituation, { advice: string; detail: string; reply: string }>;
  links: Record<TaxLinkKey, { label: string; note: string }>;
};

const de: TaxCopy = {
  title: "Ich brauche meine Steuer-ID",
  lead: "Ein vorbereitetes Beispiel für eine erwachsene Person in Deutschland.",
  concept: "Die Steuerliche Identifikationsnummer (IdNr.) ist die persönliche Steuer-ID für das Besteuerungsverfahren.",
  distinction: "Sie ist nicht die Steuernummer. Die Steuernummer ist eine andere Nummer des Finanzamts.",
  scope: "Dieser Schritt gilt für die erwachsene Person selbst. Kinder, Vertreter, unternehmerische Steuernummern und grenzüberschreitende Fälle gehören nicht dazu.",
  chooseLegend: "Was trifft auf Sie zu?",
  stepChoose: "Ihre Lage",
  stepTask: "Der passende Schritt",
  walked: "Sie haben den Ablauf auf dieser Seite durchgesehen. Damit ist beim Bundeszentralamt für Steuern nichts angefordert.",
  source: "Quelle: Bundeszentralamt für Steuern, geprüft am 13. 12. 2026.",
  situations: {
    recent: {
      label: "Nach der ersten Anmeldung warte ich auf den Brief. Drei Monate sind noch nicht vorbei.",
      action: "Auf das Schreiben warten",
    },
    overdue: {
      label: "Nach der ersten Anmeldung warte ich auf den Brief. Drei Monate sind vorbei und der Brief fehlt.",
      action: "Erneute Mitteilung der steuerlichen Identifikationsnummer",
    },
    lost: {
      label: "Ich habe die Nummer schon bekommen, finde sie aber nicht.",
      action: "Erneute Mitteilung der steuerlichen Identifikationsnummer",
    },
  },
  tasks: {
    recent: {
      advice: "Bei der ersten Anmeldung in Deutschland wird die Steuerliche Identifikationsnummer (IdNr.) automatisch zugeteilt.",
      detail: "Drei Monate sind keine zugesicherte Zustellzeit. Solange diese Zeit nach der ersten Anmeldung noch nicht vorbei ist, öffnet dieser Schritt kein Formular.",
      reply: "Das Schreiben kommt vom Bundeszentralamt für Steuern.",
    },
    overdue: {
      advice: "Wenn innerhalb von 3 Monaten nach der ersten Anmeldung noch kein Schreiben mit der Steuerlichen Identifikationsnummer (IdNr.) gekommen ist, fordern Sie die Nummer über das Eingabeformular des Bundeszentralamts für Steuern an.",
      detail: "Drei Monate sind keine zugesicherte Zustellzeit. Sie sind die Bedingung, ab der das Bundeszentralamt für Steuern das Formular für diesen Fall nennt.",
      reply: "Das Bundeszentralamt für Steuern teilt die Nummer auf Anfrage erneut mit. Eine Mitteilung per E-Mail oder Telefon ist nicht möglich. Der Klick öffnet nur das Formular.",
    },
    lost: {
      advice: "Schauen Sie zuerst auf die Lohnsteuerbescheinigung und den Einkommensteuerbescheid.",
      detail: "Die Lohnsteuerbescheinigung ist die Bescheinigung des Arbeitgebers über den Lohnsteuerabzug. Der Einkommensteuerbescheid ist der Steuerbescheid über die Einkommensteuer.",
      reply: "Wenn die Nummer dort nicht steht, bitten Sie um die erneute Mitteilung Ihrer bereits zugeteilten Steuerlichen Identifikationsnummer (IdNr.). Dabei entsteht keine neue Nummer. Eine Mitteilung per E-Mail oder Telefon ist nicht möglich.",
    },
  },
  links: {
    service: {
      label: "Wie der Dienst funktioniert",
      note: "Öffnet die Leistungsbeschreibung „Steueridentifikationsnummer erhalten“ des Bundeszentralamts für Steuern.",
    },
    form: {
      label: "Amtliches Formular öffnen",
      note: "Öffnet das Formular „Erneute Mitteilung der steuerlichen Identifikationsnummer (IdNr.)“. Birello trägt nichts ein.",
    },
  },
};

const sk: TaxCopy = {
  title: "Potrebujem svoju Steuer-ID",
  lead: "Pripravený príklad pre dospelú osobu v Nemecku.",
  concept: "Steuerliche Identifikationsnummer (IdNr.) je osobná Steuer-ID pre daňové konanie.",
  distinction: "Nie je to Steuernummer. Steuernummer je iné číslo finančného úradu.",
  scope: "Tento krok platí pre dospelú osobu samu. Deti, zástupcovia, podnikateľské daňové čísla a cezhraničné prípady sem nepatria.",
  chooseLegend: "Čo platí pre vás?",
  stepChoose: "Vaša situácia",
  stepTask: "Zodpovedajúci úkon",
  walked: "Prešli ste postup na tejto stránke. Na Bundeszentralamt für Steuern tým nič nie je vyžiadané.",
  source: "Zdroj: Bundeszentralamt für Steuern, skontrolované 13. 12. 2026.",
  situations: {
    recent: {
      label: "Po prvom prihlásení pobytu čakám na list. Tri mesiace ešte neuplynuli.",
      action: "Počkať na list",
    },
    overdue: {
      label: "Po prvom prihlásení pobytu čakám na list. Tri mesiace už uplynuli a list stále neprišiel.",
      action: "Erneute Mitteilung der steuerlichen Identifikationsnummer",
    },
    lost: {
      label: "Číslo som už dostal, ale neviem ho nájsť.",
      action: "Erneute Mitteilung der steuerlichen Identifikationsnummer",
    },
  },
  tasks: {
    recent: {
      advice: "Pri prvom prihlásení pobytu v Nemecku sa Steuerliche Identifikationsnummer (IdNr.) prideľuje automaticky.",
      detail: "Tri mesiace nie sú zaručená lehota doručenia. Kým tento čas od prvého prihlásenia neuplynie, tento krok formulár neotvára.",
      reply: "List posiela Bundeszentralamt für Steuern.",
    },
    overdue: {
      advice: "Ak do 3 mesiacov od prvého prihlásenia neprišiel list so Steuerliche Identifikationsnummer (IdNr.), číslo si vyžiadate cez formulár Bundeszentralamt für Steuern.",
      detail: "Tri mesiace nie sú zaručená lehota doručenia. Sú podmienka, od ktorej úrad pre tento prípad uvádza formulár.",
      reply: "Bundeszentralamt für Steuern číslo na požiadanie oznámi znova. Oznámenie e-mailom alebo telefónom nie je možné. Kliknutie iba otvorí formulár.",
    },
    lost: {
      advice: "Najprv sa pozrite na Lohnsteuerbescheinigung a Einkommensteuerbescheid.",
      detail: "Lohnsteuerbescheinigung je potvrdenie zamestnávateľa o zrazení dane zo mzdy. Einkommensteuerbescheid je rozhodnutie o dani z príjmov.",
      reply: "Ak číslo na dokladoch nie je, požiadajte o opätovné oznámenie svojej už pridelenej Steuerliche Identifikationsnummer (IdNr.). Nové číslo tým nevzniká. Oznámenie e-mailom alebo telefónom nie je možné.",
    },
  },
  links: {
    service: {
      label: "Ako služba funguje",
      note: "Otvorí opis služby „Steueridentifikationsnummer erhalten“ úradu Bundeszentralamt für Steuern.",
    },
    form: {
      label: "Otvoriť úradný formulár",
      note: "Otvorí formulár „Erneute Mitteilung der steuerlichen Identifikationsnummer (IdNr.)“. Birello nič nevypĺňa.",
    },
  },
};

const en: TaxCopy = {
  title: "I need my Steuer-ID",
  lead: "A prepared example for an adult in Germany.",
  concept: "The Steuerliche Identifikationsnummer (IdNr.) is the personal tax ID for the tax procedure.",
  distinction: "It is not the Steuernummer. The Steuernummer is a different number from the tax office.",
  scope: "This step is for the adult themselves. Children, representatives, business tax numbers, and cross-border cases are not part of it.",
  chooseLegend: "Which applies to you?",
  stepChoose: "Your situation",
  stepTask: "The matching step",
  walked: "You have walked through this page. Nothing has been requested from the Bundeszentralamt für Steuern.",
  source: "Source: Bundeszentralamt für Steuern, checked on 13 December 2026.",
  situations: {
    recent: {
      label: "After my first residence registration I am waiting for the letter. Three months have not yet passed.",
      action: "Wait for the letter",
    },
    overdue: {
      label: "After my first residence registration I am waiting for the letter. Three months have passed and the letter is still missing.",
      action: "Erneute Mitteilung der steuerlichen Identifikationsnummer",
    },
    lost: {
      label: "I already received the number, but I cannot find it.",
      action: "Erneute Mitteilung der steuerlichen Identifikationsnummer",
    },
  },
  tasks: {
    recent: {
      advice: "At the first residence registration in Germany, the Steuerliche Identifikationsnummer (IdNr.) is assigned automatically.",
      detail: "Three months are not a guaranteed delivery time. Until that time after the first registration has passed, this step does not open a form.",
      reply: "The letter comes from the Bundeszentralamt für Steuern.",
    },
    overdue: {
      advice: "If no letter with the Steuerliche Identifikationsnummer (IdNr.) has arrived within 3 months of the first registration, request the number through the Bundeszentralamt für Steuern input form.",
      detail: "Three months are not a guaranteed delivery time. They are the condition from which the authority names the form for this case.",
      reply: "The Bundeszentralamt für Steuern can notify the number again on request. Notification by email or telephone is not possible. The click only opens the form.",
    },
    lost: {
      advice: "Look first at the Lohnsteuerbescheinigung and the Einkommensteuerbescheid.",
      detail: "The Lohnsteuerbescheinigung is the employer's certificate of wage-tax deduction. The Einkommensteuerbescheid is the assessment notice for income tax.",
      reply: "If the number is not on those documents, ask for a renewed notification of the Steuerliche Identifikationsnummer (IdNr.) already assigned to you. This does not create a new number. Notification by email or telephone is not possible.",
    },
  },
  links: {
    service: {
      label: "How the service works",
      note: "Opens the Bundeszentralamt für Steuern service description “Steueridentifikationsnummer erhalten”.",
    },
    form: {
      label: "Open the official form",
      note: "Opens the form “Erneute Mitteilung der steuerlichen Identifikationsnummer (IdNr.)”. Birello does not fill it in.",
    },
  },
};

export const TAX_COPY: Record<"de" | "sk" | "en", TaxCopy> = { de, sk, en };
