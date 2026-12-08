"""Maak en controleer een vragenbank voor de Certificate Trainer.

Gebruik:
    python3 maak_bank.py bank.json vragen-1.json [vragen-2.json ...] --uit <map>
        Voegt de bank en de vragen samen, controleert alles en schrijft
        <bank-id>.js (voor de app) en <bank-id>-controlelijst.md (om na te lezen).

    python3 maak_bank.py --uitpakken <bestand>.js --uit <map>
        Pakt een bestaand bankbestand uit naar <map>/bank.json (met vragen), om aan te passen.
        Daarna weer bouwen met: python3 maak_bank.py <map>/bank.json --uit <map>

Fouten (FOUT) breken de app en moeten worden opgelost; het script schrijft dan niets.
Waarschuwingen (let op) werken wel, maar maken het oefenen minder goed.
"""
import argparse
import collections
import json
import os
import re
import sys

PREFIX = 'window.TRAINER_BANKS = (window.TRAINER_BANKS || []).concat('
ID_RE = re.compile(r'^[a-z0-9][a-z0-9-]{0,60}$')
# Banks that are built into the trainer. Keep in sync with certificate-trainer/index.html
# (see BANK-GUIDE.md): a bank file with one of these ids is refused by the app.
BUILT_IN = {'python-review', 'prince2-foundation', 'prince2-7-foundation-exam-style'}
LETTERS = 'ABCDEF'


def load_json(path):
    with open(path, encoding='utf-8-sig') as f:
        return json.load(f)


def read_bank_file(path):
    text = open(path, encoding='utf-8-sig').read().strip()
    if PREFIX in text:
        body = text[text.index(PREFIX) + len(PREFIX):].rstrip()
        body = re.sub(r'\)\s*;?\s*$', '', body)
        data = json.loads(body)
    else:
        data = json.loads(text)
    banks = data if isinstance(data, list) else [data]
    if len(banks) != 1:
        raise ValueError(f'het bestand bevat {len(banks)} banken; verwacht 1')
    return banks[0]


