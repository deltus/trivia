// ============================================================
//  QUESTIONS — the only file you need to edit to add content.
//
//  Each category has a name, a color (any CSS color) and a list
//  of questions. For each question:
//    q        the question text
//    answers  list of possible answers
//    correct  index of the right answer (0 = first one)
//
//  Tip: you can also manage questions visually at admin.html
//  and paste the exported text back into this file.
// ============================================================
window.QUESTION_BANK = [
  {
    category: "Science",
    color: "#22c55e",
    questions: [
      { q: "What planet is known as the Red Planet?", answers: ["Venus", "Mars", "Jupiter", "Mercury"], correct: 1 },
      { q: "What gas do plants absorb from the air?", answers: ["Oxygen", "Nitrogen", "Carbon dioxide", "Helium"], correct: 2 },
      { q: "What is the chemical symbol for gold?", answers: ["Gd", "Go", "Au", "Ag"], correct: 2 },
      { q: "How many bones are in the adult human body?", answers: ["186", "206", "226", "246"], correct: 1 },
      { q: "What is the hardest natural substance?", answers: ["Diamond", "Quartz", "Iron", "Granite"], correct: 0 },
      { q: "What part of the cell holds its DNA?", answers: ["Ribosome", "Membrane", "Nucleus", "Cytoplasm"], correct: 2 },
    ],
  },
  {
    category: "Geography",
    color: "#3b82f6",
    questions: [
      { q: "What is the capital of Australia?", answers: ["Sydney", "Melbourne", "Canberra", "Perth"], correct: 2 },
      { q: "Which is the longest river in the world?", answers: ["Amazon", "Nile", "Yangtze", "Mississippi"], correct: 1 },
      { q: "Which country has the most people?", answers: ["India", "China", "USA", "Indonesia"], correct: 0 },
      { q: "Mount Kilimanjaro is in which country?", answers: ["Kenya", "Tanzania", "Uganda", "Ethiopia"], correct: 1 },
      { q: "What is the smallest country in the world?", answers: ["Monaco", "Malta", "Vatican City", "San Marino"], correct: 2 },
      { q: "Which ocean is the largest?", answers: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: 3 },
    ],
  },
  {
    category: "History",
    color: "#f59e0b",
    questions: [
      { q: "In which year did World War II end?", answers: ["1943", "1945", "1947", "1950"], correct: 1 },
      { q: "Who was the first person to walk on the Moon?", answers: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "John Glenn"], correct: 2 },
      { q: "Which ancient civilisation built Machu Picchu?", answers: ["Aztec", "Maya", "Inca", "Olmec"], correct: 2 },
      { q: "The Great Wall was built mainly in which country?", answers: ["Japan", "China", "Mongolia", "Korea"], correct: 1 },
      { q: "Who painted the Mona Lisa?", answers: ["Michelangelo", "Raphael", "Leonardo da Vinci", "Donatello"], correct: 2 },
    ],
  },
  {
    category: "Sports",
    color: "#ef4444",
    questions: [
      { q: "How many players are on a soccer team on the field?", answers: ["9", "10", "11", "12"], correct: 2 },
      { q: "In which sport do you score a 'try'?", answers: ["Rugby", "Cricket", "Golf", "Tennis"], correct: 0 },
      { q: "How often are the Summer Olympics held?", answers: ["Every 2 years", "Every 3 years", "Every 4 years", "Every 5 years"], correct: 2 },
      { q: "What is the maximum score in a single game of ten-pin bowling?", answers: ["200", "250", "300", "350"], correct: 2 },
      { q: "Which country invented table tennis?", answers: ["China", "England", "Japan", "USA"], correct: 1 },
    ],
  },
  {
    category: "Entertainment",
    color: "#a855f7",
    questions: [
      { q: "How many strings does a standard guitar have?", answers: ["4", "5", "6", "8"], correct: 2 },
      { q: "Which instrument has 88 keys?", answers: ["Organ", "Piano", "Accordion", "Harp"], correct: 1 },
      { q: "What color do you get by mixing blue and yellow?", answers: ["Green", "Purple", "Orange", "Brown"], correct: 0 },
      { q: "How many sides does a hexagon have?", answers: ["5", "6", "7", "8"], correct: 1 },
      { q: "Which is the largest planet in our solar system?", answers: ["Saturn", "Neptune", "Jupiter", "Earth"], correct: 2 },
    ],
  },
];
