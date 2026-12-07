# Change the look

The mini-games are drawn with code and styled with one stylesheet, so there are no pictures to replace. Changing the look means changing colours, fonts and a few words.

## Colours

Everything reads its colours from `art/tokens.css`, under `:root`. Change the colour codes there and all four games follow. Projector mode has its own lighter set further down the same file.

```
Here is art/tokens.css from my classroom games. Change the colours to [my school's
colours: navy #1b2a4a and gold #f2b705], keeping enough contrast for a projector
(text at least 4.5:1 against its background). Change both the normal set and the
projector set. Don't rename any variables. Give me the whole file back.
```

## Fonts

Three fonts are bundled in `art/fonts/` so nothing loads from the internet (school networks often block Google Fonts). To use another, add its `.woff2` file there and change the `@font-face` lines at the top of `art/tokens.css`. Pick fonts with an open licence (SIL Open Font Licence is the usual one) and add a line to `CREDITS.md`.

## Names and places

Each game has a host and a place on its title screen ("Pip's tide pools", "Old Saw's galley"). They're in the line that starts `id:` near the bottom of each `game.js`. Change `place` and `host` to fit your class.

## Falling sort

This one is built with Phaser and draws its cards and pots in `falling-sort/game.js`. Ask an AI for small changes ("make the cards rounder and the pots wider"), one at a time, and play it after each.
