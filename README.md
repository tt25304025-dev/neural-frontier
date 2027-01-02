# Neural Frontier

## Agentic AI & Frontier Tech Zero to Hero

**365 days. One public codebase. One genuine improvement every day.**

Neural Frontier is an open learning platform and public build log covering:

- 🤖 **Agentic AI** — reasoning, planning, tools, memory, multi-agent systems
- 🧠 **LLM Engineering** — transformers, embeddings, RAG, fine-tuning, inference
- 📊 **Data Science** — statistics, machine learning, visualization, MLOps
- ⚡ **Supercomputing** — GPUs, parallelism, HPC, distributed training
- ⚛️ **Quantum Computing** — qubits, circuits, algorithms, quantum ML

The mission is to turn this repository into an award-level interactive learning website over 365 days, using HTML, CSS, JavaScript, visual explanations, experiments, and real projects.

## Live website

GitHub Pages: https://tt25304025-dev.github.io/neural-frontier/

## 365-day roadmap

| Days | Phase | Focus |
|---:|---|---|
| 1–30 | Foundations | Python, mathematics, data, APIs, AI system architecture |
| 31–90 | LLM Core | Tokens, embeddings, attention, transformers, RAG, evaluation |
| 91–150 | Agentic Systems | Tools, planning, memory, workflows, multi-agent teams |
| 151–210 | Data & ML | Statistics, classical ML, deep learning, MLOps |
| 211–270 | Supercomputing | GPUs, parallelism, clusters, distributed training |
| 271–330 | Quantum Frontier | Qubits, circuits, algorithms, quantum ML |
| 331–365 | Capstone | Build, polish, document, and launch the complete platform |

## Daily build rule

Every day must add something real:

- a lesson or visual explanation;
- an interactive demo or experiment;
- a code feature or refactor;
- a test, accessibility, performance, or SEO improvement;
- documentation that makes the platform easier to learn from.

No empty commits. No dummy changes. The contribution graph is the side effect; the learning platform is the product.

## Build log

### Day 001 — 2026-12-23

- Launched the Neural Frontier brand and homepage.
- Added the five frontier tracks.
- Added the complete 365-day roadmap.
- Added the first lesson: **What makes AI “agentic”?**
- Added responsive HTML/CSS and a live mission-day progress script.

### Day 002 — What is an AI agent? (landed early, 2026-12-23)

- Added the Day 002 Foundations lesson to the Interactive Lab: goal, brain, tools, and memory.
- Interactive perceive → plan → act → observe simulation (fixing a failing login test, including
  re-planning after a second failure), plus research and booking mission examples.
- Simulation is now per-lesson data (`simulationSteps`), so future days ship their own demos.
- Self-check challenge: agent vs chatbot; code example `agent_anatomy.js`.
- Restored the UI/UX redesign files (index/styles/script) that a concurrent Day 002 push had
  overwritten, and integrated Day 002 into the redesigned lesson system instead.

### Day 003 — Tokens & context windows (2026-12-24)

- Added the Day 003 lesson: what tokens are, why rare words/code/non-English scripts cost more,
  and the context window as a budget shared by instructions, history, documents, tools, and the reply.
- New **live token estimator** widget in the lesson: type or paste text for an estimated token
  count, character/word stats, approximate token chunks, and 8K/128K/1M context-window usage bars.
  Runs entirely in the browser; clearly labelled a heuristic, not an exact model tokenizer.
- Per-lesson simulation headings (`simulationTitle`/`simulationSubtitle`), so non-agent lessons
  no longer inherit the Day 001 agent-loop title.
- Self-check challenge: why long chats "forget" their beginning; code example `token_budget.js`.

### Day 004 — Embeddings: meaning as geometry (2026-12-25)

- Added the Day 004 lesson: embeddings as learned vectors, cosine similarity
  (1 same direction, 0 unrelated, −1 opposite), and nearest-neighbour search as the
  engine behind semantic search and RAG retrieval.
- New **vector similarity playground**: pick any of 15 words across animal, technology,
  food, and royalty clusters and see its top-3 neighbours ranked by live-computed cosine
  similarity on a 2-D SVG plot. Coordinates are hand-placed and clearly labelled toy
  vectors — real embeddings use hundreds of learned dimensions.
- Self-check challenge: why semantic search matches paraphrases with no shared words;
  code example `cosine_search.js`.

