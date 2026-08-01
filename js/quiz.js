/**
 * Birthday Website - Quiz JavaScript
 * Interactive "How Well Do You Know Me?" quiz with scoring
 */

// ============================
// QUIZ INITIALIZATION
// ============================
document.addEventListener('DOMContentLoaded', () => {
  initQuiz();
});

// ============================
// QUIZ DATA
// ============================
const quizData = [
  {
    question: "What is Barnali's favorite color?",
    options: ["Pink", "Blue", "Purple", "Yellow"],
    correct: 0
  },
  {
    question: "What is their favorite food?",
    options: ["Pizza", "Sushi", "Chocolate Cake", "Burgers"],
    correct: 2
  },
  {
    question: "What is their dream vacation destination?",
    options: ["Paris", "Maldives", "Japan", "New York"],
    correct: 1
  },
  {
    question: "What is their favorite season?",
    options: ["Spring", "Summer", "Autumn", "Winter"],
    correct: 0
  },
  {
    question: "What hobby do they enjoy most?",
    options: ["Reading", "Photography", "Cooking", "Dancing"],
    correct: 1
  },
  {
    question: "What is their favorite movie genre?",
    options: ["Romance", "Action", "Comedy", "Fantasy"],
    correct: 0
  },
  {
    question: "What type of music do they love?",
    options: ["Pop", "Classical", "Jazz", "Rock"],
    correct: 0
  },
  {
    question: "What is their favorite animal?",
    options: ["Cat", "Dog", "Dolphin", "Butterfly"],
    correct: 3
  },
  {
    question: "What is their biggest dream?",
    options: ["Travel the world", "Start a business", "Write a book", "All of the above"],
    correct: 3
  },
  {
    question: "What makes them happiest?",
    options: ["Spending time with loved ones", "Achieving goals", "Helping others", "All of these"],
    correct: 3
  }
];

// ============================
// QUIZ STATE
// ============================
let quizState = {
  currentQuestion: 0,
  score: 0,
  answers: [],
  isFinished: false
};

// ============================
// QUIZ INITIALIZATION
// ============================
function initQuiz() {
  const quizContainer = document.querySelector('.quiz-container');
  if (!quizContainer) return;

  // Check for saved quiz state
  const savedState = localStorage.getItem('quiz-state');
  if (savedState) {
    quizState = JSON.parse(savedState);
  }

  // Start button
  const startBtn = quizContainer.querySelector('.quiz-start-btn');
  if (startBtn) {
    startBtn.addEventListener('click', () => startQuiz());
  }

  // If quiz was in progress, resume
  if (quizState.currentQuestion > 0 && !quizState.isFinished) {
    showQuestion();
  }
}

// ============================
// START QUIZ
// ============================
function startQuiz() {
  quizState = {
    currentQuestion: 0,
    score: 0,
    answers: [],
    isFinished: false
  };

  localStorage.removeItem('quiz-state');
  showQuestion();
}

// ============================
// SHOW QUESTION
// ============================
function showQuestion() {
  const quizContainer = document.querySelector('.quiz-container');
  if (!quizContainer) return;

  const question = quizData[quizState.currentQuestion];

  const html = `
    <div class="quiz-card animate-fade-up">
      <div class="quiz-progress">
        ${quizData.map((_, i) => `
          <div class="quiz-dot ${i === quizState.currentQuestion ? 'active' : i < quizState.currentQuestion ? 'answered' : ''}"></div>
        `).join('')}
      </div>

      <div class="quiz-question-counter">
        Question ${quizState.currentQuestion + 1} of ${quizData.length}
      </div>

      <h3 class="quiz-question">${question.question}</h3>

      <div class="quiz-options">
        ${question.options.map((option, index) => `
          <button class="quiz-option" data-index="${index}" onclick="selectAnswer(${index})">
            ${option}
          </button>
        `).join('')}
      </div>

      <div class="quiz-score-display">
        Score: ${quizState.score} / ${quizData.length}
      </div>
    </div>
  `;

  quizContainer.innerHTML = html;

  // Save state
  localStorage.setItem('quiz-state', JSON.stringify(quizState));
}

// ============================
// SELECT ANSWER
// ============================
function selectAnswer(selectedIndex) {
  if (quizState.isFinished) return;

  const question = quizData[quizState.currentQuestion];
  const isCorrect = selectedIndex === question.correct;

  // Update score
  if (isCorrect) {
    quizState.score++;
  }

  // Store answer
  quizState.answers.push({
    question: quizState.currentQuestion,
    selected: selectedIndex,
    correct: isCorrect
  });

  // Visual feedback
  const options = document.querySelectorAll('.quiz-option');
  options.forEach((opt, index) => {
    opt.disabled = true;
    if (index === question.correct) {
      opt.classList.add('correct');
    } else if (index === selectedIndex && !isCorrect) {
      opt.classList.add('wrong');
    }
  });

  // Move to next question after delay
  setTimeout(() => {
    quizState.currentQuestion++;

    if (quizState.currentQuestion < quizData.length) {
      showQuestion();
    } else {
      finishQuiz();
    }

    localStorage.setItem('quiz-state', JSON.stringify(quizState));
  }, 1500);
}

