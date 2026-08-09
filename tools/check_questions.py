#!/usr/bin/env python3
"""Schema gate for the question corpus (answer-generation refactor).

Fails (exit 1) on anything that would break the learner experience:

  * unknown question type
  * numeric question without a usable numeric answer
  * numeric `accept` entries that are not numbers
  * self-marked question (short/derivation) with no model answer or solution
    to mark against
  * question with a mark scheme but no marks, or marks <= 0
  * legacy mc whose answer index is out of range, or whose patterns array
    length disagrees with choices (the pre-existing check.py rule)
  * a converted (free-response) question that still carries `choices`,
    which would mean an option list survived a conversion
  * duplicate question keys

Advisories (exit 0) for things worth knowing but not breaking:
  * free-response question with no explicit mark scheme
  * legacy mc still present (these are tracked in the conversion log)
"""
import sys, os, json
from collections import Counter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from question_tools import (ROOT, iter_html_quizzes, qkey, ALL_TYPES, FREE_TYPES)


def main():
    problems, advisories = [], []
    seen = set()
    counts = Counter()

    for path, d in iter_html_quizzes():
        rel = os.path.relpath(path, ROOT)
        qid = d.get('id') or rel
        for i, q in enumerate(d.get('questions', [])):
            key = qkey(qid, i)
            if key in seen:
                problems.append(f'{rel}: duplicate question key {key}')
            seen.add(key)

            t = q.get('type', 'mc')
            counts[t] += 1
            if t not in ALL_TYPES:
                problems.append(f'{rel}: {key} unknown type "{t}"')
                continue

            marks = q.get('marks')
            if marks is not None and (not isinstance(marks, (int, float)) or marks <= 0):
                problems.append(f'{rel}: {key} marks must be a positive number, got {marks!r}')
            if q.get('markScheme') and marks is None:
                problems.append(f'{rel}: {key} has a mark scheme but no marks')

            if t == 'numeric':
                if not isinstance(q.get('answer'), (int, float)):
                    problems.append(f'{rel}: {key} numeric answer missing/not a number')
                acc = q.get('accept')
                if acc is not None:
                    if not isinstance(acc, list) or not all(isinstance(x, (int, float)) for x in acc):
                        problems.append(f'{rel}: {key} accept[] must be a list of numbers')
                if q.get('choices'):
                    problems.append(f'{rel}: {key} converted to numeric but still carries choices[]')

            elif t in ('short', 'derivation'):
                if not (q.get('model') or q.get('solution') or q.get('explain')):
                    problems.append(f'{rel}: {key} self-marked but has nothing to mark against '
                                    '(no model/solution/explain)')
                if q.get('choices'):
                    problems.append(f'{rel}: {key} converted to {t} but still carries choices[]')
                if not q.get('markScheme'):
                    advisories.append(f'{rel}: {key} {t} has no explicit mark scheme')

            elif t == 'mc':
                ch = q.get('choices') or []
                a = q.get('answer')
                if not isinstance(a, int) or not (0 <= a < len(ch)):
                    problems.append(f'{rel}: {key} mc answer index out of range')
                pats = q.get('patterns')
                if pats is not None and len(pats) != len(ch):
                    problems.append(f'{rel}: {key} patterns length != choices length')
                advisories.append(f'{rel}: {key} still legacy multiple choice')

    total = sum(counts.values())
    free = sum(counts[t] for t in FREE_TYPES)
    print(f'questions: {total} — ' + ', '.join(f'{k} {v}' for k, v in sorted(counts.items())))
    if total:
        print(f'free-response share: {free}/{total} = {100 * free / total:.1f}%')

    legacy_adv = [a for a in advisories if 'still legacy' in a]
    other_adv = [a for a in advisories if 'still legacy' not in a]
    if other_adv:
        print(f'\n{len(other_adv)} advisory warning(s):')
        for a in other_adv[:20]:
            print('  ~', a)
        if len(other_adv) > 20:
            print(f'  … and {len(other_adv) - 20} more')
    if legacy_adv:
        print(f'\n{len(legacy_adv)} legacy multiple-choice question(s) remain '
              '(tracked in docs/question-conversion-log.json)')

    if problems:
        print(f'\n{len(problems)} PROBLEM(S):')
        for p in problems:
            print('  ✗', p)
        sys.exit(1)
    print('\nquestion schema clean.')


if __name__ == '__main__':
    main()
