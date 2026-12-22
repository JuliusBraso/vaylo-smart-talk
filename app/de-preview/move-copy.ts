import type { AnmeldungProcedureId } from "./municipality-search";
import type { MoveAct, MoveExtraKey, MoveSituation } from "./move-procedure";

export type MoveCopy = {
  title: string;
  lead: string;
  chooseLegend: string;
  stepChoose: string;
  stepPlace: string;
  stepOffice: string;
  exception: string;
  reply: string;
  noLocal: string;
  noForm: string;
  districtRegister: string;
  districtLeave: string;
  walked: string;
  source: string;
  actions: Record<MoveAct, string> & { list: string; pfedelbachSame: string; neckarwestheimSame: string; steinheimLeave: string; schefflenzLeave: string };
  illerSameNote: string;
  filderstadtLeaveNote: string;
  ueberkingenLeaveNote: string;
  pfedelbachSameNote: string;
  neckarwestheimSameNote: string;
  steinheimLeaveNote: string;
  schefflenzLeaveNote: string;
  goslarLeaveNote: string;
  mettmannLeaveNote: string;
  coesfeldSameNote: string;
  halberstadtSameNote: string;
  halberstadtOtherNote: string;
  muehlhausenSameNote: string;
  muehlhausenOtherNote: string;
  limburgSameNote: string;
  limburgOtherNote: string;
  dietzenbachSameNote: string;
  dietzenbachOtherNote: string;
  ingelheimSameNote: string;
  ingelheimOtherNote: string;
  merseburgSameNote: string;
  merseburgOtherNote: string;
  steinfurtSameNote: string;
  zweibrueckenSameNote: string;
  zweibrueckenLeaveNote: string;
  itzehoeSameNote: string;
  itzehoeOtherNote: string;
  uelzenSameNote: string;
  uelzenOtherNote: string;
  neuruppinSameNote: string;
  neuruppinOtherNote: string;
  naumburgSameNote: string;
  naumburgOtherNote: string;
  naumburgLeaveNote: string;
  merzigSameNote: string;
  merzigOtherNote: string;
  badHersfeldSameNote: string;
  badHersfeldOtherNote: string;
  badHersfeldLeaveNote: string;
  placeLabel: { next: string; former: string };
  situations: Record<MoveSituation, { label: string; scope: string; advice: string }>;
  tasks: Record<MoveAct, { detail: string }>;
  links: Record<Exclude<MoveExtraKey, "related"> | "law" | "several", { label: string; note: string }>;
  offices: Record<AnmeldungProcedureId, Record<MoveAct, { office: string; note: string }> & { other?: { office: string; note: string } }>;
};

