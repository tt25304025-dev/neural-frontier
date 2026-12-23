/**
 * Neural Frontier — Centralized Curriculum, Tracks, Roadmap & Lessons Data
 *
 * HOW TO ADD A NEW DAILY LESSON (e.g. Day 002):
 * 1. Add a new lesson object to the `LESSONS` array below with `day: 2`,
 *    `published: true`, `trackId`, `phaseId`, `title`, `readingTime`, etc.
 * 2. Update `PUBLISHED_DAYS`? No need — all publication counts and progress
 *    indicators are automatically derived from `LESSONS.filter(l => l.published)`.
 * 3. Add the lesson's day summary to the matching phase in `ROADMAP_PHASES`
 *    if you want it highlighted in the phase's published lessons list.
 */

export const TOTAL_JOURNEY_DAYS = 365;

export const TRACKS = [
  {
    id: 'agentic-ai',
    number: '01',
    title: 'Agentic AI',
    accent: '#38D9FF',
    accentName: 'cyan',
    tagline: 'Autonomous reasoning & tool-use systems',
    description:
      'Design systems that perceive environments, decompose goals, invoke tools, maintain memory, and verify outcomes before acting.',
    topics: ['Reasoning', 'Planning', 'Memory', 'Tools', 'Multi-Agent'],
    phaseRange: 'Days 91–150 (+ Day 001 Intro)',
    featured: true,
    vizType: 'agentic',
    detail:
      'Moves beyond single-turn prompting into closed-loop control: state observation, chain-of-thought planning, deterministic tool execution, and self-correction.'
  },
  {
    id: 'llm-engineering',
    number: '02',
    title: 'LLM Engineering',
    accent: '#8B7CFF',
    accentName: 'violet',
    tagline: 'From raw tokens to production inference',
    description:
      'Master tokenization, vector embeddings, transformer attention mechanics, retrieval-augmented generation, and low-latency serving.',
    topics: ['Tokens', 'Embeddings', 'Transformers', 'RAG', 'Inference'],
    phaseRange: 'Days 31–90',
    featured: false,
    vizType: 'llm',
    detail:
      'Covers the full language model stack: BPE tokenization, scaled dot-product attention, hybrid semantic search, structured decoding, and quantization.'
  },
  {
    id: 'data-science',
    number: '03',
    title: 'Data Science',
    accent: '#34D399',
    accentName: 'emerald',
    tagline: 'Statistical rigor & machine learning',
    description:
      'Turn noisy datasets into reliable signals through probability, exploratory visualization, classical ML, deep learning, and MLOps.',
    topics: ['Statistics', 'Visualization', 'Machine Learning', 'MLOps'],
    phaseRange: 'Days 151–210',
    featured: false,
    vizType: 'data',
    detail:
      'Builds intuition for distributions, hypothesis testing, feature engineering, gradient boosting, neural architectures, and drift monitoring.'
  },
  {
    id: 'supercomputing',
    number: '04',
    title: 'Supercomputing',
    accent: '#F59E0B',
    accentName: 'amber',
    tagline: 'Parallelism & extreme-scale compute',
    description:
      'Understand GPU memory hierarchies, CUDA execution models, HPC job schedulers, and distributed training across multi-node clusters.',
    topics: ['GPUs', 'HPC', 'Parallelism', 'Distributed Systems'],
    phaseRange: 'Days 211–270',
    featured: false,
    vizType: 'supercomputing',
    detail:
      'Explores SIMD/SIMT warps, tensor cores, NVLink/InfiniBand interconnects, data/tensor/pipeline parallelism, and cluster throughput profiling.'
  },
  {
    id: 'quantum-computing',
    number: '05',
    title: 'Quantum Computing',
    accent: '#6366F1',
    accentName: 'indigo',
    tagline: 'Qubits, interference & quantum algorithms',
    description:
      'Explore linear algebra over complex Hilbert spaces, superposition, entanglement, quantum circuits, and variational algorithms.',
    topics: ['Qubits', 'Gates', 'Entanglement', 'Algorithms'],
    phaseRange: 'Days 271–330',
    featured: false,
    vizType: 'quantum',
    detail:
      'Visualizes statevectors on the Bloch sphere, Hadamard and CNOT gate transformations, Grover search amplification, and hybrid QML.'
  }
];

