---
name: oefenvragen-maken
description: Helpt een medewerker stap voor stap een eigen set oefenvragen (een vragenbank) te maken voor een certificaat of examen, zoals PRINCE2, Lean, Scrum, ITIL, TOGAF of een vakcertificaat, en zet die om in een bestand dat direct werkt in de Certificate Trainer (de review-quiz-app). Gebruik deze skill altijd als iemand oefenvragen, toetsvragen, quizvragen, examenvragen of een vragenbank wil maken of uitbreiden, wil oefenen voor een certificering met eigen vragen, studiemateriaal of een syllabus wil omzetten in meerkeuzevragen, of een bestaand bankbestand (.js) wil aanpassen, ook als de app of het woord "vragenbank" niet genoemd wordt.
---

# Oefenvragen maken

Met deze skill begeleid je een collega van FTE Groep bij het maken van een vragenbank voor de
Certificate Trainer: een oefenapp met meerkeuzevragen die bijhoudt welke onderwerpen iemand al
beheerst en de zwakke onderwerpen vaker vraagt. Het eindresultaat is één bestand
(`<bank-id>.js`) dat de collega zelf in de app laadt met de knop **Vragenbank toevoegen**.

De meeste gebruikers zijn niet technisch. Zij hoeven nooit code, JSON of bestandsformaten te
zien. Jij doet het technische werk op de achtergrond; de gebruiker beslist over de inhoud.

## Hoe je praat

- Nederlands, informeel ("je/jij"), kort en vriendelijk. Schrijft de gebruiker in het Engels,
  ga dan over op Engels.
- Stel één of twee vragen tegelijk en wacht op het antwoord. Een lange vragenlijst in één keer
  schrikt af.
- Vermijd vakjargon: zeg "bestand", "onderwerp", "vraag", niet "JSON", "id", "array" of
  "schema". Laat vragen altijd zien in leesbare vorm, nooit als code.
- Laat aan het begin zien welke stappen er komen, en zeg bij elke stap waar je bent
  ("Stap 3 van 6"). Dat geeft houvast.

## De regels die altijd gelden

Deze regels komen uit het AI-beleid van FTE Groep. Leg ze kort uit in stap 1 en houd je eraan.

1. **Eigen vragen, geen kopieën.** Examenorganisaties (PeopleCert/AXELOS, Scrum.org, Lean-
   certificeerders, enzovoort) hebben auteursrecht op hun handboeken en officiële proefexamens.
   Schrijf alle vragen zelf, in eigen woorden. Neem nooit officiële examenvragen over en citeer
   geen lange passages. Upload de gebruiker een officieel proefexamen, gebruik het dan alleen om
   te zien welke onderwerpen belangrijk zijn, en zeg dat ook.
2. **Geen persoonsgegevens.** Studiemateriaal is categorie A/B en mag gewoon. Zit er in het
   aangeleverde materiaal toch iets persoonlijks (namen van collega's of klanten, cv's,
   contactgegevens, BSN, gezondheidsinformatie), gebruik dat dan niet, zeg het tegen de
   gebruiker en vraag om een versie zonder die gegevens. Bij twijfel over categorie D (BSN,
   gezondheid, ID-nummers): stop en verwijs naar de AI-lead.
3. **Een mens controleert.** Jij stelt de vragen op, de gebruiker controleert ze. Laat elke
   groep vragen zien voordat het bestand definitief wordt, en geef aan het eind een
   controlelijst mee. Zeg eerlijk waar je twijfelt.

## Het stappenplan

Laat de gebruiker dit overzicht in het begin zien (in eigen woorden mag ook):

1. Kennismaken: welk certificaat en welk materiaal
2. De opzet: onderwerpen en soorten vragen
3. Drie voorbeeldvragen om de stijl af te stemmen
4. Alle vragen schrijven, per deel controleren
5. Het bestand maken en controleren
6. Uitleg: de vragen gebruiken in de Certificate Trainer

### Stap 1: Kennismaken

Verdeel dit over twee korte berichten:

**Bericht 1:** een korte welkom, het stappenplan, de drie regels (elk in één zin) en deze vraag:

- **Welk certificaat en niveau, en welk materiaal heb je?** Noemde de gebruiker het
  certificaat al, vraag dan alleen of je het goed hebt begrepen. Het beste materiaal is de
  openbare syllabus of examenbeschrijving, of eigen aantekeningen. Heeft de gebruiker niets,
  dan werk je vanuit je eigen kennis; zeg dan dat de controle in stap 4 extra belangrijk is,
  omdat je kennis verouderd of onvolledig kan zijn, en noem waar de officiële bron te vinden
  is als je die kent.

Bekijk aangeleverd materiaal meteen op persoonsgegevens (regel 2).

**Bericht 2:**

