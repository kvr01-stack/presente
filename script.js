// ========================= PERSONALIZE AQUI =========================
// Data oficial: 15/02/2024
const relationshipStart = "2024-02-15";

// Playlist das 4 músicas (coloque os arquivos na pasta musica/)
const playlist = [
  { title: "All That Matters", src: "musica/all-that-matters.mp3" },
  { title: "Mirrors", src: "musica/mirrors.mp3" },
  { title: "Raindance", src: "musica/raindance.mp3" },
  { title: "Die For You", src: "musica/die-for-you.mp3" }
];

// Quiz com 5 perguntas
const quizQuestions = [
  {
    q: "Quando nos conhecemos?",
    a: ["14/02/2024", "15/02/2024", "02/03/2024"],
    correct: 1
  },
  {
    q: "Onde tudo começou?",
    a: ["Na escola", "No shopping", "Na praça"],
    correct: 0
  },
  {
    q: "Quando foi nosso primeiro encontro?",
    a: ["15/02/2024", "25/02/2024", "02/03/2024"],
    correct: 2
  },
  {
    q: "Que dia especial marca os seus 18 anos?",
    a: ["19 de Dezembro", "25 de Dezembro", "15 de Fevereiro"],
    correct: 0
  },
  {
    q: "Qual é a minha coisa favorita em você, Nanda?",
    a: ["Seu sorriso, sua força e o seu jeitinho", "Seu sono", "Seu atraso"],
    correct: 0
  }
];

// Carrossel com as fotos reais da história de vocês (na pasta fotos_amor/)
const memories = [
  {
    src: "fotos_amor/conhecemos.jpeg",
    title: "15/02/2024 — Onde tudo começou",
    text: "Na escola, sem imaginar que esse momento seria o início da melhor parte da minha vida. Foi aqui que a nossa história começou."
  },
  {
    src: "fotos_amor/1_namorados.jpeg",
    title: "Nosso começo de namoro",
    text: "Cada detalhe, cada sorriso e cada gesto de carinho mostrando o quanto a gente combina desde os primeiros dias."
  },
  {
    src: "fotos_amor/sorriso.jpeg",
    title: "O sorriso que ilumina tudo",
    text: "Seja num momento espontâneo ou tímido, o seu jeito leve e esse brilho no olhar sempre ganham o meu dia."
  },
  {
    src: "fotos_amor/ela.jpeg",
    title: "Simplesmente você, Maria Fernanda",
    text: "Admiro cada pedacinho de quem você é. Esse sorriso aberto é, sem dúvida, a minha vista favorita no mundo."
  },
  {
    src: "fotos_amor/aniversario1.jpeg",
    title: "Sempre juntos, lado a lado",
    text: "Em cada comemoração e em cada abraço apertado, a certeza de que o meu lugar favorito é bem pertinho de você."
  },
  {
    src: "fotos_amor/aniversario2.jpeg",
    title: "Celebrando a vida e a família",
    text: "Compartilhar datas especiais e estar rodeado de quem a gente ama fica ainda mais marcante quando tenho você comigo."
  },
  {
    src: "fotos_amor/minha_formatura.jpeg",
    title: "Um marco inesquecível",
    text: "Ter você do meu lado na minha formatura deixou essa conquista ainda mais especial. Obrigado por celebrar minhas vitórias comigo."
  },
  {
    src: "fotos_amor/nos_dois.jpeg",
    title: "Nós dois — Rumo aos seus 18 anos",
    text: "Olhando pra tudo o que já vivemos até aqui, só tenho orgulho da gente. Que venham os seus 18 anos, o Natal e muitos outros capítulos juntos!"
  },
  {
    src: "fotos_amor/foto09.jpg",
    title: "Meu porto seguro",
    text: "Encostadinhos assim, onde o tempo parece parar e tudo faz sentido. Obrigado por ser minha paz e minha melhor companhia."
  },
  {
    src: "fotos_amor/foto10.png",
    title: "A razão de tudo isso",
    text: "Esse seu sorriso é a minha coisa favorita no mundo inteiro. Obrigado por ser exatamente quem você é, Nanda.",
    bigLove: true
  }
];
// ===================================================================

