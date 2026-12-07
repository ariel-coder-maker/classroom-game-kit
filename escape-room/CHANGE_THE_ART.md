# Change the art

The game comes with seven room pictures in `assets/rooms/` (a lab, a test hall, a workshop, a heat bench, a vault, an exit wing and the final vault). They were made with Google Gemini. You can keep them for any topic: the questions don't have to match the objects in the picture, though it's more fun when they do.

## Swap a room's picture

1. Make or find a picture. **Landscape, 1376 × 768 or anything with the same shape (16:9 is close enough).** JPG under about 300 KB keeps it quick on school wifi.
2. Put it in `assets/` (any subfolder) and point the room at it in your content file: `"image": "assets/my_rooms/greenhouse.jpg"`.
3. Move the hotspots. Every question sits on an object in the picture, and so do the clue and the door. Each has `x`, `y`, `w`, `h`: the left edge, top edge, width and height of the clickable box, **in percent of the picture**. `x: 50, y: 50` is the middle.
4. Rename the objects (`obj`) so the label students see matches what's in the picture.
5. Rebuild: `node build.js starter`, then open the game and hover over each object to check the box sits on it.

The easy way to get the numbers right is to give the picture to an AI that can see images:

```
Here is a 1376 x 768 picture for one room of my escape room. Find 6 clearly separate
objects in it: 4 for questions, 1 small one for a clue, and 1 door or exit. For each,
give a short name and a box as percentages of the picture: x (left edge), y (top edge),
w (width), h (height). Boxes must not overlap. Answer as JSON in this shape:
{"door": {...}, "clue": {...}, "objects": [{"obj": "...", "x": 0, "y": 0, "w": 0, "h": 0}]}
```

Then paste the result into the room in your content file (door → `door`, clue → `clue`, each object → one question's `obj`, `x`, `y`, `w`, `h`).

## Making room pictures with AI

Any image tool works (Gemini, ChatGPT, Midjourney, Adobe Firefly). This prompt gets pictures in the same style as the ones included:

```
A wide 16:9 digital painting of [a greenhouse research room] in an abandoned,
quarantined science facility. Teal and green lighting, dark and slightly eerie but
not gory, suitable for 12-year-olds. Clear, separate objects students could click:
[a watering can, a shelf of seed trays, a thermometer, a soil sample]. A sealed metal
door with a keypad on one side. No text, no people, no blood.
```

Ask for one picture per room and keep the style words the same each time so the rooms look like one building.

## Colours, fonts and sound

- `style.css`: every colour and font. The green accent is `#5dfc9a`.
- `music.js`: the soundtrack and sound effects are generated in the browser (no audio files). Teams can mute with the speaker button.
- The story text between rooms is `BEATS` at the top of `engine.js`; the opening story is `story` in your content file.

Whatever art you add, put a line in `CREDITS.md`: the file, who made it, how, and the licence.
