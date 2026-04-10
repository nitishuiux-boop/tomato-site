export const FACTS = [
  { emoji: '🧬', color: 'red',    title: 'Fruit or Veggie?',    text: 'Botanically a FRUIT. Legally a vegetable (US Supreme Court, 1893). The tomato has been arguing in court longer than most humans have been alive.' },
  { emoji: '💀', color: 'purple', title: 'Once Feared',         text: 'Europeans called it the "poison apple" for 200 years. They were eating off pewter plates — the acid leached lead. The plate was the murderer all along.' },
  { emoji: '🌍', color: 'green',  title: 'World Domination',    text: 'Over 182 million tonnes grown per year. That\'s enough tomatoes to fill 72,800 Olympic swimming pools. Nobody asked for this stat but here we are.' },
  { emoji: '💧', color: 'blue',   title: 'Mostly Water',        text: 'Tomatoes are 95% water. You\'re basically eating a very dramatic, red, slightly narcissistic glass of water.' },
  { emoji: '🎨', color: 'pink',   title: 'Not Always Red',      text: 'Tomatoes were originally YELLOW. Spanish explorers called them "golden apple" (pomo d\'oro). Red is just their villain arc.' },
  { emoji: '🚀', color: 'yellow', title: 'Space Tomatoes',      text: 'NASA grew tomatoes in space. Astronaut Frank Rubio accidentally lost one for 8 months. It was found shriveled. A space crime.' },
];

export const TIMELINE = [
  { year: '~7000 BC', icon: '🌱', label: 'Tomatoes domesticated in Mesoamerica. Nobody told Europe.' },
  { year: '1521',     icon: '⛵', label: 'Conquistadors bring tomatoes to Europe. Europeans: "Ewww, poisonous."' },
  { year: '1700s',    icon: '🇮🇹', label: 'Italians finally eat it. Pizza destiny: unlocked.' },
  { year: '1893',     icon: '⚖️',  label: 'US Supreme Court: "Legally a vegetable." Botanists: "...No."' },
  { year: '1978',     icon: '🏛️',  label: 'Arkansas makes tomato the official state fruit AND vegetable simultaneously. Cowardly.' },
  { year: '2013',     icon: '🚀',  label: 'NASA grows tomatoes in space. One goes missing for 8 months. Still unsolved.' },
];

export const VARIETIES = [
  { name: 'Beefsteak',  emoji: '🍅', adj: 'Main Character Energy',       color: 'bg-red-100',    ring: 'ring-red-400' },
  { name: 'Cherry',     emoji: '🍒', adj: 'Chaotic Little Gremlin',       color: 'bg-rose-100',   ring: 'ring-rose-400' },
  { name: 'Heirloom',   emoji: '🎨', adj: 'Artisanal & Slightly Smug',    color: 'bg-amber-100',  ring: 'ring-amber-400' },
  { name: 'Roma',       emoji: '🫙', adj: 'Born for the Sauce',           color: 'bg-orange-100', ring: 'ring-orange-400' },
  { name: 'Sun-Dried',  emoji: '☀️', adj: 'Dehydrated but Thriving',      color: 'bg-yellow-100', ring: 'ring-yellow-400' },
  { name: 'Green',      emoji: '🫛', adj: "Not Done Yet. Needs Therapy.", color: 'bg-green-100',  ring: 'ring-green-400' },
];

export const QUIZ_QUESTIONS = [
  {
    q: 'Your vibe at a party is:',
    options: [
      { text: 'Basking in the spotlight on a charcuterie board',  pts: 3 },
      { text: 'Hiding in the soup, low-key essential',             pts: 1 },
      { text: 'The dip everyone forgets is the real star',         pts: 2 },
      { text: 'I AM the party. I AM the pizza.',                   pts: 4 },
    ],
  },
  {
    q: 'Someone calls you a vegetable. You:',
    options: [
      { text: 'File a lawsuit immediately',                          pts: 4 },
      { text: 'Cry a little inside but stay juicy',                  pts: 2 },
      { text: 'Correct them calmly with botanical facts',            pts: 1 },
      { text: 'Throw yourself at them (La Tomatina style)',          pts: 3 },
    ],
  },
  {
    q: 'Your ideal living situation is:',
    options: [
      { text: 'Hanging in a vine mansion in the countryside',        pts: 3 },
      { text: 'Canned and preserved — immortal',                     pts: 1 },
      { text: 'Window sill with full sun exposure, very aesthetic',  pts: 2 },
      { text: "Already in someone's mouth. Peak purpose.",           pts: 4 },
    ],
  },
  {
    q: 'Your greatest fear is:',
    options: [
      { text: 'Being mistaken for a strawberry',   pts: 2 },
      { text: 'Overripe-ness and irrelevance',     pts: 3 },
      { text: 'A really sharp knife',              pts: 4 },
      { text: 'Being used in a fruit salad',       pts: 1 },
    ],
  },
];

export const QUIZ_RESULTS = [
  { range: [4,  8],  emoji: '🍅', title: 'Sun-Dried Tomato', desc: 'Leathery exterior, intensely concentrated personality. You are the tomato that has seen things. Speaks rarely but meaningfully. Pairs well with artisan cheese and existential dread.' },
  { range: [9,  11], emoji: '🥫', title: 'Canned Tomato',    desc: 'Steady, reliable, underestimated. Everyone uses you but nobody thanks you. The backbone of civilization. You could survive a nuclear winter and still make a great pasta.' },
  { range: [12, 14], emoji: '🍒', title: 'Cherry Tomato',    desc: 'Chaotic little joy machine. Bounces off things. Pops unexpectedly. You have been lost under a refrigerator at least once. Impossible to dislike.' },
  { range: [15, 16], emoji: '🌋', title: 'Beefsteak Tomato', desc: 'ENORMOUS personality. Unapologetically large. You take up space and make no apologies. You are the main character. Every salad needs you. You know this.' },
];
