# Add your questions

The game ships with seven rooms, their pictures and their clickable objects, and placeholder questions ("Room 1, question 1: write your question here"). You replace the words in `content/starter.js`, then run one command that builds the file the game reads.

Each room has four questions (the last room has three) plus three backups that replace a question after a wrong answer. Each right answer gives a letter; the letters spell the door word. It works best as an end-of-term review: one room per topic, every question from something the class actually did.

## The quick way: hand it to an AI

1. Upload `content/starter.js` and your material for the term (unit plan, worksheets, slides).
2. Paste this, with the brackets filled in:

```
I'm a teacher. Rewrite starter.js as an escape room for my class, using only the
material I've attached. Class: [grade and subject]. Unit: [title].
Keep the same seven rooms, pictures, hotspot positions (x, y, w, h), obj and card
names. Change: grade, gradeLabel, unit, story, rule, the recap, each room's name
(keep the part before the dot), lessons, clue text, word, and every question.
Rules:
- One room per topic, in the order we taught them. The last room mixes everything.
- Each room's "word" is capital letters, one per question in that room (4 letters
  for 4 questions, 3 in the last room), and is a real word linked to the topic.
- Each question has 4 choices; "a" is the number of the right one, counting from 0.
  Wrong choices are mistakes students really make.
- Each room needs 3 backup questions in "bk", same rules. The last room has none.
- "hint" nudges or asks a question back. It never gives the answer.
- "src" says where to look, e.g. "Lesson 4 worksheet, question 2".
- The recap: for each topic, what the class did and what they learned, from my material.
Give me the whole file back.
```

3. Save it as `content/starter.js` (or a new name like `content/grade8_energy.js`).
4. **Read every question yourself.** AI gets things wrong in convincing ways.
5. Build it. With Node.js installed, open a terminal in this folder and run:
   `node build.js starter` (or your file's name). It stops with a clear message if a word is the wrong length or an answer number is off, and writes `data/starter.js`.
   No Node? Ask the AI: "Check every word has one letter per question and every a points at a real choice, then produce data/starter.js exactly as build.js would." Paste build.js in so it knows how.
6. Open `index.html` and play the whole thing once. Then run the Term review on the projector to check the recap.

## Typed answers

Add `typed: ["respiration", "aerobic respiration"]` to a question to make students type instead of pick. List every answer you'll accept. Numbers match within 1 %.

## A second class

Make another content file (`content/grade7_forces.js`), build it, and add a row to `index.html`: copy the existing row and change `starter` to your name in both links. Each class plays `play.html?grade=grade7_forces`.

## Settings

At the top of `engine.js`:

| Setting | Now | What it does |
|---|---|---|
| `ROOM_SECONDS` | 240 | Time per room (4:00) |
| `LOSS_EVERY` | 60 | Late by this many seconds loses one team member |
| `PENALTY` | 30 | Seconds added for a wrong answer |
| `LOCK` | 30 | Seconds a question stays locked after a wrong answer (only when a room has no backups left) |
| `TEAM` | 6 | Team size |
| `ROLES` | Code Keeper, Note-taker… | Team jobs, rotated every two right answers |
| `BEATS` | story lines | What appears between rooms |

The answers are scrambled in `data/` so a student can't just read them in the page source. It's a speed bump, not security.
