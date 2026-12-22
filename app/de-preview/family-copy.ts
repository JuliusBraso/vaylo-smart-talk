import type { FamilyLinkKey, FamilySituation } from "./family-procedure";

export type FamilyCopy = {
  title: string;
  lead: string;
  concept: string;
  scope: string;
  chooseLegend: string;
  stepChoose: string;
  stepTask: string;
  walked: string;
  source: string;
  situations: Record<FamilySituation, { label: string; action: string }>;
  tasks: Record<FamilySituation, { advice: string; detail: string; reply: string }>;
  links: Record<FamilyLinkKey, { label: string; note: string }>;
};

const de: FamilyCopy = {
  title: "Mir ist ein Kind geboren: Kindergeld",
  lead: "Ein vorbereitetes Beispiel für die erste Kindergeld-Antragstellung eines Elternteils für ein neugeborenes Kind.",
  concept: "Kindergeld beantragen Sie bei der Familienkasse. Dieser Ablauf reicht den Antrag nicht ein.",
  scope: "Dieser Schritt gilt für ein neugeborenes Kind in einer gewöhnlichen Situation in Deutschland. Für ein volljähriges Kind, eine grenzüberschreitende Situation, Kinderzuschlag oder Elterngeld gelten andere Hinweise.",
  chooseLegend: "Was trifft auf Sie zu?",
  stepChoose: "Ihre Lage",
  stepTask: "Der passende Schritt",
  walked: "Sie haben den Ablauf auf dieser Seite durchgesehen. Damit ist bei der Familienkasse nichts eingereicht und kein Anspruch festgestellt.",
  source: "Quelle: Familienkasse der Bundesagentur für Arbeit, geprüft am 13. 12. 2026.",
  situations: {
    online: { label: "Ich möchte online beantragen.", action: "Kindergeld online beantragen" },
    paper: { label: "Ich möchte den Antrag auf Papier.", action: "Papierantrag verwenden" },
    followup: { label: "Ich habe schon beantragt und die Familienkasse verlangt einen Nachweis.", action: "Nachweis nachreichen" },
  },
  tasks: {
    online: {
      advice: "Öffnen Sie den Kindergeld-Antrag ab Geburt. Die erste Seite bestätigt noch nicht, dass der Antrag bei der Familienkasse eingegangen ist.",
      detail: "Nach der Geburt kommt zuerst die Steuer-Identifikationsnummer des Kindes, danach ein Begrüßungsschreiben der Familienkasse mit einem Zugangscode. Die Familienkasse empfiehlt, dieses Schreiben abzuwarten. Mit Zugangscode halten Sie das Schreiben bereit. Ohne Zugangscode halten Sie Ihre Steuer-ID, die des Kindes und Ihre Bankverbindung bereit. Birello fragt diese Angaben nicht ab.",
      reply: "Mit einer elektronischen Identifizierung über die BundID schicken Sie den Antrag ohne Ausdruck und ohne handschriftliche Unterschrift online ab. Ohne diese Identifizierung füllen Sie ihn online aus. Danach muss er ausgedruckt, unterschrieben und per Post an die Familienkasse gesendet werden.",
    },
    paper: {
      advice: "Für den Papierweg brauchen Sie den Antrag auf Kindergeld (KG 1) und für dieses Kind eine Anlage Kind.",
      detail: "Der Antrag auf Kindergeld (KG 1) ist der Hauptantrag. Die Anlage Kind ist die Ergänzung für jedes Kind, für das Kindergeld beantragt wird. Beide Dateien sind auf Deutsch.",
      reply: "Die unterschriebenen Unterlagen schicken Sie per Post an die zuständige Familienkasse. Eine einzige Anschrift für ganz Deutschland steht hier nicht. Die Stelle suchen Sie in der Dienststellensuche.",
    },
    followup: {
      advice: "Sehen Sie in der Aufforderung der Familienkasse nach, welchen Nachweis sie verlangt.",
      detail: "Diesen Nachweis geben Sie direkt bei der Familienkasse ab. Birello nimmt keine Datei und kein Foto an. Eine neue erste Antragstellung ist hier nicht der Schritt.",
      reply: "Die Familienkasse entscheidet über den Nachweis. Diese Seite stellt keinen Betrag und keinen Auszahlungstag fest.",
    },
  },
  links: {
    online: {
      label: "Online-Antrag auf Kindergeld öffnen",
      note: "Öffnet den Einstieg „Kindergeld-Antrag ab Geburt“ der Familienkasse.",
    },
    kg1: {
      label: "Antrag auf Kindergeld öffnen (KG 1, PDF)",
      note: "Öffnet den Hauptantrag. Die Datei ist ein PDF auf Deutsch und trägt die Bezeichnung KG 1.",
    },
    anlage: {
      label: "Anlage Kind öffnen (Anlage Kind, PDF)",
      note: "Öffnet die Ergänzung für das Kind. Die Datei ist ein eigenes PDF auf Deutsch und trägt die Bezeichnung KG 1 AnK.",
    },
    finder: {
      label: "Zuständige Familienkasse suchen",
      note: "Öffnet die Dienststellensuche der Bundesagentur für Arbeit für Familienkassen.",
    },
    upload: {
      label: "Mitteilung schicken oder Unterlagen hochladen",
      note: "Öffnet die Mitteilung an die Familienkasse. Dort laden Sie den verlangten Nachweis direkt hoch.",
    },
  },
};