const de: MoveCopy = {
  title: "Ich ziehe aus meiner bisherigen Wohnung",
  lead: "Sie sind in Deutschland gemeldet und geben die bisherige einzige Wohnung auf. Zuerst die Lage, danach die Gemeinde.",
  chooseLegend: "Welche Lage trifft zu?",
  stepChoose: "Lage wählen",
  stepPlace: "Gemeinde",
  stepOffice: "Örtlicher Dienst",
  exception: "Eine behaltene Wohnung in Deutschland, nur die Aufgabe einer Nebenwohnung oder ein vorübergehender Aufenthalt außerhalb sind ein anderer Vorgang. § 21 BMG beschreibt mehrere Wohnungen. Bei einem Umzug innerhalb Deutschlands ist die Anmeldung in der neuen Gemeinde der passende Schritt.",
  reply: "Birello braucht weder Straße noch Umzugsdatum noch einen Namen.",
  noLocal: "Für {name} liegt noch kein geprüfter örtlicher Link vor. Der allgemeine Schritt oben bleibt gültig.",
  noForm: "Für diese Gemeinde und diesen Vorgang liegt kein geprüftes Formular vor.",
  districtRegister: "Die genannte Seite beschreibt den Einzug oder den Umzug innerhalb der Gemeinde. Zuständig ist die genannte Stelle.",
  districtLeave: "Die genannte Seite gilt, wenn keine andere Wohnung in Deutschland bezogen wird. Zuständig ist die genannte Stelle.",
  walked: "Sie haben den Ablauf auf dieser Seite durchgesehen. Der Gang zum Amt ist damit nicht erledigt.",
  source: "Quelle: {title}, örtliche Zuständigkeit geprüft am {date}.",
  actions: {
    register: "Anmeldung der neuen Adresse öffnen",
    leave: "Abmeldung des Wohnsitzes öffnen",
    list: "Dienstleistungsliste der Gemeinde öffnen",
    pfedelbachSame: "Informationen zum Termin öffnen",
    neckarwestheimSame: "Gemeinde-Checkliste zum Umzug öffnen",
    steinheimLeave: "Terminvereinbarung der Stadt öffnen",
    schefflenzLeave: "Kontakt der Meldebehörde öffnen",
  },
  illerSameNote: "Bei einem Umzug innerhalb von Illerkirchberg wenden Sie sich an das Bürgerbüro. In der Dienstleistungsliste finden Sie den Eintrag ‚Ummeldungen (Wohnsitz)‘.",
  filderstadtLeaveNote: "Beim Wegzug aus Filderstadt ohne verbleibende Wohnung in Deutschland wenden Sie sich an das Bürgeramt Ihres Stadtteils. In der Formulareliste finden Sie den Eintrag ‚Abmeldung Wohnsitz‘.",
  ueberkingenLeaveNote: "Beim Wegzug aus Bad Überkingen ohne verbleibende Wohnung in Deutschland wenden Sie sich an das Einwohnermeldeamt. In der Formulareliste finden Sie den Eintrag ‚Wohnsitz Abmeldung‘.",
  pfedelbachSameNote: "Bei einem Umzug innerhalb von Pfedelbach wenden Sie sich an das Einwohnermeldeamt. Die Gemeinde nennt den Vorgang „Wohnsitz ummelden“. Ein Termin ist möglich, aber nicht erforderlich: Auch ohne Termin können Sie das Rathaus besuchen. Die Terminbuchung meldet die neue Adresse noch nicht um.",
  neckarwestheimSameNote: "Bei einem Umzug innerhalb von Neckarwestheim wenden Sie sich an das Einwohnermeldeamt, Marktplatz 1, 74382 Neckarwestheim. In der Checkliste finden Sie unter „Nach dem Umzug“ den Punkt „bei der Gemeinde anmelden“ und darunter „Ummeldung bei Umzug innerhalb der Gemeinde“. „Gewerbeummeldung“ und „Fahrzeug ummelden“ sind andere Vorgänge.",
  steinheimLeaveNote: "Beim Wegzug aus Steinheim an der Murr ohne verbleibende Wohnung in Deutschland können Sie einen Termin buchen. Öffnen Sie auf der städtischen Seite „Terminbuchung im Einwohnermeldeamt“ und wählen Sie unter „Meldeangelegenheiten“ den Eintrag „Abmeldung ins Ausland“. Die Buchung ist ein Termin, keine elektronische Abmeldung.",
  schefflenzLeaveNote: "Beim Wegzug aus Schefflenz ohne verbleibende Wohnung in Deutschland wenden Sie sich an das Pass- und Meldeamt, Mittelstraße 47, 74850 Schefflenz. Die Stelle beschreibt ihre Aufgabe als polizeiliche An-, Ab- und Ummeldungen. Fragen Sie dort die Abmeldung des Wohnsitzes. Die Seite ist der Kontakt des Amtes, keine elektronische Abmeldung. Nebenwohnung, Fahrzeug, Hund und Gewerbe sind andere Vorgänge.",
  goslarLeaveNote: "Beim Wegzug aus Goslar ohne verbleibende Wohnung in Deutschland öffnen Sie den Kontakt des Bürgerbüros, Charley-Jacob-Straße 3, 38640 Goslar. Auf der Dienststelle können Sie den Ablauf der Abmeldung beim Wegzug ins Ausland erfragen. Die Seite ist der Kontakt des Bürgerbüros.",
  mettmannLeaveNote: "Beim Wegzug aus Mettmann ohne verbleibende Wohnung in Deutschland öffnen Sie die Seite An-, Ab- und Ummeldungen. Die Hinweise stehen im Abschnitt „Abmeldung“. Eine Abmeldung ist nur erforderlich, wenn Sie ins Ausland verziehen. Kommen Sie mit Ihrem Ausweisdokument persönlich in den Bürgerservice.",
  coesfeldSameNote: "Bei einem Umzug auf eine andere Adresse in Coesfeld handelt es sich um eine Ummeldung. Öffnen Sie die Dienstleistung „Wohnsitz anmelden oder ummelden“ des Bürgerbüros Coesfeld, Markt 8, 48653 Coesfeld.",
  halberstadtSameNote: "Bei einem Umzug innerhalb von Halberstadt öffnen Sie die Seite „Hauptwohnsitz anmelden“. Die Anmeldung gilt auch, wenn Sie innerhalb des bisherigen Wohnortes umziehen.",
  halberstadtOtherNote: "Beim Zuzug aus einer anderen deutschen Gemeinde nach Halberstadt öffnen Sie die Seite „Hauptwohnsitz anmelden“. Die Anmeldung gilt, wenn Sie aus einem anderen Wohnort zuziehen.",
  muehlhausenSameNote: "Bei einem Umzug innerhalb von Mühlhausen öffnen Sie die Bürgerbüro-Seite und wählen den Eintrag „Wohnsitz | Ummeldung“.",
  muehlhausenOtherNote: "Beim Zuzug nach Mühlhausen öffnen Sie die Bürgerbüro-Seite und wählen den Eintrag „Wohnsitz | Anmeldung Zuzug nach Mühlhausen“.",
  limburgSameNote: "Bei einem Umzug innerhalb von Limburg öffnen Sie die Seite „Wohnung – Anmeldung als Hauptwohnung“. Die Anmeldung gilt auch innerhalb des bisherigen Wohnorts.",
  limburgOtherNote: "Beim Zuzug aus einer anderen deutschen Gemeinde nach Limburg öffnen Sie die Seite „Wohnung – Anmeldung als Hauptwohnung“. Die Anmeldung gilt beim Zuzug von einem anderen Wohnort.",
  dietzenbachSameNote: "Bei einem Umzug innerhalb von Dietzenbach öffnen Sie die Leistung „Wohnung Anmeldung“. Die Anmeldung gilt auch innerhalb des bisherigen Wohnorts.",
  dietzenbachOtherNote: "Beim Zuzug aus einer anderen deutschen Gemeinde nach Dietzenbach öffnen Sie die Leistung „Wohnung Anmeldung“. Die Anmeldung gilt beim Zuzug von einem anderen Wohnort.",
  ingelheimSameNote: "Bei einem Umzug innerhalb von Ingelheim öffnen Sie die Terminbuchung und wählen den Anlass „Ummeldung des Wohnsitzes innerhalb von Ingelheim“. Die Buchung ist ein Termin, keine elektronische Ummeldung.",
  ingelheimOtherNote: "Beim Zuzug aus einer anderen deutschen Gemeinde nach Ingelheim öffnen Sie die Terminbuchung und wählen den Anlass „Anmeldung (Umzug innerhalb von Deutschland)“. Die Buchung ist ein Termin, keine elektronische Anmeldung.",
  merseburgSameNote: "Bei einem Umzug innerhalb von Merseburg öffnen Sie die Seite „An-, Um-, und Abmeldung eines Wohnsitzes“. Die Hinweise zur Ummeldung stehen bei den Unterlagen zur An- und Ummeldung.",
  merseburgOtherNote: "Beim Zuzug nach Merseburg öffnen Sie die Seite „An-, Um-, und Abmeldung eines Wohnsitzes“. Bei erstmaliger Anmeldung in Merseburg nennt die Seite Personenstandsurkunden.",
  steinfurtSameNote: "Bei einem Umzug innerhalb von Steinfurt öffnen Sie die Terminreservierung und wählen das Anliegen „Anmeldung/Ummeldung“. Der Standort ist Rathaus Steinfurt, Emsdettener Straße 40. Die Buchung ist ein Termin, keine elektronische Ummeldung.",
  zweibrueckenSameNote: "Bei einem Umzug innerhalb von Zweibrücken öffnen Sie die Seite „An-, Ab- und Ummeldungen“. Der Zu- bzw. Umzug in Zweibrücken ist beim Bürgerbüro vorzunehmen.",
  zweibrueckenLeaveNote: "Beim Wegzug aus Zweibrücken ins Ausland öffnen Sie die Seite „An-, Ab- und Ummeldungen“. Die Abmeldepflicht bleibt bei Wegzügen ins Ausland. Zuständig ist das Ordnungsamt Einwohnermeldeamt, Maxstraße 1, 66482 Zweibrücken. Die Online-Wohnsitzanmeldung und die alleinige Aufgabe einer Nebenwohnung sind andere Vorgänge.",
  itzehoeSameNote: "Bei einem Umzug innerhalb von Itzehoe öffnen Sie die Seite „Wohnort – Anmeldung der alleinigen Wohnung oder der Hauptwohnung“. Die Anmeldung gilt auch für den Umzug innerhalb der Stadt.",
  itzehoeOtherNote: "Beim Zuzug nach Itzehoe öffnen Sie die Seite „Wohnort – Anmeldung der alleinigen Wohnung oder der Hauptwohnung“.",
  uelzenSameNote: "Bei einem Umzug innerhalb von Uelzen öffnen Sie die Terminbuchung und wählen den Anlass „Ummeldung innerhalb der Hansestadt Uelzen“. Die Buchung ist ein Termin, keine elektronische Ummeldung.",
  uelzenOtherNote: "Beim Zuzug aus einer anderen deutschen Gemeinde nach Uelzen öffnen Sie die Terminbuchung und wählen den Anlass „Anmeldung aus dem Inland“. Die Buchung ist ein Termin, keine elektronische Anmeldung.",
  neuruppinSameNote: "Bei einem Umzug innerhalb von Neuruppin öffnen Sie die Seite Wohnsitz und den Abschnitt „Ummeldung (Umzug) innerhalb der Gemeinde“.",
  neuruppinOtherNote: "Beim Zuzug aus einer anderen deutschen Gemeinde nach Neuruppin öffnen Sie die Seite Wohnsitz und den Abschnitt „Anmeldung“.",
  naumburgSameNote: "Bei einem Umzug innerhalb von Naumburg öffnen Sie die Seite „Wohnsitz anmelden“. Die Regelung gilt auch für Umzüge innerhalb von Naumburg (Saale).",
  naumburgOtherNote: "Beim Zuzug aus einer anderen deutschen Stadt nach Naumburg öffnen Sie die Seite „Wohnsitz anmelden“. Die Regelung gilt für Zuzüge aus anderen Städten.",
  naumburgLeaveNote: "Wenn Sie aus Naumburg (Saale) ins Ausland ziehen und in Deutschland keine Wohnung behalten, kontaktieren Sie das Bürgerbüro und klären Sie, wie die Abmeldung einzureichen ist. Telefon: 03445 273-362. E-Mail: buergerbuero@naumburg-stadt.de.",
  merzigSameNote: "Bei einem Umzug innerhalb von Merzig öffnen Sie die Seite Meldeangelegenheiten und den Abschnitt „Wohnsitzummeldung“.",
  merzigOtherNote: "Beim Zuzug nach Merzig öffnen Sie die Seite Meldeangelegenheiten und den Abschnitt „Wohnsitzanmeldung“.",
  badHersfeldSameNote: "Bei einem Umzug innerhalb von Bad Hersfeld öffnen Sie die Terminbuchung und wählen den Anlass „Ummeldung Wohnsitz innerhalb Bad Hersfeld“. Die Buchung ist ein Termin, keine elektronische Ummeldung.",
  badHersfeldOtherNote: "Beim Zuzug nach Bad Hersfeld öffnen Sie die Terminbuchung und wählen den Anlass „Anmeldung Wohnsitz“. Die Buchung ist ein Termin, keine elektronische Anmeldung.",
  badHersfeldLeaveNote: "Beim Wegzug aus Bad Hersfeld ohne verbleibende Wohnung in Deutschland öffnen Sie die Bürgerbüro-Seite und die Schaltfläche „Abmeldung eines Wohnsitzes“. Die Detailseite gilt für die Abmeldung ins Ausland nach § 17 Abs. 2 BMG. Zuständig ist das Bürgerbüro, Am Markt 1, 36251 Bad Hersfeld. Die Abmeldung eines Zweitwohnsitzes und die elektronische Wohnsitzanmeldung sind andere Vorgänge.",
  placeLabel: {
    next: "In welcher Stadt oder Gemeinde liegt die neue Wohnung?",
    former: "In welcher deutschen Stadt oder Gemeinde lag die bisherige Wohnung?",
  },
  situations: {
    same: {
      label: "Ich ziehe in eine andere Wohnung in derselben Stadt oder Gemeinde.",
      scope: "Umzug aus der bisherigen einzigen Wohnung innerhalb derselben Gemeinde.",
      advice: "Nach dem Einzug die angemeldete Adresse ändern lassen.",
    },
    other: {
      label: "Ich ziehe in eine andere Stadt oder Gemeinde in Deutschland.",
      scope: "Bei diesem Umzug aus der einzigen Wohnung ist die Anmeldung in der neuen Gemeinde der erste Schritt.",
      advice: "Die neue Adresse bei der Meldebehörde der neuen Gemeinde anmelden.",
    },
    leave: {
      label: "Ich ziehe ins Ausland und behalte in Deutschland keine Wohnung.",
      scope: "Abmeldung des bisherigen Wohnsitzes. Die Anmeldung im Zielland erledigt diese Karte nicht.",
      advice: "Den bisherigen Wohnsitz in Deutschland abmelden.",
    },
  },
  tasks: {
    register: {
      detail: "§ 17 Absatz 1 BMG: Wer eine Wohnung bezieht, hat sich innerhalb von zwei Wochen nach dem Einzug bei der Meldebehörde anzumelden. Birello berechnet kein persönliches Datum.",
    },
    leave: {
      detail: "§ 17 Absatz 2 BMG: Wer aus einer Wohnung auszieht und keine neue Wohnung im Inland bezieht, hat sich innerhalb von zwei Wochen nach dem Auszug bei der Meldebehörde abzumelden. Eine Abmeldung ist frühestens eine Woche vor dem Auszug möglich. Birello berechnet kein persönliches Datum.",
    },
  },
  links: {
    online: {
      label: "Online-Dienst öffnen",
      note: "Online-Dienst, öffentliche Startseite. Es wird nichts abgeschickt.",
    },
    appointment: {
      label: "Termin öffnen",
      note: "Öffnet die Terminbuchung von der Dienstseite. Kein Standort ist vorausgewählt und es wird kein Termin abgeschickt.",
    },
    confirmation: {
      label: "Wohnungsgeberbestätigung öffnen (PDF)",
      note: "PDF, deutsch. Wohnungsgeberbestätigung zur Vorlage bei der Meldebehörde.",
    },
    registrationForm: {
      label: "Anmeldeformular öffnen (PDF)",
      note: "PDF, deutsch. Anmeldung bei der Meldebehörde.",
    },
    abmeldungForm: {
      label: "Abmeldeformular öffnen (PDF)",
      note: "PDF, deutsch. Meldeschein (Abmeldung bei der Meldebehörde).",
    },
    law: {
      label: "§ 17 BMG öffnen",
      note: "Gesetzestext zur An- und Abmeldung.",
    },
    several: {
      label: "§ 21 BMG öffnen",
      note: "Gesetzestext zu mehreren Wohnungen.",
    },
  },
  offices: {
    berlin: {
      register: {
        office: "Netz der Berliner Bürgerämter",
        note: "Die Seite heißt „Wohnsitz - Alleinige Wohnung oder Hauptwohnung anmelden“ (Dienstleistung 120686). Sie beschreibt die Anmeldung nach dem Einzug, auch beim Umzug.",
      },
      leave: {
        office: "Netz der Berliner Bürgerämter",
        note: "Die Seite heißt „Wohnsitz - Alleinige Wohnung oder Hauptwohnung abmelden“ (Dienstleistung 356639). Die früher genannte Adresse der Dienstleistung 120335 ist nicht mehr erreichbar.",
      },
    },
    weiltingen: {
      register: {
        office: "Verwaltungsgemeinschaft Wilburgstetten – Bürgerbüro",
        note: "Die Seite heißt „Wohnsitz, Anmeldung“. Sie gilt auch bei einem Umzug innerhalb der Gemeinde.",
      },
      leave: {
        office: "Verwaltungsgemeinschaft Wilburgstetten – Bürgerbüro",
        note: "Die Seite heißt „Wohnsitz, Abmeldung“. Sie gilt, wenn nach dem Auszug keine neue Wohnung im Inland bezogen wird.",
      },
    },
    muenchen: {
      register: {
        office: "Bürgerbüros der Landeshauptstadt München",
        note: "Die Seite heißt „Wohnsitzanmeldung“ und gilt auch für eine Ummeldung innerhalb der Stadt. Termin und Wohnungsgeberbestätigung stehen auf dieser Seite.",
      },
      leave: {
        office: "Bürgerbüro Orleansplatz",
        note: "Die Seite heißt „Wohnsitz abmelden“ und nennt das Bürgerbüro Orleansplatz, Orleansstraße 50. Das PDF ist der Meldeschein zur Abmeldung.",
      },
    },
    hamburg: {
      register: {
        office: "Hamburg Service – Einwohnerangelegenheiten",
        note: "Die Seite heißt „Umzug innerhalb Hamburgs melden“. Sie beschreibt die Online-Anmeldung und den Besuch im Hamburg Service nach Termin.",
      },
      other: {
        office: "Hamburg Service – Einwohnerangelegenheiten",
        note: "Die Seite heißt „Umzug nach Hamburg aus einem anderen Bundesland melden“. Die Anmeldung erfolgt in Hamburg.",
      },
      leave: {
        office: "Hamburg Service – Einwohnerangelegenheiten",
        note: "Die Seite heißt „Wohnung abmelden“. Sie gilt, wenn keine andere Wohnung in Deutschland bezogen wird. Besuch nach Termin oder das Abmeldeformular.",
      },
    },
  },
};