def check(bank):
    errors, warnings = [], []
    bid = bank.get('id', '')
    if not isinstance(bid, str) or not ID_RE.match(bid):
        errors.append(f'bank-id {bid!r}: gebruik kleine letters, cijfers en streepjes')
    elif bid in BUILT_IN:
        errors.append(f'bank-id {bid!r} bestaat al in de app; kies een andere, bijv. {bid}-nl')
    if not bank.get('title'):
        errors.append('de bank heeft geen titel (title)')
    if not bank.get('description'):
        warnings.append('de bank heeft geen omschrijving (description)')

    groups = bank.get('groups') or []
    group_ids = [g.get('id') for g in groups]
    for gid, n in collections.Counter(group_ids).items():
        if n > 1:
            errors.append(f'deel-id {gid!r} komt {n} keer voor')
    topics = bank.get('topics') or []
    topic_ids = [t.get('id') for t in topics]
    if not topics:
        errors.append('de bank heeft geen onderwerpen (topics)')
    for tid, n in collections.Counter(topic_ids).items():
        if n > 1:
            errors.append(f'onderwerp-id {tid!r} komt {n} keer voor')
    for t in topics:
        if not isinstance(t.get('id'), str) or not ID_RE.match(t.get('id', '')):
            errors.append(f'onderwerp-id {t.get("id")!r}: gebruik kleine letters, cijfers en streepjes')
        if not t.get('name'):
            errors.append(f'onderwerp {t.get("id")!r} heeft geen naam')
        if groups and t.get('group') not in group_ids:
            errors.append(f'onderwerp {t.get("id")!r} hoort bij een onbekend deel {t.get("group")!r}')

    types = bank.get('types') or []
    type_ids = {t.get('id') for t in types}
    for t in types:
        if not t.get('label'):
            errors.append(f'soort {t.get("id")!r} heeft geen label')

    questions = bank.get('questions') or []
    if not questions:
        errors.append('de bank heeft geen vragen')
    for qid, n in collections.Counter(q.get('id') for q in questions).items():
        if n > 1:
            errors.append(f'vraag-id {qid!r} komt {n} keer voor')
    for text, n in collections.Counter((q.get('q') or '').strip().lower() for q in questions).items():
        if text and n > 1:
            warnings.append(f'dezelfde vraagtekst komt {n} keer voor: {text[:60]!r}')

    per_topic = collections.Counter()
    for q in questions:
        qid = q.get('id') or '?'
        opts = q.get('options') or []
        if not q.get('id'):
            errors.append('een vraag heeft geen id')
        if q.get('topic') not in topic_ids:
            errors.append(f'{qid}: onbekend onderwerp {q.get("topic")!r}')
        per_topic[q.get('topic')] += 1
        if not q.get('q'):
            errors.append(f'{qid}: geen vraagtekst')
        if not isinstance(opts, list) or not 2 <= len(opts) <= 6:
            errors.append(f'{qid}: heeft 2 tot 6 antwoorden nodig, heeft er {len(opts) if isinstance(opts, list) else 0}')
            opts = []
        if any(not isinstance(o, str) or not o.strip() for o in opts):
            errors.append(f'{qid}: een antwoord is leeg')
        if len({str(o).strip().lower() for o in opts}) != len(opts):
            errors.append(f'{qid}: twee antwoorden zijn gelijk')
        ans = q.get('answer')
        if not isinstance(ans, int) or isinstance(ans, bool) or not 0 <= ans < len(opts):
            errors.append(f'{qid}: answer moet de positie van het juiste antwoord zijn, beginnend bij 0')
        why = q.get('why')
        if why is None:
            warnings.append(f'{qid}: geen uitleg per antwoord (why)')
        elif not isinstance(why, list) or len(why) != len(opts) or not all(why):
            errors.append(f'{qid}: why moet precies één zin per antwoord hebben, in dezelfde volgorde')
        if not q.get('hint'):
            warnings.append(f'{qid}: geen hint')
        if not q.get('explain'):
            warnings.append(f'{qid}: geen les (explain)')
        if types and q.get('type') not in type_ids:
            warnings.append(f'{qid}: soort {q.get("type")!r} bestaat niet, dus het filter slaat deze vraag over')
        if any(re.search(r'\b(all|none) of the above\b|\bboth [a-d] and [a-d]\b|(alle|geen van( de)?) (boven|hier)staande|zowel [a-d] als [a-d]', str(o), re.I) for o in opts):
            warnings.append(f'{qid}: de app schudt de antwoorden, dus "alle/geen van bovenstaande" of "zowel A als B" klopt dan niet')

    for tid in topic_ids:
        if per_topic[tid] == 0:
            warnings.append(f'onderwerp {tid!r} heeft geen vragen; het verschijnt dan niet in de app')
        elif per_topic[tid] < 3:
            warnings.append(f'onderwerp {tid!r} heeft maar {per_topic[tid]} vragen; de app heeft er minstens 3 nodig om de voortgang te bepalen')

    spread = collections.Counter(q.get('answer') for q in questions if isinstance(q.get('answer'), int))
    if questions and spread and max(spread.values()) > 0.5 * len(questions) and len(questions) >= 8:
        warnings.append('het juiste antwoord staat bij meer dan de helft van de vragen op dezelfde positie')
    return errors, warnings, per_topic


def order_questions(bank):
    order = {t.get('id'): i for i, t in enumerate(bank.get('topics') or [])}

    def key(q):
        m = re.search(r'(\d+)$', str(q.get('id', '')))
        return (order.get(q.get('topic'), 999), int(m.group(1)) if m else 0, str(q.get('id')))
    bank['questions'] = sorted(bank.get('questions') or [], key=key)


def write_js(bank, path):
    body = json.dumps([bank], ensure_ascii=True, indent=1)
    with open(path, 'w', encoding='ascii') as f:
        f.write(PREFIX + body + ');\n')