const sk: FamilyCopy = {
  title: "Narodilo sa mi dieťa: Kindergeld",
  lead: "Pripravený príklad prvej žiadosti rodiča o Kindergeld na novorodenca.",
  concept: "O Kindergeld sa žiada na Familienkasse. Tento postup žiadosť nepodáva.",
  scope: "Tento krok platí pre novorodenca v bežnej situácii v Nemecku. Pre plnoleté dieťa, cezhraničnú situáciu, Kinderzuschlag alebo Elterngeld platia iné pokyny.",
  chooseLegend: "Čo platí pre vás?",
  stepChoose: "Vaša situácia",
  stepTask: "Zodpovedajúci úkon",
  walked: "Prešli ste postup na tejto stránke. Na Familienkasse tým nič nie je podané a nárok nie je určený.",
  source: "Zdroj: Familienkasse pri Bundesagentur für Arbeit, skontrolované 13. 12. 2026.",
  situations: {
    online: { label: "Chcem požiadať online.", action: "Kindergeld online beantragen" },
    paper: { label: "Chcem papierovú žiadosť.", action: "Papierová žiadosť" },
    followup: { label: "Žiadosť som už podal a Familienkasse odo mňa žiada doklad.", action: "Doplniť doklad" },
  },
  tasks: {
    online: {
      advice: "Otvorte žiadosť Kindergeld ab Geburt. Prvá stránka ešte nepotvrdzuje, že žiadosť na Familienkasse dorazila.",
      detail: "Po narodení príde najprv daňové identifikačné číslo dieťaťa a potom uvítací list Familienkasse s prístupovým kódom. Úrad odporúča na tento list počkať. S kódom si pripravte list. Bez kódu si pripravte svoju Steuer-ID, Steuer-ID dieťaťa a bankové spojenie. Birello tieto údaje nepýta.",
      reply: "S elektronickou identifikáciou cez BundID odošlete žiadosť online, bez tlače a bez vlastnoručného podpisu. Bez tejto identifikácie ju vyplníte online, vytlačíte, podpíšete a pošlete poštou na Familienkasse.",
    },
    paper: {
      advice: "Na papierovú cestu potrebujete žiadosť o Kindergeld (KG 1) a pre toto dieťa jednu Anlage Kind.",
      detail: "Žiadosť o Kindergeld (KG 1) je hlavná žiadosť. Anlage Kind je príloha pre každé dieťa, na ktoré sa o Kindergeld žiada. Oba súbory sú po nemecky.",
      reply: "Podpísané podklady pošlite poštou na príslušnú Familienkasse. Jedna adresa pre celé Nemecko tu nie je. Úrad nájdete vo vyhľadávači služobní.",
    },
    followup: {
      advice: "V výzve Familienkasse si pozrite, ktorý doklad úrad žiada.",
      detail: "Doklad odovzdáte priamo Familienkasse. Birello neprijíma súbor ani fotografiu. Nová prvá žiadosť tu nie je prvý krok.",
      reply: "O doklade rozhoduje Familienkasse. Táto stránka neurčuje sumu ani deň výplaty.",
    },
  },
  links: {
    online: {
      label: "Otvoriť online žiadosť o Kindergeld",
      note: "Otvorí vstup „Kindergeld-Antrag ab Geburt“ úradu Familienkasse.",
    },
    kg1: {
      label: "Otvoriť žiadosť o Kindergeld (KG 1, PDF)",
      note: "Otvorí hlavnú žiadosť. Súbor je PDF po nemecky a má označenie KG 1.",
    },
    anlage: {
      label: "Otvoriť prílohu pre dieťa (Anlage Kind, PDF)",
      note: "Otvorí prílohu pre dieťa. Je to samostatné PDF po nemecky s označením KG 1 AnK.",
    },
    finder: {
      label: "Nájsť príslušnú Familienkasse",
      note: "Otvorí vyhľadávanie služobní Bundesagentur für Arbeit pre Familienkasse.",
    },
    upload: {
      label: "Mitteilung schicken oder Unterlagen hochladen",
      note: "Otvorí oznámenie pre Familienkasse. Požadovaný doklad nahráte priamo tam.",
    },
  },
};

