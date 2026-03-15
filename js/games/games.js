/* ================================================================
   EsTuClan - games.js
   Juego de Memoria + Trivia Educativa
   ================================================================ */

"use strict";

// ================================================================
// JUEGO DE MEMORIA
// ================================================================
function initMemoryGame() {
    const grid = document.getElementById("memory-grid");
    if (!grid) return;

    const EMOJIS = ["🦊", "🐉", "🌈", "⚡", "🔥", "🌊", "🎸", "🚀", "🎭", "🦋", "🌸", "🍕", "🎮", "🏆", "🦄", "🎯"];

    let currentLevel = 4; // 4x4 = 16 cards = 8 pairs
    let pairs, flipped, matched, moves, timer, timeLeft, timerEl;

    function startGame(level) {
        currentLevel = level;
        pairs = level === 3 ? 6 : level === 4 ? 8 : 10;
        flipped = [];
        matched = 0;
        moves = 0;
        timeLeft = level === 3 ? 45 : level === 4 ? 90 : 150;
        timerEl = document.getElementById("mem-timer");

        clearInterval(timer);
        updateMoves(0);
        timer = setInterval(tick, 1000);
        renderGrid(level, pairs);
        updateTimerDisplay();
    }

    function tick() {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) {
            clearInterval(timer);
            showGameOver(false);
        }
    }

    function updateTimerDisplay() {
        if (timerEl) timerEl.textContent = timeLeft + "s";
    }

    function updateMoves(n) {
        moves = n;
        const el = document.getElementById("mem-moves");
        if (el) el.textContent = moves;
    }

    function renderGrid(level, pairs) {
        const cols = level === 3 ? 4 : level === 4 ? 4 : 5;
        grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
        grid.style.maxWidth = cols * 80 + "px";

        const emojis = [...EMOJIS.slice(0, pairs), ...EMOJIS.slice(0, pairs)];
        // Shuffle
        for (let i = emojis.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [emojis[i], emojis[j]] = [emojis[j], emojis[i]];
        }

        grid.innerHTML = "";
        emojis.forEach((emoji, i) => {
            const card = document.createElement("div");
            card.className = "memory-card";
            card.dataset.emoji = emoji;
            card.dataset.index = i;
            card.textContent = "?";
            card.addEventListener("click", () => onCardClick(card));
            grid.appendChild(card);
        });
    }

    function onCardClick(card) {
        if (card.classList.contains("flip") || card.classList.contains("matched") || flipped.length >= 2) return;
        card.classList.add("flip");
        card.textContent = card.dataset.emoji;
        flipped.push(card);

        if (flipped.length === 2) {
            updateMoves(moves + 1);
            if (flipped[0].dataset.emoji === flipped[1].dataset.emoji) {
                flipped.forEach(c => { c.classList.add("matched"); c.classList.remove("flip"); });
                matched++;
                flipped = [];
                if (matched === pairs) {
                    clearInterval(timer);
                    setTimeout(() => showGameOver(true), 400);
                }
            } else {
                setTimeout(() => {
                    flipped.forEach(c => { c.classList.remove("flip"); c.textContent = "?"; });
                    flipped = [];
                }, 850);
            }
        }
    }

    function showGameOver(win) {
        const overlay = document.getElementById("game-overlay");
        if (!overlay) return;
        overlay.innerHTML = `
      <div style="text-align:center;padding:32px;">
        <div style="font-size:3rem;margin-bottom:16px;">${win ? "🏆" : "⏰"}</div>
        <h2 style="font-family:'Poppins',sans-serif;font-size:1.6rem;font-weight:700;color:#1E293B;margin-bottom:10px;">
          ${win ? "¡Ganaste!" : "¡Tiempo agotado!"}
        </h2>
        <p style="color:#64748B;margin-bottom:24px;">
          ${win ? `Completado en ${moves} movimientos y ${timeLeft}s restantes.` : "No te rindas, ¡intenta de nuevo!"}
        </p>
        <button class="btn btn-primary" onclick="document.getElementById('game-overlay').style.display='none';window.memStart(${currentLevel});">
          🔄 Jugar de nuevo
        </button>
      </div>`;
        overlay.style.display = "flex";
    }

    // Level buttons
    document.querySelectorAll("[data-level]").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("[data-level]").forEach(b => b.classList.remove("btn-primary"));
            btn.classList.add("btn-primary");
            startGame(parseInt(btn.dataset.level));
        });
    });

    window.memStart = startGame;
    startGame(4);
}

