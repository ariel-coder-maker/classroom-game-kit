# Add your questions

All four games read one question bank per unit: a single file in `banks/`. The kit ships `banks/starter.js`, full of placeholders ("Word 1", "Question 1…") so every game runs and you can see where things go.

| Game | Uses |
|---|---|
| Quiz board | `mcq`, `terms`, `statements`, `numeric` |
| Memory pairs | `terms` (at least 6) |
| Falling sort | `groups` and `statements` |
| Sequence it | `sequences` |

You don't need every kind. A game that's missing what it needs says so on its title screen.

## The quick way: hand it to an AI

1. Upload `banks/TEMPLATE.js`, `QUESTION_BANK.md` and your material for the unit (or just the lessons so far).
2. Paste this, with the brackets filled in:

```
I'm a teacher. Fill in TEMPLATE.js as a question bank for my unit, using only the
material I've attached. Follow the rules in QUESTION_BANK.md exactly.
Class: [grade and subject]. Unit: [title]. Lessons covered: [e.g. 1-6].
Give every item the lesson number it comes from. I'd like roughly:
- 4 multiple-choice questions per lesson (mcq)
- 10-15 key words with short meanings (terms)
- 2 sorting sets with 2-3 groups and 4+ items each (groups)
- 2-3 processes with 4-8 steps in order (sequences)
- 8 true/false statements, half false, each with a short why (statements)
- a few calculations if the unit has any (numeric)
Hints nudge; they never give the answer. Wrong choices are mistakes students really
make. Card text stays short: about six words. Set id to "[short_name]".
Give me the whole file back.
```

3. Save it as `banks/short_name.js` (no spaces). The `id` inside must match.
4. **Read every item yourself.**
5. In `index.html`, find the `UNITS` list near the bottom and add a line:
   `{ bank: 'short_name', grade: 'Grade 7', name: 'Forces and motion' },`
6. Open `index.html`, pick your unit, and play each game once.

## Links for students

- One game on one unit: `quiz-board/index.html?bank=short_name`
- Only some lessons: add `&lessons=1-4`
- Projector mode: add `&mode=projector`, or press P in the game

Add to the bank as you teach. Lessons you haven't reached yet stay out of the games as long as you use `&lessons=`.