export const ROADMAP_PHASES = [
  {
    id: 'phase-1',
    number: '01',
    title: 'Foundations',
    dayStart: 1,
    dayEnd: 30,
    trackId: 'agentic-ai',
    summary: 'AI, ML, DL, LLM, and agent mental models alongside Python, JavaScript, math intuition, and vector search.',
    objectives: [
      'AI, ML, DL, LLM, and agent definitions',
      'Python and JavaScript for AI builders',
      'Linear algebra, probability, calculus intuition',
      'APIs, JSON, embeddings, vector search',
      'First interactive demos'
    ]
  },
  {
    id: 'phase-2',
    number: '02',
    title: 'LLM Core',
    dayStart: 31,
    dayEnd: 90,
    trackId: 'llm-engineering',
    summary: 'Tokenization, embeddings, attention, transformers, structured outputs, RAG pipelines, and local inference.',
    objectives: [
      'Tokenization and embeddings',
      'Attention and transformer architecture',
      'Prompt engineering and structured outputs',
      'RAG systems and evaluation',
      'Local LLMs and inference optimization'
    ]
  },
  {
    id: 'phase-3',
    number: '03',
    title: 'Agentic Systems',
    dayStart: 91,
    dayEnd: 150,
    trackId: 'agentic-ai',
    summary: 'Closed-loop agent architectures, tool calling, reflection, episodic memory, and human-in-the-loop safety.',
    objectives: [
      'Agent loops and tool calling',
      'Planning and reflection',
      'Short-term and long-term memory',
      'Multi-agent orchestration',
      'Safety, permissions, and human approval'
    ]
  },
  {
    id: 'phase-4',
    number: '04',
    title: 'Data Science & ML',
    dayStart: 151,
    dayEnd: 210,
    trackId: 'data-science',
    summary: 'Statistical experimentation, classical machine learning, deep neural networks, and production MLOps.',
    objectives: [
      'Data cleaning and visualization',
      'Statistics and experimentation',
      'Classical machine learning',
      'Neural networks and deep learning',
      'MLOps and model monitoring'
    ]
  },
  {
    id: 'phase-5',
    number: '05',
    title: 'Supercomputing',
    dayStart: 211,
    dayEnd: 270,
    trackId: 'supercomputing',
    summary: 'CPU vs GPU architecture, parallel execution, CUDA mental models, HPC clusters, and distributed training.',
    objectives: [
      'CPU vs GPU architecture',
      'Parallel and distributed computing',
      'CUDA and GPU programming concepts',
      'HPC clusters and schedulers',
      'Distributed AI training'
    ]
  },
  {
    id: 'phase-6',
    number: '06',
    title: 'Quantum Computing',
    dayStart: 271,
    dayEnd: 330,
    trackId: 'quantum-computing',
    summary: 'Complex vector spaces, qubits, superposition, entanglement, quantum circuits, and foundational algorithms.',
    objectives: [
      'Complex numbers and linear algebra',
      'Qubits, superposition, entanglement',
      'Quantum gates and circuits',
      'Grover, Shor, and variational algorithms',
      'Quantum machine learning'
    ]
  },
  {
    id: 'phase-7',
    number: '07',
    title: 'Capstone',
    dayStart: 331,
    dayEnd: 365,
    trackId: 'agentic-ai',
    summary: 'Unifying the 365-day platform with search, interactive assessments, performance polish, and public launch.',
    objectives: [
      'Interactive lesson engine',
      'Search, progress tracking, quizzes',
      'Performance, accessibility, SEO',
      'Case studies and portfolio polish',
      'Public launch and award submission preparation'
    ]
  }
];

