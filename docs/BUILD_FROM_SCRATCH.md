# Build your own from scratch

You don't need this page to use the kit. It's for teachers who want to make a different game, or understand how these came about.

The short history. The first one, Lab 9 Lockdown, was a one-file escape room built in about 20 minutes during a workshop at the AIFE conference in Bangkok on 31 October 2026. It worked well enough that a zombie version for end-of-term review followed (Outbreak), then the mini-games, then the island adventure. Every one was built by describing what I wanted to an AI coding assistant (Claude), playing the result, and telling it what was wrong. I didn't write the code by hand. I did play every version and I did put it in front of students, which is where most of the useful changes came from.

## The rules that made them work

Ten things learned the hard way, in rough order of how much they matter.

1. **Pick the job before the genre.** A game is a hook (curious about what's coming), practice (lots of short questions, replayable), review (covers every lesson) or a low-load lesson (runs without you explaining anything). Decide which first.
2. **The questions come from your course.** Your worksheets, your slides, your textbook. Not the AI's general knowledge. Every question carries a source ("Lesson 8 worksheet, question 3") so a stuck student knows where to look.
3. **Wrong answers are real mistakes.** "The desk changed size", "the filter catches the salt". A good wrong answer teaches something when a student picks it.
4. **Hints nudge, then point, never tell.** First a question back to the student, then where to look. Make hints cost something (time, a life) so they're a choice.
5. **Make guessing a bad strategy.** A time penalty or a locked question after a wrong answer, plus a backup question so the same one doesn't come straight back.
6. **Pressure, but recoverable.** A visible clock. Going over time turns it red; it doesn't end the game. Slow students still finish.
7. **Teams get jobs.** Roles that rotate stop one fast student doing everything.
8. **The ending points forward.** The last screen says what the unit is really about, or what comes next.
9. **Works anywhere.** One `index.html` that opens from a USB stick, no network calls during play, readable on a phone and a projector. Play it start to finish at phone width before a class sees it.
10. **The engine never holds questions.** Content lives in its own file. That one rule is why this kit exists: a new class means a new content file, not a new game.

## How to start your own

You need an AI that can write and edit files. Claude Code, Cursor, or a chat assistant where you paste code back and forth (slower, but it works).

**Step 1: a single-file prototype.** Ask for the smallest version that teaches something.

```
Build a single HTML file escape room for my Grade 8 class on [topic]. Five locks.
Each lock is a question from the material I've attached; the answers give a code.
A 20-minute timer that turns red and counts up when time runs out instead of ending.
Two-level hints: a vague nudge, then where to look. A wrong answer adds 30 seconds.
It must work offline from a file and be readable on a phone and a projector.
Put all the questions in one object at the top of the file so I can swap them later.
```

**Step 2: play it, then complain specifically.** "The timer is too small on the projector." "Students click through all four answers; lock a question for 30 seconds after a wrong one." Small, concrete fixes, one round at a time.

**Step 3: split content from engine.** Once it works, ask: "Move every question, word and hint into `content.js`. The engine file should contain no questions at all."

**Step 4: put it in front of students.** Have a paper backup. Watch where they get stuck and what they try to cheat. Ask them what was boring. My students asked for multiplayer in the first play-test. Not built yet, but I would never have thought of it.

**Step 5: write down your rules.** Keep a short design file and tell the AI to read it before every change, so later fixes don't undo earlier decisions.

## What to watch for

- **AI invents things.** Facts, page numbers, apparatus you don't have. Check every question.
- **Copied games.** Ask for an original world, not a copy of a famous game; it's better for you and for the students.
- **Art licences.** Use art you made, code-drawn art, or packs with a clear free licence (Kenney's packs are CC0). Keep a credits file from day one.
- **Student data.** Don't collect names. Class nicknames and result codes do the job.
