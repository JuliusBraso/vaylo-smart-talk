import type { PensionLinkKey, PensionSituation } from "./pension-procedure";

export type PensionCopy = {
  title: string;
  lead: string;
  concept: string;
  scope: string;
  chooseLegend: string;
  stepChoose: string;
  stepTask: string;
  walked: string;
  source: string;
  situations: Record<PensionSituation, { label: string; action: string }>;
  tasks: Record<PensionSituation, { advice: string; detail: string; reply: string }>;
  links: Record<PensionLinkKey, { label: string; note: string }>;
};

const de: PensionCopy = {
  title: "Ich möchte eine Altersrente in Deutschland beantragen",
  lead: "Ein vorbereitetes Beispiel für die eigene Altersrente einer erwachsenen versicherten Person.",
  concept: "Die Altersrente beantragen Sie bei der Deutschen Rentenversicherung. Dieser Ablauf reicht keinen Antrag ein.",
  scope: "Dieser Schritt gilt für die eigene Altersrente in einem gewöhnlichen Fall in Deutschland. Versicherungszeiten in mehreren Staaten stehen auf der Seite „Arbeit und Rente im Ausland“. Pflegeleistungen sind ein eigener Schritt.",
  chooseLegend: "Was müssen Sie tun?",
  stepChoose: "Ihre Aufgabe",
  stepTask: "Der passende Schritt",
  walked: "Sie haben den Ablauf auf dieser Seite durchgesehen. Damit ist bei der Deutschen Rentenversicherung nichts angefordert und kein Anspruch festgestellt.",
  source: "Quelle: Deutsche Rentenversicherung, geprüft am 13. 12. 2026. R0100 Version 35, Stand 01.07.2026. V0100 Version 21, Stand 02.03.2026.",
  situations: {
    record: { label: "Ich möchte sehen, welche Versicherungszeiten gespeichert sind.", action: "Versicherungsverlauf ansehen" },
    clarify: { label: "Ich habe den Verlauf schon und es fehlt eine Zeit oder etwas stimmt nicht.", action: "Kontenklärung stellen" },
    apply: { label: "Ich möchte meine eigene Altersrente beantragen.", action: "Altersrente beantragen" },
  },
  tasks: {
    record: {
      advice: "Fordern Sie Ihren eigenen Versicherungsverlauf an und wählen Sie dort das Dokument „Versicherungsverlauf“.",
      detail: "Der Versicherungsverlauf enthält die Daten, die in Ihrem Versicherungskonto gespeichert sind. Dieselbe Seite bietet auch andere Dokumente an. Die Deutsche Rentenversicherung schickt das gewählte Dokument gedruckt per Post.",
      reply: "Diese Seite fordert das Dokument nicht an und fragt die Versicherungsnummer nicht ab. Die erste Bildschirmseite ist noch keine Bestätigung des Versands.",
    },
    clarify: {
      advice: "Schauen Sie in Ihrem Versicherungsverlauf nach dem konkreten Zeitraum, der fehlt oder nicht stimmt.",
      detail: "Mit der Kontenklärung bitten Sie die Deutsche Rentenversicherung, das Versicherungskonto zu prüfen oder zu ergänzen. Der Vordruck heißt Antrag auf Kontenklärung und ist kein Rentenantrag. Die Nachweise richten sich nach der Art der Zeit, zum Beispiel Ausbildung, Arbeitslosigkeit oder Krankheit.",
      reply: "Die Altersrente beantragen Sie getrennt mit dem Antrag auf Versichertenrente (R0100). Die Kontenklärung ist nicht für jede Rentenantragstellung vorgeschrieben.",
    },
    apply: {
      advice: "Öffnen Sie den Antrag auf Versichertenrente (R0100) und wählen Sie dort eine Altersrente.",
      detail: "Zum Start des Online-Formulars wird nur die Rentenversicherungsnummer benötigt. Weitere Angaben und Nachweise hängen von Ihrer Lage ab, zum Beispiel die Kontoverbindung, die Krankenversicherung oder Nachweise für fehlende Zeiten. Birello fragt diese Angaben nicht ab. Die erste Seite ist die Checkliste und noch keine Bestätigung, dass der Antrag eingegangen ist.",
      reply: "Die Deutsche Rentenversicherung empfiehlt, den Antrag etwa drei Monate vor dem beabsichtigten Rentenbeginn zu stellen. Diese Seite berechnet keinen persönlichen Termin, kein Rentenalter und keine Höhe. Bei der Wahl der Altersrente hilft die Beratung der Deutschen Rentenversicherung.",
    },
  },
  links: {
    verlauf: {
      label: "Versicherungsverlauf anfordern",
      note: "Öffnet den Online-Service „Versicherungs- und Rentenunterlagen anfordern“. Wählen Sie das Dokument „Versicherungsverlauf“.",
    },
    konten: {
      label: "Antrag auf Kontenklärung öffnen (V0100)",
      note: "Öffnet den Online-Start des Antrags auf Kontenklärung. Damit wird das Konto geprüft, nicht die Altersrente beantragt.",
    },
    online: {
      label: "Online-Antrag auf Altersrente öffnen (R0100)",
      note: "Öffnet den Online-Start des Antrags auf Versichertenrente. Auf der ersten Seite steht die Checkliste.",
    },
    pdf: {
      label: "Antrag R0100 öffnen (PDF)",
      note: "Öffnet den leeren Antrag auf Versichertenrente. Die Datei ist ein PDF auf Deutsch und trägt die Bezeichnung R0100.",
    },
    advice: {
      label: "Beratung zur Wahl der Altersrente",
      note: "Öffnet „Beratung & Kontakt“ der Deutschen Rentenversicherung.",
    },
    abroad: {
      label: "Arbeit und Rente im Ausland",
      note: "Öffnet die Hinweise der Deutschen Rentenversicherung zu Versicherungszeiten in mehreren Staaten.",
    },
  },
};

