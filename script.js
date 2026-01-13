/**********************
 * TABOO – STABLE CORE
 * works with double-click index.html
 **********************/

// ================== DECK ==================
const cards = [
  { word: "Ποδόσφαιρο", forbidden: ["Γκολ", "Μπάλα", "Ομάδα", "Γήπεδο"] },
  { word: "Καφές", forbidden: ["Εσπρέσο", "Φραπέ", "Κούπα", "Καφεΐνη"] },
  { word: "Netflix", forbidden: ["Σειρά", "Ταινία", "Επεισόδιο", "Streaming"] },
  { word: "Γάμος", forbidden: ["Νύφη", "Γαμπρός", "Δαχτυλίδι", "Κουμπάρος"] },
  { word: "Σχολείο", forbidden: ["Μάθημα", "Δάσκαλος", "Τάξη", "Μαθητής"] },
  { word: "Κινητό", forbidden: ["Τηλέφωνο", "Οθόνη", "Μήνυμα", "Φόρτιση"] },
  { word: "Instagram", forbidden: ["Story", "Post", "Like", "Followers"] },
  { word: "Γυμναστήριο", forbidden: ["Βάρη", "Προπόνηση", "Fitness", "Διάδρομος"] },
  { word: "Καλοκαίρι", forbidden: ["Θάλασσα", "Ήλιος", "Διακοπές", "Ζέστη"] },
  { word: "Χειμώνας", forbidden: ["Κρύο", "Χιόνι", "Μπουφάν", "Τζάκι"] },

  { word: "Πίτσα", forbidden: ["Τυρί", "Ζύμη", "Σάλτσα", "Pepperoni"] },
  { word: "Σουβλάκι", forbidden: ["Πίτα", "Γύρος", "Τζατζίκι", "Καλαμάκι"] },
  { word: "Burger", forbidden: ["Ψωμάκι", "Κρέας", "Fast food", "Τυρί"] },
  { word: "Παγωτό", forbidden: ["Καλοκαίρι", "Χωνάκι", "Γεύση", "Κρύο"] },
  { word: "Σοκολάτα", forbidden: ["Γλυκό", "Κακάο", "Ζάχαρη", "Μπάρα"] },

  { word: "Ταινία", forbidden: ["Κινηματογράφος", "Ηθοποιός", "Σκηνοθέτης", "Σενάριο"] },
  { word: "Μουσική", forbidden: ["Τραγούδι", "Ρυθμός", "Ακουστικά", "Spotify"] },
  { word: "Συναυλία", forbidden: ["Live", "Σκηνή", "Καλλιτέχνης", "Κόσμος"] },
  { word: "Θέατρο", forbidden: ["Παράσταση", "Ηθοποιός", "Ρόλος", "Σκηνή"] },
  { word: "Βιβλίο", forbidden: ["Σελίδα", "Συγγραφέας", "Διάβασμα", "Ιστορία"] },

  { word: "Αθήνα", forbidden: ["Ακρόπολη", "Σύνταγμα", "Μετρό", "Κέντρο"] },
  { word: "Θεσσαλονίκη", forbidden: ["Λευκός Πύργος", "Μπουγάτσα", "Λιμάνι", "Βαρδάρης"] },
  { word: "Νησί", forbidden: ["Θάλασσα", "Καράβι", "Διακοπές", "Παραλία"] },
  { word: "Αεροπλάνο", forbidden: ["Πτήση", "Αεροδρόμιο", "Πιλότος", "Ταξίδι"] },
  { word: "Ταξίδι", forbidden: ["Βαλίτσα", "Διακοπές", "Ξενοδοχείο", "Αεροπλάνο"] },

  { word: "Χριστούγεννα", forbidden: ["Δέντρο", "Δώρα", "Άγιος", "Κάλαντα"] },
  { word: "Πάσχα", forbidden: ["Αυγό", "Λαμπάδα", "Σούβλα", "Ανάσταση"] },
  { word: "Γενέθλια", forbidden: ["Τούρτα", "Κεράκια", "Δώρο", "Γιορτή"] },

  { word: "Δουλειά", forbidden: ["Γραφείο", "Αφεντικό", "Μισθός", "Ωράριο"] },
  { word: "Διαδίκτυο", forbidden: ["Internet", "WiFi", "Online", "Σύνδεση"] },
  { word: "Υπολογιστής", forbidden: ["Laptop", "Οθόνη", "Πληκτρολόγιο", "Mouse"] }
];