### Day 005 — Datasets & the train/test split (2026-12-26)

- Added the Day 005 Data Science starter lesson: datasets as rows × features + label,
  why grading on training data measures memorisation instead of learning, and how
  overfitting shows up as a train/test score gap.
- New **train/test split explorer**: a toy 60-email inbox (42 ham / 18 spam) with a
  test-size slider (10–50%), a stratification toggle, and a seeded re-shuffle button.
  The grid colours each email by label and train/test assignment, with live class
  counts and warnings when a class vanishes or the test set drifts from the real
  70/30 balance. Runs entirely in the browser on clearly labelled toy data.
- Self-check challenge: interpreting a 99% train / 71% test score gap;
  code example `train_test_split.js` (seeded stratified split, leakage warning).

### Day 006 — CPU vs GPU vs cluster: why parallelism wins (2026-12-27)

- Added the Day 006 Supercomputing starter lesson: CPU as a few latency-optimised
  generalist cores, GPU as thousands of SIMT lanes built for regular matrix maths,
  and clusters as many machines that pay a communication tax on every step.
- New **parallel speedup explorer**: drag the serial-work fraction (0–50%) and the
  worker count (1 → 4096, CPU cores to GPU lanes) to see Amdahl's Law live —
  speedup bars for 1/8/64/512/4096 workers, job time from a 100s baseline,
  efficiency, and the hard ceiling (10% serial ⇒ 10× maximum, ever).
  Runs entirely in the browser.
- Self-check challenge: maximum speedup for a 10%-serial job on unlimited workers;
  code example `amdahl.js`.

### Day 007 — Qubits & superposition: probability with a direction (2026-12-28)

- Added the Day 007 Quantum Computing starter lesson: qubit states as amplitudes
  (`|ψ⟩ = α|0⟩ + β|1⟩`, `|α|² + |β|² = 1`), measurement collapse, why superposition
  is not "every answer at once", and interference as the actual engine of quantum
  algorithms.
- New **Bloch sphere explorer**: drag θ (0–180°) to set P(0) = cos²(θ/2) and φ
  (0–360°) to spin the phase around the equator, with |0⟩/|1⟩/|+⟩/|−⟩/|+i⟩ presets,
  a live SVG state vector, amplitude equation, probability bars, and
  prepare-and-measure shot batches (1 or 100) whose observed frequencies converge
  on |α|² and |β|². Runs entirely in the browser.
- Self-check challenge: why |+⟩ and |−⟩ are different states despite identical
  50/50 measurement odds; code example `qubit_state.js`.

### Day 008 — Accessibility & responsive polish (2026-12-29)

- **Keyboard patterns completed:** the lesson simulation steps are now a real
  tablist (roving tabindex, Arrow/Home/End keys, `aria-controls` + labelled
  tabpanel, progress exposed as a `progressbar`), and the mini-challenge
  options are a real radiogroup (`role="radio"`, `aria-checked`, arrow-key
  move-and-select) instead of plain buttons wearing ARIA labels.
- **Focus management:** the skip link now moves focus into `<main>`
  (`tabindex="-1"`), marking a lesson complete returns focus to the toggle
  button after re-render, and prev/next lesson navigation focuses the new
  lesson title instead of dropping keyboard users at the top of the page.
- **Navigation semantics:** the mobile menu button announces Open/Close,
  Escape closes the drawer and returns focus to the button, the drawer
  closes if the viewport grows past the mobile breakpoint, and the active
  nav link carries `aria-current`. Track cards no longer add a redundant
  keyboard stop (their Explore button is the control; focus-within still
  reveals the detail). Roadmap scrolling respects `prefers-reduced-motion`.
- **Touch & display:** primary controls get 44px minimum touch targets,
  widget sliders/checkboxes get taller hit areas, `forced-colors` mode keeps
  borders/focus/selection visible in the OS palette, `prefers-contrast: more`
  brightens secondary text and borders, and ≤430px screens stack hero
  actions, pagination, and simulator controls full-width.

#### Accessibility checklist (re-run before each phase ships)

- [ ] Tab through the whole page: every stop is visible, reachable once,
      and in reading order; no keyboard traps.
- [ ] Simulation steps and challenge options work with arrows/Home/End.
- [ ] Skip link lands focus in main content; lesson navigation and the
      complete toggle keep focus where the user left it.