// 1. TELA DE ENTRADA: K ♡ MF
const gateScreen = document.getElementById("gateScreen");
const mainSite = document.getElementById("mainSite");
const unlockForm = document.getElementById("unlockForm");
const input1 = document.getElementById("inputInitial1");
const input2 = document.getElementById("inputInitial2");
const gateError = document.getElementById("gateError");

input1.addEventListener("input", () => {
  gateError.textContent = "";
  if (input1.value.trim().length >= 1) input2.focus();
});
input2.addEventListener("input", () => { gateError.textContent = ""; });

unlockForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val1 = input1.value.trim().toUpperCase();
  const val2 = input2.value.trim().toUpperCase();

  if (val1 === "K" && val2 === "MF") {
    gateScreen.classList.add("unlocking");
    spawnCelebration(24);
    startBackgroundMusic();
    setTimeout(() => {
      gateScreen.classList.add("hidden");
      mainSite.classList.remove("hidden");
      window.scrollTo(0, 0);
    }, 550);
  } else {
    gateError.textContent = "Ops! Dica: K ♡ MF 😉";
    const card = gateScreen.querySelector(".gate-card");
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");
  }
});

// 2. ELEMENTOS FLUTUANTES
const floatingLayer = document.getElementById("floatingLayer");
const symbols = ["✦", "❄", "♡", "✨", "♥"];
for (let i = 0; i < 24; i++) {
  const el = document.createElement("span");
  const sym = symbols[i % symbols.length];
  el.className = "floater";
  el.textContent = sym;
  el.style.color = sym === "✦" || sym === "✨" ? "#f5d08a" : (sym === "❄" ? "#ffffff" : "#e88fb0");
  el.style.left = Math.random() * 100 + "%";
  el.style.fontSize = (12 + Math.random() * 16) + "px";
  el.style.animationDuration = (14 + Math.random() * 16) + "s";
  el.style.animationDelay = (-Math.random() * 25) + "s";
  floatingLayer.appendChild(el);
}

function spawnCelebration(amount) {
  for (let i = 0; i < amount; i++) {
    const el = document.createElement("span");
    el.className = "floater";
    el.textContent = i % 3 === 0 ? "🎂" : (i % 2 === 0 ? "💗" : "✨");
    el.style.left = (10 + Math.random() * 80) + "%";
    el.style.fontSize = (16 + Math.random() * 16) + "px";
    el.style.animationDuration = (4 + Math.random() * 4) + "s";
    el.style.animationDelay = (Math.random() * 0.6) + "s";
    floatingLayer.appendChild(el);
    setTimeout(() => el.remove(), 8000);
  }
}

// 3. QUIZ (5 PERGUNTAS)
let questionIndex = 0, score = 0, selectedAnswer = null;
const questionText = document.getElementById("questionText");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextQuestion");

function renderQuestion() {
  const item = quizQuestions[questionIndex];
  selectedAnswer = null;
  nextBtn.disabled = true;
  nextBtn.style.opacity = "0.5";
  questionText.textContent = item.q;
  document.getElementById("questionNumber").textContent = `Pergunta ${questionIndex + 1} de ${quizQuestions.length}`;
  document.getElementById("progressBar").style.width = `${(questionIndex / quizQuestions.length) * 100}%`;
  answersEl.innerHTML = "";

  item.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = answer;
    button.addEventListener("click", () => {
      selectedAnswer = index;
      [...answersEl.children].forEach((el) => el.classList.remove("selected"));
      button.classList.add("selected");
      nextBtn.disabled = false;
      nextBtn.style.opacity = "1";
    });
    answersEl.appendChild(button);
  });

  nextBtn.textContent = questionIndex === quizQuestions.length - 1 ? "Ver resultado ♡" : "Próxima pergunta";
}

