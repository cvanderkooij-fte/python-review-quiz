# Het formaat van een vragenbank

De Certificate Trainer leest een bestand `<bank-id>.js` met precies deze vorm:

```js
window.TRAINER_BANKS = (window.TRAINER_BANKS || []).concat([ { ...de bank... } ]);
```

Het deel tussen `concat(` en `);` is geldige JSON: een lijst met één bankobject. De app voert
het bestand niet uit als code, maar leest het als gegevens. `scripts/maak_bank.py` schrijft
deze vorm voor je; je hoeft hem alleen met de hand te maken als je geen scripts kunt draaien.

De veldnamen zijn altijd Engels. De teksten (titels, vragen, antwoorden) mogen Nederlands of
Engels zijn.

## bank.json (de bank zonder vragen)

```json
{
  "id": "lean-six-sigma-yellow-belt",
  "title": "Lean Six Sigma Yellow Belt",
  "description": "Oefenvragen op basis van de syllabus: Lean-principes, verspilling, DMAIC en basistools.",
  "groups": [
    { "id": "lean", "name": "Lean" },
    { "id": "dmaic", "name": "DMAIC" }
  ],
  "topics": [
    { "id": "principes", "group": "lean", "name": "De vijf Lean-principes" },
    { "id": "verspilling", "group": "lean", "name": "De acht verspillingen" },
    { "id": "define", "group": "dmaic", "name": "Define" }
  ],
  "types": [
    { "id": "scenario", "label": "Scenario", "description": "pas de methode toe op een situatie uit de praktijk." },
    { "id": "theorie", "label": "Theorie", "description": "begrippen, rollen en definities." }
  ]
}
```

| Veld | Verplicht | Regels |
|---|---|---|
| `id` | ja | Kleine letters, cijfers en streepjes, begint met een letter of cijfer, maximaal 61 tekens. Nooit meer veranderen: de voortgang van gebruikers hangt eraan. Niet `python-review`, `prince2-foundation` of `prince2-7-foundation-exam-style`. |
| `title` | ja | Naam zoals die in de lijst Certificate verschijnt. |
| `description` | aanbevolen | Eén zin, verschijnt onder de lijst. |
| `groups` | nee | Delen waarin de onderwerpen vallen. Zonder groups staan alle onderwerpen in één lijst. |
| `topics` | ja | In syllabusvolgorde. Elk onderwerp: `id` (zelfde regels als bank-id), `group` (een group-id), `name`. |
| `types` | nee | Met twee of meer soorten verschijnt in de app een filter. Elke soort: `id`, `label`, `description` (begint met een kleine letter; de app zet "Label: " ervoor). |

## vragen-<deel>.json (een lijst vragen)

```json
[
  {
    "id": "verspilling-01",
    "topic": "verspilling",
    "type": "scenario",
    "q": "Op een afdeling liggen dossiers dagenlang op een stapel te wachten tot de volgende collega ze oppakt. Welke verspilling is dit vooral?",
    "options": ["Wachten", "Overproductie", "Transport", "Overbewerking"],
    "answer": 0,
    "hint": "Kijk naar wat er met de dossiers gebeurt terwijl er niemand aan werkt.",
    "why": [
      "Juist: het werk staat stil tot de volgende stap begint; dat is de verspilling wachten.",
      "Overproductie is meer of eerder maken dan nodig is; hier wordt niets extra gemaakt.",
      "Transport gaat over het verplaatsen van werk of materiaal, niet over stilstaan.",
      "Overbewerking is meer doen dan de klant vraagt; hier gebeurt juist niets."
    ],
    "explain": "Werk dat stilligt tussen twee stappen is de verspilling wachten, ook als niemand zelf zit te wachten."
  }
]
```

| Veld | Verplicht | Regels |
|---|---|---|
| `id` | ja | Uniek in de hele bank. Gebruik `<onderwerp-id>-01`, `-02`, enzovoort. |
| `topic` | ja | Een bestaand onderwerp-id. |
| `type` | als er types zijn | Een bestaand soort-id. |
| `q` | ja | De vraag. |
| `options` | ja | Bij voorkeur 4 antwoorden (2 tot 6 kan). Allemaal verschillend. |
| `answer` | ja | Positie van het juiste antwoord, **beginnend bij 0**: 0 = eerste antwoord, 3 = vierde. |
| `hint` | aanbevolen | Eén zin die helpt zonder het antwoord te verklappen. |
| `why` | aanbevolen | Precies één zin per antwoord, in dezelfde volgorde als `options`. |
| `explain` | aanbevolen | De les in 1-2 zinnen, getoond na het antwoorden. |
| `code` | nee | Alleen voor vragen met een codevoorbeeld; zet dan op bankniveau `"codeLanguage": "python"` (of een andere taal). |

Opmaak in teksten: `*schuin*`, `**vet**` en `` `code` `` worden in de app opgemaakt. HTML wordt
als gewone tekst getoond.

## Controles (als je geen script kunt draaien)

- Elk id is uniek; elk `topic` en `type` bestaat.
- `answer` is een geheel getal en wijst naar een bestaand antwoord.
- `why` heeft evenveel zinnen als er antwoorden zijn.
- Geen dubbele antwoorden binnen een vraag.
- Geen "alle bovenstaande", "geen van bovenstaande" of "zowel A als B": de app schudt de
  antwoorden, dus zulke verwijzingen kloppen dan niet meer.
- Elk onderwerp heeft minstens 3 vragen, liefst 8 of meer.
- Het juiste antwoord staat niet steeds op dezelfde positie.