// ================== GAME STATE ==================
let deck = [];
let currentCard = null;

let teams = [
  { name: "", score: 0 },
  { name: "", score: 0 }
];

let turn = 0;
let timer;
let timeLeft = 45;
let roundTime = 45;
let targetScore = 0;

// ================== DOM ==================
const setup = document.getElementById("setup");
const game = document.getElementById("game");
const end = document.getElementById("end");

const teamAInput = document.getElementById("teamA");
const teamBInput = document.getElementById("teamB");
const roundTimeInput = document.getElementById("roundTime");
const targetScoreInput = document.getElementById("targetScore");

const nameA = document.getElementById("nameA");
const nameB = document.getElementById("nameB");
const scoreA = document.getElementById("scoreA");
const scoreB = document.getElementById("scoreB");

const turnText = document.getElementById("turnText");
const timeText = document.getElementById("time");
const wordText = document.getElementById("word");
const forbiddenList = document.getElementById("forbidden");

const correctBtn = document.getElementById("correctBtn");
const wrongBtn = document.getElementById("wrongBtn");
const nextRoundBtn = document.getElementById("nextRoundBtn");

// ================== EVENTS ==================
document.getElementById("startGameBtn").onclick = startGame;
correctBtn.onclick = () => scoreCard(true);
wrongBtn.onclick = () => scoreCard(false);
nextRoundBtn.onclick = nextRound;

// ================== FUNCTIONS ==================
function shuffleDeck() {
  deck = [...cards].sort(() => Math.random() - 0.5);
}

function drawCard() {
  if (deck.length === 0) {
    endGame("🃏 Τέλειωσαν οι κάρτες!");
    return;
  }
  currentCard = deck.pop();
  renderCard(currentCard);
}

function renderCard(card) {
  wordText.textContent = card.word;
  forbiddenList.innerHTML = "";
  card.forbidden.forEach(w => {
    const li = document.createElement("li");
    li.textContent = w;
    forbiddenList.appendChild(li);
  });
}

function startGame() {
  teams[0].name = teamAInput.value || "Ομάδα 1";
  teams[1].name = teamBInput.value || "Ομάδα 2";
  roundTime = parseInt(roundTimeInput.value);
  targetScore = parseInt(targetScoreInput.value);

  nameA.textContent = teams[0].name;
  nameB.textContent = teams[1].name;

  shuffleDeck();

  setup.classList.add("hidden");
  game.classList.remove("hidden");

  startTurn();
}

function startTurn() {
  timeLeft = roundTime;
  timeText.textContent = timeLeft;
  turnText.textContent = `Σειρά: ${teams[turn].name}`;
  nextRoundBtn.classList.add("hidden");

  drawCard();

  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    timeText.textContent = timeLeft;

    if (timeLeft === 0) {
      clearInterval(timer);
      nextRoundBtn.classList.remove("hidden");
    }
  }, 1000);
}

function nextRound() {
  turn = 1 - turn;
  startTurn();
}

function scoreCard(correct) {
  if (correct) teams[turn].score++;
  else teams[1 - turn].score++;

  updateScore();

  currentCard = null; // 🔥 κάρτα φεύγει για πάντα

  if (targetScore > 0) {
    if (teams[0].score >= targetScore || teams[1].score >= targetScore) {
      endGame("🏁 Πιάστηκε ο στόχος!");
      return;
    }
  }

  drawCard();
}

function updateScore() {
  scoreA.textContent = teams[0].score;
  scoreB.textContent = teams[1].score;
}

function endGame(reason) {
  game.classList.add("hidden");
  end.classList.remove("hidden");

  let result;
  if (teams[0].score > teams[1].score)
    result = `🏆 Νικητής: ${teams[0].name}`;
  else if (teams[1].score > teams[0].score)
    result = `🏆 Νικητής: ${teams[1].name}`;
  else
    result = "🤝 Ισοπαλία";

  document.getElementById("winner").textContent = result;
  document.getElementById("finalScore").textContent =
    `${teams[0].name}: ${teams[0].score} – ${teams[1].name}: ${teams[1].score} (${reason})`;
}