// ================================================================
// TRIVIA EDUCATIVA
// ================================================================
const triviaQuestions = [
    // Ciencias
    { q: "¿Cuántos planetas hay en el sistema solar?", opts: ["7", "8", "9", "10"], answer: 1, cat: "🌌 Ciencias" },
    { q: "¿Cuál es el elemento más abundante en la Tierra?", opts: ["Oxígeno", "Silicio", "Hierro", "Carbono"], answer: 0, cat: "🌌 Ciencias" },
    { q: "¿Qué vitamina produce el cuerpo al exponerse al sol?", opts: ["A", "B12", "C", "D"], answer: 3, cat: "🌌 Ciencias" },
    { q: "¿A qué velocidad viaja la luz en el vacío?", opts: ["300 000 km/s", "150 000 km/s", "1 080 km/s", "3 000 km/s"], answer: 0, cat: "🌌 Ciencias" },
    // Historia
    { q: "¿En qué año llegó Cristóbal Colón a América?", opts: ["1488", "1492", "1496", "1500"], answer: 1, cat: "📚 Historia" },
    { q: "¿Quién escribió 'Don Quijote de la Mancha'?", opts: ["Lope de Vega", "Quevedo", "Cervantes", "Calderón"], answer: 2, cat: "📚 Historia" },
    { q: "¿En qué país se originó la democracia?", opts: ["Roma", "Grecia", "Egipto", "Persia"], answer: 1, cat: "📚 Historia" },
    { q: "¿Cuándo terminó la Segunda Guerra Mundial?", opts: ["1943", "1944", "1945", "1946"], answer: 2, cat: "📚 Historia" },
    // Geografía
    { q: "¿Cuál es el río más largo del mundo?", opts: ["Amazonas", "Nilo", "Yangtsé", "Misisipi"], answer: 1, cat: "🗺️ Geografía" },
    { q: "¿Cuál es el país más grande del mundo?", opts: ["China", "Canadá", "Estados Unidos", "Rusia"], answer: 3, cat: "🗺️ Geografía" },
    { q: "¿Cuántos continentes hay en el mundo?", opts: ["5", "6", "7", "8"], answer: 2, cat: "🗺️ Geografía" },
    { q: "¿Cuál es el océano más grande del mundo?", opts: ["Atlántico", "Índico", "Ártico", "Pacífico"], answer: 3, cat: "🗺️ Geografía" },
    // Matemáticas
    { q: "¿Cuánto es π (pi) redondeado a 2 decimales?", opts: ["3.14", "3.12", "3.16", "3.18"], answer: 0, cat: "🔢 Matemáticas" },
    { q: "¿Cuál es la raíz cuadrada de 144?", opts: ["11", "12", "13", "14"], answer: 1, cat: "🔢 Matemáticas" },
    { q: "¿Cuántos lados tiene un hexágono?", opts: ["5", "6", "7", "8"], answer: 1, cat: "🔢 Matemáticas" },
    { q: "¿Cuánto es 15% de 200?", opts: ["25", "30", "35", "40"], answer: 1, cat: "🔢 Matemáticas" },
    // Cultura general
    { q: "¿Cuántos colores tiene el arcoíris?", opts: ["5", "6", "7", "8"], answer: 2, cat: "🌍 Cultura" },
    { q: "¿Qué gas inhalan las plantas para la fotosíntesis?", opts: ["Oxígeno", "Nitrógeno", "CO₂", "Hidrógeno"], answer: 2, cat: "🌍 Cultura" },
    { q: "¿Cuántas horas tiene un día?", opts: ["12", "20", "24", "48"], answer: 2, cat: "🌍 Cultura" },
    { q: "¿Cuántos días tiene un año bisiesto?", opts: ["364", "365", "366", "367"], answer: 2, cat: "🌍 Cultura" }
];

