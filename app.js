// Silent English Trainer - App Logic

// State
let currentCategory = "all";
let sessionPhrases = [];
let currentIndex = 0;
let sessionSize = 10;
let timerInterval = null;
let timerValue = 5;
let isRevealed = false;
let sessionResults = { easy: 0, medium: 0, hard: 0 };
let consecutiveCorrect = 0;

// Stats (persisted in localStorage)
let stats = loadStats();

function loadStats() {
    const saved = localStorage.getItem("silentEnglishStats");
    if (saved) {
        return JSON.parse(saved);
    }
    return {
        totalAnswered: 0,
        streak: 0,
        lastDate: null,
        mastered: [],
        phraseScores: {} // { phraseId: { easy: n, medium: n, hard: n } }
    };
}

function saveStats() {
    localStorage.setItem("silentEnglishStats", JSON.stringify(stats));
}

function updateStreak() {
    const today = new Date().toISOString().split("T")[0];
    if (stats.lastDate === today) return;

    const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
    if (stats.lastDate === yesterday) {
        stats.streak++;
    } else if (stats.lastDate !== today) {
        stats.streak = 1;
    }
    stats.lastDate = today;
    saveStats();
}

// Initialize
function init() {
    renderCategories();
    updateHomeStats();
}

function updateHomeStats() {
    document.getElementById("statTotal").textContent = stats.totalAnswered;
    document.getElementById("statStreak").textContent = stats.streak;
    document.getElementById("statMastered").textContent = stats.mastered.length;
}

function renderCategories() {
    const bar = document.getElementById("categoryBar");
    bar.innerHTML = CATEGORIES.map(cat => 
        `<button class="category-chip ${cat.id === currentCategory ? 'active' : ''}" 
                 onclick="selectCategory('${cat.id}')">${cat.label}</button>`
    ).join("");
}

function selectCategory(catId) {
    currentCategory = catId;
    renderCategories();
    loadSessionPhrases();
    currentIndex = 0;
    showCurrentCard();
    updateProgress();
}

function loadSessionPhrases() {
    let pool = currentCategory === "all" 
        ? [...PHRASES] 
        : PHRASES.filter(p => p.category === currentCategory);

    // Prioritize phrases the user found hard
    pool.sort((a, b) => {
        const scoreA = getPhraseWeight(a.id);
        const scoreB = getPhraseWeight(b.id);
        return scoreB - scoreA; // Higher weight = more likely to appear
    });

    // Shuffle with weighted bias (hard phrases appear more)
    sessionPhrases = weightedShuffle(pool).slice(0, sessionSize);
}

function getPhraseWeight(phraseId) {
    const scores = stats.phraseScores[phraseId];
    if (!scores) return 5; // New phrase, medium priority
    if (stats.mastered.includes(phraseId)) return 1; // Low priority if mastered
    
    const total = scores.easy + scores.medium + scores.hard;
    if (total === 0) return 5;
    
    // More hard ratings = higher weight
    return (scores.hard * 3 + scores.medium * 2 + scores.easy * 0.5) / total;
}