nextBtn.addEventListener("click", () => {
  if (selectedAnswer === null) return;
  if (selectedAnswer === quizQuestions[questionIndex].correct) score++;
  questionIndex++;

  if (questionIndex < quizQuestions.length) {
    renderQuestion();
  } else {
    document.getElementById("quizContent").classList.add("hidden");
    document.getElementById("quizResult").classList.remove("hidden");
    document.getElementById("progressBar").style.width = "100%";
    document.getElementById("scoreText").textContent =
      `Você acertou ${score} de ${quizQuestions.length}, Maria! Mas a verdade é que, quando o assunto é você e a nossa história, cada lembrança já vale nota máxima.`;
    spawnCelebration(18);
  }
});

function restartQuiz() {
  questionIndex = 0;
  score = 0;
  document.getElementById("quizContent").classList.remove("hidden");
  document.getElementById("quizResult").classList.add("hidden");
  renderQuestion();
}
renderQuestion();

// 4. CARROSSEL COM 10 FOTOS + SWIPE NO CELULAR
let slideIndex = 0;
const image = document.getElementById("slideImage");
const placeholder = document.getElementById("photoPlaceholder");
const dots = document.getElementById("dots");
const photoCounter = document.getElementById("photoCounter");
const photoFrame = document.getElementById("photoFrame");

function showSlide(index) {
  slideIndex = (index + memories.length) % memories.length;
  const memory = memories[slideIndex];

  image.style.display = "block";
  placeholder.style.display = "none";
  image.src = memory.src;
  image.alt = memory.title;

  image.classList.toggle("ajuste-foto7", memory.src.includes("minha_formatura.jpeg"));
  image.classList.toggle("ajuste-foto10", memory.src.includes("foto10.png"));

  image.onerror = () => {
    image.style.display = "none";
    placeholder.style.display = "grid";
  };

  placeholder.innerHTML = `<div><strong>Adicione nossa foto ${slideIndex + 1} ♡</strong>Arquivo esperado: <code>${memory.src}</code></div>`;
  photoCounter.textContent = `${slideIndex + 1} / ${memories.length}`;

  document.getElementById("slideTitle").textContent = memory.title;
  const slideTextEl = document.getElementById("slideText");
  slideTextEl.innerHTML = memory.bigLove
    ? `${memory.text}<span class="big-love">EU TE AMO! ❤️</span>`
    : memory.text;

  dots.innerHTML = "";
  memories.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "dot" + (i === slideIndex ? " active" : "");
    dot.setAttribute("aria-label", `Ir para foto ${i + 1}`);
    dot.addEventListener("click", () => showSlide(i));
    dots.appendChild(dot);
  });
}

document.getElementById("prevSlide").addEventListener("click", () => showSlide(slideIndex - 1));
document.getElementById("nextSlide").addEventListener("click", () => showSlide(slideIndex + 1));

let touchStartX = 0;
photoFrame.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
photoFrame.addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diff) > 40) showSlide(diff < 0 ? slideIndex + 1 : slideIndex - 1);
}, { passive: true });

showSlide(0);

// 5. CONTADOR DE RELACIONAMENTO (15/02/2024)
function updateCounter() {
  const start = new Date(relationshipStart + "T00:00:00");
  const now = new Date();
  if (Number.isNaN(start.getTime()) || start > now) return;

  let years = now.getFullYear() - start.getFullYear();
  const anniversary = new Date(start);
  anniversary.setFullYear(start.getFullYear() + years);
  if (anniversary > now) years--;

  const totalMs = now - start;
  const totalDays = Math.floor(totalMs / 86400000);
  const totalHours = Math.floor(totalMs / 3600000);
  const totalMinutes = Math.floor(totalMs / 60000);

  document.getElementById("years").textContent = years;
  document.getElementById("days").textContent = totalDays;
  document.getElementById("hours").textContent = totalHours;
  document.getElementById("minutes").textContent = totalMinutes;
}
updateCounter();
setInterval(updateCounter, 30000);

