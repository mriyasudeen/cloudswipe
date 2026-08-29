(() => {
  const cards = window.CLOUDSWIPE_CARDS || [];
  const STORAGE_KEY = "cloudswipe-state-v1";

  const elements = {
    flashcard: document.querySelector("#flashcard"),
    cardFront: document.querySelector("#cardFront"),
    cardBack: document.querySelector("#cardBack"),
    deckPill: document.querySelector("#deckPill"),
    cardNumber: document.querySelector("#cardNumber"),
    backCardNumber: document.querySelector("#backCardNumber"),
    question: document.querySelector("#question"),
    answer: document.querySelector("#answer"),
    memoryHook: document.querySelector("#memoryHook"),
    examTrap: document.querySelector("#examTrap"),
    cardPosition: document.querySelector("#cardPosition"),
    knownCount: document.querySelector("#knownCount"),
    repeatCount: document.querySelector("#repeatCount"),
    revealAnswer: document.querySelector("#revealAnswer"),
    markRepeat: document.querySelector("#markRepeat"),
    markKnown: document.querySelector("#markKnown"),
    swipeToast: document.querySelector("#swipeToast"),
    openSettings: document.querySelector("#openSettings"),
    settingsDialog: document.querySelector("#settingsDialog"),
    installDialog: document.querySelector("#installDialog"),
    installApp: document.querySelector("#installApp"),
    resetProgress: document.querySelector("#resetProgress"),
    deckFilter: document.querySelector("#deckFilter"),
    weakOnly: document.querySelector("#weakOnly"),
    shuffleCards: document.querySelector("#shuffleCards")
  };

  const defaultState = {
    statuses: {},
    selectedDeck: "All",
    weakOnly: false,
    shuffle: false,
    currentCardId: cards[0]?.id || null
  };

  let state = loadState();
  let activeCards = [];
  let activeIndex = 0;
  let revealed = false;
  let touchStartY = 0;
  let touchStartX = 0;
  let pointerMoved = false;
  let deferredInstallPrompt = null;

  function loadState() {
    try {
      return { ...defaultState, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function seededShuffle(items) {
    return [...items].sort((a, b) => a.id.localeCompare(b.id)).sort(() => Math.random() - 0.5);
  }

  function rebuildDeck(keepCurrent = true) {
    let filtered = cards.filter(card => state.selectedDeck === "All" || card.deck === state.selectedDeck);

    if (state.weakOnly) {
      filtered = filtered.filter(card => state.statuses[card.id] === "repeat");
    }

    if (!filtered.length && state.weakOnly) {
      state.weakOnly = false;
      elements.weakOnly.checked = false;
      filtered = cards.filter(card => state.selectedDeck === "All" || card.deck === state.selectedDeck);
      showToast("No repeat cards yet");
    }

    activeCards = state.shuffle ? seededShuffle(filtered) : filtered;
    const retainedIndex = keepCurrent ? activeCards.findIndex(card => card.id === state.currentCardId) : -1;
    activeIndex = retainedIndex >= 0 ? retainedIndex : 0;
    state.currentCardId = activeCards[activeIndex]?.id || null;
    saveState();
    renderCard();
  }

  function currentCard() {
    return activeCards[activeIndex];
  }

  function renderCard() {
    const card = currentCard();
    if (!card) return;

    revealed = false;
    elements.flashcard.classList.remove("flipped", "slide-up", "slide-down");
    elements.cardBack.setAttribute("aria-hidden", "true");
    elements.cardFront.setAttribute("aria-hidden", "false");
    const deckColors = {
      Development: "var(--cyan)",
      Security: "var(--green)",
      Deployment: "var(--blue)",
      Troubleshooting: "var(--amber)",
      "Exam Tips": "var(--red)"
    };
    elements.deckPill.textContent = card.deck;
    elements.deckPill.style.color = deckColors[card.deck] || "var(--cyan)";
    elements.cardNumber.textContent = String(activeIndex + 1).padStart(2, "0");
    elements.backCardNumber.textContent = String(activeIndex + 1).padStart(2, "0");
    elements.question.textContent = card.question;
    elements.answer.textContent = card.answer;
    elements.memoryHook.textContent = card.memory;
    elements.examTrap.textContent = card.trap || "";
    elements.cardPosition.textContent = `${activeIndex + 1} / ${activeCards.length}`;
    elements.revealAnswer.textContent = "Reveal answer";
    elements.flashcard.setAttribute("aria-label", `${card.deck} flashcard. Tap to reveal answer.`);
    updateStats();
  }

  function updateStats() {
    const statusValues = Object.values(state.statuses);
    elements.knownCount.textContent = statusValues.filter(value => value === "known").length;
    elements.repeatCount.textContent = statusValues.filter(value => value === "repeat").length;
  }

  function toggleReveal(force) {
    revealed = typeof force === "boolean" ? force : !revealed;
    elements.flashcard.classList.toggle("flipped", revealed);
    elements.cardBack.setAttribute("aria-hidden", String(!revealed));
    elements.cardFront.setAttribute("aria-hidden", String(revealed));
    elements.revealAnswer.textContent = revealed ? "Show question" : "Reveal answer";
    elements.flashcard.setAttribute("aria-label", revealed ? "Answer shown. Tap to see the question." : "Flashcard. Tap to reveal answer.");
  }

  function moveCard(direction) {
    if (!activeCards.length) return;
    elements.flashcard.classList.add(direction > 0 ? "slide-up" : "slide-down");

    window.setTimeout(() => {
      activeIndex = (activeIndex + direction + activeCards.length) % activeCards.length;
      state.currentCardId = currentCard().id;
      saveState();
      renderCard();
    }, 190);
  }

  function markCard(status) {
    const card = currentCard();
    if (!card) return;
    state.statuses[card.id] = status;
    saveState();
    showToast(status === "known" ? "Marked as known ✓" : "Added to repeat ↻");

    if (state.weakOnly && status === "known") {
      rebuildDeck(false);
    } else {
      window.setTimeout(() => moveCard(1), 160);
    }
  }

  function showToast(message) {
    elements.swipeToast.textContent = message;
    elements.swipeToast.classList.add("show");
    elements.swipeToast.setAttribute("aria-hidden", "false");
    window.setTimeout(() => {
      elements.swipeToast.classList.remove("show");
      elements.swipeToast.setAttribute("aria-hidden", "true");
    }, 900);
  }

  function syncSettings() {
    elements.weakOnly.checked = state.weakOnly;
    elements.shuffleCards.checked = state.shuffle;
    elements.deckFilter.querySelectorAll("button").forEach(button => {
      button.classList.toggle("active", button.dataset.deck === state.selectedDeck);
    });
  }

  elements.flashcard.addEventListener("click", () => {
    if (!pointerMoved) toggleReveal();
    pointerMoved = false;
  });

  elements.flashcard.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleReveal();
    }
    if (event.key === "ArrowUp") moveCard(1);
    if (event.key === "ArrowDown") moveCard(-1);
  });

  elements.flashcard.addEventListener("touchstart", event => {
    const touch = event.changedTouches[0];
    touchStartY = touch.clientY;
    touchStartX = touch.clientX;
    pointerMoved = false;
  }, { passive: true });

  elements.flashcard.addEventListener("touchend", event => {
    const touch = event.changedTouches[0];
    const deltaY = touch.clientY - touchStartY;
    const deltaX = touch.clientX - touchStartX;

    if (Math.abs(deltaY) > 55 && Math.abs(deltaY) > Math.abs(deltaX)) {
      pointerMoved = true;
      moveCard(deltaY < 0 ? 1 : -1);
    }
  }, { passive: true });

  elements.revealAnswer.addEventListener("click", () => toggleReveal());
  elements.markRepeat.addEventListener("click", () => markCard("repeat"));
  elements.markKnown.addEventListener("click", () => markCard("known"));

  elements.openSettings.addEventListener("click", () => {
    syncSettings();
    elements.settingsDialog.showModal();
  });

  elements.deckFilter.addEventListener("click", event => {
    const button = event.target.closest("button[data-deck]");
    if (!button) return;
    state.selectedDeck = button.dataset.deck;
    syncSettings();
    rebuildDeck(false);
  });

  elements.weakOnly.addEventListener("change", event => {
    state.weakOnly = event.target.checked;
    rebuildDeck(false);
  });

  elements.shuffleCards.addEventListener("change", event => {
    state.shuffle = event.target.checked;
    rebuildDeck(false);
  });

  elements.installApp.addEventListener("click", async () => {
    elements.settingsDialog.close();
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
    } else {
      elements.installDialog.showModal();
    }
  });

  elements.resetProgress.addEventListener("click", () => {
    if (!window.confirm("Reset all Known and Repeat progress?")) return;
    state.statuses = {};
    saveState();
    updateStats();
    showToast("Progress reset");
  });

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    deferredInstallPrompt = event;
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js"));
  }

  syncSettings();
  rebuildDeck();
})();
