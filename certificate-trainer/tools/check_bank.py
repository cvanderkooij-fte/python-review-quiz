"""Check a Certificate Trainer question bank before publishing it.

Usage:
    python3 tools/check_bank.py banks/<bank-id>.js

Errors stop a bank from working correctly in the trainer; warnings point at
questions that work but are weaker for practising (no hint, no per-option
explanations, an unused topic). Exits with status 1 when there are errors.
"""
import collections
import json
import re
import sys

BANK_ID = re.compile(r'^[a-z0-9][a-z0-9-]{0,60}$')
PREFIX = 'window.TRAINER_BANKS = (window.TRAINER_BANKS || []).concat('


def load_banks(path):
    text = open(path, encoding='utf-8').read()
    start = text.find(PREFIX)
    if start < 0:
        raise ValueError(f'the file must contain: {PREFIX}[ ... ]);')
    body = text[start + len(PREFIX):].strip()
    if not body.endswith(');'):
        raise ValueError('the file must end with ]);')
    return json.loads(body[:-2])


def check(bank):
    errors, warnings = [], []
    bid = bank.get('id', '')
    if not BANK_ID.match(bid):
        errors.append(f'bank id {bid!r} must use lowercase letters, digits and dashes')
    if not bank.get('title'):
        errors.append('bank has no title')

    groups = {g.get('id') for g in bank.get('groups', [])}
    topics = bank.get('topics', [])
    topic_ids = [t.get('id') for t in topics]
    if not topics:
        errors.append('bank has no topics')
    for tid, n in collections.Counter(topic_ids).items():
        if n > 1:
            errors.append(f'topic id {tid!r} is used {n} times')
    for t in topics:
        if not t.get('name'):
            errors.append(f'topic {t.get("id")!r} has no name')
        if groups and t.get('group') not in groups:
            errors.append(f'topic {t.get("id")!r} refers to unknown group {t.get("group")!r}')

    type_ids = {t.get('id') for t in bank.get('types', [])}
    questions = bank.get('questions', [])
    if not questions:
        errors.append('bank has no questions')
    for qid, n in collections.Counter(q.get('id') for q in questions).items():
        if n > 1:
            errors.append(f'question id {qid!r} is used {n} times')

    per_topic = collections.Counter()
    for q in questions:
        qid = q.get('id', '?')
        opts = q.get('options', [])
        if q.get('topic') not in topic_ids:
            errors.append(f'{qid}: unknown topic {q.get("topic")!r}')
        per_topic[q.get('topic')] += 1
        if not q.get('q'):
            errors.append(f'{qid}: no question text')
        if not 2 <= len(opts) <= 6:
            errors.append(f'{qid}: needs 2 to 6 options, has {len(opts)}')
        if len(set(opts)) != len(opts):
            errors.append(f'{qid}: two options are identical')
        ans = q.get('answer')
        if not isinstance(ans, int) or not 0 <= ans < len(opts):
            errors.append(f'{qid}: answer must be the 0-based index of the correct option')
        why = q.get('why')
        if why is None:
            warnings.append(f'{qid}: no per-option explanations ("why")')
        elif len(why) != len(opts) or not all(why):
            errors.append(f'{qid}: "why" needs one non-empty explanation per option, in option order')
        if not q.get('hint'):
            warnings.append(f'{qid}: no hint')
        if not q.get('explain'):
            warnings.append(f'{qid}: no explanation ("explain")')
        if type_ids and q.get('type') not in type_ids:
            warnings.append(f'{qid}: type {q.get("type")!r} is not one of the bank\'s types, so the type filter skips it')
        if any(re.search(r'\b(all|none) of the above\b|\bboth [a-d] and [a-d]\b', o, re.I) for o in opts):
            warnings.append(f'{qid}: options are shuffled, so "all/none of the above" or "both A and B" will not make sense')

    for tid in topic_ids:
        if per_topic[tid] == 0:
            warnings.append(f'topic {tid!r} has no questions')
        elif per_topic[tid] < 3:
            warnings.append(f'topic {tid!r} has only {per_topic[tid]} questions; topic mastery needs at least 3 answers')

    spread = collections.Counter(q.get('answer') for q in questions)
    return errors, warnings, per_topic, spread


def main():
    if len(sys.argv) != 2:
        print(__doc__)
        sys.exit(2)
    try:
        banks = load_banks(sys.argv[1])
    except (OSError, ValueError) as e:
        print(f'ERROR: could not read the bank file: {e}')
        sys.exit(1)
    failed = False
    for bank in banks:
        errors, warnings, per_topic, spread = check(bank)
        print(f'Bank {bank.get("id")!r}: {len(bank.get("questions", []))} questions, {len(bank.get("topics", []))} topics')
        print('  correct-answer positions:', dict(sorted(spread.items(), key=lambda kv: str(kv[0]))))
        for e in errors:
            print('  ERROR  ', e)
        for w in warnings[:40]:
            print('  warning', w)
        if len(warnings) > 40:
            print(f'  ... and {len(warnings) - 40} more warnings')
        if not errors and not warnings:
            print('  OK')
        failed = failed or bool(errors)
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    main()
