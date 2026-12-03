# Een certificaat toevoegen aan de Certificate Trainer

De Certificate Trainer is één oefenpagina met meerdere vragenbanken, één per certificaat
(bijvoorbeeld PRINCE2 Foundation of Lean Six Sigma Yellow Belt). Collega's kiezen bovenaan het
tabblad Oefenen een certificaat. Ieders voortgang wordt per certificaat opgeslagen, in het eigen
claude.ai-account of (via de openbare link) in de eigen browser. Niemand anders kan die
voortgang zien, ook de eigenaar van de pagina niet.

De Engelse versie van deze handleiding staat in `BANK-GUIDE.md`.

Je kunt de trainer op twee manieren openen:

- **claude.ai-pagina** (voor collega's met een zakelijk Claude-account): de voortgang wordt
  opgeslagen in hun Claude-account en is op elk apparaat beschikbaar. Deel de pagina met hen via
  het menu Share, met het niveau "can use".
- **Openbare link** (geen account nodig):
  https://cvanderkooij-fte.github.io/python-review-quiz/certificate-trainer/
  De voortgang wordt alleen in die browser op dat apparaat opgeslagen. Met Voortgang exporteren en
  importeren op het tabblad Voortgang maak je een back-up of zet je de voortgang over naar een ander apparaat.
  Wie de browsergegevens wist, verliest de voortgang.

Iedereen kan ook zelf een bankbestand in de eigen browser laden, zonder de pagina te
veranderen: klik op het tabblad Oefenen op **Vragenbank toevoegen…** en kies het bestand. Het
verschijnt in de lijst Certificaat met "(eigen bank)" erachter en wordt alleen in die browser
bewaard. Collega's die niet technisch zijn, maken zo'n bestand met de Claude-skill
**oefenvragen maken** (in `skills/oefenvragen-maken`), die hen er stap voor stap doorheen
leidt.

De trainer is Nederlands of Engels: kies rechtsboven NL of EN. Standaard volgt hij de taal
van de browser. De vragen zelf blijven in de taal van de vragenbank. Deze handleiding legt uit hoe je een nieuwe vragenbank maakt,
controleert en voor iedereen aan de pagina toevoegt.

## Voordat je begint: regels voor de inhoud

- **Schrijf je eigen vragen.** Examenorganisaties zoals PeopleCert/AXELOS (PRINCE2) en de meeste
  Lean-certificeerders hebben het auteursrecht op hun handboeken en officiële proefexamens.
  Baseer vragen op de syllabus en je eigen kennis, en neem nooit officiële examenvragen of lange
  passages uit een handboek over.
- **Geen persoonsgegevens.** Studiemateriaal valt volgens het FTE AI-beleid onder categorie A/B
  en mag je vrij gebruiken. Houd namen, cv's, klantgegevens en andere persoonlijke informatie
  buiten een vragenbank.
- **Een mens controleert de bank.** Claude kan vragen opstellen, maar de eigenaar van de bank
  controleert elke vraag en elk antwoord voordat de bank wordt gepubliceerd.

## 1. Laat Claude de bank opstellen

Open een gesprek in Claude met je zakelijke account, voeg je eigen studieaantekeningen of de
openbare syllabus toe en gebruik deze prompt (vul de delen tussen haakjes in):

```
Maak een vragenbank voor de Certificate Trainer voor het certificaat [naam en niveau].
Bronmateriaal: de bijgevoegde [aantekeningen / syllabus]. Schrijf alle vragen zelf; neem geen
officiële examenvragen over. Schrijf de vragen in het [Nederlands / Engels].

Lever één bestand op met de naam banks/[bank-id].js, in precies dit formaat:
window.TRAINER_BANKS = (window.TRAINER_BANKS || []).concat([ { ...bank... } ]);

Het bankobject bevat: id (kleine letters, cijfers en streepjes), title, description (één
zin), groups (optioneel, lijst van {id, name}), topics (lijst van {id, group, name} in de
volgorde van de syllabus), types (optioneel, lijst van {id, label, description}, bijvoorbeeld
"scenario" en "theory") en questions.

Elke vraag: id (uniek, bijv. "principles-01"), topic (een topic-id), type (een type-id als er
types zijn), q (de vraag), options (4 antwoorden), answer (index van het juiste antwoord,
beginnend bij 0), hint (één zin die een duwtje geeft zonder het antwoord te verraden), why
(één zin per antwoord in dezelfde volgorde: waarom het juiste antwoord klopt en, bij elk fout
antwoord, de misvatting erachter), explain (een les van 1-2 zinnen).

Regels: precies één juist antwoord; foute antwoorden zijn geloofwaardige misvattingen; wissel
de positie van het juiste antwoord af; de antwoorden worden geschud, dus gebruik nooit "alle
bovenstaande", "geen van bovenstaande" of "zowel A als B"; zet termen die code of exacte namen
zijn tussen `backticks`; mik op minstens 8 vragen per topic. Wissel scenariovragen ("Een
projectmanager merkt dat...") af met directe kennisvragen.
```

De veldnamen (zoals `q`, `options` en `answer`) blijven altijd Engels; alleen de teksten mogen
Nederlands zijn.

## 2. Controleer de bank

Sla het bestand op in de map `banks/` en voer de checker uit vanuit de map
`certificate-trainer`:

```
python3 tools/check_bank.py banks/[bank-id].js
```

Los elke regel met `ERROR` op. Regels met `warning` werken wel, maar maken het oefenen minder
goed, zoals vragen zonder hint of topics met minder dan 3 vragen. De checker laat ook zien op
welke positie de juiste antwoorden staan; een erg scheve verdeling is een teken dat je ze meer
moet afwisselen.

Lees daarna zelf alle vragen door: is het gemarkeerde antwoord echt het enige juiste, en klopt
het met de huidige syllabus?

## 3. Voeg de bank toe aan de pagina

Voeg in `index.html` één regel toe naast de bestaande banken, in de volgorde waarin je de
certificaten wilt tonen:

```html
<script src="banks/python-review.js"></script>
<script src="banks/[bank-id].js"></script>
```

Werk daarna beide versies bij:

- **Openbare link:** commit en push het bankbestand en `index.html` naar GitHub. GitHub Pages
  bouwt de site binnen een paar minuten opnieuw. Let op: alles in de repository, dus ook elke
  vragenbank, is voor iedereen leesbaar.
- **claude.ai-pagina:** vraag Claude om de Certificate Trainer opnieuw te publiceren met het
  nieuwe bankbestand.
- **Skill:** zet het nieuwe bank-id in `BUILT_IN` in
  `skills/oefenvragen-maken/scripts/maak_bank.py` en in de lijst met bestaande certificaten in
  de `SKILL.md` ervan, en upload de skill opnieuw. Anders kan een collega een bank maken met
  een id dat de app al gebruikt, en dan weigert de app dat bestand.

Beide houden dezelfde link, en collega's zien het nieuwe certificaat zodra ze de pagina openen
of vernieuwen.

## Naslag: het bankformaat

```js
window.TRAINER_BANKS = (window.TRAINER_BANKS || []).concat([
  {
    "id": "prince2-foundation",
    "title": "PRINCE2 Foundation",
    "description": "Practice questions written from the PRINCE2 7 syllabus outline.",
    "groups": [ { "id": "core", "name": "Principles, practices and processes" } ],
    "topics": [ { "id": "principles", "group": "core", "name": "The seven principles" } ],
    "types": [
      { "id": "scenario", "label": "Scenario", "description": "apply the method to a project situation." },
      { "id": "theory", "label": "Theory", "description": "definitions, roles and terms." }
    ],
    "questions": [
      {
        "id": "principles-01",
        "topic": "principles",
        "type": "scenario",
        "q": "Halfway through a project, the expected benefits no longer outweigh the costs. Which principle says the project should be stopped?",
        "options": ["Ensure continued business justification", "Manage by exception", "Learn from experience", "Focus on products"],
        "answer": 0,
        "hint": "Think about which principle checks whether the project is still worth doing.",
        "why": [
          "Right: the project must remain desirable, viable and achievable; if not, it should be stopped.",
          "Manage by exception is about tolerances and escalation, not about whether the project is still worthwhile.",
          "Learning from experience is valuable, but it does not decide whether the project continues.",
          "Focus on products is about defining outputs, not about the business case."
        ],
        "explain": "Continued business justification is checked throughout the project, not only at the start."
      }
    ]
  }
]);
```

| Veld | Verplicht | Toelichting |
|---|---|---|
| `id` | ja | Kleine letters, cijfers en streepjes. Verander het nooit meer zodra collega's de bank gebruiken: de voortgang wordt onder dit id opgeslagen. |
| `title`, `description` | title wel | Getoond in de certificaatkeuze en op het tabblad Oefenen. |
| `groups` | nee | Deel topics in secties in, bijvoorbeeld hoofdstukken van de syllabus. Zonder groups staan alle topics in één lijst. |
| `topics` | ja | In de volgorde van de syllabus; het tabblad Voortgang volgt deze volgorde. |
| `types` | nee | Met twee of meer types verschijnt op het tabblad Oefenen een filter "Soort vraag". |
| `codeLanguage` | nee | Alleen voor banken met codevoorbeelden, bijv. `"python"`. Python-code krijgt kleuren; andere talen worden als platte tekst getoond. Codevoorbeelden horen in het veld `code` van een vraag. |
| vraag-`id` | ja | Uniek binnen de bank. Houd ids gelijk als je een vraag aanpast: de antwoordgeschiedenis wordt per id opgeslagen. |
| `options` | ja | 2 tot 6 antwoorden; collega's antwoorden met de toetsen 1 tot 6. |
| `why`, `hint`, `explain` | aanbevolen | Getoond na het antwoorden (why, explain) of op verzoek (hint). |

## Een bank later aanpassen

- Typefouten verbeteren of uitleg verduidelijken kan altijd.
- Verander je welk antwoord juist is, of herschrijf je een vraag zodat die iets anders toetst,
  geef de vraag dan een nieuw id, zodat oude antwoorden niet meetellen voor de nieuwe vraag.
- Een vraag verwijderen kan altijd; de geschiedenis van collega's voor die vraag wordt dan
  genegeerd.
- Voer na elke wijziging de checker opnieuw uit.
