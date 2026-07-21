let state = loadState();

function hasAnswers() {
  return Object.keys(state.answers).length > 0;
}

function setAnswer(questionId, value) {
  state.answers[questionId] = value;
  saveState(state);
}

function toggleChecklistItem(itemId) {
  state.checklist[itemId] = !state.checklist[itemId];
  saveState(state);
}

function resetAll() {
  state = { answers: {}, checklist: {}, completedAt: null };
  clearState();
}

function render() {
  const hash = window.location.hash || '#/';
  const app = document.getElementById('app');

  if (hash === '#/' || hash === '') {
    app.innerHTML = renderIntro();
    wireIntro();
    return;
  }

  const wizardMatch = hash.match(/^#\/wizard\/(\d+)$/);
  if (wizardMatch) {
    const index = parseInt(wizardMatch[1], 10);
    if (index < 0 || index >= QUESTIONS.length) {
      window.location.hash = '#/';
      return;
    }
    app.innerHTML = renderWizardStep(index);
    wireWizardStep(index);
    return;
  }

  if (hash === '#/results') {
    app.innerHTML = renderResults();
    wireResults();
    return;
  }

  window.location.hash = '#/';
}

function renderIntro() {
  return `
    <section class="intro">
      <h1>Personal Threat Model Wizard</h1>
      <p>Answer a short series of questions about your situation. This tool works out a rough personal threat
      tier and a concrete, checkable list of privacy and security measures matched to it, from basic account
      hygiene up through self-hosting your own infrastructure.</p>
      <p class="privacy-note">Nothing you enter here is sent anywhere. Your answers and checklist are stored only
      in this browser's local storage.</p>
      <div class="intro-actions">
        <button id="start-btn" class="btn btn-primary">${hasAnswers() ? 'Continue' : 'Start'}</button>
        ${hasAnswers() ? '<button id="results-btn" class="btn btn-secondary">Jump to results</button>' : ''}
        ${hasAnswers() ? '<button id="reset-btn" class="btn btn-text">Start over</button>' : ''}
      </div>
    </section>
  `;
}

function wireIntro() {
  document.getElementById('start-btn').addEventListener('click', () => {
    window.location.hash = '#/wizard/0';
  });
  const resultsBtn = document.getElementById('results-btn');
  if (resultsBtn) {
    resultsBtn.addEventListener('click', () => {
      window.location.hash = '#/results';
    });
  }
  const resetBtn = document.getElementById('reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm('Clear all saved answers and checklist state? This cannot be undone.')) {
        resetAll();
        render();
        window.location.hash = '#/';
      }
    });
  }
}

function renderWizardStep(index) {
  const question = QUESTIONS[index];
  const total = QUESTIONS.length;
  const progressPct = Math.round((index / total) * 100);
  const isLast = index === total - 1;

  return `
    <section class="wizard-step">
      <div class="progress-bar"><div class="progress-fill" style="width: ${progressPct}%"></div></div>
      <p class="step-count">Question ${index + 1} of ${total} &middot; ${question.section}</p>
      <h2>${question.prompt}</h2>
      <div id="question-input">${renderQuestionInput(question)}</div>
      <div class="wizard-nav">
        ${index > 0 ? '<button id="back-btn" class="btn btn-secondary">Back</button>' : '<span></span>'}
        <button id="next-btn" class="btn btn-primary">${isLast ? 'See results' : 'Next'}</button>
      </div>
    </section>
  `;
}

function renderQuestionInput(question) {
  const current = state.answers[question.id];

  if (question.type === 'boolean') {
    return `
      <div class="option-group">
        <label class="option ${current === true ? 'selected' : ''}">
          <input type="radio" name="q" value="true" ${current === true ? 'checked' : ''} /> Yes
        </label>
        <label class="option ${current === false ? 'selected' : ''}">
          <input type="radio" name="q" value="false" ${current === false ? 'checked' : ''} /> No
        </label>
      </div>
    `;
  }

  if (question.type === 'single') {
    return `
      <div class="option-group">
        ${question.options
          .map(
            (opt) => `
          <label class="option ${current === opt.value ? 'selected' : ''}">
            <input type="radio" name="q" value="${opt.value}" ${current === opt.value ? 'checked' : ''} /> ${opt.label}
          </label>`
          )
          .join('')}
      </div>
    `;
  }

  if (question.type === 'multi') {
    const currentArr = Array.isArray(current) ? current : [];
    return `
      <div class="option-group">
        ${question.options
          .map(
            (opt) => `
          <label class="option ${currentArr.includes(opt.value) ? 'selected' : ''}">
            <input type="checkbox" name="q" value="${opt.value}" ${currentArr.includes(opt.value) ? 'checked' : ''} /> ${opt.label}
          </label>`
          )
          .join('')}
      </div>
    `;
  }

  return '';
}

