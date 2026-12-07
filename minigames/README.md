# Mini-games

Four short games that all read one question bank per unit. Open [`index.html`](index.html) to pick a unit and a game.

| Game | Folder | Good for |
|---|---|---|
| Quiz board | `quiz-board/` | The whole class on the projector. Teams pick a lesson and a value; another team can steal a miss for half |
| Memory pairs | `memory-pairs/` | Key words and meanings. 6, 8 or 10 pairs, with a two-player mode |
| Sequence it | `sequence-it/` | Putting the steps of a process in order. Right steps lock in |
| Falling sort | `falling-sort/` | Steering cards into the right group, or true/false rounds. Built with Phaser 4 |

Your questions go in `banks/<name>.js`. Copy `banks/TEMPLATE.js`, fill it in, add one line to the `UNITS` list in
`index.html`, and every game can use it. [`QUESTION_BANK.md`](QUESTION_BANK.md) explains every kind of item.

Add `?lessons=1-4` to any game's link to use only those lessons. Press P for projector mode.