// 6. ABRA QUANDO: CARTÕES QUE REVELAM AO CLICAR
document.querySelectorAll(".hug-card").forEach((card) => {
  const toggleCard = () => {
    const isOpen = card.classList.toggle("revealed");
    card.setAttribute("aria-expanded", String(isOpen));
  };
  card.addEventListener("click", toggleCard);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleCard();
    }
  });
});

// 7. ENVELOPE INTERATIVO DE ANIVERSÁRIO & NATAL
const christmasEnvelope = document.getElementById("christmasEnvelope");
const christmasLetter = document.getElementById("christmasLetter");
const closeEnvelopeBtn = document.getElementById("closeEnvelopeBtn");

function openChristmasEnvelope() {
  christmasEnvelope.classList.add("opened");
  christmasLetter.classList.add("open");
  spawnCelebration(32);
}

christmasEnvelope.addEventListener("click", openChristmasEnvelope);
christmasEnvelope.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openChristmasEnvelope();
  }
});

closeEnvelopeBtn.addEventListener("click", () => {
  christmasLetter.classList.remove("open");
  christmasEnvelope.classList.remove("opened");
});

// ===== MINI-PLAYER DISCO DE VINIL COM PLAYLIST =====
let currentTrack = 0;
const bgMusic = document.getElementById("bgMusic");
const vinylWidget = document.getElementById("vinylWidget");
const vinylDisc = document.getElementById("vinylDisc");
const playPauseBtn = document.getElementById("playPauseBtn");
const nextTrackBtn = document.getElementById("nextTrackBtn");
const muteBtn = document.getElementById("muteBtn");
const volumeSlider = document.getElementById("volumeSlider");
const trackNameEl = document.getElementById("trackName");
const trackStatusEl = document.getElementById("trackStatus");

const icons = {
  play: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>',
  volOn: '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>',
  volOff: '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>'
};

function loadTrack(index, autoPlay = true) {
  currentTrack = (index + playlist.length) % playlist.length;
  bgMusic.src = playlist[currentTrack].src;
  trackNameEl.textContent = playlist[currentTrack].title;
  vinylDisc.title = `Tocando: ${playlist[currentTrack].title}`;
  if (autoPlay) {
    bgMusic.play().then(syncPlayerUI).catch(syncPlayerUI);
  } else {
    syncPlayerUI();
  }
}

function syncPlayerUI() {
  if (!bgMusic) return;
  const isPaused = bgMusic.paused;
  vinylDisc.classList.toggle("paused", isPaused);
  playPauseBtn.innerHTML = isPaused ? icons.play : icons.pause;
  trackStatusEl.textContent = isPaused ? "Pausado" : "Tocando";
  muteBtn.innerHTML = bgMusic.muted || bgMusic.volume === 0 ? icons.volOff : icons.volOn;
}

function startBackgroundMusic() {
  if (!bgMusic) return;
  bgMusic.volume = Number(volumeSlider.value);
  vinylWidget.classList.remove("hidden");
  loadTrack(0, true);
}

bgMusic.addEventListener("ended", () => {
  loadTrack(currentTrack + 1, true);
});

vinylDisc.addEventListener("click", () => {
  const isOpen = vinylWidget.classList.toggle("open");
  vinylDisc.setAttribute("aria-expanded", String(isOpen));
});

playPauseBtn.addEventListener("click", () => {
  if (bgMusic.paused) bgMusic.play();
  else bgMusic.pause();
  syncPlayerUI();
});

nextTrackBtn.addEventListener("click", () => {
  loadTrack(currentTrack + 1, true);
});

muteBtn.addEventListener("click", () => {
  bgMusic.muted = !bgMusic.muted;
  syncPlayerUI();
});

volumeSlider.addEventListener("input", (e) => {
  bgMusic.volume = Number(e.target.value);
  if (bgMusic.volume > 0 && bgMusic.muted) bgMusic.muted = false;
  syncPlayerUI();
});