def write_review(bank, path):
    topics = bank.get('topics') or []
    groups = {g.get('id'): g.get('name') for g in bank.get('groups') or []}
    types = {t.get('id'): t.get('label') for t in bank.get('types') or []}
    lines = [f'# Controlelijst: {bank.get("title")}', '',
             f'{len(bank["questions"])} vragen in {len(topics)} onderwerpen. Lees elke vraag na: '
             'is het juiste antwoord (✅) echt het enige juiste, en klopt het met de officiële bron '
             '(syllabus, handboek of je studiemateriaal)?', '']
    current_group = object()
    n = 0
    for t in topics:
        qs = [q for q in bank['questions'] if q.get('topic') == t.get('id')]
        if not qs:
            continue
        if groups and t.get('group') != current_group:
            current_group = t.get('group')
            lines += [f'## {groups.get(current_group, current_group)}', '']
        lines += [f'### {t.get("name")} ({len(qs)} vragen)', '']
        for q in qs:
            n += 1
            kind = f' ({types[q["type"]]})' if q.get('type') in types else ''
            lines.append(f'**{n}.{kind} {q.get("q")}**  ')
            for i, o in enumerate(q.get('options') or []):
                mark = ' ✅' if i == q.get('answer') else ''
                lines.append(f'{LETTERS[i]}. {o}{mark}  ')
            if q.get('hint'):
                lines.append(f'*Hint:* {q["hint"]}  ')
            why = q.get('why') or []
            for i, w in enumerate(why):
                lines.append(f'*{LETTERS[i]}:* {w}  ')
            if q.get('explain'):
                lines.append(f'*Les:* {q["explain"]}  ')
            lines.append(f'<sub>id: {q.get("id")}</sub>')
            lines.append('')
    with open(path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('bestanden', nargs='*', help='bank.json gevolgd door een of meer vragenbestanden')
    ap.add_argument('--uit', required=True, help='map voor de uitvoer')
    ap.add_argument('--uitpakken', metavar='BESTAND', help='een bestaand .js-bankbestand uitpakken')
    args = ap.parse_args()
    os.makedirs(args.uit, exist_ok=True)

    if args.uitpakken:
        try:
            bank = read_bank_file(args.uitpakken)
        except (OSError, ValueError) as e:
            print(f'FOUT: kan {args.uitpakken} niet lezen: {e}')
            sys.exit(1)
        out = os.path.join(args.uit, 'bank.json')
        with open(out, 'w', encoding='utf-8') as f:
            json.dump(bank, f, ensure_ascii=False, indent=1)
        print(f'Uitgepakt naar {out}: bank {bank.get("id")!r}, {len(bank.get("questions") or [])} vragen.')
        return

    if not args.bestanden:
        ap.error('geef bank.json en de vragenbestanden op, of gebruik --uitpakken')
    try:
        bank = load_json(args.bestanden[0])
        if not isinstance(bank, dict):
            raise ValueError('bank.json moet één bank bevatten (een object), geen lijst')
        bank = dict(bank)
        bank['questions'] = list(bank.get('questions') or [])
        for path in args.bestanden[1:]:
            data = load_json(path)
            if isinstance(data, dict):
                data = data.get('questions', [])
            if not isinstance(data, list):
                raise ValueError(f'{path} moet een lijst vragen bevatten')
            bank['questions'] += data
    except (OSError, ValueError) as e:
        print(f'FOUT: kan de invoer niet lezen: {e}')
        sys.exit(1)

    order_questions(bank)
    errors, warnings, per_topic = check(bank)
    names = {t.get('id'): t.get('name') for t in bank.get('topics') or []}
    print(f'Bank {bank.get("id")!r} ({bank.get("title")}): {len(bank["questions"])} vragen, {len(bank.get("topics") or [])} onderwerpen')
    for tid, name in names.items():
        print(f'  {per_topic[tid]:3d}  {name}')
    for e in errors:
        print('  FOUT    ', e)
    for w in warnings[:50]:
        print('  let op  ', w)
    if len(warnings) > 50:
        print(f'  ... en nog {len(warnings) - 50} waarschuwingen')
    if errors:
        print(f'{len(errors)} fout(en): er is niets geschreven. Los ze op en draai het script opnieuw.')
        sys.exit(1)

    js = os.path.join(args.uit, f'{bank["id"]}.js')
    review = os.path.join(args.uit, f'{bank["id"]}-controlelijst.md')
    write_js(bank, js)
    write_review(bank, review)
    print(f'Klaar: {js}')
    print(f'       {review}')


if __name__ == '__main__':
    main()
