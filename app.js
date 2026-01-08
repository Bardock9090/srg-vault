/*
 * Lógica do Vault: quiz e mini‑game.
 * O mesmo arquivo detecta a página e inicializa o módulo correto.
 */

/**
 * Inicializa o quiz interativo.  Deve ser chamada após o carregamento do DOM em quiz.html.
 */
function initQuiz() {
  const questionEl = document.getElementById('question');
  const optionsEl = document.getElementById('options');
  const nextBtn = document.getElementById('next-btn');
  const resultDiv = document.getElementById('quiz-result');
  const scoreMsg = document.getElementById('score-msg');
  if (!questionEl || !optionsEl || !nextBtn) {
    return;
  }
  // Perguntas de exemplo (placeholders)
  const questions = [
    {
      question: 'Quem é considerado um dos pais da internet?',
      options: ['Tim Berners‑Lee', 'Alan Turing', 'Vint Cerf', 'Ada Lovelace'],
      answer: 2
    },
    {
      question: 'Qual linguagem é usada para estilizar páginas Web?',
      options: ['HTML', 'CSS', 'JavaScript', 'Python'],
      answer: 1
    },
    {
      question: 'O que significa HTTP?',
      options: ['HyperText Transfer Protocol', 'High Transfer Text Protocol', 'Hyperlink Text Process', 'Hosting Transfer Process'],
      answer: 0
    },
    {
      question: 'Quantos bits compõem um byte?',
      options: ['8', '16', '32', '4'],
      answer: 0
    },
    {
      question: 'Qual destes não é um sistema operacional?',
      options: ['Windows', 'Linux', 'Git', 'macOS'],
      answer: 2
    }
  ];
  let current = 0;
  let selected = null;
  let score = 0;

  function renderQuestion() {
    const q = questions[current];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = '';
    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.textContent = opt;
      btn.dataset.index = idx;
      btn.addEventListener('click', () => {
        // desmarca todos
        Array.from(optionsEl.children).forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selected = idx;
        nextBtn.disabled = false;
      });
      optionsEl.appendChild(btn);
    });
    nextBtn.disabled = true;
  }

  nextBtn.addEventListener('click', () => {
    if (selected === questions[current].answer) {
      score++;
    }
    current++;
    if (current < questions.length) {
      selected = null;
      renderQuestion();
    } else {
      // terminou
      questionEl.classList.add('hidden');
      optionsEl.classList.add('hidden');
      nextBtn.classList.add('hidden');
      resultDiv.classList.remove('hidden');
      scoreMsg.textContent = `Você acertou ${score} de ${questions.length} perguntas.`;
    }
  });

  renderQuestion();
}

/**
 * Inicializa o mini‑game de cliques.  Deve ser chamada em game.html.
 */
function initGame() {
  const startBtn = document.getElementById('start-btn');
  const gameArea = document.getElementById('game-area');
  const clickerBtn = document.getElementById('clicker-btn');
  const timerEl = document.getElementById('timer');
  const scoreEl = document.getElementById('score');
  const resultDiv = document.getElementById('game-result');
  const gameMsg = document.getElementById('game-msg');
  const instruction = document.getElementById('instruction');
  if (!startBtn || !gameArea || !clickerBtn) {
    return;
  }
  let score = 0;
  let timeLeft = 20;
  let intervalId;

  function endGame() {
    clearInterval(intervalId);
    clickerBtn.disabled = true;
    gameArea.classList.add('hidden');
    resultDiv.classList.remove('hidden');
    gameMsg.textContent = `Você marcou ${score} ponto${score === 1 ? '' : 's'}!`;
  }

  startBtn.addEventListener('click', () => {
    score = 0;
    timeLeft = 20;
    scoreEl.textContent = '0';
    timerEl.textContent = timeLeft.toString();
    startBtn.classList.add('hidden');
    instruction.classList.add('hidden');
    resultDiv.classList.add('hidden');
    gameArea.classList.remove('hidden');
    clickerBtn.disabled = false;
    // inicia contador
    intervalId = setInterval(() => {
      timeLeft--;
      timerEl.textContent = timeLeft.toString();
      if (timeLeft <= 0) {
        endGame();
      }
    }, 1000);
  });

  clickerBtn.addEventListener('click', () => {
    score++;
    scoreEl.textContent = score.toString();
  });
}