- [ ] Screen reader announces step progress, challenge feedback, widget
      results, and copy-code confirmation (live regions).
- [ ] 320px-wide viewport: no horizontal scrolling, actions stack,
      touch targets stay ≥44px.
- [ ] `prefers-reduced-motion`, `prefers-contrast: more`, and forced-colors
      modes keep content readable and selection visible.

### Day 009 — How neural networks learn: weights, loss & gradient descent (2026-12-30)

- Added the Day 009 Foundations lesson: weights/biases as adjustable dials,
  loss as one number scoring wrongness (cross-entropy for next-token
  prediction), the gradient as steepest-ascent direction, backpropagation
  as the chain rule at scale, and the update rule `w ← w − η·∂L/∂w`.
- New **gradient descent explorer**: one weight learning the target `w = 3`
  under `L(w) = (w − 3)²` from `w = −2`, with a learning-rate slider
  (η 0.01–1.20), crawl/steady/bounce/diverge presets, step-once and
  run-20 controls, a live SVG loss curve with step trail, and stats for
  steps, weight, loss, and gradient. Converges for 0 < η < 1, oscillates
  at η = 1, diverges above it. Runs entirely in the browser.
- Self-check challenge: why η = 1.10 diverges instead of converging
  faster; code example `gradient_descent.js`.

### Day 010 — Probability starter: distributions, mean vs median & uncertainty (2026-12-31)

- Added the Day 010 Data Science lesson: distributions as the full
  pattern of values and probabilities, mean vs median under outliers,
  variance/standard deviation as spread, standard error shrinking like
  1/√n, and model outputs (class/next-token probabilities, temperature,
  calibration) as distributions.
- New **mean vs median explorer**: 29 values clustered near 50 plus one
  controllable outlier (70–300) with no-outlier/mild/extreme presets, a
  live SVG strip plot with mean/median markers, and stats for n, mean,
  median, and standard deviation. At outlier 300 the mean jumps to 58.6
  and σ to 45.7 while the median stays 50. Runs entirely in the browser.
- Self-check challenge: reading a mean response time inflated by one
  extreme request; code example `mean_vs_median.js`.

### Day 011 — APIs & JSON starter: requests, responses & reading a contract (2027-01-01)

- Added the Day 011 Foundations lesson: an API as a contract for code
  (endpoint, method, required/optional typed fields, documented success
  and error shapes), the four parts of a request (method, path, headers
  including `Authorization: Bearer <API_KEY>`, JSON body), strict JSON
  built with `JSON.stringify`, and status-first response handling —
  200 success, 400 fix the body, 401 fix credentials, 404 fix the
  path/name, 429 wait and retry with backoff, 5xx retry later.
- New **API request/response explorer**: a mock LLM API running entirely
  in the browser (no network, no real key) with five scenarios —
  `GET /v1/models`, valid `POST /v1/chat/completions`, missing-model
  400, unknown-model 404, and rate-limited 429 with `Retry-After` —
  plus an Authorization-header toggle that turns any scenario into a
  401, side-by-side request/response panes, and status/class/retry
  stats.
- Self-check challenge: reading a 400 error body (`param: "model"`)
  and choosing fix-over-retry; code example `call_chat_api.js`.

### Day 012 — Vectors & matrices starter: dot products and matrix multiplication (2027-01-02)

- Added the Day 012 Foundations lesson: a vector as ordered components
  with length (norm) and direction, component-wise add/scale, the dot
  product as agreement (`a · b = |a||b|cos θ` — positive together, zero
  perpendicular, negative apart), cosine similarity as the angle-only
  score, and a matrix as a transform machine (one dot product per row,
  `(m × n)·(n) = (m)` shape rule, a neural layer as `W·x + b`).
- New **dot product & matrix explorer**: sliders for vectors `a` and `b`
  (-5 to 5), together/perpendicular/opposite presets, a live SVG arrow
  plot, stats for dot product, norms, cos θ, and angle, plus identity /
  stretch / rotate-90° / shear matrices applied to `a` (dashed arrow).
  Runs entirely in the browser.
- Self-check challenge: reading a `(128 × 768)` weight-matrix shape;
  code example `vectors_matrices.js`.

## Tech stack

- HTML5
- CSS3
- Vanilla JavaScript
- GitHub Pages

## Author

Built in public by [Thushan Rathnayaka](https://github.com/tt25304025-dev).
