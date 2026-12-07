#!/usr/bin/env node
/* Turns a plain content file into the file the game reads.
     node build.js starter     reads content/starter.js, writes data/starter.js
     node build.js --all       every file in content/
   Write your rooms in content/<name>.js in plain words (see content/starter.js). This script scrambles the
   door words and answers so a student can't just read them in the page source. It is not security:
   anyone who knows JavaScript can unscramble them. It only stops casual peeking.
   Then open play.html?grade=<name>. */
const fs = require('fs'), path = require('path');
const enc = (s) => Buffer.from(s, 'utf8').toString('base64');
const rev = (s) => s.split('').reverse().join('');

function scrambleQ(q, where) {
  const out = Object.assign({}, q);
  if (!Array.isArray(q.c) || q.c.length < 2) throw new Error(where + ': needs at least two choices in c');
  if (!Number.isInteger(q.a) || q.a < 0 || q.a >= q.c.length) throw new Error(where + ': a must be the number of the right choice, counting from 0');
  out.k = 11 + 37 * q.a; delete out.a;
  if (q.typed) {
    // A typed question: students type the answer instead of picking. typed = every answer you accept.
    out.t = enc(rev(JSON.stringify(q.typed))); delete out.typed;
    if (!q.q0) out.q0 = q.q;
  }
  return out;
}

function build(name) {
  const src = path.join(__dirname, 'content', name + '.js');
  global.window = {}; delete require.cache[src]; require(src);
  const C = window.GAME_CONTENT; if (!C) throw new Error(src + ' must set window.GAME_CONTENT');
  const D = Object.assign({}, C);
  D.rooms = C.rooms.map((r, i) => {
    const where = 'room ' + (i + 1) + ' (' + r.name + ')';
    // One letter per question: four questions, four-letter word (the last room has three).
    if (!/^[A-Z]+$/.test(r.word || '') || r.word.length !== r.qs.length) throw new Error(where + ': word must be capital letters, one per question (' + r.qs.length + ')');
    const o = Object.assign({}, r); o.w = enc(rev(r.word)); delete o.word;
    o.qs = r.qs.map((q, j) => scrambleQ(q, where + ', question ' + (j + 1)));
    if (r.bk) o.bk = r.bk.map((q, j) => scrambleQ(q, where + ', backup question ' + (j + 1)));
    return o;
  });
  const out = '/* Built by build.js from content/' + name + '.js. Edit that file, not this one. */\nwindow.GAME_DATA = ' + JSON.stringify(D, null, 1) + ';\n';
  fs.writeFileSync(path.join(__dirname, 'data', name + '.js'), out);
  console.log('✓ data/' + name + '.js: ' + D.rooms.length + ' rooms, ' + D.rooms.reduce((n, r) => n + r.qs.length, 0) + ' questions');
}

const arg = process.argv[2];
if (!arg) { console.log('usage: node build.js starter | --all'); process.exit(2); }
const names = arg === '--all' ? fs.readdirSync(path.join(__dirname, 'content')).filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3)) : [arg];
let bad = 0;
names.forEach((n) => { try { build(n); } catch (e) { bad++; console.log('✗ ' + n + ': ' + e.message); } });
process.exit(bad ? 1 : 0);