const sk: PensionCopy = {
  title: "Chcem požiadať o starobný dôchodok v Nemecku",
  lead: "Pripravený príklad vlastného starobného dôchodku dospelého poistenca.",
  concept: "O Altersrente sa žiada na Deutsche Rentenversicherung. Tento postup žiadosť nepodáva.",
  scope: "Tento krok platí pre vlastnú Altersrente v bežnom prípade v Nemecku. Obdobia poistenia vo viacerých štátoch sú na stránke „Arbeit und Rente im Ausland“. Opatrovateľské dávky sú samostatný postup.",
  chooseLegend: "Čo potrebujete urobiť?",
  stepChoose: "Vaša úloha",
  stepTask: "Zodpovedajúci úkon",
  walked: "Prešli ste postup na tejto stránke. Na Deutsche Rentenversicherung tým nič nie je vyžiadané a nárok nie je určený.",
  source: "Zdroj: Deutsche Rentenversicherung, skontrolované 13. 12. 2026. R0100 verzia 35, stav 01.07.2026. V0100 verzia 21, stav 02.03.2026.",
  situations: {
    record: { label: "Chcem vidieť, ktoré obdobia poistenia mám evidované.", action: "Pozrieť Versicherungsverlauf" },
    clarify: { label: "Prehľad už mám a chýba v ňom obdobie alebo je v ňom chyba.", action: "Požiadať o Kontenklärung" },
    apply: { label: "Chcem podať žiadosť o vlastný starobný dôchodok.", action: "Požiadať o Altersrente" },
  },
  tasks: {
    record: {
      advice: "Vyžiadajte si vlastný Versicherungsverlauf a na stránke vyberte dokument „Versicherungsverlauf“.",
      detail: "Versicherungsverlauf obsahuje údaje uložené na vašom poistnom účte. Tá istá stránka ponúka aj iné dokumenty. Deutsche Rentenversicherung pošle vybraný dokument vytlačený poštou.",
      reply: "Táto stránka dokument nežiada a číslo dôchodkového poistenia nepýta. Prvá obrazovka ešte nepotvrdzuje odoslanie.",
    },
    clarify: {
      advice: "Vo svojom Versicherungsverlauf si nájdite konkrétne obdobie, ktoré chýba alebo nesedí.",
      detail: "Kontenklärung znamená, že Deutsche Rentenversicherung žiadate o preverenie alebo doplnenie poistného účtu. Tlačivo sa volá Antrag auf Kontenklärung a nie je to žiadosť o dôchodok. Doklady závisia od druhu obdobia, napríklad od vzdelávania, nezamestnanosti alebo choroby.",
      reply: "Samotnú Altersrente podávate osobitne tlačivom Antrag auf Versichertenrente (R0100). Kontenklärung nie je povinný predpoklad každého podania.",
    },
    apply: {
      advice: "Otvorte Antrag auf Versichertenrente (R0100) a zvoľte v ňom Altersrente.",
      detail: "Na začatie online formulára stačí číslo dôchodkového poistenia. Ďalšie údaje a prílohy závisia od situácie, napríklad účet, zdravotné poistenie alebo doklady k chýbajúcim obdobiam. Birello tieto údaje nepýta. Prvá stránka je zoznam a ešte nepotvrdzuje, že žiadosť dorazila.",
      reply: "Deutsche Rentenversicherung odporúča podať žiadosť asi tri mesiace pred zamýšľaným začiatkom dôchodku. Táto stránka nepočíta osobný termín, dôchodkový vek ani výšku. Pri voľbe druhu Altersrente pomôže poradenstvo Deutsche Rentenversicherung.",
    },
  },
  links: {
    verlauf: {
      label: "Vyžiadať Versicherungsverlauf",
      note: "Otvorí službu „Versicherungs- und Rentenunterlagen anfordern“. Vyberte dokument „Versicherungsverlauf“.",
    },
    konten: {
      label: "Otvoriť Antrag auf Kontenklärung (V0100)",
      note: "Otvorí online začiatok Kontenklärung. Týmto sa preveruje účet, nie podáva Altersrente.",
    },
    online: {
      label: "Otvoriť online žiadosť o dôchodok (R0100)",
      note: "Otvorí online začiatok Antrag auf Versichertenrente. Na prvej stránke je zoznam prípravy.",
    },
    pdf: {
      label: "Otvoriť žiadosť R0100 (PDF)",
      note: "Otvorí prázdny Antrag auf Versichertenrente. Súbor je PDF po nemecky a má označenie R0100.",
    },
    advice: {
      label: "Poradenstvo DRV k voľbe Altersrente",
      note: "Otvorí „Beratung & Kontakt“ Deutsche Rentenversicherung.",
    },
    abroad: {
      label: "Arbeit und Rente im Ausland",
      note: "Otvorí pokyny Deutsche Rentenversicherung k obdobiam poistenia vo viacerých štátoch.",
    },
  },
};