function weightedShuffle(arr) {
    const result = [...arr];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

// Session
function startSession() {
    document.getElementById("homeScreen").classList.add("hidden");
    document.getElementById("resultScreen").style.display = "none";
    document.getElementById("trainingScreen").classList.remove("hidden");
    
    currentIndex = 0;
    sessionResults = { easy: 0, medium: 0, hard: 0 };
    consecutiveCorrect = 0;
    
    loadSessionPhrases();
    showCurrentCard();
    updateProgress();
    updateStreak();
    
    document.getElementById("currentStreak").textContent = stats.streak;
}

function showCurrentCard() {
    if (currentIndex >= sessionPhrases.length) {
        showResults();
        return;
    }

    const phrase = sessionPhrases[currentIndex];
    
    document.getElementById("sceneLabel").textContent = phrase.scene;
    document.getElementById("japaneseText").textContent = phrase.ja;
    document.getElementById("hintText").textContent = phrase.hint || "";
    document.getElementById("englishAnswer").textContent = phrase.en;
    document.getElementById("englishNote").textContent = phrase.note || "";
    
    // Reset state
    isRevealed = false;
    document.getElementById("englishAnswer").classList.remove("visible");
    document.getElementById("englishNote").classList.remove("visible");
    document.getElementById("ratingButtons").classList.remove("visible");
    document.getElementById("btnReveal").classList.remove("revealed");
    document.getElementById("btnReveal").textContent = "タップで回答を表示";
    
    // Card animation
    document.getElementById("card").classList.remove("slide-in");
    void document.getElementById("card").offsetWidth; // Force reflow
    document.getElementById("card").classList.add("slide-in");
    
    // Start timer
    startTimer();
}

function startTimer() {
    clearInterval(timerInterval);
    timerValue = 5;
    const timerEl = document.getElementById("timer");
    timerEl.textContent = timerValue;
    timerEl.className = "timer";
    
    timerInterval = setInterval(() => {
        timerValue--;
        timerEl.textContent = timerValue;
        
        if (timerValue <= 2) {
            timerEl.className = "timer danger";
        } else if (timerValue <= 3) {
            timerEl.className = "timer warning";
        }
        
        if (timerValue <= 0) {
            clearInterval(timerInterval);
            timerEl.textContent = "⏰";
            // Auto reveal after time's up
            if (!isRevealed) {
                revealAnswer();
            }
        }
    }, 1000);
}

function revealAnswer() {
    if (isRevealed) return;
    
    isRevealed = true;
    clearInterval(timerInterval);
    
    document.getElementById("englishAnswer").classList.add("visible");
    document.getElementById("englishNote").classList.add("visible");
    document.getElementById("ratingButtons").classList.add("visible");
    document.getElementById("btnReveal").classList.add("revealed");
    document.getElementById("btnReveal").textContent = "↓ 自己評価してね ↓";
}

function rateAndNext(rating) {
    const phrase = sessionPhrases[currentIndex];
    
    // Update session results
    sessionResults[rating]++;
    
    // Update phrase scores
    if (!stats.phraseScores[phrase.id]) {
        stats.phraseScores[phrase.id] = { easy: 0, medium: 0, hard: 0 };
    }
    stats.phraseScores[phrase.id][rating]++;
    
    // Check mastery (3+ easy ratings)
    if (stats.phraseScores[phrase.id].easy >= 3 && !stats.mastered.includes(phrase.id)) {
        stats.mastered.push(phrase.id);
    }
    
    // Update streak
    if (rating === "easy") {
        consecutiveCorrect++;
    } else {
        consecutiveCorrect = 0;
    }
    
    stats.totalAnswered++;
    saveStats();
    
    // Next card
    currentIndex++;
    updateProgress();
    showCurrentCard();
}

function updateProgress() {
    const pct = (currentIndex / sessionPhrases.length) * 100;
    document.getElementById("progressFill").style.width = pct + "%";
    document.getElementById("progressText").textContent = `${currentIndex} / ${sessionPhrases.length}`;
}

function showResults() {
    clearInterval(timerInterval);
    document.getElementById("trainingScreen").classList.add("hidden");
    document.getElementById("resultScreen").style.display = "flex";
    
    document.getElementById("resultTotal").textContent = sessionPhrases.length;
    document.getElementById("resultEasy").textContent = sessionResults.easy;
    document.getElementById("resultMedium").textContent = sessionResults.medium;
    document.getElementById("resultHard").textContent = sessionResults.hard;
}

function goHome() {
    clearInterval(timerInterval);
    document.getElementById("trainingScreen").classList.add("hidden");
    document.getElementById("resultScreen").style.display = "none";
    document.getElementById("homeScreen").classList.remove("hidden");
    updateHomeStats();
}

// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('SW registered'))
            .catch(err => console.log('SW registration failed:', err));
    });
}

// Init on load
document.addEventListener("DOMContentLoaded", init);
