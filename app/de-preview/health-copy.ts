import type { HealthLinkKey, HealthSituation } from "./health-procedure";

export type HealthCopy = {
  title: string;
  lead: string;
  concept: string;
  scope: string;
  chooseLegend: string;
  stepChoose: string;
  stepTask: string;
  walked: string;
  source: string;
  situations: Record<HealthSituation, { label: string; action: string }>;
  tasks: Record<HealthSituation, { advice: string; detail: string; reply: string }>;
  links: Record<HealthLinkKey, { label: string; note: string }>;
};

const de: HealthCopy = {
  title: "Ich fange eine Arbeit an: Krankenkasse",
  lead: "Ein vorbereitetes Beispiel für eine erwachsene Person, die in Deutschland wohnt und eine Beschäftigung beginnt.",
  concept: "Die Krankenkasse ist die gesetzliche Krankenversicherung. Dieser Ablauf meldet niemanden an.",
  scope: "Kinder, grenzüberschreitende Fälle und eine Entscheidung über Versicherungsschutz gehören nicht zu diesem Schritt.",
  chooseLegend: "Was trifft auf Sie zu?",
  stepChoose: "Ihre Lage",
  stepTask: "Der passende Schritt",
  walked: "Sie haben den Ablauf auf dieser Seite durchgesehen. Damit ist bei keiner Krankenkasse eine Mitgliedschaft angemeldet und kein Versicherungsschutz bestätigt.",
  source: "Quelle: SGB V §§ 175 und 198, Krankenkassenliste des GKV-Spitzenverbands, Bürgertelefon des Bundesministeriums für Gesundheit, geprüft am 13. 12. 2026.",
  situations: {
    stay: {
      label: "Ich bin schon eigenes Mitglied einer deutschen gesetzlichen Krankenkasse und möchte dort bleiben.",
      action: "Krankenkasse dem Arbeitgeber nennen",
    },
    first: {
      label: "Ich weiß, dass ich gesetzlich versichert sein werde, und wähle meine erste Krankenkasse.",
      action: "Erste Krankenkasse wählen",
    },
    unclear: {
      label: "Ich weiß nicht, ob ich bei dieser Arbeit gesetzlich versichert bin.",
      action: "Versicherungspflicht klären",
    },
  },
  tasks: {
    stay: {
      advice: "Nennen Sie dem neuen Arbeitgeber den Namen Ihrer jetzigen Krankenkasse.",
      detail: "Diese Angabe machen Sie selbst. Die Anmeldung bei der Krankenkasse macht der Arbeitgeber. Die Krankenkasse meldet ihm danach im elektronischen Meldeverfahren, ob die Mitgliedschaft besteht. Eine neue Beitrittserklärung bei derselben Krankenkasse und eine Papierbescheinigung verlangt dieser Schritt nicht.",
      reply: "Sind Sie durch die Beschäftigung versicherungspflichtig, muss die Angabe beim Arbeitgeber unverzüglich vorliegen, spätestens zwei Wochen nach Eintritt der Versicherungspflicht. Diese Seite rechnet keinen persönlichen letzten Tag aus.",
    },
    first: {
      advice: "Öffnen Sie die Krankenkassenliste und sehen Sie in der Spalte „geöffnet in“, welche Krankenkasse für Sie wählbar ist.",
      detail: "„bundesweit“ bedeutet, dass die Krankenkasse in ganz Deutschland geöffnet ist. Ein Ländername in „geöffnet in“ nennt das Gebiet der Öffnung. „betriebsbezogen (nur für Mitarbeitende wählbar)“ bedeutet, dass nur Beschäftigte dieses Betriebs sie wählen können. Beitragssätze stehen in der Datei und ändern sich; diese Seite übernimmt sie nicht.",
      reply: "Die Wahl erklären Sie gegenüber der gewählten Krankenkasse. Dem Arbeitgeber nennen Sie danach diese Krankenkasse. Sind Sie versicherungspflichtig, muss diese Angabe unverzüglich vorliegen, spätestens zwei Wochen nach Eintritt der Versicherungspflicht. Diese Seite rechnet keinen persönlichen letzten Tag aus.",
    },
    unclear: {
      advice: "Fragen Sie die Entgeltabrechnung oder die zuständige Krankenkasse: „Bin ich durch diese Beschäftigung in der gesetzlichen Krankenversicherung versicherungspflichtig, oder bleibe ich familienversichert oder privat versichert?“",
      detail: "Dieselbe Frage gilt, wenn Sie bisher familienversichert oder privat versichert waren oder einen Minijob beginnen. Der bloße Arbeitsbeginn bestätigt keine Mitgliedschaft und keinen Versicherungsschutz.",
      reply: "Das Bürgertelefon gibt allgemeine Auskunft zur Krankenversicherung. Es prüft Ihren Fall nicht. Für den Einzelfall bleibt die Krankenkasse zuständig.",
    },
  },
  links: {
    lawChoice: {
      label: "Angaben zur Krankenkasse und elektronische Rückmeldung",
      note: "Öffnet § 175 SGB V zur Angabe an den Arbeitgeber und zur elektronischen Rückmeldung der Krankenkasse.",
    },
    employerDuty: {
      label: "Meldepflicht des Arbeitgebers",
      note: "Öffnet § 198 SGB V. Der Arbeitgeber meldet versicherungspflichtig Beschäftigte an die zuständige Krankenkasse.",
    },
    list: {
      label: "Liste der gesetzlichen Krankenkassen öffnen (PDF)",
      note: "Öffnet die Krankenkassenliste des GKV-Spitzenverbands. Es ist eine PDF-Datei mit dem Datum 13. 12. 2026.",
    },
    advice: {
      label: "Bürgertelefon zur Krankenversicherung",
      note: "Öffnet das Bürgertelefon des Bundesministeriums für Gesundheit. Nummer 030 340 60 66-01, Montag bis Mittwoch 8 bis 16 Uhr, Donnerstag 8 bis 18 Uhr, Freitag 8 bis 12 Uhr.",
    },
  },
};

