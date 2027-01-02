/**
 * Neural Frontier — Daily Learning Engine & Interactive Agent Lab
 *
 * Handles:
 * - Safe localStorage persistence for learner progress
 * - Journey Progress overview metrics (strictly separating published vs learner progress)
 * - Reusable Daily Lesson renderer (Day 001 and future Day 002+ entries)
 * - Interactive Agent Loop Simulation (Goal -> Observe -> Reason -> Act -> Evaluate -> Repeat)
 */

import {
  AGENT_SIMULATION_STEPS,
  LESSONS,
  ROADMAP_PHASES,
  TOTAL_JOURNEY_DAYS,
  TRACKS
} from '../data/lessons.js';

const STORAGE_KEY = 'neural_frontier_progress_v1';

function readStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completedDays: [], lastDay: 1 };
    const parsed = JSON.parse(raw);
    return {
      completedDays: Array.isArray(parsed.completedDays) ? parsed.completedDays : [],
      lastDay: typeof parsed.lastDay === 'number' ? parsed.lastDay : 1
    };
  } catch {
    return { completedDays: [], lastDay: 1 };
  }
}

function writeStorage(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Gracefully degrade when localStorage is unavailable or blocked
  }
}

export function initLearningSystem({ onProgressChange } = {}) {
  const storageState = readStorage();
  const completedDays = new Set(storageState.completedDays);
  const publishedLessons = LESSONS.filter((l) => l.published).sort((a, b) => a.day - b.day);
  const latestLesson = publishedLessons[publishedLessons.length - 1] || LESSONS[0];
  let activeDay = publishedLessons.some((l) => l.day === storageState.lastDay)
    ? storageState.lastDay
    : latestLesson.day;

  function persist() {
    writeStorage({
      completedDays: Array.from(completedDays),
      lastDay: activeDay
    });
  }

  function updateJourneyOverview() {
    const publishedCount = publishedLessons.length;
    const completedCount = publishedLessons.filter((l) => completedDays.has(l.day)).length;
    const latestDayStr = String(latestLesson.day).padStart(3, '0');

    // Hero published day indicator
    const heroDayBadge = document.getElementById('hero-published-day');
    if (heroDayBadge) {
      heroDayBadge.textContent = `Day ${latestDayStr} of ${TOTAL_JOURNEY_DAYS} · ${latestLesson.title}`;
    }

    // Continue learning CTA state when progress exists
    const hasProgress = completedCount > 0;
    const heroPrimaryCta = document.getElementById('hero-primary-cta');
    const navPrimaryCta = document.getElementById('nav-primary-cta');
    const continueBtn = document.getElementById('overview-continue-btn');

    if (heroPrimaryCta) {
      heroPrimaryCta.innerHTML = hasProgress
        ? 'Continue Learning <span aria-hidden="true">→</span>'
        : 'Start Learning <span aria-hidden="true">→</span>';
    }
    if (navPrimaryCta) {
      navPrimaryCta.textContent = hasProgress ? 'Continue Learning' : 'Start Learning';
    }
    if (continueBtn) {
      continueBtn.hidden = !hasProgress;
      continueBtn.textContent = `Continue Day ${String(activeDay).padStart(3, '0')} →`;
    }

    // Overview metrics (strictly derived from actual content)
    const elPublishedDay = document.getElementById('metric-published-day');
    const elPublishedCount = document.getElementById('metric-published-lessons');
    const elTracksCount = document.getElementById('metric-tracks-count');
    const elPersonalProgress = document.getElementById('metric-personal-progress');
    const elPersonalDetail = document.getElementById('metric-personal-detail');

    if (elPublishedDay) elPublishedDay.textContent = `Day ${latestDayStr}`;
    if (elPublishedCount) elPublishedCount.textContent = `${publishedCount} / ${TOTAL_JOURNEY_DAYS}`;
    if (elTracksCount) elTracksCount.textContent = `${TRACKS.length}`;
    if (elPersonalProgress) {
      elPersonalProgress.textContent = `${completedCount} / ${publishedCount}`;
    }
    if (elPersonalDetail) {
      elPersonalDetail.textContent =
        completedCount > 0
          ? 'Saved locally in your browser'
          : 'Mark a lesson complete to track progress';
    }

    // Segmented 7-phase journey bar
    const segContainer = document.getElementById('journey-segments');
    if (segContainer) {
      segContainer.innerHTML = ROADMAP_PHASES.map((phase) => {
        const span = phase.dayEnd - phase.dayStart + 1;
        const widthPct = (span / TOTAL_JOURNEY_DAYS) * 100;
        const phasePublished = publishedLessons.filter(
          (l) => l.day >= phase.dayStart && l.day <= phase.dayEnd
        ).length;
        const fillPct = Math.round((phasePublished / span) * 100);
        const isActivePhase = phasePublished > 0;
        return `
          <div
            class="journey-segment ${isActivePhase ? 'has-published' : ''}"
            style="width: ${widthPct.toFixed(2)}%"
            title="Phase ${phase.number}: ${phase.title} (Days ${phase.dayStart}–${phase.dayEnd}) · ${phasePublished} published"
          >
            <div class="segment-track">
              <div class="segment-fill" style="width: ${Math.max(phasePublished > 0 ? 12 : 0, fillPct)}%"></div>
            </div>
            <span class="segment-label">${phase.number}</span>
          </div>
        `;
      }).join('');
    }
  }

  function renderLesson(dayNumber, options = {}) {
    const lesson = publishedLessons.find((l) => l.day === dayNumber) || latestLesson;
    const simSteps = lesson.simulationSteps || AGENT_SIMULATION_STEPS;
    activeDay = lesson.day;
    persist();

    const container = document.getElementById('lesson-container');
    if (!container) return;

    const isCompleted = completedDays.has(lesson.day);
    const currentIndex = publishedLessons.findIndex((l) => l.day === lesson.day);
    const prevLesson = currentIndex > 0 ? publishedLessons[currentIndex - 1] : null;
    const nextLesson =
      currentIndex < publishedLessons.length - 1 ? publishedLessons[currentIndex + 1] : null;

    container.innerHTML = `
      <header class="lesson-header">
        <div class="lesson-header-meta">
          <span class="mono lesson-day-badge">DAY ${String(lesson.day).padStart(3, '0')} / ${TOTAL_JOURNEY_DAYS}</span>
          <span class="lesson-track-label">${lesson.trackLabel}</span>
          <span class="mono lesson-reading-time">${lesson.readingTime}</span>
        </div>
        <div class="lesson-header-main">
          <div>
            <h2 id="lesson-title" tabindex="-1">${lesson.title}</h2>
            <p class="lesson-summary">${lesson.summary}</p>
          </div>
          <button
            type="button"
            class="btn ${isCompleted ? 'btn-success' : 'btn-secondary'}"
            id="toggle-complete-btn"
            aria-pressed="${isCompleted}"
          >
            ${isCompleted ? '✓ Completed' : 'Mark as completed'}
          </button>
        </div>
      </header>

      <div class="lesson-body-grid">
        <div class="lesson-main-col">
          <section class="lesson-block" aria-label="Learning objectives">
            <h3 class="block-eyebrow">Learning Objectives</h3>
            <ul class="objectives-list">
              ${lesson.objectives.map((obj) => `<li>${obj}</li>`).join('')}
            </ul>
          </section>

          <section class="lesson-block" aria-label="Concept explanation">
            <h3 class="block-eyebrow">Concept Breakdown</h3>
            <div class="explanation-grid">
              ${lesson.explanation
                .map(
                  (sec) => `
                <div class="explanation-card">
                  <h4>${sec.heading}</h4>
                  <p>${sec.body}</p>
                </div>`
                )
                .join('')}
            </div>
          </section>

          <section class="lesson-block simulator-block" aria-label="Interactive lesson simulation">
            <div class="simulator-header">
              <div>
                <h3 class="block-eyebrow">${lesson.simulationTitle || 'Interactive Simulation · Agent Control Loop'}</h3>
                <p class="simulator-subtitle">
                  ${lesson.simulationSubtitle || 'Step through how an autonomous research assistant executes a real task without external API calls.'}
                </p>
              </div>
              <span class="sim-badge">SIMULATED · NO API KEY REQUIRED</span>
            </div>

            <div class="agent-loop-diagram" role="tablist" aria-label="Agent loop stages">
              ${simSteps.map(
                (st, idx) => `
                <button
                  type="button"
                  role="tab"
                  id="sim-tab-${idx}"
                  class="loop-node ${idx === 0 ? 'is-active' : ''}"
                  data-sim-step="${idx}"
                  aria-selected="${idx === 0 ? 'true' : 'false'}"
                  aria-controls="sim-panel"
                  tabindex="${idx === 0 ? '0' : '-1'}"
                >
                  <span class="loop-node-idx mono">0${idx + 1}</span>
                  <span class="loop-node-name">${st.label}</span>
                  <span class="loop-node-short">${st.short}</span>
                </button>`
              ).join('')}
            </div>

            <div class="simulator-controls">
              <div class="sim-btn-group">
                <button type="button" class="btn btn-primary btn-sm" id="sim-run-btn">Run simulation</button>
                <button type="button" class="btn btn-secondary btn-sm" id="sim-pause-btn" disabled>Pause</button>
                <button type="button" class="btn btn-secondary btn-sm" id="sim-next-btn">Next step</button>
                <button type="button" class="btn btn-ghost btn-sm" id="sim-reset-btn">Reset</button>
              </div>
              <div class="sim-progress-meta mono" id="sim-progress-label">Step 1 of ${simSteps.length}</div>
            </div>

            <div
              class="sim-progress-track"
              id="sim-progress-track"
              role="progressbar"
              aria-label="Simulation progress"
              aria-valuemin="1"
              aria-valuemax="${simSteps.length}"
              aria-valuenow="1"
              aria-valuetext="Step 1 of ${simSteps.length}"
            >
              <div class="sim-progress-fill" id="sim-progress-fill" style="width: ${(1 / simSteps.length) * 100}%"></div>
            </div>

            <div
              class="simulator-inspector"
              id="sim-panel"
              role="tabpanel"
              aria-labelledby="sim-tab-0"
              aria-live="polite"
            >
              <div class="inspector-stage">
                <h4 id="sim-step-title"></h4>
                <p id="sim-step-desc"></p>
                <div class="inspector-task-box">
                  <span class="mono label">AGENT CONTEXT</span>
                  <p id="sim-task-state"></p>
                </div>
              </div>
              <div class="inspector-terminal">
                <div class="terminal-bar">
                  <span class="mono">runtime-trace.log</span>
                  <span class="mono terminal-status">LOCAL SANDBOX</span>
                </div>
                <pre><code id="sim-tool-call"></code></pre>
                <div class="terminal-output" id="sim-sample-output"></div>
              </div>
            </div>
          </section>

          ${lesson.tokenWidget ? `
          <section class="lesson-block token-widget" aria-label="Live token estimator">
            <div class="simulator-header">
              <div>
                <h3 class="block-eyebrow">Try It · Live Token Estimator</h3>
                <p class="simulator-subtitle">
                  Type or paste text and watch the estimate update. This is a heuristic
                  (English ≈ 4 characters per token; code and non-Latin scripts cost more) —
                  a real tokenizer gives exact counts for a specific model.
                </p>
              </div>
              <span class="sim-badge">RUNS LOCALLY · NOTHING IS SENT</span>
            </div>
            <label class="token-input-label" for="token-input">Your text</label>
            <textarea id="token-input" class="token-input" rows="4" maxlength="20000"
              placeholder="Neural Frontier builds agents step by step.">Neural Frontier builds agents step by step.</textarea>
            <div class="token-stats" aria-live="polite">
              <div class="token-stat"><span class="mono token-stat-value" id="token-count">–</span><span class="token-stat-label">est. tokens</span></div>
              <div class="token-stat"><span class="mono token-stat-value" id="token-chars">–</span><span class="token-stat-label">characters</span></div>
              <div class="token-stat"><span class="mono token-stat-value" id="token-words">–</span><span class="token-stat-label">words</span></div>
              <div class="token-stat"><span class="mono token-stat-value" id="token-ratio">–</span><span class="token-stat-label">chars / token</span></div>
            </div>
            <div class="token-chunks" id="token-chunks" aria-label="Approximate token chunks"></div>
            <div class="token-windows" id="token-windows"></div>
          </section>` : ''}

          ${lesson.embeddingWidget ? `
          <section class="lesson-block embedding-widget" aria-label="Embedding similarity playground">
            <div class="simulator-header">
              <div>
                <h3 class="block-eyebrow">Try It · Vector Similarity Playground</h3>
                <p class="simulator-subtitle">
                  Pick a word. Its nearest neighbours by cosine similarity light up, with the
                  scores ranked beside the plot. These are hand-placed toy 2-D coordinates so
                  you can see the geometry — real embeddings use hundreds of learned dimensions
                  and are never drawn this neatly.
                </p>
              </div>
              <span class="sim-badge">TOY 2-D VECTORS · RUNS LOCALLY</span>
            </div>
            <div class="embedding-chips" id="embedding-chips" role="group" aria-label="Choose a query word"></div>
            <div class="embedding-layout">
              <svg class="embedding-plot" id="embedding-plot" viewBox="-1.18 -1.18 2.36 2.36"
                role="img" aria-label="Scatter plot of toy word vectors grouped into animal, technology, food, and royalty clusters"></svg>
              <div class="embedding-results">
                <h4 class="embedding-results-title" id="embedding-results-title">Nearest to “cat”</h4>
                <ol class="embedding-neighbours" id="embedding-neighbours"></ol>
                <p class="embedding-note">
                  Cosine similarity compares direction from the centre: 1.00 = same direction,
                  0 = unrelated, −1.00 = opposite. Notice the farthest words are not random —
                  they sit in the opposite cluster.
                </p>
              </div>
            </div>
          </section>` : ''}

          ${lesson.splitWidget ? `
          <section class="lesson-block split-widget" aria-label="Train test split explorer">
            <div class="simulator-header">
              <div>
                <h3 class="block-eyebrow">Try It · Train/Test Split Explorer</h3>
                <p class="simulator-subtitle">
                  A toy inbox of 60 labelled emails (42 ham, 18 spam). Drag the test size,
                  toggle stratification, and re-shuffle: watch how class balance in the hidden
                  test set holds steady — or wobbles — depending on how you split.
                </p>
              </div>
              <span class="sim-badge">TOY DATA · RUNS LOCALLY</span>
            </div>
            <div class="split-controls">
              <label class="split-control" for="split-ratio">
                <span>Test size <span class="mono" id="split-ratio-value">20%</span></span>
                <input type="range" id="split-ratio" min="10" max="50" step="5" value="20" />
              </label>
              <label class="split-control split-toggle" for="split-stratify">
                <input type="checkbox" id="split-stratify" checked />
                <span>Stratify (keep 70/30 class balance)</span>
              </label>
              <button type="button" class="btn btn-secondary btn-sm" id="split-reshuffle">Re-shuffle split</button>
            </div>
            <div class="split-legend" aria-hidden="true">
              <span><span class="split-dot is-train"></span> Train</span>
              <span><span class="split-dot is-test"></span> Test (hidden)</span>
              <span><span class="split-dot is-ham"></span> Ham</span>
              <span><span class="split-dot is-spam"></span> Spam</span>
            </div>
            <div class="split-grid" id="split-grid" role="img"
              aria-label="Grid of 60 emails coloured by train or test assignment and ham or spam label"></div>
            <div class="split-stats" id="split-stats" aria-live="polite"></div>
            <p class="split-note" id="split-note"></p>
          </section>` : ''}

          ${lesson.parallelWidget ? `
          <section class="lesson-block parallel-widget" aria-label="Parallel speedup explorer">
            <div class="simulator-header">
              <div>
                <h3 class="block-eyebrow">Try It · Parallel Speedup Explorer</h3>
                <p class="simulator-subtitle">
                  A 100-second job with a serial slice that no worker count can shrink.
                  Drag the serial fraction and the worker count (CPU cores → GPU lanes →
                  cluster) and watch Amdahl's Law flatten the speedup curve.
                </p>
              </div>
              <span class="sim-badge">AMDAHL'S LAW · RUNS LOCALLY</span>
            </div>
            <div class="split-controls">
              <label class="split-control" for="parallel-serial">
                <span>Serial work <span class="mono" id="parallel-serial-value">10%</span></span>
                <input type="range" id="parallel-serial" min="0" max="50" step="1" value="10" />
              </label>
              <label class="split-control" for="parallel-workers">
                <span>Workers <span class="mono" id="parallel-workers-value">8</span></span>
                <input type="range" id="parallel-workers" min="0" max="12" step="1" value="3" />
              </label>
            </div>
            <div class="parallel-bars" id="parallel-bars" role="img"
              aria-label="Speedup bars for 1, 8, 64, 512 and 4096 workers"></div>
            <div class="split-stats" id="parallel-stats" aria-live="polite"></div>
            <p class="split-note" id="parallel-note"></p>
          </section>` : ''}

          ${lesson.qubitWidget ? `
          <section class="lesson-block qubit-widget" aria-label="Qubit Bloch sphere explorer">
            <div class="simulator-header">
              <div>
                <h3 class="block-eyebrow">Try It · Bloch Sphere Explorer</h3>
                <p class="simulator-subtitle">
                  Drag θ (polar angle) to set the measurement odds and φ (phase) to spin
                  around the equator. Then prepare-and-measure in shots and watch the
                  observed frequencies converge on |α|² and |β|².
                </p>
              </div>
              <span class="sim-badge">QUBIT STATE · RUNS LOCALLY</span>
            </div>
            <div class="split-controls">
              <label class="split-control" for="qubit-theta">
                <span>θ polar <span class="mono" id="qubit-theta-value">90°</span></span>
                <input type="range" id="qubit-theta" min="0" max="180" step="1" value="90" />
              </label>
              <label class="split-control" for="qubit-phi">
                <span>φ phase <span class="mono" id="qubit-phi-value">0°</span></span>
                <input type="range" id="qubit-phi" min="0" max="360" step="1" value="0" />
              </label>
            </div>
            <div class="qubit-presets" role="group" aria-label="Preset qubit states">
              <button type="button" class="qubit-btn mono" data-qubit-preset="0,0">|0⟩</button>
              <button type="button" class="qubit-btn mono" data-qubit-preset="180,0">|1⟩</button>
              <button type="button" class="qubit-btn mono" data-qubit-preset="90,0">|+⟩</button>
              <button type="button" class="qubit-btn mono" data-qubit-preset="90,180">|−⟩</button>
              <button type="button" class="qubit-btn mono" data-qubit-preset="90,90">|+i⟩</button>
            </div>
            <div class="qubit-layout">
              <div class="qubit-sphere" id="qubit-sphere" role="img"
                aria-label="Bloch sphere showing the current qubit state vector"></div>
              <div class="qubit-panel">
                <p class="qubit-equation mono" id="qubit-equation" aria-live="polite"></p>
                <div class="qubit-probs" id="qubit-probs"></div>
                <div class="qubit-actions">
                  <button type="button" class="qubit-btn qubit-btn-primary" id="qubit-measure-1">Measure 1 shot</button>
                  <button type="button" class="qubit-btn qubit-btn-primary" id="qubit-measure-100">Measure 100 shots</button>
                  <button type="button" class="qubit-btn" id="qubit-reset-shots">Reset counts</button>
                </div>
                <p class="qubit-last mono" id="qubit-last" aria-live="polite">No shots yet — each shot re-prepares the same state, then measures it.</p>
              </div>
            </div>
            <div class="split-stats" id="qubit-stats" aria-live="polite"></div>
            <p class="split-note" id="qubit-note"></p>
          </section>` : ''}

          ${lesson.gradientWidget ? `
          <section class="lesson-block gradient-widget" aria-label="Gradient descent explorer">
            <div class="simulator-header">
              <div>
                <h3 class="block-eyebrow">Try It · Gradient Descent Explorer</h3>
                <p class="simulator-subtitle">
                  One weight learning the target w = 3 under loss L(w) = (w − 3)²,
                  starting at w = −2. Drag the learning rate η, then step the
                  training loop and watch the ball roll — crawl, converge,
                  bounce, or explode.
                </p>
              </div>
              <span class="sim-badge">GRADIENT DESCENT · RUNS LOCALLY</span>
            </div>
            <div class="split-controls">
              <label class="split-control" for="gd-eta">
                <span>Learning rate η <span class="mono" id="gd-eta-value">0.10</span></span>
                <input type="range" id="gd-eta" min="0.01" max="1.20" step="0.01" value="0.10" />
              </label>
            </div>
            <div class="qubit-presets" role="group" aria-label="Preset learning rates">
              <button type="button" class="qubit-btn mono" data-gd-preset="0.02">η 0.02 · crawl</button>
              <button type="button" class="qubit-btn mono" data-gd-preset="0.10">η 0.10 · steady</button>
              <button type="button" class="qubit-btn mono" data-gd-preset="0.90">η 0.90 · bounce</button>
              <button type="button" class="qubit-btn mono" data-gd-preset="1.10">η 1.10 · diverge</button>
            </div>
            <div class="qubit-layout">
              <div class="gd-plot" id="gd-plot" role="img"
                aria-label="Loss curve L of w equals w minus 3 squared, with the current weight marked"></div>
              <div class="qubit-panel">
                <p class="qubit-equation mono" id="gd-equation" aria-live="polite"></p>
                <div class="qubit-actions">
                  <button type="button" class="qubit-btn qubit-btn-primary" id="gd-step-1">Step once</button>
                  <button type="button" class="qubit-btn qubit-btn-primary" id="gd-step-20">Run 20 steps</button>
                  <button type="button" class="qubit-btn" id="gd-reset">Reset w = −2</button>
                </div>
                <p class="qubit-last mono" id="gd-last" aria-live="polite">No steps yet — gradient at w = −2 is −10, so the first step moves w up.</p>
              </div>
            </div>
            <div class="split-stats" id="gd-stats" aria-live="polite"></div>
            <p class="split-note" id="gd-note"></p>
          </section>` : ''}

          ${lesson.probabilityWidget ? `
          <section class="lesson-block probability-widget" aria-label="Mean versus median explorer">
            <div class="simulator-header">
              <div>
                <h3 class="block-eyebrow">Try It · Mean vs Median Explorer</h3>
                <p class="simulator-subtitle">
                  29 values clustered near 50, plus one extreme value you control.
                  Drag the outlier and watch the mean chase it while the median
                  — the typical case — refuses to move.
                </p>
              </div>
              <span class="sim-badge">TOY DATA · RUNS LOCALLY</span>
            </div>
            <div class="split-controls">
              <label class="split-control" for="prob-outlier">
                <span>Outlier value <span class="mono" id="prob-outlier-value">300</span></span>
                <input type="range" id="prob-outlier" min="70" max="300" step="10" value="300" />
              </label>
            </div>
            <div class="qubit-presets" role="group" aria-label="Preset outlier values">
              <button type="button" class="qubit-btn mono" data-prob-preset="70">70 · no outlier</button>
              <button type="button" class="qubit-btn mono" data-prob-preset="120">120 · mild</button>
              <button type="button" class="qubit-btn mono" data-prob-preset="300">300 · extreme</button>
            </div>
            <div class="prob-plot" id="prob-plot" role="img"
              aria-label="Strip plot of 30 values with mean and median marked"></div>
            <div class="split-stats" id="prob-stats" aria-live="polite"></div>
            <p class="split-note" id="prob-note"></p>
          </section>` : ''}

          ${lesson.apiWidget ? `
          <section class="lesson-block api-widget" aria-label="Mock API request and response explorer">
            <div class="simulator-header">
              <div>
                <h3 class="block-eyebrow">Try It · API Request / Response Explorer</h3>
                <p class="simulator-subtitle">
                  A mock LLM API that runs entirely in your browser — no network,
                  no real key. Pick a scenario, toggle the Authorization header,
                  and read the status code before the body.
                </p>
              </div>
              <span class="sim-badge">MOCK API · RUNS LOCALLY</span>
            </div>
            <div class="qubit-presets" role="group" aria-label="API scenarios">
              <button type="button" class="qubit-btn mono" data-api-scenario="list-models" aria-pressed="false">GET /v1/models</button>
              <button type="button" class="qubit-btn mono" data-api-scenario="chat" aria-pressed="true">POST chat · valid</button>
              <button type="button" class="qubit-btn mono" data-api-scenario="bad-request" aria-pressed="false">POST chat · missing model</button>
              <button type="button" class="qubit-btn mono" data-api-scenario="unknown-model" aria-pressed="false">POST chat · unknown model</button>
              <button type="button" class="qubit-btn mono" data-api-scenario="rate-limit" aria-pressed="false">POST chat · rate limited</button>
            </div>
            <div class="split-controls">
              <label class="split-control api-auth-toggle" for="api-auth">
                <span>Send Authorization header</span>
                <input type="checkbox" id="api-auth" checked />
              </label>
            </div>
            <div class="api-panes">
              <div class="api-pane">
                <h4 class="api-pane-title mono">REQUEST</h4>
                <pre class="api-pre" id="api-request"></pre>
              </div>
              <div class="api-pane">
                <h4 class="api-pane-title mono">RESPONSE <span class="api-status mono" id="api-status"></span></h4>
                <pre class="api-pre" id="api-response"></pre>
              </div>
            </div>
            <div class="split-stats" id="api-stats" aria-live="polite"></div>
            <p class="split-note" id="api-note"></p>
          </section>` : ''}


          ${lesson.vectorWidget ? `
          <section class="lesson-block vector-widget" aria-label="Vector dot product and matrix explorer">
            <div class="simulator-header">
              <div>
                <h3 class="block-eyebrow">Try It · Dot Product &amp; Matrix Explorer</h3>
                <p class="simulator-subtitle">
                  Drag vectors <strong>a</strong> and <strong>b</strong> with the sliders and watch
                  the dot product change sign at 90°. Then apply a matrix to <strong>a</strong>
                  and see the transformed arrow (dashed).
                </p>
              </div>
              <span class="sim-badge">RUNS LOCALLY</span>
            </div>
            <div class="qubit-presets" role="group" aria-label="Vector presets">
              <button type="button" class="qubit-btn mono" data-vector-preset="together" aria-pressed="true">Together · a=[3,4] b=[4,3]</button>
              <button type="button" class="qubit-btn mono" data-vector-preset="perpendicular" aria-pressed="false">Perpendicular · b=[-4,3]</button>
              <button type="button" class="qubit-btn mono" data-vector-preset="opposite" aria-pressed="false">Opposite · b=[-3,-4]</button>
            </div>
            <div class="split-controls vector-controls">
              <label class="split-control" for="vec-ax"><span>a<sub>x</sub> <output id="vec-ax-out" class="mono"></output></span>
                <input type="range" id="vec-ax" min="-5" max="5" step="0.5" value="3" /></label>
              <label class="split-control" for="vec-ay"><span>a<sub>y</sub> <output id="vec-ay-out" class="mono"></output></span>
                <input type="range" id="vec-ay" min="-5" max="5" step="0.5" value="4" /></label>
              <label class="split-control" for="vec-bx"><span>b<sub>x</sub> <output id="vec-bx-out" class="mono"></output></span>
                <input type="range" id="vec-bx" min="-5" max="5" step="0.5" value="4" /></label>
              <label class="split-control" for="vec-by"><span>b<sub>y</sub> <output id="vec-by-out" class="mono"></output></span>
                <input type="range" id="vec-by" min="-5" max="5" step="0.5" value="3" /></label>
            </div>
            <div class="qubit-presets" role="group" aria-label="Matrix applied to vector a">
              <button type="button" class="qubit-btn mono" data-matrix-preset="identity" aria-pressed="true">M = identity [[1,0],[0,1]]</button>
              <button type="button" class="qubit-btn mono" data-matrix-preset="stretch" aria-pressed="false">Stretch [[2,0],[0,0.5]]</button>
              <button type="button" class="qubit-btn mono" data-matrix-preset="rotate" aria-pressed="false">Rotate 90° [[0,-1],[1,0]]</button>
              <button type="button" class="qubit-btn mono" data-matrix-preset="shear" aria-pressed="false">Shear [[1,1],[0,1]]</button>
            </div>
            <div class="vector-plot" id="vec-plot" role="img"
              aria-label="Plot of vectors a and b and the matrix-transformed a"></div>
            <div class="split-stats" id="vec-stats" aria-live="polite"></div>
            <p class="split-note" id="vec-note"></p>
          </section>` : ''}

          <section class="lesson-block" aria-label="Practical example and code">
            <h3 class="block-eyebrow">Practical Example</h3>
            <div class="practical-box">
              <h4>${lesson.practicalExample.title}</h4>
              <p>${lesson.practicalExample.context}</p>
            </div>

            <div class="code-panel">
              <div class="code-panel-header">
                <span class="mono">${lesson.codeExample.filename}</span>
                <button type="button" class="copy-code-btn mono" id="copy-code-btn" aria-live="polite">Copy code</button>
              </div>
              <pre><code>${escapeHtml(lesson.codeExample.code)}</code></pre>
            </div>
          </section>
        </div>

        <aside class="lesson-side-col">
          <div class="side-card challenge-card">
            <h3 class="block-eyebrow">Mini Challenge</h3>
            <p class="challenge-question">${lesson.challenge.question}</p>
            <div class="challenge-options" role="radiogroup" aria-label="Mini challenge options">
              ${lesson.challenge.options
                .map(
                  (opt, optIdx) => `
                <button
                  type="button"
                  role="radio"
                  aria-checked="false"
                  tabindex="${optIdx === 0 ? '0' : '-1'}"
                  class="challenge-option"
                  data-challenge-opt="${opt.id}"
                >
                  <span class="mono opt-key">${opt.id.toUpperCase()}</span>
                  <span>${opt.label}</span>
                </button>`
                )
                .join('')}
            </div>
            <div class="challenge-feedback" id="challenge-feedback" aria-live="polite" hidden></div>
          </div>

          <div class="side-card takeaways-card">
            <h3 class="block-eyebrow">Key Takeaways</h3>
            <ul class="takeaways-list">
              ${lesson.takeaways.map((t) => `<li>${t}</li>`).join('')}
            </ul>
          </div>
        </aside>
      </div>

      <nav class="lesson-pagination" aria-label="Lesson navigation">
        ${
          prevLesson
            ? `<button type="button" class="page-nav-btn" data-goto-day="${prevLesson.day}">← Day ${String(prevLesson.day).padStart(3, '0')}: ${prevLesson.title}</button>`
            : `<span class="page-nav-muted">Start of 365-day journey</span>`
        }
        ${
          nextLesson
            ? `<button type="button" class="page-nav-btn" data-goto-day="${nextLesson.day}">Day ${String(nextLesson.day).padStart(3, '0')}: ${nextLesson.title} →</button>`
            : `<span class="page-nav-muted">Day ${String(lesson.day + 1).padStart(3, '0')} — Upcoming tomorrow</span>`
        }
      </nav>
    `;

    bindLessonInteractions(lesson);
    initAgentSimulator(simSteps);

    // Re-rendering replaces the focused control; put focus somewhere
    // meaningful instead of dropping keyboard users back at the page top.
    if (options.focusTitle) {
      const title = document.getElementById('lesson-title');
      if (title) title.focus({ preventScroll: true });
    }
    if (options.focusCompleteButton) {
      const completeButton = document.getElementById('toggle-complete-btn');
      if (completeButton) completeButton.focus({ preventScroll: true });
    }
  }

  function bindLessonInteractions(lesson) {
    const completeBtn = document.getElementById('toggle-complete-btn');
    if (completeBtn) {
      completeBtn.addEventListener('click', () => {
        if (completedDays.has(lesson.day)) {
          completedDays.delete(lesson.day);
        } else {
          completedDays.add(lesson.day);
        }
        persist();
        updateJourneyOverview();
        renderLesson(lesson.day, { focusCompleteButton: true });
        if (onProgressChange) onProgressChange();
      });
    }

    const copyBtn = document.getElementById('copy-code-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(lesson.codeExample.code);
          copyBtn.textContent = 'Copied!';
          setTimeout(() => {
            copyBtn.textContent = 'Copy code';
          }, 1800);
        } catch {
          copyBtn.textContent = 'Copy unavailable';
        }
      });
    }

    const feedbackEl = document.getElementById('challenge-feedback');
    const challengeOptions = Array.from(document.querySelectorAll('[data-challenge-opt]'));

    function selectChallengeOption(btn) {
      const optId = btn.getAttribute('data-challenge-opt');
      const selected = lesson.challenge.options.find((o) => o.id === optId);
      if (!selected || !feedbackEl) return;

      challengeOptions.forEach((b) => {
        const isChosen = b === btn;
        b.classList.remove('is-selected', 'is-correct', 'is-wrong');
        b.setAttribute('aria-checked', isChosen ? 'true' : 'false');
        b.tabIndex = isChosen ? 0 : -1;
      });
      btn.classList.add('is-selected', selected.correct ? 'is-correct' : 'is-wrong');

      feedbackEl.hidden = false;
      feedbackEl.className = `challenge-feedback ${selected.correct ? 'is-correct' : 'is-wrong'}`;
      feedbackEl.textContent = selected.feedback;
    }

    challengeOptions.forEach((btn, idx) => {
      btn.addEventListener('click', () => selectChallengeOption(btn));
      btn.addEventListener('keydown', (event) => {
        // Radiogroup pattern: arrows move and select, Home/End jump.
        let nextIdx = null;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
          nextIdx = (idx + 1) % challengeOptions.length;
        } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
          nextIdx = (idx - 1 + challengeOptions.length) % challengeOptions.length;
        } else if (event.key === 'Home') {
          nextIdx = 0;
        } else if (event.key === 'End') {
          nextIdx = challengeOptions.length - 1;
        }
        if (nextIdx === null) return;
        event.preventDefault();
        selectChallengeOption(challengeOptions[nextIdx]);
        challengeOptions[nextIdx].focus();
      });
    });

    document.querySelectorAll('[data-goto-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const day = Number(btn.getAttribute('data-goto-day'));
        renderLesson(day, { focusTitle: true });
      });
    });

    if (lesson.tokenWidget) initTokenWidget();
    if (lesson.embeddingWidget) initEmbeddingWidget();
    if (lesson.splitWidget) initSplitWidget();
    if (lesson.parallelWidget) initParallelWidget();
    if (lesson.qubitWidget) initQubitWidget();
    if (lesson.gradientWidget) initGradientWidget();
    if (lesson.probabilityWidget) initProbabilityWidget();
    if (lesson.apiWidget) initApiWidget();
    if (lesson.vectorWidget) initVectorWidget();
  }

  // Heuristic token estimate: ASCII ~4 chars/token, non-ASCII ~1.5 chars/token.
  // Deliberately labelled an estimate; exact counts need a model tokenizer.
  function estimateTokens(text) {
    if (!text) return 0;
    const nonAscii = (text.match(/[^\x00-\x7F]/g) || []).length;
    const ascii = text.length - nonAscii;
    return Math.max(1, Math.ceil(ascii / 4 + nonAscii / 1.5));
  }

  // Approximate visual chunks: words/punctuation, long words split every ~4 chars.
  function chunkText(text) {
    const parts = text.match(/\s*[^\s]+|\s+/g) || [];
    const chunks = [];
    for (const part of parts) {
      if (part.trim().length <= 6) {
        chunks.push(part);
      } else {
        const lead = part.match(/^\s*/)[0];
        const body = part.slice(lead.length);
        for (let i = 0; i < body.length; i += 4) {
          chunks.push((i === 0 ? lead : '') + body.slice(i, i + 4));
        }
      }
    }
    return chunks;
  }

  function initTokenWidget() {
    const input = document.getElementById('token-input');
    if (!input) return;
    const windows = [
      { label: '8K window', size: 8192 },
      { label: '128K window', size: 131072 },
      { label: '1M window', size: 1048576 }
    ];

    function update() {
      const text = input.value;
      const tokens = estimateTokens(text);
      const words = (text.trim().match(/\S+/g) || []).length;
      document.getElementById('token-count').textContent = tokens.toLocaleString();
      document.getElementById('token-chars').textContent = text.length.toLocaleString();
      document.getElementById('token-words').textContent = words.toLocaleString();
      document.getElementById('token-ratio').textContent =
        tokens > 0 ? (text.length / tokens).toFixed(1) : '–';

      const allChunks = chunkText(text);
      document.getElementById('token-chunks').innerHTML =
        allChunks
          .slice(0, 120)
          .map((c, i) => `<span class="token-chunk tone-${i % 4}">${escapeHtml(c)}</span>`)
          .join('') +
        (allChunks.length > 120 ? '<span class="token-chunks-more">… preview truncated</span>' : '');

      document.getElementById('token-windows').innerHTML = windows
        .map((w) => {
          const pct = Math.min(100, (tokens / w.size) * 100);
          const shown = pct > 0 && pct < 0.1 ? '<0.1' : pct.toFixed(1);
          return `
            <div class="token-window-row">
              <span class="mono token-window-label">${w.label}</span>
              <div class="token-window-track" role="img" aria-label="${shown}% of ${w.label} used">
                <div class="token-window-fill" style="width: ${Math.max(pct, tokens > 0 ? 0.6 : 0)}%"></div>
              </div>
              <span class="mono token-window-pct">${shown}% used</span>
            </div>`;
        })
        .join('');
    }

    input.addEventListener('input', update);
    update();
  }

  // Day 004 — toy 2-D embedding playground. Coordinates are hand-placed to
  // illustrate clusters; cosine scores are computed live from them.
  const EMBEDDING_WORDS = [
    { word: 'cat', cluster: 'Animals', color: '#34D399', vector: [0.82, 0.62] },
    { word: 'dog', cluster: 'Animals', color: '#34D399', vector: [0.88, 0.52] },
    { word: 'puppy', cluster: 'Animals', color: '#34D399', vector: [0.8, 0.44] },
    { word: 'kitten', cluster: 'Animals', color: '#34D399', vector: [0.74, 0.7] },
    { word: 'computer', cluster: 'Technology', color: '#38D9FF', vector: [-0.75, 0.72] },
    { word: 'software', cluster: 'Technology', color: '#38D9FF', vector: [-0.85, 0.58] },
    { word: 'code', cluster: 'Technology', color: '#38D9FF', vector: [-0.66, 0.82] },
    { word: 'robot', cluster: 'Technology', color: '#38D9FF', vector: [-0.55, 0.45] },
    { word: 'rice', cluster: 'Food', color: '#F59E0B', vector: [0.62, -0.7] },
    { word: 'curry', cluster: 'Food', color: '#F59E0B', vector: [0.72, -0.58] },
    { word: 'bread', cluster: 'Food', color: '#F59E0B', vector: [0.52, -0.82] },
    { word: 'tea', cluster: 'Food', color: '#F59E0B', vector: [0.42, -0.6] },
    { word: 'king', cluster: 'Royalty', color: '#8B7CFF', vector: [-0.62, -0.62] },
    { word: 'queen', cluster: 'Royalty', color: '#8B7CFF', vector: [-0.52, -0.72] },
    { word: 'prince', cluster: 'Royalty', color: '#8B7CFF', vector: [-0.72, -0.5] }
  ];

  function cosineSimilarity(a, b) {
    let dot = 0;
    let lenA = 0;
    let lenB = 0;
    for (let i = 0; i < a.length; i++) {
      dot += a[i] * b[i];
      lenA += a[i] * a[i];
      lenB += b[i] * b[i];
    }
    return dot / (Math.sqrt(lenA) * Math.sqrt(lenB));
  }

  function initEmbeddingWidget() {
    const chipsEl = document.getElementById('embedding-chips');
    const plotEl = document.getElementById('embedding-plot');
    const titleEl = document.getElementById('embedding-results-title');
    const listEl = document.getElementById('embedding-neighbours');
    if (!chipsEl || !plotEl || !titleEl || !listEl) return;

    let selected = EMBEDDING_WORDS[0];

    chipsEl.innerHTML = EMBEDDING_WORDS.map(
      (item) =>
        `<button type="button" class="embedding-chip" data-embedding-word="${item.word}" aria-pressed="false">${item.word}</button>`
    ).join('');

    function render() {
      chipsEl.querySelectorAll('[data-embedding-word]').forEach((btn) => {
        const active = btn.getAttribute('data-embedding-word') === selected.word;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      const ranked = EMBEDDING_WORDS.filter((item) => item.word !== selected.word)
        .map((item) => ({ ...item, score: cosineSimilarity(selected.vector, item.vector) }))
        .sort((x, y) => y.score - x.score);
      const nearest = ranked.slice(0, 3);
      const nearestWords = new Set(nearest.map((item) => item.word));

      titleEl.textContent = `Nearest to “${selected.word}”`;
      listEl.innerHTML =
        nearest
          .map(
            (item) => `
            <li class="embedding-neighbour">
              <span class="embedding-dot" style="background: ${item.color}" aria-hidden="true"></span>
              <span class="embedding-neighbour-word">${item.word}</span>
              <span class="embedding-neighbour-cluster">${item.cluster}</span>
              <span class="mono embedding-score">${item.score.toFixed(2)}</span>
            </li>`
          )
          .join('') +
        `<li class="embedding-farthest">Farthest: ${ranked[ranked.length - 1].word}
           <span class="mono">${ranked[ranked.length - 1].score.toFixed(2)}</span></li>`;

      // SVG y-axis points down, so plot -y to keep maths orientation.
      const lines = nearest
        .map(
          (item) =>
            `<line x1="${selected.vector[0]}" y1="${-selected.vector[1]}" x2="${item.vector[0]}" y2="${-item.vector[1]}" class="embedding-link" />`
        )
        .join('');
      const points = EMBEDDING_WORDS.map((item) => {
        const isSelected = item.word === selected.word;
        const isNearest = nearestWords.has(item.word);
        const labelX = item.vector[0] + (item.vector[0] >= 0 ? 0.045 : -0.045);
        const anchor = item.vector[0] >= 0 ? 'start' : 'end';
        return `
          <circle cx="${item.vector[0]}" cy="${-item.vector[1]}" r="${isSelected ? 0.045 : 0.032}"
            fill="${item.color}" class="embedding-point ${isSelected ? 'is-selected' : ''} ${isNearest ? 'is-nearest' : ''}" />
          <text x="${labelX}" y="${-item.vector[1] + 0.025}" text-anchor="${anchor}"
            class="embedding-label ${isSelected || isNearest ? 'is-highlighted' : ''}">${item.word}</text>`;
      }).join('');

      plotEl.innerHTML = `
        <circle cx="0" cy="0" r="0.5" class="embedding-grid-circle" />
        <circle cx="0" cy="0" r="1" class="embedding-grid-circle" />
        <line x1="-1.12" y1="0" x2="1.12" y2="0" class="embedding-axis" />
        <line x1="0" y1="-1.12" x2="0" y2="1.12" class="embedding-axis" />
        ${lines}
        ${points}`;
      plotEl.setAttribute(
        'aria-label',
        `Toy embedding plot. Selected word ${selected.word}. Nearest neighbours: ${nearest
          .map((item) => `${item.word} (${item.score.toFixed(2)})`)
          .join(', ')}.`
      );
    }

    chipsEl.querySelectorAll('[data-embedding-word]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selected =
          EMBEDDING_WORDS.find((item) => item.word === btn.getAttribute('data-embedding-word')) ||
          selected;
        render();
      });
    });

    render();
  }

  // Day 005 — train/test split explorer. Toy inbox: 60 emails, 42 ham / 18 spam.
  // Seeded RNG keeps each shuffle reproducible; "Re-shuffle" advances the seed.
  function mulberry32(seed) {
    return function () {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffled(items, rand) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function initSplitWidget() {
    const ratioEl = document.getElementById('split-ratio');
    const ratioValueEl = document.getElementById('split-ratio-value');
    const stratifyEl = document.getElementById('split-stratify');
    const reshuffleBtn = document.getElementById('split-reshuffle');
    const gridEl = document.getElementById('split-grid');
    const statsEl = document.getElementById('split-stats');
    const noteEl = document.getElementById('split-note');
    if (!ratioEl || !ratioValueEl || !stratifyEl || !reshuffleBtn || !gridEl || !statsEl || !noteEl) return;

    const inbox = [
      ...Array.from({ length: 42 }, (_, i) => ({ id: i + 1, label: 'ham' })),
      ...Array.from({ length: 18 }, (_, i) => ({ id: 43 + i, label: 'spam' }))
    ];
    let seed = 42;

    function render() {
      const testRatio = Number(ratioEl.value) / 100;
      const stratify = stratifyEl.checked;
      ratioValueEl.textContent = `${ratioEl.value}%`;

      const rand = mulberry32(seed);
      let testIds;
      if (stratify) {
        // Cut each class proportionally so both parts keep the 70/30 balance.
        testIds = new Set();
        for (const label of ['ham', 'spam']) {
          const group = shuffled(inbox.filter((e) => e.label === label), rand);
          const cut = Math.round(group.length * testRatio);
          group.slice(0, cut).forEach((e) => testIds.add(e.id));
        }
      } else {
        const cut = Math.round(inbox.length * testRatio);
        testIds = new Set(shuffled(inbox, rand).slice(0, cut).map((e) => e.id));
      }

      const test = inbox.filter((e) => testIds.has(e.id));
      const train = inbox.filter((e) => !testIds.has(e.id));
      const count = (rows, label) => rows.filter((e) => e.label === label).length;
      const testSpam = count(test, 'spam');
      const testHam = count(test, 'ham');

      gridEl.innerHTML = inbox
        .map((email) => {
          const where = testIds.has(email.id) ? 'test' : 'train';
          return `<span class="split-cell is-${where} is-${email.label}" title="Email #${email.id}: ${email.label}, in ${where} set"></span>`;
        })
        .join('');
      gridEl.setAttribute(
        'aria-label',
        `60 emails split into ${train.length} training and ${test.length} test. ` +
          `Test set holds ${testHam} ham and ${testSpam} spam.`
      );

      const stat = (label, value) =>
        `<div class="token-stat"><span class="mono token-stat-value">${value}</span><span class="token-stat-label">${label}</span></div>`;
      statsEl.innerHTML =
        stat('train emails', train.length) +
        stat('test emails (hidden)', test.length) +
        stat('test ham', testHam) +
        stat('test spam', testSpam);

      if (testSpam === 0 || testHam === 0) {
        noteEl.textContent =
          'Warning: a class is missing from the test set entirely — this exam cannot measure how the model handles it. Stratification prevents exactly this.';
      } else if (!stratify && Math.abs(testSpam / test.length - 0.3) > 0.12) {
        noteEl.textContent =
          `Without stratification the test set drifted to ${Math.round((testSpam / test.length) * 100)}% spam (real inbox: 30%). The score will partly measure luck. Re-shuffle and watch it wobble.`;
      } else if (test.length < 10) {
        noteEl.textContent =
          'This test set is tiny: each email is worth over 10% of the score, so the grade jumps wildly between shuffles. Bigger test sets give steadier estimates.';
      } else if (stratify) {
        noteEl.textContent =
          'Stratified: the test set mirrors the real 70/30 inbox, so the score estimates production performance instead of split luck. Re-shuffle — the counts barely move.';
      } else {
        noteEl.textContent =
          'This unstratified split happened to land near 70/30. Re-shuffle a few times — without stratification, some splits drift far from the real inbox.';
      }
    }

    ratioEl.addEventListener('input', render);
    stratifyEl.addEventListener('change', render);
    reshuffleBtn.addEventListener('click', () => {
      seed += 1;
      render();
    });

    render();
  }

  // Amdahl's Law explorer: speedup = 1 / (serial + (1 - serial) / workers).
  function initParallelWidget() {
    const serialEl = document.getElementById('parallel-serial');
    const serialValueEl = document.getElementById('parallel-serial-value');
    const workersEl = document.getElementById('parallel-workers');
    const workersValueEl = document.getElementById('parallel-workers-value');
    const barsEl = document.getElementById('parallel-bars');
    const statsEl = document.getElementById('parallel-stats');
    const noteEl = document.getElementById('parallel-note');
    if (!serialEl || !serialValueEl || !workersEl || !workersValueEl || !barsEl || !statsEl || !noteEl) return;

    const presets = [
      { workers: 1, label: '1 worker' },
      { workers: 8, label: '8 · CPU cores' },
      { workers: 64, label: '64 · big CPU / small GPU' },
      { workers: 512, label: '512 · GPU lanes' },
      { workers: 4096, label: '4096 · GPU / cluster' }
    ];
    const speedup = (serial, workers) => 1 / (serial + (1 - serial) / workers);

    function render() {
      const serial = Number(serialEl.value) / 100;
      const workers = 2 ** Number(workersEl.value);
      serialValueEl.textContent = `${serialEl.value}%`;
      workersValueEl.textContent = workers.toLocaleString();

      const ceiling = serial > 0 ? 1 / serial : Infinity;
      const scale = Number.isFinite(ceiling) ? ceiling : speedup(serial, 4096);
      barsEl.innerHTML = presets
        .map(({ workers: w, label }) => {
          const s = speedup(serial, w);
          const width = Math.max(2, Math.min(100, (s / scale) * 100));
          const active = w === workers ? ' is-active' : '';
          return `<div class="parallel-row${active}">
            <span class="parallel-label mono">${label}</span>
            <span class="parallel-track"><span class="parallel-fill" style="width:${width}%"></span></span>
            <span class="parallel-value mono">${s.toFixed(1)}×</span>
          </div>`;
        })
        .join('');
      barsEl.setAttribute(
        'aria-label',
        `With ${serialEl.value}% serial work, speedup at 4096 workers is ` +
          `${speedup(serial, 4096).toFixed(1)} times` +
          (Number.isFinite(ceiling) ? `, approaching a hard ceiling of ${ceiling.toFixed(1)} times.` : '.')
      );

      const s = speedup(serial, workers);
      const stat = (label, value) =>
        `<div class="token-stat"><span class="mono token-stat-value">${value}</span><span class="token-stat-label">${label}</span></div>`;
      statsEl.innerHTML =
        stat('speedup', `${s.toFixed(1)}×`) +
        stat('job time (from 100s)', `${(100 / s).toFixed(1)}s`) +
        stat('efficiency', `${Math.round((s / workers) * 100)}%`) +
        stat('max possible speedup', Number.isFinite(ceiling) ? `${ceiling.toFixed(1)}×` : '∞');

      if (serial === 0) {
        noteEl.textContent =
          'Zero serial work is the fantasy case: speedup equals worker count forever. Real jobs always have loading, synchronisation, or a final reduction — drag serial above 0% and watch the ceiling appear.';
      } else if (s / workers < 0.1) {
        noteEl.textContent =
          `Efficiency is under 10%: most added workers sit idle behind the ${serialEl.value}% serial slice. More hardware buys heat, not time — shrink the serial part instead.`;
      } else if (workers >= 512) {
        noteEl.textContent =
          `You are near the ${ceiling.toFixed(1)}× ceiling set by the ${serialEl.value}% serial fraction. Doubling workers again would barely move the bar — Amdahl's Law in action.`;
      } else {
        noteEl.textContent =
          `At ${workers.toLocaleString()} workers the job runs ${s.toFixed(1)}× faster. Keep adding workers and watch each doubling buy less, until the ${ceiling.toFixed(1)}× ceiling stops you.`;
      }
    }

    serialEl.addEventListener('input', render);
    workersEl.addEventListener('input', render);
    render();
  }

  // Day 007 — Bloch sphere explorer. State |psi> = cos(theta/2)|0> +
  // e^(i*phi) sin(theta/2)|1>; measurement odds are |alpha|^2 and |beta|^2.
  // Each shot re-prepares the same state (measurement collapses a real qubit).
  function initQubitWidget() {
    const thetaEl = document.getElementById('qubit-theta');
    const thetaValueEl = document.getElementById('qubit-theta-value');
    const phiEl = document.getElementById('qubit-phi');
    const phiValueEl = document.getElementById('qubit-phi-value');
    const sphereEl = document.getElementById('qubit-sphere');
    const equationEl = document.getElementById('qubit-equation');
    const probsEl = document.getElementById('qubit-probs');
    const statsEl = document.getElementById('qubit-stats');
    const noteEl = document.getElementById('qubit-note');
    const lastEl = document.getElementById('qubit-last');
    if (!thetaEl || !phiEl || !sphereEl || !equationEl || !probsEl || !statsEl || !noteEl || !lastEl) return;

    let shots = { zeros: 0, ones: 0 };

    const fmt = (n) => (Math.abs(n) < 0.0005 ? '0.000' : n.toFixed(3));
    const signed = (n) => (n < 0 ? `− ${fmt(Math.abs(n))}` : `+ ${fmt(n)}`);

    function state() {
      const theta = (Number(thetaEl.value) * Math.PI) / 180;
      const phi = (Number(phiEl.value) * Math.PI) / 180;
      const alpha = Math.cos(theta / 2);
      const betaMag = Math.sin(theta / 2);
      return {
        thetaDeg: Number(thetaEl.value),
        phiDeg: Number(phiEl.value),
        theta,
        phi,
        alpha,
        betaRe: betaMag * Math.cos(phi),
        betaIm: betaMag * Math.sin(phi),
        p0: alpha ** 2,
        p1: betaMag ** 2
      };
    }

    function renderSphere(st) {
      const cx = 160, cy = 130, r = 92;
      // Bloch vector, then a simple isometric projection to 2-D.
      const x = Math.sin(st.theta) * Math.cos(st.phi);
      const y = Math.sin(st.theta) * Math.sin(st.phi);
      const z = Math.cos(st.theta);
      const sx = cx + r * (0.88 * x - 0.38 * y);
      const sy = cy - r * (0.92 * z - 0.28 * y);
      sphereEl.innerHTML = `
        <svg viewBox="0 0 320 260" class="qubit-svg" aria-hidden="true" focusable="false">
          <circle cx="${cx}" cy="${cy}" r="${r}" class="qubit-sphere-outline" />
          <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="30" class="qubit-sphere-grid" />
          <ellipse cx="${cx}" cy="${cy}" rx="30" ry="${r}" class="qubit-sphere-grid" />
          <line x1="${cx}" y1="${cy - r - 14}" x2="${cx}" y2="${cy + r + 14}" class="qubit-axis" />
          <line x1="${cx - r - 10}" y1="${cy + 26}" x2="${cx + r + 10}" y2="${cy - 26}" class="qubit-axis qubit-axis-faint" />
          <text x="${cx + 8}" y="${cy - r - 16}" class="qubit-label mono">|0⟩</text>
          <text x="${cx + 8}" y="${cy + r + 24}" class="qubit-label mono">|1⟩</text>
          <text x="${cx + r - 6}" y="${cy - 34}" class="qubit-label mono">|+⟩</text>
          <text x="${cx - r - 4}" y="${cy + 44}" class="qubit-label mono">|−⟩</text>
          <line x1="${cx}" y1="${cy}" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" class="qubit-vector" />
          <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="6" class="qubit-point" />
          <circle cx="${cx}" cy="${cy}" r="3" class="qubit-center" />
        </svg>`;
      sphereEl.setAttribute(
        'aria-label',
        `Bloch sphere: theta ${st.thetaDeg} degrees, phi ${st.phiDeg} degrees. ` +
          `Probability of measuring 0 is ${Math.round(st.p0 * 100)} percent, ` +
          `probability of measuring 1 is ${Math.round(st.p1 * 100)} percent.`
      );
    }

    function render() {
      const st = state();
      if (thetaValueEl) thetaValueEl.textContent = `${st.thetaDeg}°`;
      if (phiValueEl) phiValueEl.textContent = `${st.phiDeg}°`;
      renderSphere(st);

      const betaText =
        Math.abs(st.betaIm) < 0.0005
          ? fmt(st.betaRe)
          : `(${fmt(st.betaRe)} ${signed(st.betaIm)}i)`;
      equationEl.textContent = `|ψ⟩ = ${fmt(st.alpha)}|0⟩ + ${betaText}|1⟩`;

      const probRow = (label, p, cls) => `
        <div class="qubit-prob-row">
          <span class="qubit-prob-label mono">${label}</span>
          <span class="qubit-prob-track"><span class="qubit-prob-fill ${cls}" style="width:${(p * 100).toFixed(1)}%"></span></span>
          <span class="qubit-prob-value mono">${(p * 100).toFixed(1)}%</span>
        </div>`;
      probsEl.innerHTML = probRow('P(0) = |α|²', st.p0, 'is-zero') + probRow('P(1) = |β|²', st.p1, 'is-one');

      const total = shots.zeros + shots.ones;
      const stat = (label, value) =>
        `<div class="token-stat"><span class="mono token-stat-value">${value}</span><span class="token-stat-label">${label}</span></div>`;
      statsEl.innerHTML =
        stat('shots measured', total.toLocaleString()) +
        stat('zeros observed', total ? `${shots.zeros.toLocaleString()} (${((shots.zeros / total) * 100).toFixed(1)}%)` : '—') +
        stat('ones observed', total ? `${shots.ones.toLocaleString()} (${((shots.ones / total) * 100).toFixed(1)}%)` : '—') +
        stat('expected P(0)', `${(st.p0 * 100).toFixed(1)}%`);

      if (st.thetaDeg === 0 || st.thetaDeg === 180) {
        noteEl.textContent =
          'At a pole there is no superposition: measurement is certain, and φ means nothing here — every φ at θ = 0° is the same state, |0⟩.';
      } else if (st.thetaDeg === 90) {
        noteEl.textContent =
          `On the equator the odds are locked at 50/50 for every φ — yet φ = ${st.phiDeg}° is a distinct state. Phase only shows itself through interference with later gates, never in a single-basis measurement.`;
      } else {
        noteEl.textContent =
          `θ = ${st.thetaDeg}° gives P(0) = cos²(${(st.thetaDeg / 2).toFixed(0)}°) = ${(st.p0 * 100).toFixed(1)}%. ` +
          'Fire batches of 100 shots: early frequencies wobble, then converge on the predicted odds as counts grow.';
      }
    }

    function measure(count) {
      const st = state();
      let last = null;
      for (let i = 0; i < count; i++) {
        last = Math.random() < st.p0 ? 0 : 1;
        if (last === 0) shots.zeros += 1;
        else shots.ones += 1;
      }
      lastEl.textContent =
        count === 1
          ? `Last shot: ${last} — one bit out, state collapsed. Re-prepare to sample again.`
          : `Last batch: ${count} shots added. Frequencies estimate |α|² and |β|² — they never reveal φ.`;
      render();
    }

    function resetShots(message) {
      shots = { zeros: 0, ones: 0 };
      lastEl.textContent = message;
    }

    thetaEl.addEventListener('input', () => {
      resetShots('State changed — counts reset. Each shot re-prepares this state, then measures it.');
      render();
    });
    phiEl.addEventListener('input', () => {
      resetShots('Phase changed — counts reset. Watch: the odds do not move with φ.');
      render();
    });
    document.querySelectorAll('[data-qubit-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [theta, phi] = btn.getAttribute('data-qubit-preset').split(',').map(Number);
        thetaEl.value = String(theta);
        phiEl.value = String(phi);
        resetShots(`Preset ${btn.textContent.trim()} prepared — counts reset.`);
        render();
      });
    });
    const measure1 = document.getElementById('qubit-measure-1');
    const measure100 = document.getElementById('qubit-measure-100');
    const resetBtn = document.getElementById('qubit-reset-shots');
    if (measure1) measure1.addEventListener('click', () => measure(1));
    if (measure100) measure100.addEventListener('click', () => measure(100));
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        resetShots('Counts reset — each shot re-prepares the same state, then measures it.');
        render();
      });
    }
    render();
  }

  // Day 009 — gradient descent explorer. One weight, loss L(w) = (w - 3)^2,
  // gradient 2(w - 3), update w <- w - eta * gradient. Converges for
  // 0 < eta < 1, oscillates forever at eta = 1, diverges above it.
  function initGradientWidget() {
    const etaEl = document.getElementById('gd-eta');
    const etaValueEl = document.getElementById('gd-eta-value');
    const plotEl = document.getElementById('gd-plot');
    const equationEl = document.getElementById('gd-equation');
    const statsEl = document.getElementById('gd-stats');
    const noteEl = document.getElementById('gd-note');
    const lastEl = document.getElementById('gd-last');
    if (!etaEl || !plotEl || !equationEl || !statsEl || !noteEl || !lastEl) return;

    const TARGET = 3;
    const START = -2;
    let w = START;
    let steps = 0;
    let trail = [START];

    const loss = (x) => (x - TARGET) ** 2;
    const grad = (x) => 2 * (x - TARGET);
    const eta = () => Number(etaEl.value);
    const fmt = (n) => (Math.abs(n) >= 1000 ? n.toExponential(2) : n.toFixed(2));

    function renderPlot() {
      // Plot window: w in [-4, 10], loss capped at 50 so a diverging
      // run stays drawable (the ball pins to the top edge).
      const W = 320, H = 240, padL = 34, padR = 10, padT = 14, padB = 30;
      const xMin = -4, xMax = 10, yMax = 50;
      const sx = (x) => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
      const sy = (y) => H - padB - (Math.min(y, yMax) / yMax) * (H - padT - padB);
      let curve = '';
      for (let x = xMin; x <= xMax; x += 0.2) {
        curve += `${x === xMin ? 'M' : 'L'}${sx(x).toFixed(1)},${sy(loss(x)).toFixed(1)} `;
      }
      const trailDots = trail
        .filter((x) => x >= xMin && x <= xMax)
        .map((x) => `<circle cx="${sx(x).toFixed(1)}" cy="${sy(loss(x)).toFixed(1)}" r="3" class="gd-trail" />`)
        .join('');
      const ballX = Math.max(xMin, Math.min(xMax, w));
      plotEl.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" class="gd-svg" aria-hidden="true" focusable="false">
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" class="gd-axis" />
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" class="gd-axis" />
          <line x1="${sx(TARGET)}" y1="${padT}" x2="${sx(TARGET)}" y2="${H - padB}" class="gd-target" />
          <path d="${curve}" class="gd-curve" />
          ${trailDots}
          <circle cx="${sx(ballX).toFixed(1)}" cy="${sy(loss(ballX)).toFixed(1)}" r="7" class="gd-ball" />
          <text x="${sx(TARGET) - 4}" y="${H - padB + 18}" class="gd-label mono">w=3</text>
          <text x="${padL - 4}" y="${padT + 4}" class="gd-label mono" text-anchor="end">L</text>
          <text x="${W - padR}" y="${H - padB + 18}" class="gd-label mono" text-anchor="end">w</text>
        </svg>`;
      plotEl.setAttribute(
        'aria-label',
        `Loss curve with minimum at w equals 3. Current weight ${fmt(w)}, ` +
          `loss ${fmt(loss(w))}, after ${steps} steps at learning rate ${eta().toFixed(2)}.`
      );
    }

    function render() {
      if (etaValueEl) etaValueEl.textContent = eta().toFixed(2);
      renderPlot();
      equationEl.textContent =
        `w ← w − η·2(w − 3) = ${fmt(w)} − ${eta().toFixed(2)}·(${fmt(grad(w))})`;
      const stat = (label, value) =>
        `<div class="token-stat"><span class="mono token-stat-value">${value}</span><span class="token-stat-label">${label}</span></div>`;
      statsEl.innerHTML =
        stat('steps taken', steps.toLocaleString()) +
        stat('weight w', fmt(w)) +
        stat('loss L(w)', fmt(loss(w))) +
        stat('gradient 2(w−3)', fmt(grad(w)));

      const e = eta();
      if (Math.abs(w) > 50) {
        noteEl.textContent =
          'Diverged: |w| blew past 50 and the loss is astronomical. In real training this is the loss-spike-to-NaN failure — lower η and reset.';
      } else if (e > 1) {
        noteEl.textContent =
          `η = ${e.toFixed(2)} > 1: every step overshoots further than the last (|1 − 2η| > 1), so the error amplifies. Run 20 steps and watch it explode.`;
      } else if (e === 1) {
        noteEl.textContent =
          'η = 1.00 exactly: w flips across the minimum forever with identical loss — oscillation without progress.';
      } else if (e >= 0.7) {
        noteEl.textContent =
          `η = ${e.toFixed(2)} still converges for this loss, but each step leaps across the bowl. Real loss landscapes are rougher — this regime usually spikes.`;
      } else if (e <= 0.03) {
        noteEl.textContent =
          `η = ${e.toFixed(2)} is safe but slow: steps are tiny fractions of the slope, so reaching w = 3 takes hundreds of steps. Compute is time.`;
      } else {
        noteEl.textContent =
          `η = ${e.toFixed(2)}: steady descent. Steps shrink on their own near w = 3 because the gradient shrinks — that self-braking is why gradient descent settles instead of orbiting.`;
      }
    }

    function step(count) {
      for (let i = 0; i < count; i++) {
        if (Math.abs(w) > 1e6) break; // already diverged; keep numbers finite
        w = w - eta() * grad(w);
        steps += 1;
        trail.push(w);
        if (trail.length > 60) trail = trail.slice(-60);
      }
      lastEl.textContent =
        count === 1
          ? `Step ${steps}: w = ${fmt(w)}, loss = ${fmt(loss(w))}.`
          : `Ran to step ${steps}: w = ${fmt(w)}, loss = ${fmt(loss(w))}.`;
      render();
    }

    function reset(message) {
      w = START;
      steps = 0;
      trail = [START];
      lastEl.textContent = message;
      render();
    }

    etaEl.addEventListener('input', render);
    document.querySelectorAll('[data-gd-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        etaEl.value = btn.getAttribute('data-gd-preset');
        reset(`Preset η = ${eta().toFixed(2)} loaded, w reset to −2. Step the loop.`);
      });
    });
    const step1 = document.getElementById('gd-step-1');
    const step20 = document.getElementById('gd-step-20');
    const resetBtn = document.getElementById('gd-reset');
    if (step1) step1.addEventListener('click', () => step(1));
    if (step20) step20.addEventListener('click', () => step(20));
    if (resetBtn) {
      resetBtn.addEventListener('click', () =>
        reset('Reset — w = −2, loss = 25. Gradient is −10, so the first step moves w up.')
      );
    }
    render();
  }

  function initProbabilityWidget() {
    const outlierEl = document.getElementById('prob-outlier');
    const outlierValueEl = document.getElementById('prob-outlier-value');
    const plotEl = document.getElementById('prob-plot');
    const statsEl = document.getElementById('prob-stats');
    const noteEl = document.getElementById('prob-note');
    if (!outlierEl || !plotEl || !statsEl || !noteEl) return;

    const CLUSTER = [32, 35, 38, 40, 41, 42, 43, 44, 45, 46,
      47, 48, 48, 49, 50, 50, 51, 52, 53, 54,
      55, 56, 57, 58, 60, 62, 64, 67, 70];

    const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
    const median = (xs) => {
      const s = [...xs].sort((a, b) => a - b);
      const mid = Math.floor(s.length / 2);
      return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
    };
    const std = (xs) => {
      const m = mean(xs);
      return Math.sqrt(mean(xs.map((x) => (x - m) ** 2)));
    };

    function render() {
      const outlier = Number(outlierEl.value);
      if (outlierValueEl) outlierValueEl.textContent = String(outlier);
      const data = [...CLUSTER, outlier];
      const m = mean(data);
      const med = median(data);
      const sd = std(data);
      const belowMean = data.filter((x) => x < m).length;

      // Strip plot: x in [20, 320]; cluster dots jittered into rows by
      // index so overlaps stay visible; outlier highlighted.
      const W = 640, H = 190, padL = 36, padR = 16, padT = 26, padB = 34;
      const xMin = 20, xMax = 320;
      const sx = (x) => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
      const rows = 5;
      const rowY = (i) => padT + 18 + (i % rows) * ((H - padT - padB - 30) / (rows - 1));
      const dots = CLUSTER.map((x, i) =>
        `<circle cx="${sx(x).toFixed(1)}" cy="${rowY(i).toFixed(1)}" r="5" class="prob-dot" />`
      ).join('');
      const ticks = [50, 100, 150, 200, 250, 300].map((x) =>
        `<line x1="${sx(x)}" y1="${H - padB}" x2="${sx(x)}" y2="${H - padB + 5}" class="gd-axis" />` +
        `<text x="${sx(x)}" y="${H - padB + 20}" class="gd-label mono" text-anchor="middle">${x}</text>`
      ).join('');
      plotEl.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" class="prob-svg" aria-hidden="true" focusable="false">
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" class="gd-axis" />
          ${ticks}
          <line x1="${sx(med)}" y1="${padT - 8}" x2="${sx(med)}" y2="${H - padB}" class="prob-median-line" />
          <line x1="${sx(m)}" y1="${padT - 8}" x2="${sx(m)}" y2="${H - padB}" class="prob-mean-line" />
          <text x="${sx(med)}" y="${padT - 14}" class="prob-label prob-label-median mono" text-anchor="middle">median ${med.toFixed(0)}</text>
          <text x="${sx(m)}" y="${padT - 14}" class="prob-label prob-label-mean mono" text-anchor="middle">mean ${m.toFixed(1)}</text>
          ${dots}
          <circle cx="${sx(outlier).toFixed(1)}" cy="${rowY(2).toFixed(1)}" r="7" class="prob-outlier-dot" />
        </svg>`;
      plotEl.setAttribute(
        'aria-label',
        `Strip plot of 30 values: 29 clustered between 32 and 70, one outlier at ${outlier}. ` +
          `Mean ${m.toFixed(1)}, median ${med.toFixed(0)}, standard deviation ${sd.toFixed(1)}. ` +
          `${belowMean} of 30 values sit below the mean.`
      );

      const stat = (label, value) =>
        `<div class="token-stat"><span class="mono token-stat-value">${value}</span><span class="token-stat-label">${label}</span></div>`;
      statsEl.innerHTML =
        stat('values (n)', data.length) +
        stat('mean', m.toFixed(1)) +
        stat('median', med.toFixed(0)) +
        stat('std deviation', sd.toFixed(1));

      if (outlier <= 80) {
        noteEl.textContent =
          `Outlier at ${outlier}: mean (${m.toFixed(1)}) and median (${med.toFixed(0)}) nearly agree — ` +
          'the distribution is roughly symmetric, so either summary is honest. Drag the outlier right.';
      } else if (outlier < 200) {
        noteEl.textContent =
          `Outlier at ${outlier}: the mean has crept to ${m.toFixed(1)} while the median holds at ${med.toFixed(0)}. ` +
          `${belowMean} of 30 values are now below the "average".`;
      } else {
        noteEl.textContent =
          `Outlier at ${outlier}: mean ${m.toFixed(1)} sits above ${belowMean} of 30 values and σ has exploded to ${sd.toFixed(1)}, ` +
          `yet the typical case never changed — median still ${med.toFixed(0)}. This is why skewed data gets median + percentiles, not a bare mean.`;
      }
    }

    outlierEl.addEventListener('input', render);
    document.querySelectorAll('[data-prob-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        outlierEl.value = btn.getAttribute('data-prob-preset');
        render();
      });
    });
    render();
  }

  // Day 011 — mock API explorer. No network: a tiny in-browser fake of an
  // LLM API contract, so learners can break requests safely and read the
  // status code + error shape for 200/400/401/404/429.
  function initApiWidget() {
    const authEl = document.getElementById('api-auth');
    const requestEl = document.getElementById('api-request');
    const responseEl = document.getElementById('api-response');
    const statusEl = document.getElementById('api-status');
    const statsEl = document.getElementById('api-stats');
    const noteEl = document.getElementById('api-note');
    if (!authEl || !requestEl || !responseEl || !statusEl || !statsEl || !noteEl) return;

    const chatBody = (model) => ({
      ...(model ? { model } : {}),
      messages: [{ role: 'user', content: 'Explain tokens in one sentence.' }],
      temperature: 0.7
    });

    const SCENARIOS = {
      'list-models': {
        method: 'GET', path: '/v1/models', body: null,
        respond: () => ({
          status: 200, statusText: '200 OK', retry: 'No — it worked',
          body: { object: 'list', data: [
            { id: 'frontier-small', object: 'model' },
            { id: 'frontier-large', object: 'model' }
          ] },
          parsed: 'data[0].id = "frontier-small"',
          note: 'GET reads and is safe to repeat. A 200 body matches the documented success shape — parse it, then read fields like data[0].id.'
        })
      },
      'chat': {
        method: 'POST', path: '/v1/chat/completions', body: chatBody('frontier-small'),
        respond: () => ({
          status: 200, statusText: '200 OK', retry: 'No — it worked',
          body: {
            id: 'chatcmpl-toy-001', object: 'chat.completion', model: 'frontier-small',
            choices: [{ index: 0, finish_reason: 'stop', message: {
              role: 'assistant',
              content: 'Tokens are the chunks of text a model reads and writes.'
            } }],
            usage: { prompt_tokens: 9, completion_tokens: 14, total_tokens: 23 }
          },
          parsed: 'choices[0].message.content',
          note: 'Valid contract, valid call: 200 with choices (the answer) and usage (what it cost in tokens). POST runs something — repeating it repeats the effect and the bill.'
        })
      },
      'bad-request': {
        method: 'POST', path: '/v1/chat/completions', body: chatBody(null),
        respond: () => ({
          status: 400, statusText: '400 Bad Request', retry: 'No — fix the body',
          body: { error: { type: 'invalid_request_error', param: 'model',
            message: 'Missing required field: model' } },
          parsed: 'error.param = "model"',
          note: '400 means the request shape breaks the contract. The error body names the guilty field in param — fix that field; retrying unchanged fails identically.'
        })
      },
      'unknown-model': {
        method: 'POST', path: '/v1/chat/completions', body: chatBody('frontier-unknown'),
        respond: () => ({
          status: 404, statusText: '404 Not Found', retry: 'No — fix the name',
          body: { error: { type: 'not_found', param: 'model',
            message: 'Model "frontier-unknown" was not found.' } },
          parsed: 'error.type = "not_found"',
          note: '404 is about existence, not shape: the JSON was valid, but that model name does not exist. Compare with GET /v1/models to see real names.'
        })
      },
      'rate-limit': {
        method: 'POST', path: '/v1/chat/completions', body: chatBody('frontier-small'),
        respond: () => ({
          status: 429, statusText: '429 Too Many Requests', retry: 'Yes — after backoff',
          headers: { 'Retry-After': '12' },
          body: { error: { type: 'rate_limit_error',
            message: 'Too many requests. Retry after the delay in Retry-After.' } },
          parsed: 'Retry-After: 12 (seconds)',
          note: '429 is a timing signal, not a bug: the request was fine, you are just too fast. Wait for Retry-After, back off exponentially, and add jitter.'
        })
      }
    };

    let current = 'chat';

    function render() {
      const scenario = SCENARIOS[current];
      const withAuth = authEl.checked;

      const headerLines = ['Content-Type: application/json'];
      if (withAuth) headerLines.push('Authorization: Bearer <API_KEY>');
      requestEl.textContent =
        scenario.method + ' ' + scenario.path + ' HTTP/1.1\n' +
        'Host: api.example.com\n' + headerLines.join('\n') +
        (scenario.body ? '\n\n' + JSON.stringify(scenario.body, null, 2) : '\n\n(no body — GET reads)');

      // Auth is checked before validation: no header, no service.
      const result = withAuth ? scenario.respond() : {
        status: 401, statusText: '401 Unauthorized', retry: 'No — fix credentials',
        body: { error: { type: 'authentication_error',
          message: 'Missing Authorization header. Send: Authorization: Bearer <API_KEY>' } },
        parsed: 'error.type = "authentication_error"',
        note: '401: the server checks who is calling before it validates what you sent — even a perfect body gets rejected without credentials. Keys live in env vars, never in published code.'
      };

      statusEl.textContent = result.statusText;
      statusEl.className = 'api-status mono ' + (result.status < 300 ? 'is-ok' : 'is-client');
      const responseHeaders = result.headers
        ? Object.entries(result.headers).map(([k, v]) => k + ': ' + v).join('\n') + '\n'
        : '';
      responseEl.textContent =
        'HTTP/1.1 ' + result.statusText + '\nContent-Type: application/json\n' +
        responseHeaders + '\n' + JSON.stringify(result.body, null, 2);

      const stat = (label, value) =>
        `<div class="token-stat"><span class="mono token-stat-value">${value}</span><span class="token-stat-label">${label}</span></div>`;
      statsEl.innerHTML =
        stat('status', result.status) +
        stat('class', result.status < 300 ? '2xx success' : '4xx client error') +
        stat('retry?', result.retry) +
        stat('read first', result.parsed);
      noteEl.textContent = result.note;
    }

    document.querySelectorAll('[data-api-scenario]').forEach((btn) => {
      btn.addEventListener('click', () => {
        current = btn.getAttribute('data-api-scenario');
        document.querySelectorAll('[data-api-scenario]').forEach((b) =>
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        render();
      });
    });
    authEl.addEventListener('change', render);
    render();
  }


  // Day 012 — vector explorer: sliders for a and b, live dot product /
  // cosine / angle, plus a matrix transform of a drawn dashed.
  function initVectorWidget() {
    const ids = ['vec-ax', 'vec-ay', 'vec-bx', 'vec-by'];
    const els = ids.map((id) => document.getElementById(id));
    const outs = ids.map((id) => document.getElementById(id + '-out'));
    const plotEl = document.getElementById('vec-plot');
    const statsEl = document.getElementById('vec-stats');
    const noteEl = document.getElementById('vec-note');
    if (els.some((el) => !el) || !plotEl || !statsEl || !noteEl) return;

    const MATRICES = {
      identity: [[1, 0], [0, 1]],
      stretch: [[2, 0], [0, 0.5]],
      rotate: [[0, -1], [1, 0]],
      shear: [[1, 1], [0, 1]]
    };
    const PRESETS = {
      together: [3, 4, 4, 3],
      perpendicular: [3, 4, -4, 3],
      opposite: [3, 4, -3, -4]
    };
    let matrixName = 'identity';

    const fmt = (n) => (Math.round(n * 100) / 100).toString();

    function render() {
      const [ax, ay, bx, by] = els.map((el) => Number(el.value));
      els.forEach((el, i) => { outs[i].textContent = fmt(Number(el.value)); });
      const M = MATRICES[matrixName];
      const tx = M[0][0] * ax + M[0][1] * ay;
      const ty = M[1][0] * ax + M[1][1] * ay;

      const dot = ax * bx + ay * by;
      const normA = Math.hypot(ax, ay);
      const normB = Math.hypot(bx, by);
      const cosine = normA && normB ? dot / (normA * normB) : 0;
      const angle = Math.acos(Math.max(-1, Math.min(1, cosine))) * 180 / Math.PI;
      const verdict = !normA || !normB ? 'zero vector — no direction'
        : Math.abs(dot) < 1e-9 ? 'perpendicular (90°)'
        : dot > 0 ? 'pointing together (< 90°)' : 'pointing apart (> 90°)';

      // SVG plot: viewBox covers -7..7 so stretched/sheared a still fits.
      const S = 22, C = 160;
      const px = (x) => C + x * S, py = (y) => C - y * S;
      let grid = '';
      for (let g = -6; g <= 6; g += 2) {
        grid += `<line x1="${px(g)}" y1="${py(-6.5)}" x2="${px(g)}" y2="${py(6.5)}" class="vec-grid"/>` +
                `<line x1="${px(-6.5)}" y1="${py(g)}" x2="${px(6.5)}" y2="${py(g)}" class="vec-grid"/>`;
      }
      const arrow = (x, y, cls, label) =>
        `<line x1="${C}" y1="${C}" x2="${px(x)}" y2="${py(y)}" class="vec-arrow ${cls}" marker-end="url(#vec-head-${cls})"/>` +
        `<text x="${px(x) + 6}" y="${py(y) - 6}" class="vec-label ${cls}">${label}</text>`;
      plotEl.innerHTML =
        `<svg viewBox="0 0 320 320" class="vec-svg" aria-hidden="true">` +
        `<defs>` +
        ['a', 'b', 't'].map((c) =>
          `<marker id="vec-head-${c}" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">` +
          `<path d="M0,0 L7,3 L0,6 z" class="vec-head ${c}"/></marker>`).join('') +
        `</defs>${grid}` +
        `<line x1="${px(-6.5)}" y1="${C}" x2="${px(6.5)}" y2="${C}" class="vec-axis"/>` +
        `<line x1="${C}" y1="${py(-6.5)}" x2="${C}" y2="${py(6.5)}" class="vec-axis"/>` +
        (matrixName !== 'identity' ? arrow(tx, ty, 't', 'M·a') : '') +
        arrow(bx, by, 'b', 'b') + arrow(ax, ay, 'a', 'a') +
        `</svg>`;

      const stat = (label, value) =>
        `<div class="token-stat"><span class="mono token-stat-value">${value}</span><span class="token-stat-label">${label}</span></div>`;
      statsEl.innerHTML =
        stat('a · b (dot)', fmt(dot)) +
        stat('|a| , |b|', fmt(normA) + ' , ' + fmt(normB)) +
        stat('cos θ', fmt(cosine)) +
        stat('angle θ', fmt(angle) + '°') +
        stat('M · a', '[' + fmt(tx) + ', ' + fmt(ty) + ']');
      noteEl.textContent =
        `a = [${fmt(ax)}, ${fmt(ay)}], b = [${fmt(bx)}, ${fmt(by)}] — ${verdict}. ` +
        `Dot = ${fmt(ax)}·${fmt(bx)} + ${fmt(ay)}·${fmt(by)} = ${fmt(dot)}. ` +
        (matrixName === 'identity'
          ? 'Pick a matrix above to transform a: each output component is one row dotted with a.'
          : `M·a = [${fmt(tx)}, ${fmt(ty)}] (dashed): row 1 · a = ${fmt(tx)}, row 2 · a = ${fmt(ty)}.`);
    }

    els.forEach((el) => el.addEventListener('input', () => {
      document.querySelectorAll('[data-vector-preset]').forEach((b) =>
        b.setAttribute('aria-pressed', 'false'));
      render();
    }));
    document.querySelectorAll('[data-vector-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        PRESETS[btn.getAttribute('data-vector-preset')]
          .forEach((v, i) => { els[i].value = v; });
        document.querySelectorAll('[data-vector-preset]').forEach((b) =>
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        render();
      });
    });
    document.querySelectorAll('[data-matrix-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        matrixName = btn.getAttribute('data-matrix-preset');
        document.querySelectorAll('[data-matrix-preset]').forEach((b) =>
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        render();
      });
    });
    render();
  }

  let simTimer = null;

  function initAgentSimulator(simSteps = AGENT_SIMULATION_STEPS) {
    if (simTimer) {
      clearInterval(simTimer);
      simTimer = null;
    }

    let currentStep = 0;
    const runBtn = document.getElementById('sim-run-btn');
    const pauseBtn = document.getElementById('sim-pause-btn');
    const nextBtn = document.getElementById('sim-next-btn');
    const resetBtn = document.getElementById('sim-reset-btn');
    const stepNodes = document.querySelectorAll('[data-sim-step]');

    const titleEl = document.getElementById('sim-step-title');
    const descEl = document.getElementById('sim-step-desc');
    const taskEl = document.getElementById('sim-task-state');
    const callEl = document.getElementById('sim-tool-call');
    const outEl = document.getElementById('sim-sample-output');
    const labelEl = document.getElementById('sim-progress-label');
    const trackEl = document.getElementById('sim-progress-track');
    const fillEl = document.getElementById('sim-progress-fill');
    const panelEl = document.getElementById('sim-panel');

    function renderStep(idx) {
      currentStep = idx;
      const step = simSteps[idx];
      if (!step) return;

      stepNodes.forEach((node, i) => {
        const active = i === idx;
        const done = i < idx;
        node.classList.toggle('is-active', active);
        node.classList.toggle('is-done', done);
        node.setAttribute('aria-selected', active ? 'true' : 'false');
        node.tabIndex = active ? 0 : -1;
      });
      if (panelEl) panelEl.setAttribute('aria-labelledby', `sim-tab-${idx}`);

      if (titleEl) titleEl.textContent = step.title;
      if (descEl) descEl.textContent = step.description;
      if (taskEl) taskEl.textContent = step.taskState;
      if (callEl) callEl.textContent = step.toolCall;
      if (outEl) outEl.textContent = step.sampleOutput;
      if (labelEl) labelEl.textContent = `Step ${idx + 1} of ${simSteps.length}`;
      if (trackEl) {
        trackEl.setAttribute('aria-valuenow', String(idx + 1));
        trackEl.setAttribute('aria-valuetext', `Step ${idx + 1} of ${simSteps.length}`);
      }
      if (fillEl) {
        fillEl.style.width = `${((idx + 1) / simSteps.length) * 100}%`;
      }
    }

    function pause() {
      if (simTimer) {
        clearInterval(simTimer);
        simTimer = null;
      }
      if (runBtn) runBtn.disabled = false;
      if (pauseBtn) pauseBtn.disabled = true;
    }

    function run() {
      if (simTimer) return;
      if (currentStep >= simSteps.length - 1) {
        renderStep(0);
      }
      if (runBtn) runBtn.disabled = true;
      if (pauseBtn) pauseBtn.disabled = false;

      simTimer = setInterval(() => {
        if (currentStep < simSteps.length - 1) {
          renderStep(currentStep + 1);
        } else {
          pause();
        }
      }, 1700);
    }

    stepNodes.forEach((node, idx) => {
      node.addEventListener('click', () => {
        pause();
        renderStep(Number(node.getAttribute('data-sim-step')));
      });
      node.addEventListener('keydown', (event) => {
        // Tablist pattern: arrows move between steps, Home/End jump.
        let nextIdx = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          nextIdx = (idx + 1) % stepNodes.length;
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          nextIdx = (idx - 1 + stepNodes.length) % stepNodes.length;
        } else if (event.key === 'Home') {
          nextIdx = 0;
        } else if (event.key === 'End') {
          nextIdx = stepNodes.length - 1;
        }
        if (nextIdx === null) return;
        event.preventDefault();
        pause();
        renderStep(nextIdx);
        stepNodes[nextIdx].focus();
      });
    });

    if (runBtn) runBtn.addEventListener('click', run);
    if (pauseBtn) pauseBtn.addEventListener('click', pause);
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        pause();
        renderStep((currentStep + 1) % simSteps.length);
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        pause();
        renderStep(0);
      });
    }

    renderStep(0);
  }

  updateJourneyOverview();
  renderLesson(activeDay);

  return {
    getCompletedDays: () => completedDays,
    openDay: (day) => renderLesson(day)
  };
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
