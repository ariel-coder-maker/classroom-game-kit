# Add your own questions

Each game keeps its questions in one plain file. You don't touch the engine. The fastest route is to hand an AI chatbot your lesson material plus the right file and ask it to fill the file in.

Any capable chatbot works. Claude, ChatGPT and Gemini all handle it; you need one that accepts file uploads, which the free tiers mostly do now. Claude Code or another coding agent is quicker still because it can open the folder and run the checker itself.

Whatever writes the questions, **read every one before a class sees it.** The AI will produce wrong answers that look right, and hints that give the answer away.

---

## Mini-games (easiest, start here)

Files: `minigames/banks/TEMPLATE.js` (blank), `minigames/QUESTION_BANK.md` (the rules), `minigames/banks/demo.js` (a finished example).

1. Upload those three files plus your worksheet, slides or unit plan.
2. Paste this:

```
I'm a teacher. Fill in TEMPLATE.js as a new question bank for my unit, using only the
material I've attached. Follow the rules in QUESTION_BANK.md exactly, and copy the style
of demo.js. Unit: [unit name]. Grade: [grade]. Lessons covered: [e.g. 1-6].
Give each item the lesson number it comes from. Hints must be a nudge or a question back
to the student, never the answer. Wrong choices should be mistakes students really make.
Give me the whole file back, ready to save as banks/[short_name].js.
```

3. Save what comes back as `minigames/banks/your_name.js`.
4. In `minigames/index.html`, add one line to the `UNITS` list:
   `{ bank: 'your_name', grade: 'Grade 7', name: 'Forces and motion' },`
5. Open `minigames/index.html`, pick your unit, play each game once.

---

## Outbreak Lab Escape

Files: `escape-room/content/demo.js` (the example, in plain words), `escape-room/build.js`.

1. Upload `content/demo.js` plus your lesson material for the term.
2. Paste this:

```
I'm a teacher. Write a new escape room content file in exactly the format of demo.js,
using only the material I've attached. Unit: [unit name]. Grade: [grade].
Keep the same seven rooms, pictures, hotspot positions and objects; change the room
names, story, questions, choices, hints and src. Each room's "word" must be capital
letters, one per question in that room (so four letters for four questions), and should
be a real word linked to the room's topic. "a" is the number of the right choice,
counting from 0. Each room also needs three backup questions in "bk".
Rewrite the "recap" section from what the class did and learned in my material.
Give me the whole file back.
```

3. Save it as `escape-room/content/your_name.js`.
4. Build it. With Node.js installed, open a terminal in the `escape-room` folder and run `node build.js your_name`. It tells you if a word is the wrong length or an answer number is off. (No Node? Ask the chatbot to "run the same checks build.js does" and fix what it finds, then ask it to produce `data/your_name.js` with the same scrambling build.js uses.)
5. Add a row for it in `escape-room/index.html` (copy the demo row, change `demo` to `your_name` twice).

The room pictures belong to the demo. If you change the topic a lot, swap in your own pictures and move the hotspots (`x`, `y`, `w`, `h` are percentages of the picture).

---

## Tides of Inquiry

This is the biggest file to fill: an island has a reading, people, monsters with questions, missions and logbook stops. Do one island at a time.

Files: `tides/courses/my_unit.js` (two blank islands, every gap marked TODO), `tides/courses/demo.js` (finished example; every island part is explained at the top).

1. Upload both files plus the material for **one lesson**.
2. Paste this:

```
I'm a teacher. In my_unit.js, fill in every TODO on island L01 using only the lesson
material I've attached. Use demo.js as the example of what good looks like and for what
each field means (the comment at the top lists them all). Do not move anything: keep
every position ([x, y]), map name and id exactly as they are. Write:
- a reading of 4-6 short paragraphs that the monsters' questions depend on
- what each person says (short lines, in character)
- each monster's intro (who it is, what it does, why it's here) and 2-3 questions on
  its own topic only, each with 4 choices, "a" = the right one counting from 0, and a hint
  that nudges without giving the answer
- logbook stops that turn my worksheet questions into short typed answers
Give me the whole file back.
```

3. Save it over `tides/courses/my_unit.js`.
4. Check it: `node tools/check_course.js my_unit` from the `tides` folder. It catches positions on walls, missing answers, two monsters asking the same question and leftover TODOs.
5. Play it: open `tides/index.html?course=my_unit&island=L01&quick=1` (quick makes the timers 3 seconds).

To add more islands, describe them in `courses/catalogue.js`, then run `node tools/new_island.js my_unit L05`. It places everything on walkable tiles for you and leaves TODOs for the words.

Rename `my_unit` to anything you like: the file name is what goes after `?course=`.