function initTrivia() {
    const quizArea = document.getElementById("trivia-area");
    if (!quizArea) return;

    let questions, current, score, totalQ;
    const LETTERS = ["A", "B", "C", "D"];

    function startGame(count) {
        totalQ = count;
        score = 0;
        current = 0;
        // Shuffle and pick
        questions = [...triviaQuestions].sort(() => Math.random() - .5).slice(0, count);
        renderQuestion();
        updateScore();
    }

    function updateScore() {
        const el = document.getElementById("trivia-score");
        if (el) el.textContent = score + "/" + totalQ;
    }

    function renderQuestion() {
        if (current >= questions.length) { showFinalResult(); return; }
        const q = questions[current];
        const pct = Math.round(current / questions.length * 100);

        quizArea.innerHTML = `
      <div class="quiz-progress">
        <span style="font-size:.85rem;color:#64748B;white-space:nowrap;">
          <span style="background:#EDE9FE;color:#4F46E5;padding:2px 8px;border-radius:50px;font-size:.8rem;">${q.cat}</span>
          &nbsp;${current + 1}/${questions.length}
        </span>
        <div class="progress-bar-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
      </div>
      <p class="quiz-question">${q.q}</p>
      <div class="quiz-options">
        ${q.opts.map((opt, i) => `
          <button class="quiz-option" data-index="${i}">
            <span class="option-letter">${LETTERS[i]}</span>
            <span>${opt}</span>
          </button>`).join("")}
      </div>
      <div id="trivia-feedback" style="margin-top:16px;min-height:52px;"></div>`;

        quizArea.querySelectorAll(".quiz-option").forEach(btn => {
            btn.addEventListener("click", () => onAnswer(btn, q, parseInt(btn.dataset.index)));
        });
    }

    function onAnswer(btn, q, idx) {
        quizArea.querySelectorAll(".quiz-option").forEach(b => { b.disabled = true; });
        const isCorrect = idx === q.answer;
        if (isCorrect) { score++; updateScore(); }

        quizArea.querySelectorAll(".quiz-option").forEach((b, i) => {
            if (i === q.answer) b.classList.add("correct");
            else if (i === idx && !isCorrect) b.classList.add("wrong");
        });

        const feedback = document.getElementById("trivia-feedback");
        if (feedback) {
            feedback.innerHTML = isCorrect
                ? `<div class="alert alert-success">✅ ¡Correcto! Muy bien.</div>`
                : `<div class="alert alert-error">❌ Incorrecto. La respuesta era: <strong>${q.opts[q.answer]}</strong></div>`;
        }

        setTimeout(() => { current++; renderQuestion(); }, 1600);
    }

    function showFinalResult() {
        const pct = Math.round(score / questions.length * 100);
        const stars = pct >= 90 ? "⭐⭐⭐" : pct >= 60 ? "⭐⭐" : "⭐";
        const msg = pct >= 90 ? "¡Excelente resultado!" : pct >= 60 ? "¡Buen trabajo!" : "¡Sigue practicando!";

        quizArea.innerHTML = `
      <div class="result-box" style="margin-bottom:24px;">
        <div style="font-size:2.5rem;margin-bottom:8px;">${stars}</div>
        <div class="result-value">${score}/${questions.length}</div>
        <div class="result-label">${msg} — ${pct}% de aciertos</div>
      </div>
      <div style="text-align:center;display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
        <button class="btn btn-primary" onclick="startTrivia(${questions.length})">🔄 Jugar de nuevo</button>
        <button class="btn btn-outline" onclick="startTrivia(20)">🆕 Examen completo (20)</button>
      </div>`;
    }

    window.startTrivia = startGame;

    // Level buttons
    document.querySelectorAll("[data-trivia-count]").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("[data-trivia-count]").forEach(b => b.classList.remove("btn-primary"));
            btn.classList.add("btn-primary");
            startGame(parseInt(btn.dataset.triviaCount));
        });
    });

    startGame(10);
}

// ================================================================
// INIT
// ================================================================
document.addEventListener("DOMContentLoaded", () => {
    initMemoryGame();
    initTrivia();
});