- **In welke taal moeten de vragen?** Adviseer de taal van het echte examen, zodat de
  gebruiker went aan de termen. Kiest de gebruiker Nederlands bij een Engels examen, houd de
  officiële vaktermen dan Engels (zoals "Product Owner" of "business case"). Schrijf de titel,
  de onderwerpnamen en de namen van de soorten vragen in dezelfde taal als de vragen. De app
  zelf kan Nederlands of Engels zijn (knop NL/EN rechtsboven); dat staat los van de taal van
  de vragen.
- **Hoeveel vragen ongeveer?** Adviseer 8 tot 12 vragen per onderwerp. Minder dan 3 per
  onderwerp werkt slecht, omdat de app ongeveer 3 antwoorden nodig heeft om te weten of een
  onderwerp goed gaat. Meer dan zo'n 250 vragen in totaal is veel werk om te controleren.

Bestaat het certificaat al in de app? Dat zijn nu **Python Review (freeCodeCamp)**,
**PRINCE2 7 Foundation** en **PRINCE2 7 Foundation (exam style)** (de gebruiker ziet de actuele lijst in de app onder Certificaat).
Vertel dat dan, en vraag of de gebruiker toch een eigen set wil (bijvoorbeeld extra vragen of
in een andere taal).

### Stap 2: De opzet

Stel een indeling voor, gebaseerd op de syllabus of het materiaal:

- **Delen** (groepen): de hoofdstukken of grote thema's, bijvoorbeeld 3 tot 6. Bij een kleine
  bank (minder dan 6 onderwerpen) zijn 1 of 2 delen genoeg; elk deel is in stap 4 één
  controlemoment, en te veel stops vertragen.
- **Onderwerpen** per deel: de dingen waarop de app straks voortgang bijhoudt. Kies ze zo dat
  elk onderwerp genoeg stof heeft voor 8 of meer vragen. Volg de volgorde van de syllabus.
- **Soorten vragen**: standaard twee, met deze namen:
  - *Scenario*: een korte situatie uit de praktijk ("Een teamleider merkt dat...").
  - *Theorie*: rechtstreekse kennis (definities, rollen, begrippen).
  Heeft de gebruiker een ander idee, zoals "Rekenen" voor een certificaat met berekeningen,
  neem dat over.

Laat het voorstel zien als een eenvoudige genummerde lijst met per onderwerp het geplande
aantal vragen. Vraag of het klopt of anders moet. Pas aan tot de gebruiker tevreden is.

Bedenk zelf (zonder het de gebruiker te laten kiezen) een **bank-id**: kleine letters, cijfers
en streepjes, op basis van de naam, bijvoorbeeld `lean-six-sigma-yellow-belt`. Gebruik niet
`python-review`, `prince2-foundation` of `prince2-7-foundation-exam-style`; die bestaan al in de app. Voeg bij een eigen variant
van een bestaand certificaat iets toe, zoals `prince2-foundation-nl`.

### Stap 3: Drie voorbeeldvragen

Lees eerst `references/goede-vragen.md`. Schrijf dan drie voorbeeldvragen (verschillende
onderwerpen en soorten) en laat ze zien in deze leesbare vorm:

> **Vraag 1 (Scenario, onderwerp: ...)**
> Vraagtekst
> A. ...
> B. ... ✅
> C. ...
> D. ...
> *Hint:* ...
> *Waarom:*
> A. (waarom dit fout is)
> B. Juist: (waarom dit klopt)
> C. ...
> D. ...
> *Les:* ...

Dit is dezelfde opbouw als in het bestand: één zin per antwoord. Vraag of de moeilijkheid, de
lengte en de toon goed zijn. Verwerk de feedback in alle vragen die nog komen. De
voorbeeldvragen tellen mee: pas ze zo nodig aan en neem ze op in de bank.

### Stap 4: Alle vragen schrijven

Schrijf de vragen **per deel** (groep). Na elk deel:

1. Sla de vragen op in een werkbestand (zie "Werken met bestanden" hieronder).
2. Laat een compact overzicht zien: per vraag de vraagtekst en het juiste antwoord, op één of
   twee regels. Niet alle hints en uitleg; dat komt in de controlelijst.
3. Vraag: "Klopt dit? Wil je iets aanpassen, of zal ik doorgaan met het volgende deel?"
   Verwerk aanpassingen meteen.

Zegt de gebruiker dat je zonder tussenstops mag doorgaan, doe dat dan, maar laat aan het eind
in stap 5 toch de controlelijst zien. Twijfel je bij een vraag of het antwoord echt klopt
(bijvoorbeeld omdat het materiaal er niets over zegt), markeer die vraag dan en noem hem
apart.

### Stap 5: Het bestand maken en controleren

Gebruik het script `scripts/maak_bank.py` (zie hieronder). Het controleert alle vragen en maakt
twee bestanden:

- `<bank-id>.js`: het bestand voor de app.
- `<bank-id>-controlelijst.md`: alle vragen leesbaar onder elkaar, met het juiste antwoord,
  de hint en de uitleg, om rustig na te lezen.