const sk: HealthCopy = {
  title: "Nastupujem do práce: Krankenkasse",
  lead: "Pripravený príklad pre dospelú osobu, ktorá býva v Nemecku a nastupuje do zamestnania.",
  concept: "Krankenkasse je zákonná zdravotná poisťovňa. Tento postup nikoho neprihlasuje.",
  scope: "Deti, cezhraničné prípady a rozhodnutie o poistnom krytí do tohto kroku nepatria.",
  chooseLegend: "Čo platí pre vás?",
  stepChoose: "Vaša situácia",
  stepTask: "Zodpovedajúci úkon",
  walked: "Prešli ste postup na tejto stránke. V žiadnej Krankenkasse tým nie je prihlásené členstvo a poistné krytie nie je potvrdené.",
  source: "Zdroj: SGB V §§ 175 a 198, Krankenkassenliste zväzu GKV-Spitzenverband, Bürgertelefon Spolkového ministerstva zdravotníctva, skontrolované 13. 12. 2026.",
  situations: {
    stay: {
      label: "Som už samostatným členom nemeckej zákonnej Krankenkasse a chcem v nej zostať.",
      action: "Oznámiť Krankenkasse zamestnávateľovi",
    },
    first: {
      label: "Viem, že budem v zákonnom poistení, a vyberám si svoju prvú Krankenkasse.",
      action: "Vybrať prvú Krankenkasse",
    },
    unclear: {
      label: "Neviem, či pri tejto práci patrím do zákonného poistenia.",
      action: "Overiť poistnú povinnosť",
    },
  },
  tasks: {
    stay: {
      advice: "Novému zamestnávateľovi povedzte názov svojej terajšej Krankenkasse.",
      detail: "Tento údaj dáte vy. Prihlásenie do Krankenkasse urobí zamestnávateľ. Krankenkasse mu potom v elektronickom hlásení oznámi, či členstvo existuje. Novú prihlášku do tej istej Krankenkasse ani papierové potvrdenie tento krok nevyžaduje.",
      reply: "Ak vám zo zamestnania vzniká poistná povinnosť, údaj musí mať zamestnávateľ bezodkladne, najneskôr do dvoch týždňov od vzniku poistnej povinnosti. Táto stránka nepočíta osobný posledný deň.",
    },
    first: {
      advice: "Otvorte zoznam Krankenkasse a v stĺpci „geöffnet in“ zistite, ktorá je pre vás dostupná.",
      detail: "„bundesweit“ znamená, že Krankenkasse je otvorená v celom Nemecku. Názov krajiny v „geöffnet in“ uvádza územie, kde je otvorená. „betriebsbezogen (nur für Mitarbeitende wählbar)“ znamená, že si ju môžu zvoliť len zamestnanci toho podniku. Sadzby sú v súbore a menia sa; táto stránka ich nepreberá.",
      reply: "Voľbu oznámite zvolenej Krankenkasse. Zamestnávateľovi potom poviete, ktorú ste si vybrali. Ak ste poistne povinný, údaj musí mať bezodkladne, najneskôr do dvoch týždňov od vzniku poistnej povinnosti. Táto stránka nepočíta osobný posledný deň.",
    },
    unclear: {
      advice: "Opýtajte sa mzdového oddelenia alebo príslušnej Krankenkasse: „Bin ich durch diese Beschäftigung in der gesetzlichen Krankenversicherung versicherungspflichtig, oder bleibe ich familienversichert oder privat versichert?“",
      detail: "Tá istá otázka platí, ak ste doteraz boli poistení v rodine alebo súkromne, alebo nastupujete na Minijob. Samotný nástup do práce nepotvrdzuje členstvo ani poistné krytie.",
      reply: "Bürgertelefon dáva všeobecnú informáciu o zdravotnom poistení. Váš prípad neposudzuje. O konkrétnom prípade rozhoduje Krankenkasse.",
    },
  },
  links: {
    lawChoice: {
      label: "Údaje o Krankenkasse a elektronické potvrdenie",
      note: "Otvorí § 175 SGB V o údaji pre zamestnávateľa a o elektronickom potvrdení Krankenkasse.",
    },
    employerDuty: {
      label: "Oznamovacia povinnosť zamestnávateľa",
      note: "Otvorí § 198 SGB V. Zamestnávateľ prihlasuje poistne povinných zamestnancov do príslušnej Krankenkasse.",
    },
    list: {
      label: "Otvoriť zoznam zákonných poisťovní (PDF)",
      note: "Otvorí Krankenkassenliste zväzu GKV-Spitzenverband. Je to súbor PDF s dátumom 13. 12. 2026.",
    },
    advice: {
      label: "Bürgertelefon zur Krankenversicherung",
      note: "Otvorí občiansku linku Spolkového ministerstva zdravotníctva. Číslo 030 340 60 66-01, pondelok až streda 8 až 16 h, štvrtok 8 až 18 h, piatok 8 až 12 h.",
    },
  },
};

