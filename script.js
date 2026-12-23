const missionStart = new Date('2026-12-23T00:00:00Z');
const today = new Date();
const elapsedDays = Math.floor((today - missionStart) / 86400000) + 1;
const missionDay = Math.min(365, Math.max(1, elapsedDays));

const progress = document.querySelector('.progress i');
if (progress) {
  progress.style.width = `${(missionDay / 365) * 100}%`;
}

const missionLabel = document.querySelector('.mission-card strong');
if (missionLabel) {
  missionLabel.textContent = `Day ${String(missionDay).padStart(3, '0')} / 365`;
}

/* Day 002 — interactive agent-loop demo */
const agentScenarios = [
  {
    goal: 'Summarise what “context window” means, with sources.',
    steps: [
      ['perceive', 'The goal is vague: which model? how deep? The agent notes the ambiguity instead of guessing silently.'],
      ['plan', 'Plan: search trusted docs → read the best two → compare definitions → write a short summary with links.'],
      ['act', 'Tool call: web search for “LLM context window definition”.'],
      ['observe', 'Results mix marketing pages with real docs. Observation: filter to primary sources, then re-plan.'],
      ['plan', 'Re-plan: open the two most authoritative pages and extract the exact definitions.'],
      ['act', 'Tool call: fetch both pages and pull the relevant sections.'],
      ['observe', 'Both agree: it is the maximum tokens the model can consider at once. Evidence is consistent.'],
      ['act', 'Writes the summary, cites both sources, and marks the goal complete only after checking every claim has a source.']
    ]
  },
  {
    goal: 'Make the failing login test pass without breaking other tests.',
    steps: [
      ['perceive', 'Reads the test failure: “expected 200, got 401” on the login endpoint.'],
      ['plan', 'Plan: reproduce locally → inspect the auth code path → fix the smallest cause → run the full suite.'],
      ['act', 'Tool call: run the single failing test to reproduce it.'],
      ['observe', 'Reproduced. The token expiry check uses seconds where the test sends milliseconds.'],
      ['plan', 'Re-plan: fix the unit conversion only — no broad refactor, lower risk.'],
      ['act', 'Tool call: edit the expiry comparison and re-run the login test.'],
      ['observe', 'Login test passes. But one session test now fails — the loop is not done yet.'],
      ['act', 'Adjusts the shared helper, runs the whole suite: all green. Goal verified, not assumed.']
    ]
  },
  {
    goal: 'Book a 90-minute study session tomorrow when I am free.',
    steps: [
      ['perceive', 'Checks the calendar: classes until 15:00, free after 16:00, gym at 19:00.'],
      ['plan', 'Plan: propose 16:30–18:00, create the event, then verify it saved.'],
      ['act', 'Tool call: create calendar event “Deep study — Neural Frontier”.'],
      ['observe', 'The calendar returns a conflict warning: a hidden recurring event overlaps 17:30.'],
      ['plan', 'Re-plan instead of forcing it: move to 16:00–17:30 and keep the gym buffer.'],
      ['act', 'Tool call: update the event to the new time.'],
      ['observe', 'Saved with no conflict. Reads the event back to confirm the exact time.'],
      ['act', 'Reports the booked time to the human. Acting, observing, and verifying — that is the loop.']
    ]
  }
];

const loopLog = document.querySelector('#loop-log');
if (loopLog) {
  const goalEl = document.querySelector('#mission-goal');
  const nextBtn = document.querySelector('#loop-next');
  const autoBtn = document.querySelector('#loop-auto');
  const resetBtn = document.querySelector('#loop-reset');
  const bar = document.querySelector('#loop-progress-bar');
  const stageEls = [...document.querySelectorAll('.loop-steps li')];
  const scenarioBtns = [...document.querySelectorAll('.scenario')];
  let scenarioIndex = 0;
  let stepIndex = 0;
  let autoTimer = null;

  const stageLabel = { perceive: '👁 Perceive', plan: '🧭 Plan', act: '🛠 Act', observe: '🔍 Observe' };

  function stopAuto() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = null;
    autoBtn.textContent = 'Auto-play';
    autoBtn.setAttribute('aria-pressed', 'false');
  }

  function renderReset() {
    stopAuto();
    stepIndex = 0;
    goalEl.textContent = agentScenarios[scenarioIndex].goal;
    loopLog.innerHTML = '<p class="log-empty">Press “Next step” to start the loop.</p>';
    bar.style.width = '0%';
    stageEls.forEach((el) => el.classList.remove('is-active', 'is-done'));
    nextBtn.disabled = false;
    nextBtn.textContent = 'Next step →';
  }

  function advance() {
    const steps = agentScenarios[scenarioIndex].steps;
    if (stepIndex >= steps.length) { stopAuto(); return; }
    if (stepIndex === 0) loopLog.innerHTML = '';
    const [stage, text] = steps[stepIndex];
    stageEls.forEach((el) => {
      el.classList.toggle('is-active', el.dataset.stage === stage);
      if (el.dataset.stage === stage) el.classList.add('is-done');
    });
    const entry = document.createElement('p');
    const label = document.createElement('span');
    label.className = 'log-stage';
    label.textContent = `Step ${stepIndex + 1} · ${stageLabel[stage]} — `;
    entry.append(label, document.createTextNode(text));
    loopLog.append(entry);
    loopLog.scrollTop = loopLog.scrollHeight;
    stepIndex += 1;
    bar.style.width = `${(stepIndex / steps.length) * 100}%`;
    if (stepIndex >= steps.length) {
      const done = document.createElement('p');
      done.className = 'log-done';
      done.textContent = '✓ Goal reached and verified. Loop complete — pick another mission or reset.';
      loopLog.append(done);
      loopLog.scrollTop = loopLog.scrollHeight;
      nextBtn.disabled = true;
      nextBtn.textContent = 'Loop complete ✓';
      stopAuto();
    }
  }

  nextBtn.addEventListener('click', advance);
  resetBtn.addEventListener('click', renderReset);
  autoBtn.addEventListener('click', () => {
    if (autoTimer) { stopAuto(); return; }
    autoBtn.textContent = 'Pause';
    autoBtn.setAttribute('aria-pressed', 'true');
    advance();
    autoTimer = setInterval(advance, 1600);
  });
  scenarioBtns.forEach((btn) => btn.addEventListener('click', () => {
    scenarioIndex = Number(btn.dataset.scenario);
    scenarioBtns.forEach((b) => {
      b.classList.toggle('is-active', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
    renderReset();
  }));
  renderReset();
}

/* Day 002 — self-check quiz */
const quizFeedback = document.querySelector('#quiz-feedback');
document.querySelectorAll('.quiz-option').forEach((option) => {
  option.addEventListener('click', () => {
    const correct = option.dataset.correct === 'true';
    document.querySelectorAll('.quiz-option').forEach((o) => o.classList.remove('is-correct', 'is-wrong'));
    option.classList.add(correct ? 'is-correct' : 'is-wrong');
    quizFeedback.textContent = correct
      ? '✓ Correct — goal, multiple steps, tools, a human approval gate, and verification. That is an agent.'
      : '✗ Not quite — that is a single response with no goal loop, tools, or verification. Try again.';
  });
});
