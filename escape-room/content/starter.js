/* Outbreak Lab Escape: your content. Every question below is a placeholder; replace them (by hand, or with an AI using AI_PROMPTS.md).
   Copy this file to content/<your-name>.js, change the words, then run: node build.js <your-name>
   Each room: a name, the door word (one capital letter per question), a picture, hotspots (x, y, w, h are percent of the picture),
   four questions (qs) and three backup questions (bk) used if a team is stuck.
   Each question: q the question, c the choices, a the number of the right choice counting from 0, hint, src where it came from.
   Add typed: ["answer", "other spelling"] to make students type the answer instead of picking (q0 is the wording shown with choices). */
window.GAME_CONTENT = {
 "grade": "Starter",
 "gradeLabel": "Your class name here",
 "unit": "Your unit title here",
 "story": "Something escaped from the research wing. The facility is sealed, and six locked doors stand between your team and the exit. Each room holds evidence from what you studied this term. Solve it, unscramble the code, and get out before the infection spreads.",
 "rule": "Use only your own worksheets and class work. No AI, no web search, no other teams.",
 "recap": {
  "soi": "The big idea of your unit, in one sentence.",
  "opener": "Before the outbreak: what do you remember? For each stop, name one thing the class actually DID.",
  "stops": [
   {
    "title": "Topic 1",
    "lessons": "Lesson 1",
    "did": [
     "Something the class did",
     "Another thing the class did"
    ],
    "learned": [
     "Something the class learned",
     "Another thing the class learned"
    ]
   },
   {
    "title": "Topic 2",
    "lessons": "Lesson 2",
    "did": [
     "Something the class did",
     "Another thing the class did"
    ],
    "learned": [
     "Something the class learned",
     "Another thing the class learned"
    ]
   },
   {
    "title": "Topic 3",
    "lessons": "Lesson 3",
    "did": [
     "Something the class did",
     "Another thing the class did"
    ],
    "learned": [
     "Something the class learned",
     "Another thing the class learned"
    ]
   },
   {
    "title": "Topic 4",
    "lessons": "Lesson 4",
    "did": [
     "Something the class did",
     "Another thing the class did"
    ],
    "learned": [
     "Something the class learned",
     "Another thing the class learned"
    ]
   },
   {
    "title": "Topic 5",
    "lessons": "Lesson 5",
    "did": [
     "Something the class did",
     "Another thing the class did"
    ],
    "learned": [
     "Something the class learned",
     "Another thing the class learned"
    ]
   },
   {
    "title": "Topic 6",
    "lessons": "Lesson 6",
    "did": [
     "Something the class did",
     "Another thing the class did"
    ],
    "learned": [
     "Something the class learned",
     "Another thing the class learned"
    ]
   }
  ]
 },
 "rooms": [
  {
   "name": "Quarantine Lab · Topic 1",
   "lessons": "Lesson 1",
   "image": "assets/rooms/room-01-biomechanics.jpg",
   "word": "CODE",
   "clue": {
    "label": "Clipboard on the wall",
    "x": 90.3,
    "y": 36.8,
    "w": 5.8,
    "h": 15,
    "text": "A clue for this room: what it covers and where to look. Not a question."
   },
   "door": {
    "label": "Sealed door and keypad",
    "x": 68,
    "y": 25,
    "w": 21,
    "h": 52
   },
   "qs": [
    {
     "obj": "Skeleton arm holding a dumbbell",
     "card": "Evidence file 1",
     "x": 19.5,
     "y": 37,
     "w": 12,
     "h": 43,
     "q": "Room 1, question 1: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "See-saw lever with hanging weights",
     "card": "Evidence file 2",
     "x": 39.8,
     "y": 49.5,
     "w": 17.4,
     "h": 26,
     "q": "Room 1, question 2: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Model of the upper-arm muscles",
     "card": "Evidence file 3",
     "x": 31.6,
     "y": 35,
     "w": 6.8,
     "h": 38,
     "q": "Room 1, question 3: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Plaster foot on tiptoe",
     "card": "Evidence file 4",
     "x": 59,
     "y": 48,
     "w": 6.8,
     "h": 30,
     "q": "Room 1, question 4: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    }
   ],
   "bk": [
    {
     "q": "Room 1, backup question 1: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "q": "Room 1, backup question 2: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "q": "Room 1, backup question 3: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    }
   ]
  },
  {
   "name": "Test Hall · Topic 2",
   "lessons": "Lesson 2",
   "image": "assets/rooms/room-02-motion.jpg",
   "word": "LOCK",
   "clue": {
    "label": "Whistle on a hook",
    "x": 91,
    "y": 21.5,
    "w": 4,
    "h": 40,
    "text": "A clue for this room: what it covers and where to look. Not a question."
   },
   "door": {
    "label": "Sealed door and keypad",
    "x": 73,
    "y": 15,
    "w": 17.5,
    "h": 58
   },
   "qs": [
    {
     "obj": "Sprint starting blocks",
     "card": "Evidence file 1",
     "x": 58,
     "y": 74,
     "w": 17,
     "h": 17,
     "q": "Room 2, question 1: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Light gates on tripods",
     "card": "Evidence file 2",
     "x": 36.7,
     "y": 48,
     "w": 6.5,
     "h": 22,
     "q": "Room 2, question 2: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Silver stopwatch",
     "card": "Evidence file 3",
     "x": 8,
     "y": 53,
     "w": 9.2,
     "h": 20,
     "q": "Room 2, question 3: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Running shoe",
     "card": "Evidence file 4",
     "x": 44.5,
     "y": 83,
     "w": 9.5,
     "h": 9,
     "q": "Room 2, question 4: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    }
   ],
   "bk": [
    {
     "q": "Room 2, backup question 1: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "q": "Room 2, backup question 2: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "q": "Room 2, backup question 3: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    }
   ]
  },
  {
   "name": "Power Workshop · Topic 3",
   "lessons": "Lesson 3",
   "image": "assets/rooms/room-03-circuits.jpg",
   "word": "OPEN",
   "clue": {
    "label": "Open toolbox",
    "x": 34,
    "y": 49,
    "w": 16.5,
    "h": 12,
    "text": "A clue for this room: what it covers and where to look. Not a question."
   },
   "door": {
    "label": "Sealed door and keypad",
    "x": 63,
    "y": 22,
    "w": 17.5,
    "h": 40
   },
   "qs": [
    {
     "obj": "Battery pack with crocodile leads",
     "card": "Evidence file 1",
     "x": 22.2,
     "y": 59,
     "w": 6.2,
     "h": 10,
     "q": "Room 3, question 1: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Circuit board with two bulbs",
     "card": "Evidence file 2",
     "x": 3,
     "y": 67,
     "w": 20,
     "h": 19,
     "q": "Room 3, question 2: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Bicycle with a front lamp",
     "card": "Evidence file 3",
     "x": 3.6,
     "y": 40,
     "w": 23,
     "h": 26,
     "q": "Room 3, question 3: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Copper coil and bar magnet",
     "card": "Evidence file 4",
     "x": 30,
     "y": 61,
     "w": 13.6,
     "h": 14,
     "q": "Room 3, question 4: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    }
   ],
   "bk": [
    {
     "q": "Room 3, backup question 1: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "q": "Room 3, backup question 2: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "q": "Room 3, backup question 3: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    }
   ]
  },
  {
   "name": "Heat Bench · Topic 4",
   "lessons": "Lesson 4",
   "image": "assets/rooms/room-04-resistance.jpg",
   "word": "GATE",
   "clue": {
    "label": "Open fuse box",
    "x": 62,
    "y": 25,
    "w": 8.4,
    "h": 14,
    "text": "A clue for this room: what it covers and where to look. Not a question."
   },
   "door": {
    "label": "Sealed door and keypad",
    "x": 79.5,
    "y": 10,
    "w": 18,
    "h": 60
   },
   "qs": [
    {
     "obj": "Glowing electric heater",
     "card": "Evidence file 1",
     "x": 56,
     "y": 52,
     "w": 23,
     "h": 21,
     "q": "Room 4, question 1: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Two analog meters",
     "card": "Evidence file 2",
     "x": 23,
     "y": 64.5,
     "w": 15.4,
     "h": 14,
     "q": "Room 4, question 2: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Pencil-shaded strips on paper",
     "card": "Evidence file 3",
     "x": 63.6,
     "y": 73.6,
     "w": 24.4,
     "h": 16,
     "q": "Room 4, question 3: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Yellow multimeter and probes",
     "card": "Evidence file 4",
     "x": 4.7,
     "y": 74,
     "w": 15.6,
     "h": 21,
     "q": "Room 4, question 4: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    }
   ],
   "bk": [
    {
     "q": "Room 4, backup question 1: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "q": "Room 4, backup question 2: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "q": "Room 4, backup question 3: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    }
   ]
  },
  {
   "name": "Blue Vault · Topic 5",
   "lessons": "Lesson 5",
   "image": "assets/rooms/room-05-refinery.jpg",
   "word": "KEYS",
   "clue": {
    "label": "Beakers of blue solution",
    "x": 3.6,
    "y": 19.5,
    "w": 15.6,
    "h": 14.5,
    "text": "A clue for this room: what it covers and where to look. Not a question."
   },
   "door": {
    "label": "Sealed vault door and keypad",
    "x": 69,
    "y": 26,
    "w": 18,
    "h": 36
   },
   "qs": [
    {
     "obj": "Tank with two copper plates",
     "card": "Evidence file 1",
     "x": 8,
     "y": 54.7,
     "w": 24.7,
     "h": 30,
     "q": "Room 5, question 1: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Stack of copper sheets",
     "card": "Evidence file 2",
     "x": 56.3,
     "y": 72,
     "w": 18.5,
     "h": 16,
     "q": "Room 5, question 2: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Balance with a copper plate",
     "card": "Evidence file 3",
     "x": 77.8,
     "y": 71,
     "w": 18.4,
     "h": 17.6,
     "q": "Room 5, question 3: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Tray of grey sludge",
     "card": "Evidence file 4",
     "x": 1.5,
     "y": 84,
     "w": 22,
     "h": 15,
     "q": "Room 5, question 4: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    }
   ],
   "bk": [
    {
     "q": "Room 5, backup question 1: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "q": "Room 5, backup question 2: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "q": "Room 5, backup question 3: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    }
   ]
  },
  {
   "name": "Exit Wing · Topic 6",
   "lessons": "Lesson 6",
   "image": "assets/rooms/room-06-bionics.jpg",
   "word": "EXIT",
   "clue": {
    "label": "Mannequin hand with a pencil strip",
    "x": 85.4,
    "y": 58,
    "w": 12.4,
    "h": 26,
    "text": "A clue for this room: what it covers and where to look. Not a question."
   },
   "door": {
    "label": "Final exit door and keypad",
    "x": 68.9,
    "y": 22,
    "w": 16,
    "h": 48
   },
   "qs": [
    {
     "obj": "Neuron model in a glass case",
     "card": "Evidence file 1",
     "x": 46,
     "y": 30.5,
     "w": 20.5,
     "h": 25.5,
     "q": "Room 6, question 1: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Heart monitor",
     "card": "Evidence file 2",
     "x": 17,
     "y": 47.5,
     "w": 11,
     "h": 15.6,
     "q": "Room 6, question 2: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Sensor pad and coiled cable",
     "card": "Evidence file 3",
     "x": 58.9,
     "y": 72,
     "w": 21.5,
     "h": 11,
     "q": "Room 6, question 3: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Robotic prosthetic hand",
     "card": "Evidence file 4",
     "x": 4.4,
     "y": 31,
     "w": 10.4,
     "h": 34,
     "q": "Room 6, question 4: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    }
   ],
   "bk": [
    {
     "q": "Room 6, backup question 1: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "q": "Room 6, backup question 2: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "q": "Room 6, backup question 3: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    }
   ]
  },
  {
   "name": "The Vault",
   "lessons": "Every topic",
   "image": "assets/rooms/room-06-bionics.jpg",
   "vault": true,
   "word": "WIN",
   "clue": {
    "label": "Mannequin hand with a pencil strip",
    "x": 85.4,
    "y": 58,
    "w": 12.4,
    "h": 26,
    "text": "A clue for this room: what it covers and where to look. Not a question."
   },
   "door": {
    "label": "Final exit door and keypad",
    "x": 68.9,
    "y": 22,
    "w": 16,
    "h": 48
   },
   "qs": [
    {
     "obj": "Vault lock 1",
     "card": "Vault lock 1",
     "x": 46,
     "y": 30.5,
     "w": 20.5,
     "h": 25.5,
     "q": "Room 7, question 1: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Vault lock 2",
     "card": "Vault lock 2",
     "x": 17,
     "y": 47.5,
     "w": 11,
     "h": 15.6,
     "q": "Room 7, question 2: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    },
    {
     "obj": "Vault lock 3",
     "card": "Vault lock 3",
     "x": 58.9,
     "y": 72,
     "w": 21.5,
     "h": 11,
     "q": "Room 7, question 3: write your question here.",
     "c": [
      "The right answer (a: 0 picks this one)",
      "A wrong answer students really give",
      "Another common mistake",
      "A third wrong answer"
     ],
     "a": 0,
     "hint": "A nudge or a question back to the student. Never the answer.",
     "src": "Where to look, e.g. Lesson 2 worksheet, question 3"
    }
   ]
  }
 ]
};