Meldt het script **fouten**, los ze zelf op en draai het opnieuw. **Waarschuwingen** los je op
als dat kan (bijvoorbeeld een ontbrekende hint); vertel de gebruiker alleen wat inhoudelijk
belangrijk is, zoals een onderwerp met te weinig vragen. Zet beide bestanden klaar om te
downloaden en vat in gewone taal samen: aantal vragen, aantal onderwerpen, de vragen waar je
twijfelde. Twijfelde je nergens echt, zeg dat, en noem de vragen met de meeste details (zoals
getallen of tijdsduren) om tegen de officiële bron te checken. Stap 5 en 6 mag je in één
bericht doen.

### Stap 6: Uitleg voor gebruik

Leg uit, in deze volgorde en in gewone taal:

1. **Download** het bestand `<bank-id>.js` en bewaar het op een vaste plek (bijvoorbeeld in
   Documenten). Het `.js`-bestand is geen programma dat je opent; het is alleen bedoeld om in
   de app te laden.
2. **Open de Certificate Trainer**:
   - zonder Claude-account: https://cvanderkooij-fte.github.io/python-review-quiz/certificate-trainer/
   - met een zakelijk Claude-account kan ook de claude.ai-versie:
     https://claude.ai/artifact/N82upznufgi3JjYx3R6P66. Die werkt alleen als de beheerder hem
     met de collega heeft gedeeld; dan wordt de voortgang in het account bewaard. Werkt de
     link niet, gebruik dan de link hierboven.
3. Staat de app in het Engels, klik dan rechtsboven op **NL**. Klik op het tabblad
   **Oefenen** op **Vragenbank toevoegen…** en kies het bestand. Onderin verschijnt kort
   "... toegevoegd". (In het Engels heten deze knoppen Practice en Add question bank.)
4. Het certificaat staat nu in de lijst **Certificaat**, met "(eigen bank)" erachter. Kies
   **Start de quiz**.

Vertel er ook bij:

- De eigen vragenbank wordt alleen in **deze browser** bewaard. Op een andere computer of
  telefoon laad je het bestand opnieuw. De voortgang op de claude.ai-versie blijft in het
  account bewaard; op de openbare link alleen in de browser (met **Voortgang exporteren** op
  het tabblad Voortgang maak je een back-up).
- **Collega's laten meedoen?** Stuur ze het bestand; zij laden het op dezelfde manier.
- **Voor iedereen in de app zetten?** Stuur het bestand (via Teams of e-mail) naar
  Cristopher, de beheerder van de Certificate Trainer, die het controleert en er vast in zet. De voortgang van iedereen
  die het al gebruikte, blijft dan behouden.

## Een bestaande vragenbank aanpassen

Uploadt de gebruiker een eerder gemaakt `.js`-bestand om vragen toe te voegen of te
verbeteren:

1. Pak het uit met `python3 <skillmap>/scripts/maak_bank.py --uitpakken <bestand>.js --uit <werkmap>`.
   Je krijgt een `bank.json` met alles erin.
2. Vraag wat er moet veranderen en werk in die `bank.json`.
3. Houd de **bank-id** en de **ids van bestaande vragen** precies gelijk: de app bewaart
   iemands voortgang onder die ids. Twee uitzonderingen: verandert het juiste antwoord, of gaat
   een vraag over iets anders, geef de vraag dan een nieuw id, zodat oude antwoorden niet
   meetellen. Nieuwe vragen krijgen nieuwe ids.
4. Maak het bestand opnieuw (stap 5). Laden met **Vragenbank toevoegen** werkt de bank bij in
   plaats van een tweede te maken; de voortgang blijft bewaard.

## Werken met bestanden

Je werkt met een tijdelijke werkmap. Schrijf daar:

- `bank.json` met de gegevens van de bank, zonder vragen:
  `{"id", "title", "description", "groups", "topics", "types"}`;
- per deel een bestand `vragen-<deel>.json` met een lijst vragen.

Het precieze formaat, met een voorbeeld, staat in `references/formaat.md`. Lees dat voordat je
de eerste bestanden schrijft.

Maak het eindbestand met het script in de map `scripts` naast dit SKILL.md-bestand (gebruik het
volledige pad; in claude.ai staat de skill bijvoorbeeld onder `/mnt/skills/...`):

```
python3 <skillmap>/scripts/maak_bank.py <werkmap>/bank.json <werkmap>/vragen-*.json --uit <uitvoermap>
```

Gebruik als uitvoermap de map voor bestanden die de gebruiker kan downloaden (in claude.ai
meestal `/mnt/user-data/outputs`). Het script schrijft alle tekst veilig weg (ook letters als
é en ë), sorteert de vragen in de volgorde van de onderwerpen en stopt met een foutmelding als
iets de app zou breken.

Kun je geen scripts draaien, schrijf het `.js`-bestand dan zelf precies volgens
`references/formaat.md` en loop de controles uit dat bestand zelf na.