const sk: MoveCopy = {
  title: "Sťahujem sa zo svojho doterajšieho bytu",
  lead: "V Nemecku ste už prihlásený a opúšťate doterajší jediný byt. Najprv situácia, potom obec.",
  chooseLegend: "Ktorá situácia platí?",
  stepChoose: "Výber situácie",
  stepPlace: "Obec",
  stepOffice: "Miestna služba",
  exception: "Ak si v Nemecku byt ponechávate, rušíte iba Nebenwohnung alebo odchádzate len dočasne, ide o iný úkon. § 21 BMG opisuje viacero bytov. Pri sťahovaní v rámci Nemecka je príslušným krokom prihlásenie v novej obci.",
  reply: "Birello nepotrebuje ulicu, dátum sťahovania ani meno.",
  noLocal: "Pre {name} zatiaľ chýba overený miestny odkaz. Všeobecný krok vyššie ostáva platný.",
  noForm: "Pre túto obec a tento úkon nie je doložené tlačivo.",
  districtRegister: "Uvedená stránka opisuje nasťahovanie alebo sťahovanie v rámci obce. Vec vybavuje uvedená obec.",
  districtLeave: "Uvedená stránka platí, keď v Nemecku nezostane iný byt. Vec vybavuje uvedená obec.",
  walked: "Prešli ste postup na tejto stránke. Vybavenie na úrade tým nie je hotové.",
  source: "Zdroj: {title}, miestna príslušnosť skontrolovaná {date}.",
  actions: {
    register: "Otvoriť prihlásenie novej adresy",
    leave: "Otvoriť odhlásenie pobytu",
    list: "Otvoriť zoznam služieb obce",
    pfedelbachSame: "Otvoriť informácie o termíne",
    neckarwestheimSame: "Otvoriť obecný návod na sťahovanie",
    steinheimLeave: "Otvoriť mestskú stránku na rezerváciu termínu",
    schefflenzLeave: "Otvoriť kontakt na ohlasovňu pobytu",
  },
  illerSameNote: "Pri sťahovaní v rámci Illerkirchbergu sa obráťte na Bürgerbüro. V zozname služieb nájdete položku ‚Ummeldungen (Wohnsitz)‘.",
  filderstadtLeaveNote: "Pri odchode z Filderstadtu bez zostávajúceho bytu v Nemecku sa obráťte na Bürgeramt svojho mestského obvodu. V zozname formulárov nájdete položku ‚Abmeldung Wohnsitz‘.",
  ueberkingenLeaveNote: "Pri odchode z Bad Überkingenu bez zostávajúceho bytu v Nemecku sa obráťte na Einwohnermeldeamt. V zozname formulárov nájdete položku ‚Wohnsitz Abmeldung‘.",
  pfedelbachSameNote: "Pri sťahovaní v rámci Pfedelbachu sa obráťte na Einwohnermeldeamt. Obec tento úkon nazýva „Wohnsitz ummelden“. Termín je možný, nie povinný: aj bez termínu môžete prísť na radnicu. Rezervácia termínu ešte neohlási novú adresu.",
  neckarwestheimSameNote: "Pri sťahovaní v rámci Neckarwestheimu sa obráťte na Einwohnermeldeamt, Marktplatz 1, 74382 Neckarwestheim. V návode nájdete v časti „Nach dem Umzug“ bod „bei der Gemeinde anmelden“ a pod ním „Ummeldung bei Umzug innerhalb der Gemeinde“. „Gewerbeummeldung“ a „Fahrzeug ummelden“ sú iné úkony.",
  steinheimLeaveNote: "Pri odchode zo Steinheim an der Murr bez zostávajúceho bytu v Nemecku si môžete rezervovať termín. Na mestskej stránke otvorte „Terminbuchung im Einwohnermeldeamt“ a v časti „Meldeangelegenheiten“ zvoľte položku „Abmeldung ins Ausland“. Rezervácia je termín, nie elektronické odhlásenie.",
  schefflenzLeaveNote: "Pri odchode zo Schefflenzu bez zostávajúceho bytu v Nemecku sa obráťte na Pass- und Meldeamt, Mittelstraße 47, 74850 Schefflenz. Úrad svoju úlohu opisuje ako polizeiliche An-, Ab- und Ummeldungen. Overte si tam odhlásenie pobytu. Stránka je kontakt úradu, nie elektronické odhlásenie. Vedľajší byt, vozidlo, pes a živnosť sú iné úkony.",
  goslarLeaveNote: "Pri odchode z Goslaru bez zostávajúceho bytu v Nemecku otvorte kontakt Bürgerbüra, Charley-Jacob-Straße 3, 38640 Goslar. Na pracovisku si môžete overiť postup odhlásenia pri odchode do zahraničia. Stránka je kontakt Bürgerbüra.",
  mettmannLeaveNote: "Pri odchode z Mettmannu bez zostávajúceho bytu v Nemecku otvorte stránku An-, Ab- und Ummeldungen. Pokyny nájdete v časti „Abmeldung“. Odhlásenie je potrebné len pri odchode do zahraničia. Príďte osobne do Bürgerservice s dokladom totožnosti.",
  coesfeldSameNote: "Pri presťahovaní na inú adresu v Coesfelde ide o Ummeldung. Otvorte službu „Wohnsitz anmelden oder ummelden“ úradu Bürgerbüro Coesfeld, Markt 8, 48653 Coesfeld.",
  halberstadtSameNote: "Pri sťahovaní v rámci Halberstadtu otvorte stránku „Hauptwohnsitz anmelden“. Prihlásenie platí aj pri sťahovaní v rámci doterajšieho bydliska.",
  halberstadtOtherNote: "Pri príchode z inej nemeckej obce do Halberstadtu otvorte stránku „Hauptwohnsitz anmelden“. Prihlásenie platí pri príchode z iného bydliska.",
  muehlhausenSameNote: "Pri sťahovaní v rámci Mühlhausenu otvorte stránku Bürgerbüra a zvoľte položku „Wohnsitz | Ummeldung“.",
  muehlhausenOtherNote: "Pri príchode do Mühlhausenu otvorte stránku Bürgerbüra a zvoľte položku „Wohnsitz | Anmeldung Zuzug nach Mühlhausen“.",
  limburgSameNote: "Pri sťahovaní v rámci Limburgu otvorte stránku „Wohnung – Anmeldung als Hauptwohnung“. Prihlásenie platí aj v rámci doterajšieho bydliska.",
  limburgOtherNote: "Pri príchode z inej nemeckej obce do Limburgu otvorte stránku „Wohnung – Anmeldung als Hauptwohnung“. Prihlásenie platí pri príchode z iného bydliska.",
  dietzenbachSameNote: "Pri sťahovaní v rámci Dietzenbachu otvorte službu „Wohnung Anmeldung“. Prihlásenie platí aj v rámci doterajšieho bydliska.",
  dietzenbachOtherNote: "Pri príchode z inej nemeckej obce do Dietzenbachu otvorte službu „Wohnung Anmeldung“. Prihlásenie platí pri príchode z iného bydliska.",
  ingelheimSameNote: "Pri sťahovaní v rámci Ingelheimu otvorte rezerváciu termínu a zvoľte úkon „Ummeldung des Wohnsitzes innerhalb von Ingelheim“. Rezervácia je termín, nie elektronické prehlásenie.",
  ingelheimOtherNote: "Pri príchode z inej nemeckej obce do Ingelheimu otvorte rezerváciu termínu a zvoľte úkon „Anmeldung (Umzug innerhalb von Deutschland)“. Rezervácia je termín, nie elektronické prihlásenie.",
  merseburgSameNote: "Pri sťahovaní v rámci Merseburgu otvorte stránku „An-, Um-, und Abmeldung eines Wohnsitzes“. Pokyny k prehláseniu sú pri dokladoch na An- und Ummeldung.",
  merseburgOtherNote: "Pri príchode do Merseburgu otvorte stránku „An-, Um-, und Abmeldung eines Wohnsitzes“. Pri prvom prihlásení v Merseburgu stránka uvádza osobné doklady.",
  steinfurtSameNote: "Pri sťahovaní v rámci Steinfurtu otvorte rezerváciu termínu a zvoľte úkon „Anmeldung/Ummeldung“. Miesto je Rathaus Steinfurt, Emsdettener Straße 40. Rezervácia je termín, nie elektronické prehlásenie.",
  zweibrueckenSameNote: "Pri sťahovaní v rámci Zweibrückenu otvorte stránku „An-, Ab- und Ummeldungen“. Zu- bzw. Umzug v Zweibrückene sa vybavuje na Bürgerbüro.",
  zweibrueckenLeaveNote: "Pri odchode zo Zweibrückenu do zahraničia otvorte stránku „An-, Ab- und Ummeldungen“. Odhlasovacia povinnosť ostáva pri Wegzügen ins Ausland. Vec vybavuje Ordnungsamt Einwohnermeldeamt, Maxstraße 1, 66482 Zweibrücken. Online Wohnsitzanmeldung a samotné zrušenie Nebenwohnung sú iné úkony.",
  itzehoeSameNote: "Pri sťahovaní v rámci Itzehoe otvorte stránku „Wohnort – Anmeldung der alleinigen Wohnung oder der Hauptwohnung“. Prihlásenie platí aj pri sťahovaní v rámci mesta.",
  itzehoeOtherNote: "Pri príchode do Itzehoe otvorte stránku „Wohnort – Anmeldung der alleinigen Wohnung oder der Hauptwohnung“.",
  uelzenSameNote: "Pri sťahovaní v rámci Uelzenu otvorte rezerváciu termínu a zvoľte úkon „Ummeldung innerhalb der Hansestadt Uelzen“. Rezervácia je termín, nie elektronické prehlásenie.",
  uelzenOtherNote: "Pri príchode z inej nemeckej obce do Uelzenu otvorte rezerváciu termínu a zvoľte úkon „Anmeldung aus dem Inland“. Rezervácia je termín, nie elektronické prihlásenie.",
  neuruppinSameNote: "Pri sťahovaní v rámci Neuruppinu otvorte stránku Wohnsitz a časť „Ummeldung (Umzug) innerhalb der Gemeinde“.",
  neuruppinOtherNote: "Pri príchode z inej nemeckej obce do Neuruppinu otvorte stránku Wohnsitz a časť „Anmeldung“.",
  naumburgSameNote: "Pri sťahovaní v rámci Naumburgu otvorte stránku „Wohnsitz anmelden“. Pravidlo platí aj pre sťahovanie v rámci Naumburg (Saale).",
  naumburgOtherNote: "Pri príchode z iného nemeckého mesta do Naumburgu otvorte stránku „Wohnsitz anmelden“. Pravidlo platí pre príchody z iných miest.",
  naumburgLeaveNote: "Ak sa sťahujete z Naumburgu (Saale) do zahraničia a v Nemecku vám neostáva byt, kontaktujte Bürgerbüro a overte si, ako podať odhlásenie. Telefón: 03445 273-362. E-mail: buergerbuero@naumburg-stadt.de.",
  merzigSameNote: "Pri sťahovaní v rámci Merzigu otvorte stránku Meldeangelegenheiten a časť „Wohnsitzummeldung“.",
  merzigOtherNote: "Pri príchode do Merzigu otvorte stránku Meldeangelegenheiten a časť „Wohnsitzanmeldung“.",
  badHersfeldSameNote: "Pri sťahovaní v rámci Bad Hersfeldu otvorte rezerváciu termínu a zvoľte úkon „Ummeldung Wohnsitz innerhalb Bad Hersfeld“. Rezervácia je termín, nie elektronické prehlásenie.",
  badHersfeldOtherNote: "Pri príchode do Bad Hersfeldu otvorte rezerváciu termínu a zvoľte úkon „Anmeldung Wohnsitz“. Rezervácia je termín, nie elektronické prihlásenie.",
  badHersfeldLeaveNote: "Pri odchode z Bad Hersfeldu bez zostávajúceho bytu v Nemecku otvorte stránku Bürgerbüra a tlačidlo „Abmeldung eines Wohnsitzes“. Detail platí pre odhlásenie do zahraničia podľa § 17 ods. 2 BMG. Vec vybavuje Bürgerbüro, Am Markt 1, 36251 Bad Hersfeld. Odhlásenie Zweitwohnsitz a elektronické prihlásenie pobytu sú iné úkony.",
  placeLabel: {
    next: "V ktorom meste alebo obci je váš nový byt?",
    former: "V ktorom nemeckom meste alebo obci bol váš doterajší byt?",
  },
  situations: {
    same: {
      label: "Sťahujem sa do iného bytu v tom istom meste alebo obci.",
      scope: "Sťahovanie z doterajšieho jediného bytu v tej istej obci.",
      advice: "Po nasťahovaní vybavte zmenu prihlásenej adresy.",
    },
    other: {
      label: "Sťahujem sa do iného mesta alebo obce v Nemecku.",
      scope: "Pri tomto presťahovaní z jediného bytu je prvým krokom prihlásenie v novej obci.",
      advice: "Prihláste novú adresu na príslušnom úrade v novej obci.",
    },
    leave: {
      label: "Sťahujem sa do zahraničia a v Nemecku mi nezostane žiadny byt.",
      scope: "Odhlásenie doterajšieho pobytu. Registráciu v cieľovej krajine táto karta nerieši.",
      advice: "Vybavte odhlásenie doterajšieho pobytu v Nemecku.",
    },
  },
  tasks: {
    register: {
      detail: "§ 17 ods. 1 BMG: kto sa nasťahuje do bytu, prihlási sa do dvoch týždňov po Einzug na ohlasovacom úrade. Birello nevypočítava osobný dátum.",
    },
    leave: {
      detail: "§ 17 ods. 2 BMG: kto sa z bytu odsťahuje a v Nemecku si neberie nový byt, odhlási sa do dvoch týždňov po Auszug. Odhlásenie je možné najskôr týždeň pred Auszug. Birello nevypočítava osobný dátum.",
    },
  },
  links: {
    online: {
      label: "Otvoriť online službu",
      note: "Online podanie, verejná úvodná obrazovka. Nič sa neodosiela.",
    },
    appointment: {
      label: "Otvoriť termín",
      note: "Otvorí rezerváciu termínu z úradnej stránky. Miesto nie je vopred zvolené a termín sa neodosiela.",
    },
    confirmation: {
      label: "Otvoriť potvrdenie prenajímateľa (PDF)",
      note: "PDF, po nemecky. Wohnungsgeberbestätigung zur Vorlage bei der Meldebehörde.",
    },
    registrationForm: {
      label: "Otvoriť prihlasovací hárok (PDF)",
      note: "PDF, po nemecky. Anmeldung bei der Meldebehörde.",
    },
    abmeldungForm: {
      label: "Otvoriť tlačivo na odhlásenie (PDF)",
      note: "PDF, po nemecky. Meldeschein (Abmeldung bei der Meldebehörde).",
    },
    law: {
      label: "Otvoriť § 17 BMG",
      note: "Znenie zákona o prihlásení a odhlásení.",
    },
    several: {
      label: "Otvoriť § 21 BMG",
      note: "Znenie zákona o viacerých bytoch.",
    },
  },
  offices: {
    berlin: {
      register: {
        office: "Sieť berlínskych Bürgeramt",
        note: "Stránka sa volá „Wohnsitz - Alleinige Wohnung oder Hauptwohnung anmelden“ (služba 120686). Opisuje prihlásenie po Einzug, aj pri sťahovaní.",
      },
      leave: {
        office: "Sieť berlínskych Bürgeramt",
        note: "Stránka sa volá „Wohnsitz - Alleinige Wohnung oder Hauptwohnung abmelden“ (služba 356639). Skoršia adresa služby 120335 už nie je dostupná.",
      },
    },
    weiltingen: {
      register: {
        office: "Verwaltungsgemeinschaft Wilburgstetten – Bürgerbüro",
        note: "Stránka sa volá „Wohnsitz, Anmeldung“. Platí aj pri sťahovaní v rámci obce.",
      },
      leave: {
        office: "Verwaltungsgemeinschaft Wilburgstetten – Bürgerbüro",
        note: "Stránka sa volá „Wohnsitz, Abmeldung“. Platí, keď po Auszug v Nemecku nepribudne nový byt.",
      },
    },
    muenchen: {
      register: {
        office: "Bürgerbüros mesta Mníchov",
        note: "Stránka sa volá „Wohnsitzanmeldung“ a platí aj pre Ummeldung v rámci mesta. Termín a Wohnungsgeberbestätigung sú na tejto stránke.",
      },
      leave: {
        office: "Bürgerbüro Orleansplatz",
        note: "Stránka sa volá „Wohnsitz abmelden“ a uvádza Bürgerbüro Orleansplatz, Orleansstraße 50. PDF je Meldeschein na odhlásenie.",
      },
    },
    hamburg: {
      register: {
        office: "Hamburg Service – Einwohnerangelegenheiten",
        note: "Stránka sa volá „Umzug innerhalb Hamburgs melden“. Opisuje online prihlásenie aj návštevu Hamburg Service po termíne.",
      },
      other: {
        office: "Hamburg Service – Einwohnerangelegenheiten",
        note: "Stránka sa volá „Umzug nach Hamburg aus einem anderen Bundesland melden“. Prihlásenie sa vybavuje v Hamburgu.",
      },
      leave: {
        office: "Hamburg Service – Einwohnerangelegenheiten",
        note: "Stránka sa volá „Wohnung abmelden“. Platí, keď v Nemecku nezostane iný byt. Návšteva po termíne alebo tlačivo na odhlásenie.",
      },
    },
  },
};