function wireWizardStep(index) {
  const question = QUESTIONS[index];

  document.querySelectorAll('#question-input input').forEach((input) => {
    input.addEventListener('change', () => {
      if (question.type === 'boolean') {
        setAnswer(question.id, input.value === 'true');
      } else if (question.type === 'single') {
        setAnswer(question.id, input.value);
      } else if (question.type === 'multi') {
        const checked = Array.from(
          document.querySelectorAll('#question-input input[type="checkbox"]:checked')
        ).map((el) => el.value);
        setAnswer(question.id, checked);
      }
      document.getElementById('app').innerHTML = renderWizardStep(index);
      wireWizardStep(index);
    });
  });

  const backBtn = document.getElementById('back-btn');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      window.location.hash = `#/wizard/${index - 1}`;
    });
  }

  document.getElementById('next-btn').addEventListener('click', () => {
    if (index === QUESTIONS.length - 1) {
      state.completedAt = Date.now();
      saveState(state);
      window.location.hash = '#/results';
    } else {
      window.location.hash = `#/wizard/${index + 1}`;
    }
  });
}

function renderResults() {
  const result = computeResult(state.answers);
  const grouped = groupItemsByTier(result.items);

  let itemsHtml = '';
  for (const tier of Object.keys(grouped)) {
    itemsHtml += `<h3>${TIER_LABELS[tier]}</h3><ul class="checklist">`;
    for (const item of grouped[tier]) {
      const checked = !!state.checklist[item.id];
      itemsHtml += `
        <li class="checklist-item">
          <label>
            <input type="checkbox" data-item-id="${item.id}" ${checked ? 'checked' : ''} />
            <span class="item-title ${checked ? 'done' : ''}">${item.title}</span>
          </label>
          <p class="item-why">${item.why}</p>
        </li>
      `;
    }
    itemsHtml += '</ul>';
  }

  return `
    <section class="results">
      <h1>Your Results</h1>
      <p class="tier-summary">Tier(s) reached: <strong>${result.tiers.map((t) => TIER_LABELS[t]).join(', ')}</strong></p>
      <p class="privacy-note">Nothing here was sent anywhere. This checklist is saved only in this browser's local storage.</p>
      <div class="results-actions">
        <button id="export-btn" class="btn btn-primary">Export report</button>
        <button id="retake-btn" class="btn btn-secondary">Retake / edit answers</button>
        <button id="reset-btn" class="btn btn-text">Start over</button>
      </div>
      ${itemsHtml}
    </section>
  `;
}

function wireResults() {
  const result = computeResult(state.answers);

  document.querySelectorAll('.checklist-item input[type="checkbox"]').forEach((input) => {
    input.addEventListener('change', () => {
      toggleChecklistItem(input.dataset.itemId);
      input.closest('.checklist-item').querySelector('.item-title').classList.toggle('done', input.checked);
    });
  });

  document.getElementById('export-btn').addEventListener('click', () => {
    downloadReport(result);
  });

  document.getElementById('retake-btn').addEventListener('click', () => {
    window.location.hash = '#/wizard/0';
  });

  document.getElementById('reset-btn').addEventListener('click', () => {
    if (confirm('Clear all saved answers and checklist state? This cannot be undone.')) {
      resetAll();
      render();
      window.location.hash = '#/';
    }
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

function initTheme() {
  const saved = loadTheme();
  if (saved) applyTheme(saved);
  const toggle = document.getElementById('theme-toggle');
  toggle.addEventListener('click', () => {
    const current =
      document.documentElement.getAttribute('data-theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    saveTheme(next);
  });
}

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', () => {
  initTheme();
  render();
});