const en: FamilyCopy = {
  title: "A child has been born: Kindergeld",
  lead: "A prepared example of a parent’s first Kindergeld application for a newborn.",
  concept: "You apply for Kindergeld at the Familienkasse. This guide does not submit the application.",
  scope: "This step is for a newborn in an ordinary situation in Germany. An adult child, a cross-border situation, Kinderzuschlag, or Elterngeld needs different guidance.",
  chooseLegend: "Which applies to you?",
  stepChoose: "Your situation",
  stepTask: "The matching step",
  walked: "You have walked through this page. Nothing has been submitted to the Familienkasse, and no entitlement has been decided.",
  source: "Source: Familienkasse of the Bundesagentur für Arbeit, checked on 13 December 2026.",
  situations: {
    online: { label: "I want to apply online.", action: "Kindergeld online beantragen" },
    paper: { label: "I want the paper application.", action: "Use the paper application" },
    followup: { label: "I have already applied and the Familienkasse is asking for a document.", action: "Send the requested document" },
  },
  tasks: {
    online: {
      advice: "Open the Kindergeld application from birth. The first screen does not confirm that the Familienkasse has received the application.",
      detail: "After the birth, the child’s tax identification number arrives first, then a welcome letter from the Familienkasse with an access code. The Familienkasse recommends waiting for that letter. With the code, have the letter ready. Without the code, have your Steuer-ID, the child’s Steuer-ID, and your bank details ready. Birello does not ask for these details.",
      reply: "With electronic identification through BundID you submit the application online, without printing it and without a handwritten signature. Without that identification you complete it online, print it, sign it, and post it to the Familienkasse.",
    },
    paper: {
      advice: "For the paper route you need the Kindergeld application (KG 1) and one Anlage Kind for this child.",
      detail: "The Kindergeld application (KG 1) is the main form. The Anlage Kind is the attachment for each child for whom Kindergeld is claimed. Both files are in German.",
      reply: "Post the signed papers to the competent Familienkasse. There is no single address for all of Germany on this page. You look up the office in the official finder.",
    },
    followup: {
      advice: "Look at the Familienkasse letter and see which document it asks for.",
      detail: "You give that document directly to the Familienkasse. Birello does not accept a file or a photo. A new first application is not the step here.",
      reply: "The Familienkasse decides on the document. This page does not set an amount or a payment date.",
    },
  },
  links: {
    online: {
      label: "Open the online Kindergeld application",
      note: "Opens the Familienkasse entry “Kindergeld-Antrag ab Geburt”.",
    },
    kg1: {
      label: "Open the Kindergeld application (KG 1, PDF)",
      note: "Opens the main application. The file is a PDF in German and is marked KG 1.",
    },
    anlage: {
      label: "Open the child attachment (Anlage Kind, PDF)",
      note: "Opens the attachment for the child. It is a separate PDF in German, marked KG 1 AnK.",
    },
    finder: {
      label: "Find the competent Familienkasse",
      note: "Opens the Bundesagentur für Arbeit office finder for Familienkassen.",
    },
    upload: {
      label: "Mitteilung schicken oder Unterlagen hochladen",
      note: "Opens the message to the Familienkasse. You upload the requested document there.",
    },
  },
};

export const FAMILY_COPY: Record<"de" | "sk" | "en", FamilyCopy> = { de, sk, en };