export const LESSONS = [
  {
    day: 1,
    published: true,
    publishedDate: '2026-12-23',
    phaseId: 'phase-1',
    trackId: 'agentic-ai',
    trackLabel: 'Agentic AI · Phase 01 Foundations',
    title: 'What makes AI agentic?',
    readingTime: '6 min read',
    summary:
      'A chatbot waits for a prompt and returns text. An AI agent pursues an explicit goal through an iterative control loop: observing context, reasoning over constraints, invoking external tools, evaluating results, and adapting until the task succeeds.',
    objectives: [
      'Distinguish passive single-turn LLM completions from goal-directed agentic loops.',
      'Trace the six stages of an autonomous agent cycle: Goal, Observe, Reason, Act, Evaluate, Repeat.',
      'Identify when an agent should stop, retry, or escalate to human approval.'
    ],
    explanation: [
      {
        heading: 'From single-turn prediction to closed-loop control',
        body: 'Standard language model interactions are open-loop: you supply an input prompt, the model predicts a sequence of tokens, and execution ends. If a fact is missing or a command fails, the system cannot inspect the error or adjust its strategy.'
      },
      {
        heading: 'The anatomy of an agentic system',
        body: 'An agent wraps the reasoning model in a stateful runtime loop. It maintains a working memory of observations, chooses from a constrained set of tools (search, file read, code execution, API calls), inspects tool outputs, and decides whether the goal is satisfied or requires another iteration.'
      }
    ],
    practicalExample: {
      title: 'Research Assistant: Sparse Attention Literature Brief',
      context:
        'Suppose you ask an AI research assistant to "Compare FlashAttention-2 and Ring Attention memory complexity and draft a 3-bullet summary." A chatbot guesses from training weights. An agentic assistant queries local papers, extracts exact Big-O bounds, verifies citations, and formats the brief.'
    },
    codeExample: {
      filename: 'agent_loop.js',
      language: 'javascript',
      code: `// Minimal closed-loop agent pattern (no external SDK required)
async function runAgent(goal, tools, maxSteps = 6) {
  const memory = [{ role: "goal", content: goal }];

  for (let step = 1; step <= maxSteps; step++) {
    const observation = await tools.observe(memory);
    const plan = await reasonNextAction(observation, memory);

    if (plan.type === "final_answer") {
      return { status: "complete", output: plan.answer, steps: step };
    }

    const result = await tools.execute(plan.tool, plan.args);
    const evaluation = evaluateOutcome(goal, result);

    memory.push({ step, plan, result, evaluation });
    if (evaluation.needsHumanApproval) {
      return { status: "awaiting_human", memory };
    }
  }
  return { status: "max_steps_reached", memory };
}`
    },
    challenge: {
      question:
        'During Step 4, the research agent calls a paper-search tool and receives an empty result set (`0 papers found`). What distinguishes an agentic system from a static pipeline?',
      options: [
        {
          id: 'a',
          label: 'It immediately outputs an error message and terminates the session.',
          correct: false,
          feedback: 'Terminating on the first empty result is brittle pipeline behavior, not agentic reasoning.'
        },
        {
          id: 'b',
          label: 'It evaluates the empty observation, reformulates broader search terms, and retries within its step budget.',
          correct: true,
          feedback: 'Correct. Evaluating tool feedback and adapting the next action in the loop is the core of agentic behavior.'
        },
        {
          id: 'c',
          label: 'It fabricates citations from memory so the summary still looks complete.',
          correct: false,
          feedback: 'Hallucinating citations violates verification. A well-designed agent verifies evidence or reports uncertainty.'
        }
      ]
    },
    takeaways: [
      'Agency is a system architecture property, not just a larger model.',
      'Tool execution + outcome evaluation closes the feedback loop.',
      'Bounded step budgets and human approval gates keep agents reliable and safe.'
    ]
  },
  {
    day: 2,
    published: true,
    publishedDate: '2026-12-23',
    phaseId: 'phase-1',
    trackId: 'agentic-ai',
    trackLabel: 'Agentic AI · Phase 01 Foundations',
    title: 'What is an AI agent?',
    readingTime: '7 min read',
    summary:
      'Day 001 showed that agency is a loop. Day 002 names the four parts inside that loop — goal, brain, tools, and memory — and walks the perceive → plan → act → observe cycle through three real missions: researching a topic, fixing a failing test, and booking a study session.',
    objectives: [
      'Name the four parts of an AI agent: goal, brain, tools, and memory.',
      'Trace perceive → plan → act → observe, including re-planning after a surprising observation.',
      'Explain why verification and human approval gates are part of the loop, not extras.'
    ],
    explanation: [
      {
        heading: 'The four parts: goal, brain, tools, memory',
        body: 'The goal is a clear outcome plus limits — budget, time, permissions, and what must never happen. The brain, usually an LLM, reasons about the goal and the current state. Tools are the hands that change the real world: search, code, files, APIs, calendars, browsers. Memory records what the agent has seen and tried, so each loop is smarter than the last instead of starting over.'
      },
      {
        heading: 'Perceive → plan → act → observe, then re-plan',
        body: 'A strong agent never plans everything perfectly up front. It perceives the environment, plans one good next step, acts with a tool, then observes what actually happened — which is often different from the plan. The observation feeds a new plan. That re-planning after contact with reality is exactly what separates an agent from a fixed script.'
      },
      {
        heading: 'Stopping is a feature',
        body: 'The loop ends in one of three ways: the goal is reached and verified, the agent is blocked and reports why, or the next step needs human approval (spending money, sending a message, deleting something). An agent that cannot stop, verify, or ask is not autonomous — it is just uncontrolled.'
      }
    ],
    simulationSteps: [
      {
        id: 'perceive',
        label: 'Perceive',
        short: 'Read reality',
        title: '01 / Perceive — Fix a Failing Login Test',
        description: 'Mission: make the failing login test pass without breaking others. First, the agent reads the actual failure instead of guessing.',
        taskState: 'Test failure: "expected 200, got 401" on the login endpoint. No code changed yet.',
        toolCall: 'read_test_output({ suite: "auth", test: "login" })',
        sampleOutput: '[OBS] 401 Unauthorized. Token expiry check is the prime suspect.'
      },
      {
        id: 'plan',
        label: 'Plan',
        short: 'Smallest step',
        title: '02 / Plan — Reproduce Before Fixing',
        description: 'The plan is deliberately small: reproduce locally, inspect the auth path, fix the smallest cause, then run the full suite.',
        taskState: 'Plan: reproduce → inspect → minimal fix → full regression run. No broad refactor.',
        toolCall: 'plan_action({ rationale: "Reproduce first; smallest change wins" })',
        sampleOutput: '[PLAN] Next action -> run_single_test("auth/login")'
      },
      {
        id: 'act',
        label: 'Act',
        short: 'Use a tool',
        title: '03 / Act — Run the Test',
        description: 'Acting means a real tool call with structured arguments, capturing the raw result — not imagining what would happen.',
        taskState: 'Executing the single failing test in the local sandbox.',
        toolCall: 'run_single_test({ path: "tests/auth/login.test.js" })',
        sampleOutput: '[TOOL] Reproduced. Expiry compares seconds; the test sends milliseconds.'
      },
      {
        id: 'observe',
        label: 'Observe',
        short: 'Check reality',
        title: '04 / Observe — The Fix Reveals a Second Failure',
        description: 'After fixing the unit conversion, the login test passes — but a session test now fails. Observation beats assumption: the loop is not done.',
        taskState: 'Login: PASS. Session: FAIL. The shared helper needs the same unit fix.',
        toolCall: 'observe_results({ passed: ["login"], failed: ["session"] })',
        sampleOutput: '[OBS] New information. Re-plan instead of declaring victory.'
      },
      {
        id: 'replan',
        label: 'Re-plan',
        short: 'Adapt',
        title: '05 / Re-plan — Fix the Shared Helper',
        description: 'The agent updates its plan from the observation: fix the shared helper once, then re-run everything, not just the original test.',
        taskState: 'Revised plan: patch helper → run full suite → only then report.',
        toolCall: 'plan_action({ rationale: "Shared helper is the real root cause" })',
        sampleOutput: '[PLAN] Next action -> edit_file("src/auth/time.js") + run_all_tests()'
      },
      {
        id: 'verify',
        label: 'Verify',
        short: 'Prove it',
        title: '06 / Verify — Goal Reached and Proven',
        description: 'The full suite is green. The agent reports completion with evidence — the same loop works for research (cite sources) and booking (read the event back).',
        taskState: 'All tests pass. Goal verified, not assumed. Loop complete.',
        toolCall: 'run_all_tests({}) // then report with evidence',
        sampleOutput: '[DONE] 42/42 tests pass. Chatbot = one reply. Agent = goal + loop + tools + verification.'
      }
    ],
    practicalExample: {
      title: 'Three missions, one loop',
      context:
        'Research: search returns marketing pages, so the agent observes, filters to primary sources, and cites every claim. Booking: the calendar warns of a hidden conflict, so the agent re-plans to a free slot and reads the event back. Debugging: the fix breaks a second test, so the agent loops again. Different tools, identical perceive → plan → act → observe skeleton.'
    },
    codeExample: {
      filename: 'agent_anatomy.js',
      language: 'javascript',
      code: `// The four parts of an agent, as one small object
const agent = {
  goal: {
    outcome: "Make the failing login test pass",
    limits: { maxSteps: 8, needsApprovalFor: ["delete", "spend", "send"] }
  },
  brain: (goal, memory) => reasonNextStep(goal, memory), // usually an LLM
  tools: { runTests, readFile, editFile, searchWeb },     // the hands
  memory: []                                              // what it tried
};

async function run(agent) {
  for (let step = 0; step < agent.goal.limits.maxSteps; step++) {
    const observation = await perceive(agent);       // read reality
    const plan = agent.brain(agent.goal, agent.memory);
    if (plan.done) return verify(agent.goal, observation);
    if (agent.goal.limits.needsApprovalFor.includes(plan.action)) {
      return { status: "awaiting_human", plan };     // stopping is a feature
    }
    const result = await agent.tools[plan.tool](plan.args); // act
    agent.memory.push({ observation, plan, result });       // observe + remember
  }
  return { status: "blocked", memory: agent.memory };
}`
    },
    challenge: {
      question: 'Which system is an AI agent, not just a chatbot?',
      options: [
        {
          id: 'a',
          label: 'It writes a poem about robots in one reply.',
          correct: false,
          feedback: 'One response, no goal loop, no tools, no verification — that is a chatbot, however good the poem is.'
        },
        {
          id: 'b',
          label: 'It researches flights, compares prices, asks before paying, then books and verifies the confirmation.',
          correct: true,
          feedback: 'Correct — goal, multiple steps, tools, a human approval gate before spending, and verification at the end.'
        },
        {
          id: 'c',
          label: 'It translates one sentence into Japanese instantly.',
          correct: false,
          feedback: 'Fast and useful, but still a single-turn transformation with no loop or tool use.'
        }
      ]
    },
    takeaways: [
      'An agent = goal + brain + tools + memory, running in a loop.',
      'Perceive → plan → act → observe; the observation triggers re-planning.',
      'Verification, step limits, and human approval gates are part of the design.',
      'Tomorrow (Day 003): tokens and context windows — the fuel and memory limit of every LLM.'
    ]
  }
];

