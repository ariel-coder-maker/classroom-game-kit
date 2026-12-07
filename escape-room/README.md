# Outbreak Lab Escape

A team escape room for end-of-term review. Teams of up to six crowd around one laptop. Seven rooms in a quarantined lab, four questions in each; every right answer gives a letter, and the letters spell the code for the next door. A 4:00 clock per room, 30 seconds added for a wrong answer, and the question swaps for a new one so guessing through the choices gets you nowhere.

**It comes empty.** The pictures, objects, timer, music and team roles are all in. The questions are placeholders. You add yours.

![Room 1, filled with a real class's questions](clips/escape_room.gif)

## Start here

1. Double-click `index.html`, then Play, to see how it runs (with placeholder questions).
2. [ADD_QUESTIONS.md](ADD_QUESTIONS.md): write your rooms, with an AI prompt to copy, then build.
3. [CHANGE_THE_ART.md](CHANGE_THE_ART.md): new room pictures (and a prompt to make them), moving the clickable objects, colours.
4. [HOST_IT.md](HOST_IT.md): put it online free.

## Running it in class

- Show **Term review** (`recap.html?grade=starter`) on the projector first: what the class did and learned, topic by topic. Ten minutes.
- Then each team opens **Play** on its laptop and types a team name. Roles are handed out on screen and rotate every two right answers.
- About 40 minutes all told. Going over time doesn't end the game: the clock turns red and the team loses members, but they still finish.
- At the end teams can print an escape pass.

## Files

| File | What it is | Edit it? |
|---|---|---|
| `content/starter.js` | Your rooms, questions and recap, in plain words | **Yes** |
| `build.js` | Turns `content/<name>.js` into `data/<name>.js` (`node build.js starter`) | Run it |
| `data/` | What the game reads. Answers are scrambled | No, rebuild instead |
| `assets/rooms/` | The seven room pictures | Swap them if you like |
| `index.html` | The class list | Add a row per class |
| `engine.js`, `music.js`, `play.html`, `recap.html`, `style.css` | The game | Settings at the top of `engine.js` |

## Stay in the loop

New games and updates to this kit go out by email. [Sign up here](https://arieldahan.com/newsletter.html) and tick Learning games, or all of it.
