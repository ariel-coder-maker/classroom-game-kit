# Classroom game kit

Browser games for your own lessons. Download the folder, swap in your questions (an AI chatbot can do most of that for you), and host it free. No logins, no student accounts, nothing to install for students.

I'm a middle school science teacher. I built these with AI over a few weeks in late 2026, play-tested them with my own classes, and changed them after each round of student feedback. Rough in places. They work.

There are three games, and each one is a folder you can use on its own.

| Game | What it is | How long | Folder |
|---|---|---|---|
| **Tides of Inquiry** | An island-hopping adventure. Every island is one lesson: a reading, monsters that quiz you on it, missions, a dungeon and a boss | 20–25 min per island | [`tides/`](tides/) |
| **Outbreak Lab Escape** | A team escape room. Six sealed rooms, a countdown, and the answers spell each door code | About 40 min | [`escape-room/`](escape-room/) |
| **Mini-games** | Quiz board, memory pairs, falling sort, sequence it. All four read one question bank | 5–10 min | [`minigames/`](minigames/) |

Open [`index.html`](index.html) to try all three with the demo content.

| A battle in Tides | The escape room's first room |
|---|---|
| ![Tides of Inquiry battle](docs/clips/tides_battle.gif) | ![Outbreak Lab Escape, room 1](docs/clips/escape_room.gif) |

More in [`docs/clips/`](docs/clips/): the unskippable reading and meeting Fizz, as GIF and MP4.

## What's in them

### Tides of Inquiry

- A reading students can't skip. It stays open for a set time, and until it's read every stone and monster says "I can't read this yet". The monsters then ask about it.
- Turn-based battles with HP bars. Each monster introduces itself before it asks anything, and only asks about its own topic. Wrong answers hurt Fizz, the companion, before they cost a heart.
- Fizz follows you between islands and levels up as you win.
- Mission types: put pieces in order, forge ionic compounds atom by atom (charges have to cancel), a Hooke's law spring puzzle, a Punnett square, a dichotomous key.
- Logbook stones where students type a short written answer. Each one stays open at least a minute.
- Houses you walk into, rooms that lead to other rooms, dungeons with locked doors.
- A gate only the teacher's code opens, so the class goes down into the dungeon together.
- Doors stay shut until the room is finished. No skipping ahead.
- Autosave. Close the tab, come back, carry on.
- A result code at the end; `teacher.html` turns a pile of pasted codes into stars, typed answers and a CSV. Optional: send everything to your own Google Form.
- Six looks (beach, underwater, sky islands, dinosaur jungle, inside a body, inside a cell), music made in the browser, radar arrows, projector mode, a calm mode with less motion, a touch pad for phones.

### Outbreak Lab Escape

- Teams of up to six on one laptop. Four questions per room; each right answer gives a letter of the door code.
- 4:00 per room. Every full minute late costs the team a member.
- A wrong answer adds 30 seconds and locks that question for 30 more, so guessing through the choices doesn't pay.
- Roles handed out at the start: Code Keeper, Note-taker, Planner, Strategist, Decider, Researcher.
- A recap slideshow for the projector before you play.
- Answers are scrambled in the files so students can't just open the page source. That's a speed bump, not security.

### Mini-games

- One question bank per unit feeds all four games. Narrow it to the lessons you've taught with `?lessons=1-4`.
- Projector mode on every game (press P).

## Make it yours

1. **Download.** Green "Code" button, then "Download ZIP". Unzip it.
2. **Play the demo.** Double-click `index.html`. Everything runs from the folder.
3. **Swap in your questions.** [docs/ADD_YOUR_QUESTIONS.md](docs/ADD_YOUR_QUESTIONS.md) has a prompt for each game you can paste into Claude, ChatGPT or Gemini along with your worksheet.
4. **Put it online.** [docs/HOST_IT.md](docs/HOST_IT.md) walks through GitHub Pages. Free, about ten minutes.
5. **Collect answers (optional).** [docs/COLLECT_ANSWERS.md](docs/COLLECT_ANSWERS.md) connects Tides to a Google Form you own.

Want to build your own from nothing instead? [docs/BUILD_FROM_SCRATCH.md](docs/BUILD_FROM_SCRATCH.md) is how these were made, in order, with the prompts.

## A few things to know

- **Check every question before students see it.** AI writes plausible wrong answers. So do tired teachers.
- **Have a plan B.** School wifi, old laptops, a blocked site. Keep a paper version of the same questions ready.
- **Nothing is collected unless you set it up.** Out of the box, nothing leaves the student's browser.
- **Students use a class nickname, not their name**, if you connect a form.

## Stay in the loop

New games and updates to this kit go out by email. [Sign up here](https://arieldahan.com/newsletter.html) and tick Learning games, or all of it.

## Licence

Code: MIT ([LICENSE](LICENSE)). Docs and demo questions: CC BY 4.0 ([LICENSE-CONTENT.md](LICENSE-CONTENT.md)): use them, change them, credit "Ariel Dahan, Classroom game kit". Third-party libraries, fonts and art keep their own licences, listed in [CREDITS.md](CREDITS.md).