// ============================
// FINISH QUIZ
// ============================
function finishQuiz() {
  quizState.isFinished = true;
  localStorage.setItem('quiz-state', JSON.stringify(quizState));

  const quizContainer = document.querySelector('.quiz-container');
  if (!quizContainer) return;

  const percentage = Math.round((quizState.score / quizData.length) * 100);
  let message = '';
  let emoji = '';

  if (percentage >= 90) {
    message = "Amazing! You know Barnali perfectly!";
    emoji = "🌟";
  } else if (percentage >= 70) {
    message = "Great job! You know them pretty well!";
    emoji = "🎉";
  } else if (percentage >= 50) {
    message = "Not bad! There's still more to learn about them!";
    emoji = "😊";
  } else {
    message = "Time to spend more quality time together!";
    emoji = "💝";
  }

  const html = `
    <div class="quiz-card quiz-score animate-scale">
      <div class="quiz-score-emoji">${emoji}</div>
      <div class="quiz-score-number">${quizState.score}/${quizData.length}</div>
      <div class="quiz-score-percentage">${percentage}%</div>
      <div class="quiz-score-text">${message}</div>

      <div class="quiz-review">
        <h4>Review Your Answers:</h4>
        <div class="quiz-review-list">
          ${quizState.answers.map((ans, i) => `
            <div class="quiz-review-item ${ans.correct ? 'correct' : 'wrong'}">
              <span class="quiz-review-status">${ans.correct ? '✓' : '✗'}</span>
              <span>${quizData[i].question}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="quiz-actions">
        <button class="btn btn-primary" onclick="startQuiz()">Try Again</button>
        <button class="btn btn-secondary" onclick="shareScore()">Share Score</button>
      </div>
    </div>
  `;

  quizContainer.innerHTML = html;

  // Trigger confetti for good scores
  if (percentage >= 70 && typeof triggerConfetti === 'function') {
    triggerConfetti();
  }
}

// ============================
// SHARE SCORE
// ============================
function shareScore() {
  const percentage = Math.round((quizState.score / quizData.length) * 100);
  const text = `I scored ${quizState.score}/${quizData.length} (${percentage}%) on the "How Well Do You Know Barnali?" quiz! Can you beat my score?`;

  if (navigator.share) {
    navigator.share({
      title: 'Birthday Quiz Score',
      text: text,
      url: window.location.href
    }).catch(() => {});
  } else {
    // Fallback - copy to clipboard
    navigator.clipboard.writeText(text).then(() => {
      showNotification('Score copied to clipboard!');
    }).catch(() => {
      showNotification(text);
    });
  }
}

// ============================
// SHOW NOTIFICATION
// ============================
function showNotification(message) {
  const existing = document.querySelector('.quiz-notification');
  if (existing) existing.remove();

  const notification = document.createElement('div');
  notification.className = 'quiz-notification';
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--primary, #FF6B9D);
    color: white;
    padding: 1rem 2rem;
    border-radius: 50px;
    font-weight: 500;
    z-index: 10001;
    animation: fadeInDown 0.5s ease;
    box-shadow: 0 4px 20px rgba(255, 107, 157, 0.4);
  `;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'fadeInUp 0.5s ease forwards';
    setTimeout(() => notification.remove(), 500);
  }, 2500);
}

// ============================
// QUIZ LEADERBOARD
// ============================
function initLeaderboard() {
  const leaderboardEl = document.querySelector('.quiz-leaderboard');
  if (!leaderboardEl) return;

  const scores = JSON.parse(localStorage.getItem('quiz-scores') || '[]');
  displayLeaderboard(scores);
}

function displayLeaderboard(scores) {
  const leaderboardEl = document.querySelector('.quiz-leaderboard');
  if (!leaderboardEl) return;

  // Sort by score (descending)
  scores.sort((a, b) => b.score - a.score);

  const html = `
    <div class="leaderboard-card glass-card">
      <h3 class="leaderboard-title">🏆 Leaderboard</h3>
      <div class="leaderboard-list">
        ${scores.length === 0 ?
          '<p class="leaderboard-empty">No scores yet. Be the first!</p>' :
          scores.slice(0, 10).map((entry, index) => `
            <div class="leaderboard-item ${index < 3 ? 'top-' + (index + 1) : ''}">
              <span class="leaderboard-rank">${index + 1}</span>
              <span class="leaderboard-name">${escapeHtml(entry.name)}</span>
              <span class="leaderboard-score">${entry.score}/${entry.total}</span>
            </div>
          `).join('')
        }
      </div>
    </div>
  `;

  leaderboardEl.innerHTML = html;
}

function saveScore(name, score, total) {
  const scores = JSON.parse(localStorage.getItem('quiz-scores') || '[]');
  scores.push({
    name: name || 'Anonymous',
    score: score,
    total: total,
    date: new Date().toISOString()
  });

  // Keep only top 50 scores
  scores.sort((a, b) => b.score - a.score);
  const trimmed = scores.slice(0, 50);

  localStorage.setItem('quiz-scores', JSON.stringify(trimmed));
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
