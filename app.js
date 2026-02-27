const chromatic = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];

const moodTemplates = {
  classic: ["ii7", "V7", "Imaj7", "vi7", "ii7", "V7"],
  modal: ["i7", "bVIImaj7", "IV7", "bVImaj7", "ii7", "V7"],
  neo: ["Imaj9", "III7#11", "vi9", "ii11", "V13", "Imaj9"],
  blues: ["I7", "IV9", "I7", "VI7", "ii7", "V9"]
};

const tipsByMood = {
  classic: "Dica: pratique voice leading movendo só 1 ou 2 notas entre acordes.",
  modal: "Dica: experimente escalas dórica e mixolídia sobre cada centro modal.",
  neo: "Dica: use voicings quartais e tensões 9, #11 e 13 para mais cor.",
  blues: "Dica: adicione approach cromático no baixo para dar movimento jazzy."
};

const degreeMap = {
  I: 0,
  bII: 1,
  II: 2,
  bIII: 3,
  III: 4,
  IV: 5,
  bV: 6,
  V: 7,
  bVI: 8,
  VI: 9,
  bVII: 10,
  VII: 11
};

const keySelect = document.getElementById("keySelect");
const moodSelect = document.getElementById("moodSelect");
const lengthSelect = document.getElementById("lengthSelect");
const generateBtn = document.getElementById("generateBtn");
const progressionList = document.getElementById("progressionList");
const tips = document.getElementById("tips");

function populateKeys() {
  chromatic.forEach((note) => {
    const option = document.createElement("option");
    option.value = note;
    option.textContent = note;
    keySelect.appendChild(option);
  });
  keySelect.value = "C";
}

function parseDegree(symbol) {
  const match = symbol.match(/^(b?(?:I|II|III|IV|V|VI|VII|i|ii|iii|iv|v|vi|vii))(.*)$/);
  if (!match) return null;

  const numeral = match[1].toUpperCase();
  const quality = match[2];

  return {
    interval: degreeMap[numeral],
    quality
  };
}

function toChord(root, degreeSymbol) {
  const parsed = parseDegree(degreeSymbol);
  if (!parsed) return degreeSymbol;

  const rootIndex = chromatic.indexOf(root);
  const note = chromatic[(rootIndex + parsed.interval) % chromatic.length];
  return `${note}${parsed.quality}`;
}

function generateProgression() {
  const root = keySelect.value;
  const mood = moodSelect.value;
  const length = Number(lengthSelect.value);

  const template = moodTemplates[mood];
  const progression = Array.from({ length }, (_, index) => {
    const degree = template[index % template.length];
    return toChord(root, degree);
  });

  progressionList.innerHTML = "";
  progression.forEach((chord) => {
    const li = document.createElement("li");
    li.textContent = chord;
    progressionList.appendChild(li);
  });

  tips.textContent = tipsByMood[mood];
}

populateKeys();
generateProgression();
generateBtn.addEventListener("click", generateProgression);