const en: MoveCopy = {
  title: "I am moving out of my current home",
  lead: "You are already registered in Germany and you are leaving your current only home. First the situation, then the municipality.",
  chooseLegend: "Which situation applies?",
  stepChoose: "Choose the situation",
  stepPlace: "Municipality",
  stepOffice: "Local service",
  exception: "Keeping a home in Germany, giving up only a Nebenwohnung, or leaving only for a while is a different act. Section 21 BMG describes more than one dwelling. For a move inside Germany, registration in the new municipality is the matching step.",
  reply: "Birello does not need a street, a moving date, or a name.",
  noLocal: "A checked local link for {name} is not available yet. The general step above still applies.",
  noForm: "No checked form is on file for this municipality and this act.",
  districtRegister: "The named page describes moving in or a move within the municipality. The office named here is responsible.",
  districtLeave: "The named page applies when no other home remains in Germany. The office named here is responsible.",
  walked: "You have walked through the steps on this page. This does not complete the act at the office.",
  source: "Source: {title}, local competence checked on {date}.",
  actions: {
    register: "Open registration of the new address",
    leave: "Open deregistration of the residence",
    list: "Open the municipal service list",
    pfedelbachSame: "Open the appointment information",
    neckarwestheimSame: "Open the municipal moving checklist",
    steinheimLeave: "Open the city appointment page",
    schefflenzLeave: "Open the registration office contact",
  },
  illerSameNote: "When moving within Illerkirchberg, contact the Bürgerbüro. The service list includes the item ‘Ummeldungen (Wohnsitz)’.",
  filderstadtLeaveNote: "When leaving Filderstadt with no remaining home in Germany, contact the Bürgeramt of your district. The form list includes the item ‘Abmeldung Wohnsitz’.",
  ueberkingenLeaveNote: "When leaving Bad Überkingen with no remaining home in Germany, contact the Einwohnermeldeamt. The form list includes the item ‘Wohnsitz Abmeldung’.",
  pfedelbachSameNote: "When moving within Pfedelbach, contact the Einwohnermeldeamt. The municipality calls this act “Wohnsitz ummelden”. An appointment is possible, not required: you can still visit the town hall without one. Booking an appointment does not yet register the new address.",
  neckarwestheimSameNote: "When moving within Neckarwestheim, contact the Einwohnermeldeamt, Marktplatz 1, 74382 Neckarwestheim. In the checklist, under “Nach dem Umzug”, find “bei der Gemeinde anmelden” and then “Ummeldung bei Umzug innerhalb der Gemeinde”. “Gewerbeummeldung” and “Fahrzeug ummelden” are different acts.",
  steinheimLeaveNote: "When leaving Steinheim an der Murr with no remaining home in Germany, you can book an appointment. On the city page open “Terminbuchung im Einwohnermeldeamt” and under “Meldeangelegenheiten” choose “Abmeldung ins Ausland”. The booking is an appointment, not an electronic deregistration.",
  schefflenzLeaveNote: "When leaving Schefflenz with no remaining home in Germany, contact the Pass- und Meldeamt, Mittelstraße 47, 74850 Schefflenz. The office describes its task as polizeiliche An-, Ab- und Ummeldungen. Ask there about deregistration of the residence. The page is the office contact, not an electronic deregistration. A Nebenwohnung, a vehicle, a dog, and a business are different acts.",
  goslarLeaveNote: "When leaving Goslar with no remaining home in Germany, open the Bürgerbüro contact, Charley-Jacob-Straße 3, 38640 Goslar. At the office you can check the deregistration procedure for a move abroad. The page is the Bürgerbüro contact.",
  mettmannLeaveNote: "When leaving Mettmann with no remaining home in Germany, open the An-, Ab- und Ummeldungen page. The instructions are in the “Abmeldung” section. Deregistration is required only when you move abroad. Come in person to the Bürgerservice with your identity document.",
  coesfeldSameNote: "A move to another address in Coesfeld is an Ummeldung. Open the “Wohnsitz anmelden oder ummelden” service of Bürgerbüro Coesfeld, Markt 8, 48653 Coesfeld.",
  halberstadtSameNote: "When moving within Halberstadt, open the “Hauptwohnsitz anmelden” page. Registration also applies when you move within the current place of residence.",
  halberstadtOtherNote: "When arriving in Halberstadt from another German municipality, open the “Hauptwohnsitz anmelden” page. Registration applies when you arrive from another place of residence.",
  muehlhausenSameNote: "When moving within Mühlhausen, open the Bürgerbüro page and choose “Wohnsitz | Ummeldung”.",
  muehlhausenOtherNote: "When arriving in Mühlhausen, open the Bürgerbüro page and choose “Wohnsitz | Anmeldung Zuzug nach Mühlhausen”.",
  limburgSameNote: "When moving within Limburg, open the “Wohnung – Anmeldung als Hauptwohnung” page. Registration also applies within the current place of residence.",
  limburgOtherNote: "When arriving in Limburg from another German municipality, open the “Wohnung – Anmeldung als Hauptwohnung” page. Registration applies when arriving from another place of residence.",
  dietzenbachSameNote: "When moving within Dietzenbach, open the “Wohnung Anmeldung” service. Registration also applies within the current place of residence.",
  dietzenbachOtherNote: "When arriving in Dietzenbach from another German municipality, open the “Wohnung Anmeldung” service. Registration applies when arriving from another place of residence.",
  ingelheimSameNote: "When moving within Ingelheim, open appointment booking and choose “Ummeldung des Wohnsitzes innerhalb von Ingelheim”. The booking is an appointment, not an electronic reregistration.",
  ingelheimOtherNote: "When arriving in Ingelheim from another German municipality, open appointment booking and choose “Anmeldung (Umzug innerhalb von Deutschland)”. The booking is an appointment, not an electronic registration.",
  merseburgSameNote: "When moving within Merseburg, open the “An-, Um-, und Abmeldung eines Wohnsitzes” page. The reregistration notes are with the documents for An- und Ummeldung.",
  merseburgOtherNote: "When arriving in Merseburg, open the “An-, Um-, und Abmeldung eines Wohnsitzes” page. For a first registration in Merseburg the page lists civil-status documents.",
  steinfurtSameNote: "When moving within Steinfurt, open appointment booking and choose “Anmeldung/Ummeldung”. The location is Rathaus Steinfurt, Emsdettener Straße 40. The booking is an appointment, not an electronic reregistration.",
  zweibrueckenSameNote: "When moving within Zweibrücken, open the “An-, Ab- und Ummeldungen” page. A move into or within Zweibrücken is handled at the Bürgerbüro.",
  zweibrueckenLeaveNote: "When leaving Zweibrücken for abroad, open the “An-, Ab- und Ummeldungen” page. The duty to deregister remains for Wegzüge ins Ausland. The Ordnungsamt Einwohnermeldeamt, Maxstraße 1, 66482 Zweibrücken, is responsible. Online Wohnsitzanmeldung and giving up only a Nebenwohnung are different acts.",
  itzehoeSameNote: "When moving within Itzehoe, open the “Wohnort – Anmeldung der alleinigen Wohnung oder der Hauptwohnung” page. Registration also applies to a move within the city.",
  itzehoeOtherNote: "When arriving in Itzehoe, open the “Wohnort – Anmeldung der alleinigen Wohnung oder der Hauptwohnung” page.",
  uelzenSameNote: "When moving within Uelzen, open appointment booking and choose “Ummeldung innerhalb der Hansestadt Uelzen”. The booking is an appointment, not an electronic reregistration.",
  uelzenOtherNote: "When arriving in Uelzen from another German municipality, open appointment booking and choose “Anmeldung aus dem Inland”. The booking is an appointment, not an electronic registration.",
  neuruppinSameNote: "When moving within Neuruppin, open the Wohnsitz page and the section “Ummeldung (Umzug) innerhalb der Gemeinde”.",
  neuruppinOtherNote: "When arriving in Neuruppin from another German municipality, open the Wohnsitz page and the “Anmeldung” section.",
  naumburgSameNote: "When moving within Naumburg, open the “Wohnsitz anmelden” page. The rule also applies to moves within Naumburg (Saale).",
  naumburgOtherNote: "When arriving in Naumburg from another German city, open the “Wohnsitz anmelden” page. The rule applies to arrivals from other cities.",
  naumburgLeaveNote: "If you are moving from Naumburg (Saale) abroad and no home remains in Germany, contact the Bürgerbüro and check how to submit the deregistration. Phone: 03445 273-362. Email: buergerbuero@naumburg-stadt.de.",
  merzigSameNote: "When moving within Merzig, open the Meldeangelegenheiten page and the “Wohnsitzummeldung” section.",
  merzigOtherNote: "When arriving in Merzig, open the Meldeangelegenheiten page and the “Wohnsitzanmeldung” section.",
  badHersfeldSameNote: "When moving within Bad Hersfeld, open appointment booking and choose “Ummeldung Wohnsitz innerhalb Bad Hersfeld”. The booking is an appointment, not an electronic reregistration.",
  badHersfeldOtherNote: "When arriving in Bad Hersfeld, open appointment booking and choose “Anmeldung Wohnsitz”. The booking is an appointment, not an electronic registration.",
  badHersfeldLeaveNote: "When leaving Bad Hersfeld with no remaining home in Germany, open the Bürgerbüro page and the “Abmeldung eines Wohnsitzes” button. The detail page applies to deregistration when moving abroad under § 17 (2) BMG. The Bürgerbüro, Am Markt 1, 36251 Bad Hersfeld, is responsible. Deregistering a Zweitwohnsitz and electronic Wohnsitzanmeldung are different acts.",
  placeLabel: {
    next: "In which town or municipality is your new home?",
    former: "In which German town or municipality was your previous home?",
  },
  situations: {
    same: {
      label: "I am moving to another home in the same town or municipality.",
      scope: "A move out of the current only home inside the same municipality.",
      advice: "After moving in, arrange the change of the registered address.",
    },
    other: {
      label: "I am moving to another town or municipality in Germany.",
      scope: "For this move out of the only home, registration in the new municipality is the first step.",
      advice: "Register the new address at the office of the new municipality.",
    },
    leave: {
      label: "I am moving abroad and no home will remain in Germany.",
      scope: "Deregistration of the current residence. This card does not register you in the destination country.",
      advice: "Deregister the current residence in Germany.",
    },
  },
  tasks: {
    register: {
      detail: "Section 17 (1) BMG: a person who moves into a dwelling registers with the registration office within two weeks after moving in (Einzug). Birello does not calculate a personal date.",
    },
    leave: {
      detail: "Section 17 (2) BMG: a person who moves out and does not take a new dwelling in Germany deregisters within two weeks after moving out (Auszug). Deregistration is possible at the earliest one week before Auszug. Birello does not calculate a personal date.",
    },
  },
  links: {
    online: {
      label: "Open the online service",
      note: "Online filing, public start screen. Nothing is submitted.",
    },
    appointment: {
      label: "Open the appointment",
      note: "Opens the appointment booking from the service page. No location is preselected and no appointment is submitted.",
    },
    confirmation: {
      label: "Open the housing-provider confirmation (PDF)",
      note: "PDF, German. Wohnungsgeberbestätigung zur Vorlage bei der Meldebehörde.",
    },
    registrationForm: {
      label: "Open the registration form (PDF)",
      note: "PDF, German. Anmeldung bei der Meldebehörde.",
    },
    abmeldungForm: {
      label: "Open the deregistration form (PDF)",
      note: "PDF, German. Meldeschein (Abmeldung bei der Meldebehörde).",
    },
    law: {
      label: "Open section 17 BMG",
      note: "The statute on registration and deregistration.",
    },
    several: {
      label: "Open section 21 BMG",
      note: "The statute on more than one dwelling.",
    },
  },
  offices: {
    berlin: {
      register: {
        office: "Network of Berlin Bürgerämter",
        note: "The page is titled “Wohnsitz - Alleinige Wohnung oder Hauptwohnung anmelden” (service 120686). It describes registration after Einzug, including a move.",
      },
      leave: {
        office: "Network of Berlin Bürgerämter",
        note: "The page is titled “Wohnsitz - Alleinige Wohnung oder Hauptwohnung abmelden” (service 356639). The earlier address of service 120335 is no longer available.",
      },
    },
    weiltingen: {
      register: {
        office: "Verwaltungsgemeinschaft Wilburgstetten – Bürgerbüro",
        note: "The page is titled “Wohnsitz, Anmeldung”. It also covers a move within the municipality.",
      },
      leave: {
        office: "Verwaltungsgemeinschaft Wilburgstetten – Bürgerbüro",
        note: "The page is titled “Wohnsitz, Abmeldung”. It applies when no new dwelling in Germany follows Auszug.",
      },
    },
    muenchen: {
      register: {
        office: "Bürgerbüros of the City of Munich",
        note: "The page is titled “Wohnsitzanmeldung” and also covers an Ummeldung within the city. The appointment and the Wohnungsgeberbestätigung belong to this page.",
      },
      leave: {
        office: "Bürgerbüro Orleansplatz",
        note: "The page is titled “Wohnsitz abmelden” and names Bürgerbüro Orleansplatz, Orleansstraße 50. The PDF is the deregistration Meldeschein.",
      },
    },
    hamburg: {
      register: {
        office: "Hamburg Service – Einwohnerangelegenheiten",
        note: "The page is titled “Umzug innerhalb Hamburgs melden”. It describes online registration and a visit to Hamburg Service by appointment.",
      },
      other: {
        office: "Hamburg Service – Einwohnerangelegenheiten",
        note: "The page is titled “Umzug nach Hamburg aus einem anderen Bundesland melden”. Registration is handled in Hamburg.",
      },
      leave: {
        office: "Hamburg Service – Einwohnerangelegenheiten",
        note: "The page is titled “Wohnung abmelden”. It applies when no other home remains in Germany. A visit by appointment or the deregistration form.",
      },
    },
  },
};

export const MOVE_COPY: Record<"de" | "sk" | "en", MoveCopy> = { de, sk, en };