export const AGENT_SIMULATION_STEPS = [
  {
    id: 'goal',
    label: 'Goal',
    short: 'Define mission',
    title: '01 / Goal — Initialize Mission & Constraints',
    description:
      'The user assigns a concrete objective with measurable completion criteria and a bounded step budget.',
    taskState: 'Task: "Summarize sparse-attention memory bounds from 2023–2025 papers into a verified brief."',
    toolCall: 'init_mission({ max_steps: 6, require_citations: true })',
    sampleOutput: '[STATE] Goal locked. Budget: 6 iterations. Verification mode: strict citations.'
  },
  {
    id: 'observe',
    label: 'Observe',
    short: 'Gather context',
    title: '02 / Observe — Inspect Workspace & Prior Context',
    description:
      'Before reasoning, the agent reads its current environment: available tools, local notes, and prior memory.',
    taskState: 'Scanning available tools: [search_papers, read_abstract, verify_math, write_brief].',
    toolCall: 'observe_environment({ workspace: "research-notes/", memory_entries: 1 })',
    sampleOutput: '[OBS] Found 0 cached notes on Ring Attention; 4 tools ready for invocation.'
  },
  {
    id: 'reason',
    label: 'Reason',
    short: 'Select strategy',
    title: '03 / Reason — Decompose & Choose Next Action',
    description:
      'The model weighs what is known versus what is missing, selecting the highest-leverage tool call next.',
    taskState: 'Gap identified: Need exact O(N) vs O(N²) SRAM/HBM complexity for FlashAttention-2 & Ring Attention.',
    toolCall: 'plan_action({ rationale: "Query primary papers before drafting", next: "search_papers" })',
    sampleOutput: '[PLAN] Action selected -> search_papers("FlashAttention-2 Ring Attention memory complexity")'
  },
  {
    id: 'act',
    label: 'Act',
    short: 'Invoke tool',
    title: '04 / Act — Execute Deterministic Tool Call',
    description:
      'The runtime invokes the chosen tool with structured arguments and captures the raw, grounded response.',
    taskState: 'Executing simulated local index lookup for FlashAttention-2 & Ring Attention...',
    toolCall: 'search_papers({ query: "FlashAttention-2 Ring Attention", limit: 2 })',
    sampleOutput: '[TOOL] Retrieved 2 papers: Dao (2023) FlashAttention-2 [O(N) HBM]; Liu et al. (2023) Ring Attention [O(N/P) per device].'
  },
  {
    id: 'evaluate',
    label: 'Evaluate',
    short: 'Verify output',
    title: '05 / Evaluate — Check Quality Against Goal',
    description:
      'The agent inspects the tool output for completeness, accuracy, and whether another loop iteration is needed.',
    taskState: 'Checking criteria: Both memory bounds verified? Yes. Citations attached? Yes. Ready to synthesize.',
    toolCall: 'evaluate_state({ citations_verified: true, coverage: 1.0 })',
    sampleOutput: '[EVAL] Passed (confidence: 0.96). Memory complexity bounds grounded. Proceeding to synthesis.'
  },
  {
    id: 'repeat',
    label: 'Repeat',
    short: 'Loop or finish',
    title: '06 / Repeat — Commit Memory & Complete or Iterate',
    description:
      'If criteria are unmet, the agent loops back to Observe with updated memory. Here, criteria pass and the brief is delivered.',
    taskState: 'Loop complete in 1 full cycle. Storing verified summary in working memory.',
    toolCall: 'commit_brief({ status: "complete", stored_to: "session_memory" })',
    sampleOutput: '[DONE] Brief delivered: FlashAttention-2 achieves O(N) HBM via tiling; Ring Attention shards KV blocks across P devices for near-infinite context.'
  }
];