const en: PensionCopy = {
  title: "I want to apply for an old-age pension in Germany",
  lead: "A prepared example of an adult insured person’s own old-age pension.",
  concept: "You apply for an Altersrente at the Deutsche Rentenversicherung. This guide does not submit an application.",
  scope: "This step is for your own Altersrente in an ordinary case in Germany. Insurance periods in more than one country are on the page “Arbeit und Rente im Ausland”. Care benefits are a separate step.",
  chooseLegend: "What do you need to do?",
  stepChoose: "Your task",
  stepTask: "The matching step",
  walked: "You have walked through this page. Nothing has been requested from the Deutsche Rentenversicherung, and no entitlement has been decided.",
  source: "Source: Deutsche Rentenversicherung, checked on 13 December 2026. R0100 version 35, as of 1 July 2026. V0100 version 21, as of 2 March 2026.",
  situations: {
    record: { label: "I want to see which insurance periods are on my record.", action: "See the Versicherungsverlauf" },
    clarify: { label: "I already have the record and a period is missing or wrong.", action: "Request a Kontenklärung" },
    apply: { label: "I want to apply for my own old-age pension.", action: "Apply for an Altersrente" },
  },
  tasks: {
    record: {
      advice: "Request your own Versicherungsverlauf and choose the document “Versicherungsverlauf” on that page.",
      detail: "The Versicherungsverlauf contains the data stored in your insurance account. The same page also offers other documents. The Deutsche Rentenversicherung posts the chosen document in printed form.",
      reply: "This page does not request the document and does not ask for the pension insurance number. The first screen does not confirm that anything was sent.",
    },
    clarify: {
      advice: "Look in your Versicherungsverlauf for the particular period that is missing or wrong.",
      detail: "A Kontenklärung asks the Deutsche Rentenversicherung to check or complete the insurance account. The form is called Antrag auf Kontenklärung and it is not a pension application. The evidence depends on the kind of period, for example training, unemployment, or illness.",
      reply: "You apply for the Altersrente separately with the Antrag auf Versichertenrente (R0100). A Kontenklärung is not required before every pension application.",
    },
    apply: {
      advice: "Open the Antrag auf Versichertenrente (R0100) and choose an Altersrente on it.",
      detail: "Starting the online form needs only the pension insurance number. Further details and attachments depend on your situation, for example the bank account, health insurance, or proof of missing periods. Birello does not ask for these details. The first page is the checklist and does not confirm that the application has arrived.",
      reply: "The Deutsche Rentenversicherung recommends filing about three months before the pension start you intend. This page does not calculate a personal date, a pension age, or an amount. The Deutsche Rentenversicherung advice service helps with the choice of Altersrente.",
    },
  },
  links: {
    verlauf: {
      label: "Request the Versicherungsverlauf",
      note: "Opens the service “Versicherungs- und Rentenunterlagen anfordern”. Choose the document “Versicherungsverlauf”.",
    },
    konten: {
      label: "Open the Antrag auf Kontenklärung (V0100)",
      note: "Opens the online start of the Kontenklärung. This checks the account and does not apply for an Altersrente.",
    },
    online: {
      label: "Open the online pension application (R0100)",
      note: "Opens the online start of the Antrag auf Versichertenrente. The first page is the checklist.",
    },
    pdf: {
      label: "Open the R0100 application (PDF)",
      note: "Opens the blank Antrag auf Versichertenrente. The file is a PDF in German and is marked R0100.",
    },
    advice: {
      label: "DRV advice on choosing an Altersrente",
      note: "Opens “Beratung & Kontakt” of the Deutsche Rentenversicherung.",
    },
    abroad: {
      label: "Arbeit und Rente im Ausland",
      note: "Opens the Deutsche Rentenversicherung guidance for insurance periods in more than one country.",
    },
  },
};

export const PENSION_COPY: Record<"de" | "sk" | "en", PensionCopy> = { de, sk, en };
