#!/usr/bin/env python3
"""Check a resource for repeated examples.

Two failures this catches:

  * A practice question that reuses a guide example's scenario. The student has
    just read the answer, so the question tests recall rather than transfer.
  * Consecutive questions set in the same context, which makes a set feel
    monotonous even when the maths differs.

Only the *scenario* is compared — the numbers in the question statement, not the
intermediate values in a worked solution, and not small integers, which are
unavoidable in fraction arithmetic.

    python3 tools/check-variety.py content/fractions
"""
import json, re, sys, pathlib

STOP = set("""a an the and or of in on to for is are was were be been with by at from as that this
these those it its if then than so but not no nor can could would should what which who whom you
your we our they their i me my one two three four five six seven eight nine ten first second
each every both all any some many much more most less least same different other another now
here there when where how why work works working out make makes made produce produces producing
produced question questions answer answers simplify far will go try units unit value values
number numbers write written given gives give per over under up down costs cost say says said
student right wrong slope axis axes drawn either together come comes along moving moves move
also what worth find solve written form into between about year month week day
value values worth paying paid pays spend spent cost costs""".split())

DISTINCTIVE = 10          # numbers below this are too common to mean anything

def words(text):
    text = re.sub(r'\$[^$]*\$', ' ', text)
    text = re.sub(r'[^A-Za-z ]', ' ', text).lower()
    return {w for w in text.split() if len(w) > 3 and w not in STOP}

def scenario_numbers(text):
    """Numbers big enough to identify a scenario."""
    text = re.sub(r'\\d?frac\{(\d+)\}\{(\d+)\}', r' \1 \2 ', text)
    text = re.sub(r'(\d),(?=\d{3}\b)', r'\1', text)      # 3,200 is one number, not two
    return {int(n) for n in re.findall(r'(?<![\w.])(\d{1,6})(?![\w.])', text)
            if int(n) >= DISTINCTIVE}

def guide_examples(guide):
    """Each '### Example ...' section, bounded by the next heading, and only the
    question statement within it — not the worked solution's intermediate values."""
    out = []
    blocks = re.split(r'^###\s+', guide, flags=re.M)[1:]
    for b in blocks:
        title = b.splitlines()[0].strip()
        if not title.lower().startswith('example'):
            continue
        body = re.split(r'^##\s+', b, flags=re.M)[0]
        m = re.search(r'\*\*Question:\*\*(.*?)(?=\*\*Step|\*\*Setting|$)', body, re.S)
        statement = m.group(1) if m else body[:400]
        out.append((title, scenario_numbers(statement), words(statement)))
    return out

def topic_words(bank):
    """Words every item shares because they name the nugget itself."""
    out = set()
    for t in [bank.get('title', '')] + [p.get('title', '') for p in bank.get('parts', [])]:
        out |= words(t)
    out |= words(' '.join(bank.get('commonWords', [])))
    return out

def main(folder):
    folder = pathlib.Path(folder)
    bank = json.loads((folder / 'items.json').read_text(encoding='utf-8'))
    guide = (folder / 'guide.md').read_text(encoding='utf-8')
    examples = guide_examples(guide)
    topic = topic_words(bank)

    rank = {'easy': 0, 'medium': 1, 'hard': 2}
    items = sorted(bank['items'], key=lambda i: rank[i['level']])
    problems = []

    for it in items:
        nums, ctx = scenario_numbers(it['prompt']), words(it['prompt']) - topic
        for title, enums, ectx in examples:
            if len(nums & enums) >= 2:
                problems.append("%s reuses the numbers %s from the guide's '%s'"
                                % (it['id'], sorted(nums & enums), title))
            elif nums and nums == enums:
                problems.append("%s has the same scenario numbers as '%s'" % (it['id'], title))
            elif len(ctx & ectx) >= 2 and (nums & enums):
                problems.append("%s shares context %s and a number with '%s'"
                                % (it['id'], sorted(ctx & ectx), title))

    for a, b in zip(items, items[1:]):
        shared = (words(a['prompt']) & words(b['prompt'])) - topic
        if shared:
            problems.append("%s and %s run consecutively and share context %s"
                            % (a['id'], b['id'], sorted(shared)))

    for i, a in enumerate(items):
        for b in items[i + 1:]:
            shared = scenario_numbers(a['prompt']) & scenario_numbers(b['prompt'])
            if len(shared) >= 2:
                problems.append("%s and %s share the numbers %s" % (a['id'], b['id'], sorted(shared)))

    seen = {}
    for it in items:
        key = (it['accept'][0], it['part'])
        if key in seen:
            problems.append("%s and %s give the same answer '%s' within the same part"
                            % (seen[key], it['id'], key[0]))
        seen[key] = it['id']

    print("%s — %d items, %d worked examples in the guide" % (folder, len(items), len(examples)))
    if problems:
        print("\n%d thing(s) to look at:" % len(problems))
        for p in problems:
            print("  !", p)
        return 1
    print("No repeated scenarios found.")
    return 0

if __name__ == '__main__':
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else 'content/fractions'))