const en: HealthCopy = {
  title: "I am starting a job: Krankenkasse",
  lead: "A prepared example for an adult who lives in Germany and is starting a job.",
  concept: "The Krankenkasse is the statutory health insurer. This guide does not enrol anyone.",
  scope: "Children, cross-border cases, and a decision about insurance cover are not part of this step.",
  chooseLegend: "Which applies to you?",
  stepChoose: "Your situation",
  stepTask: "The matching step",
  walked: "You have walked through this page. No membership has been registered with a Krankenkasse, and no insurance cover has been confirmed.",
  source: "Source: SGB V sections 175 and 198, the GKV-Spitzenverband Krankenkassenliste, and the Federal Ministry of Health citizen line, checked on 13 December 2026.",
  situations: {
    stay: {
      label: "I am already an independent member of a German statutory Krankenkasse and I want to stay there.",
      action: "Tell the employer your Krankenkasse",
    },
    first: {
      label: "I know I will have statutory insurance, and I am choosing my first Krankenkasse.",
      action: "Choose a first Krankenkasse",
    },
    unclear: {
      label: "I do not know whether this job puts me in statutory insurance.",
      action: "Clarify the insurance duty",
    },
  },
  tasks: {
    stay: {
      advice: "Tell your new employer the name of your current Krankenkasse.",
      detail: "You provide that information yourself. The employer registers you with the Krankenkasse. The Krankenkasse then reports back electronically whether the membership exists. This step does not require a new application to the same Krankenkasse or a paper certificate.",
      reply: "If the job makes you subject to statutory insurance, the employer must have this information immediately, at the latest two weeks after the insurance obligation begins. This page does not calculate a personal last day.",
    },
    first: {
      advice: "Open the Krankenkassenliste and use the column “geöffnet in” to see which Krankenkasse is open to you.",
      detail: "“bundesweit” means the Krankenkasse is open throughout Germany. A state name in “geöffnet in” names the area where it is open. “betriebsbezogen (nur für Mitarbeitende wählbar)” means only employees of that company can choose it. Contribution rates are in the file and change; this page does not copy them.",
      reply: "You declare the choice to the Krankenkasse you select. You then tell the employer which Krankenkasse you chose. If you are subject to statutory insurance, the employer must have this information immediately, at the latest two weeks after the insurance obligation begins. This page does not calculate a personal last day.",
    },
    unclear: {
      advice: "Ask payroll or the relevant Krankenkasse: „Bin ich durch diese Beschäftigung in der gesetzlichen Krankenversicherung versicherungspflichtig, oder bleibe ich familienversichert oder privat versichert?“",
      detail: "The question asks whether this job makes you subject to statutory health insurance, or whether you remain insured through your family or privately. It also fits a Minijob. Starting the job alone does not confirm membership or insurance cover.",
      reply: "The citizen line gives general information about health insurance. It does not examine your case. The Krankenkasse remains responsible for the individual case.",
    },
  },
  links: {
    lawChoice: {
      label: "Information for the employer and the electronic confirmation",
      note: "Opens SGB V section 175 on telling the employer and on the Krankenkasse’s electronic confirmation.",
    },
    employerDuty: {
      label: "The employer’s reporting duty",
      note: "Opens SGB V section 198. The employer reports employees who are subject to statutory insurance to the competent Krankenkasse.",
    },
    list: {
      label: "Open the list of statutory insurers (PDF)",
      note: "Opens the GKV-Spitzenverband Krankenkassenliste. It is a PDF file dated 13 December 2026.",
    },
    advice: {
      label: "Bürgertelefon zur Krankenversicherung",
      note: "Opens the Federal Ministry of Health citizen line. Number 030 340 60 66-01, Monday to Wednesday 8 am to 4 pm, Thursday 8 am to 6 pm, Friday 8 am to 12 noon.",
    },
  },
};

export const HEALTH_COPY: Record<"de" | "sk" | "en", HealthCopy> = { de, sk, en };
