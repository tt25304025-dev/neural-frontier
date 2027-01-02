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
  },
  {
    day: 3,
    published: true,
    publishedDate: '2026-12-24',
    phaseId: 'phase-1',
    trackId: 'llm-engineering',
    trackLabel: 'LLM Engineering · Phase 01 Foundations',
    title: 'Tokens & context windows',
    readingTime: '8 min read',
    summary:
      'An LLM never sees words the way you do. It sees tokens — chunks of text from a fixed vocabulary — and it can only hold a limited number of them at once: the context window. Tokens decide cost, speed, and what the model can remember in one conversation.',
    objectives: [
      'Explain what a token is and why common words are one token while rare words split into pieces.',
      'Estimate token counts for English, code, and non-English text, and know why estimates differ by language.',
      'Describe the context window as a budget shared by instructions, history, tool results, and the reply.'
    ],
    explanation: [
      {
        heading: 'Tokens: the model\'s alphabet of chunks',
        body: 'A tokenizer (often byte-pair encoding, BPE) splits text into pieces from a learned vocabulary. Frequent words like "the" are a single token; uncommon words split into familiar fragments, so "tokenization" might become "token" + "ization". A rough English rule is about 4 characters, or 0.75 words, per token — but code, numbers, emoji, and scripts like Sinhala or Japanese usually cost more tokens per character because they are rarer in the tokenizer\'s training data.'
      },
      {
        heading: 'The context window is a shared budget',
        body: 'The context window is the maximum tokens the model can attend to in one request. Everything competes for that budget: the system prompt, your message, conversation history, retrieved documents, tool outputs — and space must be left for the model\'s own reply. When the budget fills, older content is dropped or summarised, which is why long chats "forget" their beginning. Bigger windows help, but they cost more and can dilute attention; putting the right tokens in beats stuffing everything in.'
      },
      {
        heading: 'Why builders count tokens',
        body: 'APIs price and rate-limit by tokens, latency grows with input length, and agents burn tokens on every loop iteration — observations, plans, and tool results all re-enter the context. Counting tokens before a call is how you predict cost, avoid truncation errors, and decide what to summarise, retrieve, or drop.'
      }
    ],
    simulationTitle: 'Interactive Simulation · From Text to Tokens',
    simulationSubtitle:
      'Step through how one sentence becomes tokens, fills a context budget, and leaves room for the reply — no API key required.',
    simulationSteps: [
      {
        id: 'text',
        label: 'Text',
        short: 'Raw input',
        title: '01 / Text — What You Type',
        description: 'You type a normal sentence. The model cannot read it yet: neural networks consume numbers, not letters.',
        taskState: 'Input: "Neural Frontier builds agents step by step." (45 characters)',
        toolCall: 'input = "Neural Frontier builds agents step by step."',
        sampleOutput: '[TEXT] 45 characters, 7 words. Still invisible to the model.'
      },
      {
        id: 'tokenize',
        label: 'Tokenize',
        short: 'Split in chunks',
        title: '02 / Tokenize — Split Into Vocabulary Pieces',
        description: 'The tokenizer chops the text into pieces from its vocabulary. Common words stay whole; rarer ones split into fragments. Leading spaces usually attach to the next piece.',
        taskState: 'Pieces: "Neural" " Frontier" " builds" " agents" " step" " by" " step" "."',
        toolCall: 'tokens = tokenizer.encode(input)',
        sampleOutput: '[TOKENS] 8 tokens for 7 words + punctuation. Exact splits vary by model.'
      },
      {
        id: 'ids',
        label: 'IDs',
        short: 'Numbers in',
        title: '03 / IDs — Every Token Is a Number',
        description: 'Each piece maps to an integer ID in the vocabulary. Those IDs become vectors (embeddings — Day 004) that the transformer actually computes with.',
        taskState: 'IDs are vocabulary indexes, e.g. [8123, 40211, 9150, ...] (illustrative).',
        toolCall: 'ids = tokens.map(t => vocab[t])',
        sampleOutput: '[IDS] Text is now a sequence of numbers the model can process.'
      },
      {
        id: 'budget',
        label: 'Budget',
        short: 'Context fills',
        title: '04 / Budget — The Context Window Fills Up',
        description: 'Your sentence is tiny, but a real request adds a system prompt, chat history, retrieved documents, and tool results. All of it shares one fixed budget.',
        taskState: 'Example budget: system 400 + history 2,100 + documents 5,000 + question 8 = 7,508 tokens.',
        toolCall: 'used = system + history + documents + question',
        sampleOutput: '[BUDGET] 7,508 / 8,192 tokens used in a small window. 684 left for the reply.'
      },
      {
        id: 'overflow',
        label: 'Overflow',
        short: 'Oldest drops',
        title: '05 / Overflow — What Happens at the Limit',
        description: 'If input plus reply exceeds the window, something must give: the API errors, truncates, or the app summarises older turns. That is the moment a chatbot "forgets" the start of the chat.',
        taskState: 'Fixes: summarise history, retrieve only relevant chunks, or use a larger window.',
        toolCall: 'if (used + maxReply > window) summariseOrTrim()',
        sampleOutput: '[OVERFLOW] Nothing is free: every token in is a token something else cannot use.'
      },
      {
        id: 'reply',
        label: 'Reply',
        short: 'Tokens out',
        title: '06 / Reply — Generation Is Token by Token',
        description: 'The model generates one token at a time, each new token joining the context for the next step. Output tokens are usually priced higher and drive response time.',
        taskState: 'A 300-token answer = 300 sequential generation steps, each attending over the full context.',
        toolCall: 'while (!done) nextToken = model(context); context.push(nextToken)',
        sampleOutput: '[DONE] Tokens are the fuel, the bill, and the memory limit — all at once.'
      }
    ],
    tokenWidget: true,
    practicalExample: {
      title: 'Budgeting an agent loop',
      context:
        'An agent that reads a 20,000-token document, loops 6 times, and re-sends its full history each iteration can quietly spend over 100,000 input tokens on one task. The fix is token thinking: summarise observations, keep only the last few tool results verbatim, and retrieve the relevant document chunks instead of the whole file. Try it below — paste a paragraph, then paste the same idea as code or Sinhala and compare the estimate.'
    },
    codeExample: {
      filename: 'token_budget.js',
      language: 'javascript',
      code: `// Rough token estimate + context budget check (heuristic, not exact)
// English averages ~4 chars/token; code and non-Latin scripts cost more.
function estimateTokens(text) {
  const nonAscii = (text.match(/[^\\x00-\\x7F]/g) || []).length;
  const ascii = text.length - nonAscii;
  return Math.ceil(ascii / 4 + nonAscii / 1.5);
}

function fitsContext({ system, history, documents, question, maxReply, window }) {
  const used = [system, history, documents, question]
    .reduce((sum, part) => sum + estimateTokens(part), 0);
  return {
    used,
    remaining: window - used - maxReply,
    ok: used + maxReply <= window // leave room for the reply!
  };
}

// Production code: use the model provider's real tokenizer for exact counts.`
    },
    challenge: {
      question:
        'Your chat app works for short conversations but "forgets" instructions from the start of very long ones. What is the most likely cause?',
      options: [
        {
          id: 'a',
          label: 'The model got bored and stopped paying attention.',
          correct: false,
          feedback: 'Models do not get bored. Something mechanical is happening to the earliest tokens.'
        },
        {
          id: 'b',
          label: 'History grew past the context window, so the oldest tokens were dropped or summarised away.',
          correct: true,
          feedback: 'Correct. The context window is a fixed budget; when it fills, the beginning is what gets cut.'
        },
        {
          id: 'c',
          label: 'Tokens expire after 24 hours, like cookies.',
          correct: false,
          feedback: 'Tokens do not expire. The limit is how many fit in one request, not how old they are.'
        }
      ]
    },
    takeaways: [
      'Tokens are vocabulary chunks; common words are one token, rare text splits into more.',
      'Roughly 4 English characters ≈ 1 token; code and many non-English scripts cost more.',
      'The context window is one budget for instructions, history, documents, tools, and the reply.',
      'Count tokens to predict cost, latency, and forgetting — before it surprises you.',
      'Tomorrow (Day 004): embeddings — how token IDs become vectors with meaning.'
    ]
  },
  {
    day: 4,
    published: true,
    publishedDate: '2026-12-25',
    phaseId: 'phase-1',
    trackId: 'llm-engineering',
    trackLabel: 'LLM Engineering · Phase 01 Foundations',
    title: 'Embeddings: meaning as geometry',
    readingTime: '9 min read',
    summary:
      'Yesterday tokens became numbers. Today those numbers become vectors — long lists of numbers positioned so that similar meanings sit close together. That one idea powers semantic search, recommendations, clustering, and the retrieval step inside RAG.',
    objectives: [
      'Explain an embedding as a vector whose direction and neighbours encode meaning.',
      'Compute cosine similarity by hand for small vectors and say what 1, 0, and −1 mean.',
      'Describe how embedding search finds relevant text even when the words do not match.'
    ],
    explanation: [
      {
        heading: 'From an ID to a point in meaning-space',
        body: 'A token ID like 8123 is just a label: ID 8124 is not "slightly more cat". An embedding replaces the label with a vector, often hundreds or thousands of numbers, learned during training from the contexts things appear in. Words, sentences, images, or whole documents that are used in similar ways end up with vectors pointing in similar directions. The individual dimensions usually have no clean human name — meaning lives in the overall pattern, not in one axis.'
      },
      {
        heading: 'Cosine similarity: compare direction, not length',
        body: 'The standard yardstick is cosine similarity: the dot product of two vectors divided by their lengths. It ranges from −1 (opposite directions) through 0 (unrelated, at right angles) to 1 (same direction). Dividing by length matters because a long document and a short sentence about the same topic should still match — direction carries the topic, length mostly carries amount of text.'
      },
      {
        heading: 'Why builders embed everything',
        body: 'Once text is vectors, "find things like this" becomes fast geometry: embed a question, compare it against pre-embedded document chunks, and take the nearest neighbours. That is semantic search, and it is the retrieval half of RAG (retrieval-augmented generation). The same trick clusters support tickets, deduplicates near-identical posts, and recommends similar products. Caveat: nearest in vector space means similar, not true or relevant — chunking, filters, and evaluation still decide quality.'
      }
    ],
    simulationTitle: 'Interactive Simulation · From Token to Neighbourhood',
    simulationSubtitle:
      'Step through how "cat" becomes a vector, and how geometry then answers "what is similar to cat?" — no API key required.',
    simulationSteps: [
      {
        id: 'token',
        label: 'Token',
        short: 'Word in',
        title: '01 / Token — A Label With No Meaning Yet',
        description: 'Day 003 gave us token IDs. The ID for "cat" is an arbitrary row number in a table; nothing about the number itself says "animal".',
        taskState: 'Input token: "cat" → ID 8123 (illustrative). Neighbouring IDs are unrelated words.',
        toolCall: 'id = vocab["cat"]',
        sampleOutput: '[ID] 8123 — a label, not a meaning.'
      },
      {
        id: 'lookup',
        label: 'Lookup',
        short: 'Row of numbers',
        title: '02 / Lookup — The Embedding Table',
        description: 'The model keeps a learned table: one vector per token. Looking up the ID returns its row — in real models, hundreds to thousands of numbers tuned during training.',
        taskState: 'Toy 2-D version: cat → [0.82, 0.62]. Real vectors are far longer; 2-D lets us draw them.',
        toolCall: 'vector = embeddingTable[id]',
        sampleOutput: '[VECTOR] cat = [0.82, 0.62] (toy dimensions for drawing).'
      },
      {
        id: 'space',
        label: 'Space',
        short: 'Clusters form',
        title: '03 / Space — Similar Things Land Nearby',
        description: 'Training pushes things used in similar contexts toward similar directions. Animals cluster with animals, code with computers, food with food — nobody hand-labelled the axes.',
        taskState: 'dog, kitten, and puppy point roughly the same way as cat; "software" points elsewhere.',
        toolCall: 'plot(allVectors)',
        sampleOutput: '[SPACE] Meaning has become geometry: neighbourhood = similarity.'
      },
      {
        id: 'cosine',
        label: 'Cosine',
        short: 'Measure angle',
        title: '04 / Cosine — Similarity Is an Angle',
        description: 'Cosine similarity measures the angle between two vectors: 1 means same direction, 0 means unrelated, −1 means opposite. Length is divided out, so long and short texts can still match.',
        taskState: 'cos(cat, kitten) ≈ 0.99 · cos(cat, software) ≈ −0.32 (toy coordinates).',
        toolCall: 'cos = dot(a, b) / (‖a‖ · ‖b‖)',
        sampleOutput: '[COSINE] One number ranks every candidate by meaning.'
      },
      {
        id: 'neighbours',
        label: 'Neighbours',
        short: 'Nearest wins',
        title: '05 / Neighbours — Search by Meaning',
        description: 'To search, embed the query once, score it against every stored vector, and keep the top-k. "Reset my password" can match "forgot your login credentials" with almost no shared words.',
        taskState: 'Query "cat" → nearest: kitten, dog, puppy. Keyword search could never rank these.',
        toolCall: 'topK = vectors.sortBy(cosTo(query)).slice(0, 3)',
        sampleOutput: '[SEARCH] No shared spelling required — only shared meaning.'
      },
      {
        id: 'rag',
        label: 'RAG',
        short: 'Retrieve, then answer',
        title: '06 / RAG — Retrieval Feeds the LLM',
        description: 'In RAG, documents are chunked and embedded ahead of time. At question time the nearest chunks are pasted into the context window (Day 003) so the LLM answers from your data, not just its memory.',
        taskState: 'Embed chunks → store vectors → embed question → retrieve top-k → answer with sources.',
        toolCall: 'answer = llm(question + retrieve(question, k = 5))',
        sampleOutput: '[RAG] Embeddings find it; the context window holds it; the LLM explains it.'
      }
    ],
    embeddingWidget: true,
    practicalExample: {
      title: 'Semantic search over your own notes',
      context:
        'Imagine 500 study notes. Keyword search for "password reset" misses the note titled "forgot login credentials". With embeddings, every note is embedded once and stored; your question is embedded at search time; cosine similarity ranks notes by meaning, so the right note surfaces first. Try the playground below: pick a word and watch its nearest neighbours — then pick a word from another cluster and see the ranking flip.'
    },
    codeExample: {
      filename: 'cosine_search.js',
      language: 'javascript',
      code: `// Cosine similarity + nearest-neighbour search (the core of semantic search)
function cosineSimilarity(a, b) {
  let dot = 0, lenA = 0, lenB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    lenA += a[i] * a[i];
    lenB += b[i] * b[i];
  }
  return dot / (Math.sqrt(lenA) * Math.sqrt(lenB)); // 1 = same direction
}

function nearestNeighbours(queryVector, items, k = 3) {
  return items
    .map((item) => ({ ...item, score: cosineSimilarity(queryVector, item.vector) }))
    .sort((x, y) => y.score - x.score)
    .slice(0, k);
}

// Real systems: vectors come from an embedding model (384–3072 dims),
// and a vector database makes this fast over millions of items.`
    },
    challenge: {
      question:
        'A help-centre search for "how do I reset my password?" returns an article titled "Forgot your login credentials?" even though they share almost no words. Why?',
      options: [
        {
          id: 'a',
          label: 'The search engine secretly rewrote the article title to match.',
          correct: false,
          feedback: 'No rewriting needed. The match happened in vector space, not in spelling.'
        },
        {
          id: 'b',
          label: 'Both texts were embedded, and their vectors point in a similar direction because they mean similar things.',
          correct: true,
          feedback: 'Correct. Embeddings encode meaning as direction, so cosine similarity finds paraphrases keyword search misses.'
        },
        {
          id: 'c',
          label: 'The article must contain the exact words "reset my password" somewhere hidden.',
          correct: false,
          feedback: 'That is keyword search thinking. Semantic search matches meaning, so shared words are not required.'
        }
      ]
    },
    takeaways: [
      'An embedding is a learned vector; similar meanings point in similar directions.',
      'Cosine similarity (1 same, 0 unrelated, −1 opposite) ignores length and compares direction.',
      'Nearest neighbours in vector space = semantic search, clustering, and RAG retrieval.',
      'Similar is not the same as true or relevant — chunking and evaluation still matter.',
      'Tomorrow (Day 005): data science starter — datasets and the train/test split.'
    ]
  },
  {
    day: 5,
    published: true,
    publishedDate: '2026-12-26',
    phaseId: 'phase-1',
    trackId: 'data-science',
    trackLabel: 'Data Science · Phase 01 Foundations',
    title: 'Datasets & the train/test split',
    readingTime: '9 min read',
    summary:
      'Every model — from a spam filter to an LLM — is only as honest as the data it was judged on. Today: what a dataset actually is (rows, features, labels), and why you must hide part of it from training so your score measures learning, not memorising.',
    objectives: [
      'Read a dataset as rows (examples), feature columns (inputs), and a label column (the answer).',
      'Explain why testing on training data inflates scores — the memorisation trap.',
      'Choose a train/test split size, shuffle before splitting, and keep class balance with stratification.'
    ],
    explanation: [
      {
        heading: 'Rows, features, labels: the anatomy of a dataset',
        body: 'A tabular dataset is a grid. Each row is one example — one email, one patient, one house. The columns split into features, the inputs the model may use (word counts, sender domain, number of links), and the label, the answer you want predicted (spam or not spam). Supervised learning is exactly this: learn a mapping from features to label from examples where the label is already known. Data quality beats model cleverness: mislabelled rows, duplicated examples, and features that would not exist at prediction time quietly poison everything downstream.'
      },
      {
        heading: 'Why you must hide data from your own model',
        body: 'If you grade a model on the same examples it trained on, a flexible model can score near 100% by memorising answers instead of learning the pattern — like marking your own exam after seeing the answer key. That gap between training score and real-world performance is overfitting. The fix is simple and non-negotiable: before training, split the dataset into a training set the model learns from and a test set it never sees until the final grade. The test score is your honest estimate of how the model handles new, unseen examples.'
      },
      {
        heading: 'Split well: shuffle, size, stratify, no leakage',
        body: 'Four habits make a split trustworthy. Shuffle first, so ordering (all spam collected last month) does not put one class entirely in the test set. Size the test set big enough to trust — 20–30% is a common starting point; a 5-example test set makes every score jump in 20% steps. Stratify: keep the same class proportions in both parts, so a rare class does not vanish from the test set by luck. And prevent leakage: nothing derived from the test set — averages, vocabularies, duplicate copies of test rows — may sneak into training, or the exam is rigged again.'
      }
    ],
    simulationTitle: 'Interactive Simulation · From Raw Rows to an Honest Score',
    simulationSubtitle:
      'Step through building a spam-filter dataset and splitting it so the final score actually means something — no API key required.',
    simulationSteps: [
      {
        id: 'collect',
        label: 'Collect',
        short: 'Rows in',
        title: '01 / Collect — 1,000 Labelled Emails',
        description: 'You gather 1,000 past emails that humans already labelled: 700 legitimate (ham), 300 spam. Labels are the expensive part — someone had to decide each answer.',
        taskState: 'Dataset: 1,000 rows · 70% ham · 30% spam. No model yet.',
        toolCall: 'emails = load_labelled_inbox() // 1000 rows',
        sampleOutput: '[DATA] 1,000 examples with known answers. This is supervised learning fuel.'
      },
      {
        id: 'features',
        label: 'Features',
        short: 'Inputs vs answer',
        title: '02 / Features — Inputs the Model May Use',
        description: 'Each email becomes feature columns: counts of words like "free" and "winner", number of links, sender reputation. The label column (spam/ham) is the answer — never an input.',
        taskState: 'Features: word counts, link count, sender score. Label: spam | ham.',
        toolCall: 'X, y = emails[features], emails["label"]',
        sampleOutput: '[FEATURES] X = inputs, y = answer. Mixing them up is leakage.'
      },
      {
        id: 'shuffle',
        label: 'Shuffle',
        short: 'Break ordering',
        title: '03 / Shuffle — Destroy Accidental Patterns',
        description: 'The inbox was sorted by date, and last month had a spam wave. Splitting without shuffling would put mostly spam in the test set and lie to you.',
        taskState: 'Rows randomly reordered with a fixed seed, so the split is reproducible.',
        toolCall: 'emails = shuffle(emails, seed = 42)',
        sampleOutput: '[SHUFFLE] Order no longer carries information. Seed saved for reproducibility.'
      },
      {
        id: 'split',
        label: 'Split',
        short: 'Hide the exam',
        title: '04 / Split — 80% Train, 20% Test, Stratified',
        description: '800 emails go to training; 200 are locked away as the test set. Stratification keeps both parts at 70/30 ham/spam, so the exam resembles the real inbox.',
        taskState: 'Train: 560 ham + 240 spam. Test: 140 ham + 60 spam. Test set untouched.',
        toolCall: 'train, test = stratified_split(emails, test_size = 0.2)',
        sampleOutput: '[SPLIT] The model will never see the 200 test emails during training.'
      },
      {
        id: 'train',
        label: 'Train',
        short: 'Learn pattern',
        title: '05 / Train — Learn From 800, Memorise Nothing Else',
        description: 'The model fits patterns in the training set: "winner" + many links + unknown sender usually means spam. Its training score is 99% — and almost meaningless.',
        taskState: 'Training accuracy: 99%. Suspiciously perfect — memorisation is possible.',
        toolCall: 'model.fit(train.X, train.y)',
        sampleOutput: '[TRAIN] 99% on seen data proves little. Time for the real exam.'
      },
      {
        id: 'test',
        label: 'Test',
        short: 'Honest grade',
        title: '06 / Test — The Score You Can Trust',
        description: 'On the 200 unseen emails the model scores 94%. That number — not 99% — estimates performance on tomorrow\'s inbox. A big train/test gap is the overfitting alarm.',
        taskState: 'Test accuracy: 94% on never-seen emails. Gap of 5 points = mild overfitting.',
        toolCall: 'score = model.evaluate(test.X, test.y) // 0.94',
        sampleOutput: '[TEST] Honest score: 94%. The split turned a vanity metric into evidence.'
      }
    ],
    splitWidget: true,
    practicalExample: {
      title: 'The 100% model that failed in production',
      context:
        'A team trains a churn model and reports 99.8% accuracy — graded on its training data. Deployed, it performs barely better than guessing, because it memorised customer IDs instead of learning behaviour. With a proper held-out test set, the lie would have shown up in minutes: training 99.8%, test 61%. Try the explorer below: shrink the test set and watch the class counts wobble; turn stratification off and re-split until a class nearly disappears from the test set — that is the luck a good split removes.'
    },
    codeExample: {
      filename: 'train_test_split.js',
      language: 'javascript',
      code: `// Stratified train/test split with a seeded shuffle (reproducible!)
function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function stratifiedSplit(rows, testRatio = 0.2, seed = 42) {
  const rand = mulberry32(seed);
  const byLabel = {};
  for (const row of rows) (byLabel[row.label] ??= []).push(row);

  const train = [], test = [];
  for (const group of Object.values(byLabel)) {
    // Fisher-Yates shuffle inside each class, then cut proportionally
    for (let i = group.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [group[i], group[j]] = [group[j], group[i]];
    }
    const cut = Math.round(group.length * testRatio);
    test.push(...group.slice(0, cut));   // hidden exam
    train.push(...group.slice(cut));     // what the model may learn from
  }
  return { train, test };
}

// Golden rule: fit preprocessing (means, vocab) on train ONLY,
// then apply to test — otherwise information leaks across the split.`
    },
    challenge: {
      question:
        'Your model scores 99% on its training data but 71% on the held-out test set. What is the best interpretation?',
      options: [
        {
          id: 'a',
          label: 'The test set must be broken, because the model clearly learned the task.',
          correct: false,
          feedback: 'The test set is doing its job. A 28-point gap is the classic signature of overfitting, not a broken exam.'
        },
        {
          id: 'b',
          label: 'The model memorised training examples instead of learning a general pattern — it is overfitting.',
          correct: true,
          feedback: 'Correct. High train score + much lower test score = memorisation. Fixes: more data, simpler model, regularisation, better features.'
        },
        {
          id: 'c',
          label: 'You should train on the test set too, so both scores become 99%.',
          correct: false,
          feedback: 'That destroys your only honest measurement. Once the exam is in the training data, no score can be trusted.'
        }
      ]
    },
    takeaways: [
      'A dataset = rows (examples) × features (inputs) + a label (the answer).',
      'Grading on training data measures memorisation; a held-out test set measures learning.',
      'Shuffle, use a big-enough test set (≈20–30%), and stratify to preserve class balance.',
      'Leakage — test information sneaking into training — silently rigs the exam.',
      'Tomorrow (Day 006): supercomputing starter — CPU vs GPU vs cluster.'
    ]
  },
  {
    day: 6,
    published: true,
    publishedDate: '2026-12-27',
    phaseId: 'phase-1',
    trackId: 'supercomputing',
    trackLabel: 'Supercomputing · Phase 01 Foundations',
    title: 'CPU vs GPU vs cluster: why parallelism wins',
    readingTime: '9 min read',
    summary:
      'Training an LLM is mostly one operation repeated trillions of times: multiply-add on matrices. Today: why a CPU is a few brilliant generalists, a GPU is thousands of simple workers doing the same maths in lockstep, a cluster is many machines that must talk — and why Amdahl\'s Law caps every speedup.',
    objectives: [
      'Contrast CPU and GPU design: latency-optimised few cores vs throughput-optimised thousands of lanes.',
      'Explain why matrix multiplication — the core of neural networks — maps so well onto a GPU.',
      'Use Amdahl\'s Law to predict the maximum speedup from adding workers, and name what limits a cluster.'
    ],
    explanation: [
      {
        heading: 'CPU: a few brilliant generalists',
        body: 'A CPU core is built to finish one complicated, unpredictable stream of instructions as fast as possible: big caches, branch prediction, out-of-order execution. A modern CPU has roughly 8–64 such cores. That is perfect for operating systems, databases, and control flow — work full of decisions where the next step depends on the last. But each core is expensive in silicon and power, so you cannot simply stamp out ten thousand of them.'
      },
      {
        heading: 'GPU: thousands of simple workers in lockstep',
        body: 'A GPU makes the opposite trade. It packs thousands of small arithmetic lanes that all execute the same instruction on different data at once (SIMT). Each lane is weak and hates branching, but together they deliver enormous throughput on regular maths. Neural networks are exactly that: a matrix multiply is millions of independent multiply-adds with no decisions between them. That is why the same training step that crawls on a CPU flies on a GPU — not because the GPU is smarter, but because the work is embarrassingly parallel.'
      },
      {
        heading: 'Cluster: many machines, and the cost of talking',
        body: 'When one GPU is not enough, you split the work across many GPUs in many machines — a cluster. Now a new cost appears: communication. Workers must exchange gradients or activations over NVLink or a network, and while they talk, they are not computing. Worse, Amdahl\'s Law sets a hard ceiling: if 10% of a job is inherently serial (loading data, synchronising, the final reduction), no number of workers can speed it up more than 10×. Supercomputing is therefore two skills at once — parallelising the maths, and shrinking the serial and communication parts.'
      }
    ],
    simulationTitle: 'Interactive Simulation · From One Core to a Cluster',
    simulationSubtitle:
      'Step through scaling one matrix-heavy training job from a single CPU core to a GPU cluster — and watch where the speedup stops.',
    simulationSteps: [
      {
        id: 'serial',
        label: 'Serial',
        short: 'One core',
        title: '01 / Serial — One Core, 100 Seconds',
        description: 'A training step needs a big matrix multiply. On one CPU core it takes 100 seconds: 90 seconds of parallelisable maths, 10 seconds of serial setup and bookkeeping.',
        taskState: 'Job: 100s total · 90s parallel maths · 10s serial (10%).',
        toolCall: 'run(job, workers = 1) // 100s',
        sampleOutput: '[SERIAL] Baseline set. The 10 serial seconds will matter soon.'
      },
      {
        id: 'cpu',
        label: 'CPU',
        short: '8 cores',
        title: '02 / CPU — 8 Cores, ~21 Seconds',
        description: 'Split the maths across 8 CPU cores: 90/8 ≈ 11s of maths plus the same 10 serial seconds. Speedup is ~4.7×, not 8× — the serial part did not shrink.',
        taskState: 'Time: 10 + 90/8 = 21.25s · speedup 4.7× · efficiency 59%.',
        toolCall: 'run(job, workers = 8) // CPU cores',
        sampleOutput: '[CPU] 4.7x faster. Amdahl is already visible.'
      },
      {
        id: 'gpu',
        label: 'GPU',
        short: 'Thousands of lanes',
        title: '03 / GPU — Thousands of Lanes, ~10 Seconds',
        description: 'A GPU throws thousands of lanes at the matrix. The maths nearly vanishes (90/4096 ≈ 0.02s) — but the 10 serial seconds remain, so total time floors at ~10s.',
        taskState: 'Time: 10 + 90/4096 ≈ 10.02s · speedup ~10× · the ceiling.',
        toolCall: 'run(job, workers = 4096) // GPU lanes',
        sampleOutput: '[GPU] Maths is free now. Serial work is the whole job.'
      },
      {
        id: 'memory',
        label: 'Memory',
        short: 'Feeding lanes',
        title: '04 / Memory — Lanes Starve Without Data',
        description: 'Thousands of lanes need data constantly. If memory bandwidth cannot feed them, lanes idle waiting. Real GPU performance is often bandwidth-bound, not maths-bound — which is why data layout and batching matter as much as core count.',
        taskState: 'Bottleneck shifts: arithmetic → memory bandwidth.',
        toolCall: 'profile(job) // utilisation 41%, waiting on memory',
        sampleOutput: '[PROFILE] More lanes will not help. Feed the ones you have.'
      },
      {
        id: 'cluster',
        label: 'Cluster',
        short: 'Many GPUs',
        title: '05 / Cluster — 64 GPUs Must Talk',
        description: 'Split across 64 GPUs and each computes a shard, then all must exchange and combine gradients before the next step. That synchronisation is new serial time — communication can eat the gains if shards get too small.',
        taskState: 'Compute per GPU tiny · gradient sync now a visible slice.',
        toolCall: 'all_reduce(gradients, gpus = 64) // everyone waits for everyone',
        sampleOutput: '[CLUSTER] Scaling out adds a talking tax to every step.'
      },
      {
        id: 'amdahl',
        label: 'Amdahl',
        short: 'The ceiling',
        title: '06 / Amdahl — Shrink the Serial Part',
        description: 'With 10% serial, 10× is the absolute ceiling — infinite workers included. Cut serial work to 1% (faster loading, overlapping communication with compute) and the ceiling jumps to 100×. That is the real supercomputing craft.',
        taskState: 'Max speedup = 1 / serial fraction. 10% → 10× · 1% → 100×.',
        toolCall: 'max_speedup(serial = 0.01) // 100x ceiling',
        sampleOutput: '[AMDAHL] Parallelise the maths, then hunt the serial seconds.'
      }
    ],
    parallelWidget: true,
    practicalExample: {
      title: 'Why your laptop GPU trains slowly anyway',
      context:
        'A small model on a gaming GPU often shows low GPU utilisation: tiny batches mean little parallel maths per step, while Python overhead, data loading, and kernel-launch costs — the serial fraction — dominate. Bigger batches, more data-loading workers, and fused operations shrink that serial slice, which is why the same GPU can suddenly train several times faster with no new hardware. Try the explorer below: set serial work to 25% and add workers — watch the speedup flatline at 4× no matter how far you push.'
    },
    codeExample: {
      filename: 'amdahl.js',
      language: 'javascript',
      code: `// Amdahl's Law: the serial fraction caps every speedup.
function speedup(serialFraction, workers) {
  return 1 / (serialFraction + (1 - serialFraction) / workers);
}

function jobTime(totalSeconds, serialFraction, workers) {
  return totalSeconds / speedup(serialFraction, workers);
}

// A 100s job that is 10% serial:
for (const workers of [1, 8, 64, 512, 4096]) {
  console.log(workers, jobTime(100, 0.10, workers).toFixed(2) + 's');
}
// 1 -> 100.00s   8 -> 21.25s   64 -> 11.41s
// 512 -> 10.18s  4096 -> 10.02s  (ceiling: 10x, ever)

// Efficiency = speedup / workers. Below ~50%, adding
// hardware mostly buys heat. Shrink the serial part first:
// faster data loading, overlap communication with compute,
// bigger batches so each step has more parallel maths.`
    },
    challenge: {
      question:
        'A training job is 10% inherently serial. You move it from 1 worker to a cluster with effectively unlimited workers. What is the maximum possible speedup?',
      options: [
        {
          id: 'a',
          label: 'About 10× — the serial 10% becomes the entire runtime.',
          correct: true,
          feedback: 'Correct. Amdahl\'s Law: max speedup = 1 / serial fraction = 1 / 0.10 = 10×, no matter how many workers you add.'
        },
        {
          id: 'b',
          label: 'About 90×, because 90% of the job parallelises.',
          correct: false,
          feedback: 'That confuses the parallel share with the ceiling. The parallel part shrinks toward zero; the serial 10% remains, capping speedup at 10×.'
        },
        {
          id: 'c',
          label: 'Unlimited — enough workers eventually make any job instant.',
          correct: false,
          feedback: 'Only a 0% serial job scales without limit. Any serial slice — loading, syncing, reducing — sets a hard floor on runtime.'
        }
      ]
    },
    takeaways: [
      'CPU = few latency-optimised cores for decision-heavy work; GPU = thousands of lanes for regular, parallel maths.',
      'Matrix multiplication is embarrassingly parallel — that is why neural networks live on GPUs.',
      'Amdahl\'s Law: max speedup = 1 / serial fraction. 10% serial caps you at 10×, forever.',
      'Clusters add a communication tax; memory bandwidth can starve lanes before maths does.',
      'Tomorrow (Day 007): quantum starter — qubits and superposition.'
    ]
  },
  {
    day: 7,
    published: true,
    publishedDate: '2026-12-28',
    phaseId: 'phase-1',
    trackId: 'quantum-computing',
    trackLabel: 'Quantum Computing · Phase 01 Foundations',
    title: 'Qubits & superposition: probability with a direction',
    readingTime: '9 min read',
    summary:
      'A classical bit is 0 or 1. A qubit is described by two amplitudes, α and β, whose squared sizes are the probabilities of measuring 0 or 1 — and whose relative phase, invisible to a single measurement, is where quantum algorithms do their work. Today: superposition without the mysticism, drawn on the Bloch sphere.',
    objectives: [
      'Write a qubit state as |ψ⟩ = α|0⟩ + β|1⟩ and read measurement probabilities as |α|² and |β|².',
      'Explain superposition as a weighted combination of basis states — not "both answers stored for free".',
      'Use the Bloch sphere: polar angle θ sets the 0/1 probabilities, phase φ sets the direction around the equator.'
    ],
    explanation: [
      {
        heading: 'From a bit to a qubit: amplitudes, not just probabilities',
        body: 'A classical bit holds exactly one of two values. A qubit state is written |ψ⟩ = α|0⟩ + β|1⟩, where α and β are amplitudes (in general complex numbers) obeying |α|² + |β|² = 1. Measurement is where probability enters: you observe 0 with probability |α|² and 1 with probability |β|², and afterwards the qubit is left in whichever state you saw — the superposition is gone. That normalisation rule is the whole budget: amplitudes can shift between 0 and 1, but the total probability is always exactly 1.'
      },
      {
        heading: 'Superposition is not "trying every answer at once"',
        body: 'The popular slogan misleads. A qubit in equal superposition, (|0⟩ + |1⟩)/√2, does not let you read both answers — one measurement still returns a single bit, 50/50. The power of quantum computing comes from interference: amplitudes, unlike probabilities, can be negative or complex, so paths can cancel as well as add. Algorithms choreograph rotations and phase shifts so that wrong answers interfere destructively and right answers constructively before anyone measures. Superposition supplies the amplitudes; interference is the computation.'
      },
      {
        heading: 'The Bloch sphere: θ for probability, φ for phase',
        body: 'Every single-qubit state is a point on a sphere. The north pole is |0⟩, the south pole is |1⟩, and the polar angle θ from the north pole fixes the measurement odds: P(0) = cos²(θ/2), P(1) = sin²(θ/2). The equator (θ = 90°) is every 50/50 state — but they are not all the same state. The azimuthal angle φ, the phase, distinguishes |+⟩ (φ = 0°) from |−⟩ (φ = 180°) and |+i⟩ (φ = 90°): identical measurement odds in the 0/1 basis, completely different behaviour once gates rotate them. Phase is invisible until interference makes it visible — that is the idea to carry into circuits.'
      }
    ],
    simulationTitle: 'Interactive Simulation · Prepare, Rotate, Measure',
    simulationSubtitle:
      'Step through one qubit from preparation to measurement — and see why a single shot tells you almost nothing, but a thousand shots reveal the state.',
    simulationSteps: [
      {
        id: 'prepare',
        label: 'Prepare',
        short: 'Start at |0⟩',
        title: '01 / Prepare — Every Qubit Starts at the North Pole',
        description: 'Hardware resets the qubit to |0⟩: α = 1, β = 0. Measure now and you get 0 with certainty. All quantum programs start from a known state like this.',
        taskState: 'State: |ψ⟩ = |0⟩ · P(0) = 100% · P(1) = 0%.',
        toolCall: 'qubit.reset() // |0>',
        sampleOutput: '[PREPARE] North pole of the Bloch sphere. No randomness yet.'
      },
      {
        id: 'rotate',
        label: 'Rotate',
        short: 'Hadamard gate',
        title: '02 / Rotate — Hadamard Tips It to the Equator',
        description: 'A Hadamard gate rotates |0⟩ to |+⟩ = (|0⟩ + |1⟩)/√2: θ = 90°, φ = 0°. Both amplitudes now have magnitude 1/√2 ≈ 0.707.',
        taskState: 'State: |+⟩ · α = β = 0.707 · P(0) = P(1) = 50%.',
        toolCall: 'qubit.hadamard() // |0> -> |+>',
        sampleOutput: '[ROTATE] Equal superposition. Still nothing has been measured.'
      },
      {
        id: 'phase',
        label: 'Phase',
        short: 'Turn φ',
        title: '03 / Phase — Same Odds, Different State',
        description: 'A phase gate spins the state around the vertical axis from |+⟩ (φ = 0°) to |−⟩ (φ = 180°). The 0/1 odds stay 50/50 — but the sign of β flipped, and future gates will feel that difference.',
        taskState: 'State: |−⟩ = (|0⟩ − |1⟩)/√2 · P(0) = P(1) = 50% · φ = 180°.',
        toolCall: 'qubit.phase(180) // |+> -> |->',
        sampleOutput: '[PHASE] Invisible to this measurement. Decisive for interference.'
      },
      {
        id: 'measure',
        label: 'Measure',
        short: 'One shot',
        title: '04 / Measure — One Shot, One Bit, State Collapses',
        description: 'Measurement returns a single classical bit sampled from |α|² and |β|², and leaves the qubit in that basis state. The amplitudes you carefully prepared are consumed.',
        taskState: 'Outcome: 1 (this time) · qubit now |1⟩ · superposition gone.',
        toolCall: 'bit = qubit.measure() // 0 or 1, weighted by |amplitude|^2',
        sampleOutput: '[MEASURE] One bit of information out. To sample again, re-prepare.'
      },
      {
        id: 'shots',
        label: 'Shots',
        short: 'Repeat 1,000×',
        title: '05 / Shots — Statistics Reveal the Amplitudes',
        description: 'Quantum programs run the same circuit thousands of times ("shots") and count outcomes. With θ = 60°, P(0) = cos²(30°) = 75%, so roughly 750 of 1,000 shots return 0.',
        taskState: 'θ = 60° · expected counts ≈ 750 zeros / 250 ones per 1,000 shots.',
        toolCall: 'counts = run_circuit(shots = 1000)',
        sampleOutput: '[SHOTS] Frequencies estimate probabilities. More shots, sharper estimate.'
      },
      {
        id: 'interfere',
        label: 'Interfere',
        short: 'Why it matters',
        title: '06 / Interfere — Amplitudes Can Cancel',
        description: 'Apply Hadamard to |+⟩ and you return to |0⟩ with certainty; apply it to |−⟩ and you land on |1⟩. Same 50/50 odds, opposite certain outcomes — phase-driven interference, the engine every quantum algorithm exploits.',
        taskState: 'H|+⟩ = |0⟩ · H|−⟩ = |1⟩ · phase decided everything.',
        toolCall: 'qubit.hadamard() // interference: amplitudes add or cancel',
        sampleOutput: '[INTERFERE] Probabilities never cancel. Amplitudes do. That is the trick.'
      }
    ],
    qubitWidget: true,
    practicalExample: {
      title: 'Reading a quantum result like a data scientist',
      context:
        'A quantum experiment almost never reports "the answer" — it reports counts: 7,412 zeros and 2,588 ones from 10,000 shots, estimating P(0) ≈ 74%. Judging whether that matches a predicted 75% is ordinary statistics (Day 005 thinking): the standard error at 10,000 shots is about 0.43%, so 74.1% is roughly two standard errors low — worth a second look, not a headline. Try the explorer below: set θ = 60° (P(0) = 75%), fire 100 shots at a time, and watch the observed frequency wobble around 75% before settling as shots accumulate. Then keep θ = 90° and sweep φ: the odds never move, yet |+⟩, |−⟩, and |+i⟩ are genuinely different states.'
    },
    codeExample: {
      filename: 'qubit_state.js',
      language: 'javascript',
      code: `// A qubit on the Bloch sphere: theta sets the odds,
// phi (phase) sets the direction around the equator.
function qubitState(thetaDeg, phiDeg) {
  const theta = (thetaDeg * Math.PI) / 180;
  const phi = (phiDeg * Math.PI) / 180;

  const alpha = Math.cos(theta / 2);          // real by convention
  const betaMag = Math.sin(theta / 2);
  const beta = {                               // beta = |beta| * e^(i*phi)
    re: betaMag * Math.cos(phi),
    im: betaMag * Math.sin(phi)
  };

  return {
    alpha,
    beta,
    p0: alpha ** 2,                            // |alpha|^2
    p1: beta.re ** 2 + beta.im ** 2            // |beta|^2
    // invariant: p0 + p1 === 1 (within float error)
  };
}

function measure(thetaDeg, phiDeg, shots = 1000) {
  const { p0 } = qubitState(thetaDeg, phiDeg);
  let zeros = 0;
  for (let i = 0; i < shots; i++) {
    if (Math.random() < p0) zeros++;           // each shot re-prepares
  }
  return { zeros, ones: shots - zeros };
}

console.log(qubitState(90, 0));    // |+>  p0 = p1 = 0.5
console.log(qubitState(90, 180));  // |->  same odds, beta sign flipped
console.log(measure(60, 0));       // ~750 zeros / 250 ones`
    },
    challenge: {
      question:
        'Two qubits are prepared as |+⟩ = (|0⟩ + |1⟩)/√2 and |−⟩ = (|0⟩ − |1⟩)/√2. Measured immediately in the 0/1 basis, both give 50/50 odds. Are they the same state?',
      options: [
        {
          id: 'a',
          label: 'Yes — identical measurement probabilities mean identical states.',
          correct: false,
          feedback: 'Probabilities hide the phase. |+⟩ and |−⟩ sit on opposite sides of the Bloch equator (φ = 0° vs 180°), and a Hadamard gate sends them to opposite certain outcomes, |0⟩ vs |1⟩.'
        },
        {
          id: 'b',
          label: 'No — they differ in phase (φ = 0° vs 180°), which interference can reveal.',
          correct: true,
          feedback: 'Correct. Same |α|² and |β|², different relative phase. Amplitudes carry sign/phase; probabilities do not — and that difference is what quantum algorithms exploit.'
        },
        {
          id: 'c',
          label: 'No — |−⟩ measures 1 more often because of the minus sign.',
          correct: false,
          feedback: 'The minus sign is in the amplitude, and probability squares it away: |−1/√2|² = 1/2. Both states measure 50/50 in this basis.'
        }
      ]
    },
    takeaways: [
      'A qubit state |ψ⟩ = α|0⟩ + β|1⟩ obeys |α|² + |β|² = 1; measurement samples 0/1 with those squared magnitudes.',
      'Superposition is not free parallel answers — one measurement returns one bit and collapses the state.',
      'Bloch sphere: θ sets P(0) = cos²(θ/2); φ (phase) distinguishes equator states like |+⟩, |−⟩, |+i⟩.',
      'Amplitudes can cancel (interference); probabilities cannot. Algorithms steer interference, then measure.',
      'Tomorrow (Day 008): accessibility + responsive polish pass across the platform.'
    ]
  },
  {
    day: 9,
    published: true,
    publishedDate: '2026-12-30',
    phaseId: 'phase-1',
    trackId: 'llm-engineering',
    trackLabel: 'LLM Engineering · Phase 01 Foundations',
    title: 'How neural networks learn: weights, loss & gradient descent',
    readingTime: '10 min read',
    summary:
      'A neural network is not programmed with answers — it is tuned. Every weight is a dial, the loss function scores how wrong the current dial settings are, and gradient descent turns each dial a small step in the direction that reduces that score. Today: the one learning loop underneath spam filters, image models, and LLMs alike.',
    objectives: [
      'Describe a weight and a bias as adjustable dials, and a neuron as weighted sum plus a non-linear activation.',
      'Explain loss as a single number scoring wrongness, and the gradient as the direction of steepest increase in that loss.',
      'Predict what a learning rate that is too small, well-chosen, or too large does to training.'
    ],
    explanation: [
      {
        heading: 'Weights are dials, not knowledge',
        body: 'One neuron computes a weighted sum of its inputs, adds a bias, and passes the result through a non-linear activation: y = activation(w1·x1 + w2·x2 + … + b). The weights decide how much each input matters and in which direction; the bias shifts when the neuron switches on. Stack neurons into layers and the network can bend its decision boundary into almost any shape — but at initialisation the dials are near-random, so the untrained network is confidently wrong. Nothing in the architecture contains the answer. The answer has to be found by adjusting billions of dials, which is what training is.'
      },
      {
        heading: 'Loss: turning "wrong" into one number',
        body: 'To adjust dials systematically you need a score. A loss function compares predictions with the true labels on training examples and returns one number: low is good, high is bad. Mean squared error penalises distance for regression; cross-entropy penalises confident wrong probabilities for classification and next-token prediction — which is why an LLM is trained, token by token, to assign high probability to the token that actually came next. Day 005 matters here: loss on the training set can fall to near zero by memorisation, so the honest score is always the held-out test loss.'
      },
      {
        heading: 'Gradient descent: walk downhill, carefully',
        body: 'The gradient is the vector of partial derivatives of the loss with respect to every weight — it points in the direction where loss increases fastest, so training steps the opposite way: w ← w − η·∂L/∂w, where η (eta) is the learning rate. Backpropagation is simply the chain rule applied layer by layer to compute all those derivatives efficiently. The learning rate is the stride length: too small and training crawls; well-chosen and loss falls steadily, with steps naturally shrinking near the bottom because the gradient itself shrinks; too large and each step overshoots, loss bounces or explodes, and training diverges. Almost every training failure you will ever debug is one of those three regimes in disguise.'
      }
    ],
    simulationTitle: 'Interactive Simulation · One Training Loop, Step by Step',
    simulationSubtitle:
      'Follow a single weight learning the target w = 3 under loss L(w) = (w − 3)² — the same loop, scaled down to one dial, that trains a billion-parameter model.',
    simulationSteps: [
      {
        id: 'initialise',
        label: 'Initialise',
        short: 'Random dials',
        title: '01 / Initialise — Start With Near-Random Weights',
        description: 'Our one weight starts at w = −2.0, far from the target 3. A real network starts with small random weights so neurons do not all learn the same thing.',
        taskState: 'w = −2.00 · target 3 · loss L = (−2 − 3)² = 25.00.',
        toolCall: 'w = random_small() // here: -2.0, deliberately far away',
        sampleOutput: '[INIT] Untrained model. Predictions are structured noise.'
      },
      {
        id: 'forward',
        label: 'Forward',
        short: 'Predict',
        title: '02 / Forward Pass — Predict With Current Dials',
        description: 'Run the training examples through the network with the current weights. In our toy, the "prediction" is just w itself; in an LLM it is a probability for every possible next token.',
        taskState: 'Prediction: w = −2.00 · truth: 3.',
        toolCall: 'prediction = model.forward(batch)',
        sampleOutput: '[FORWARD] No learning yet — just measuring where we stand.'
      },
      {
        id: 'loss',
        label: 'Loss',
        short: 'Score wrongness',
        title: '03 / Loss — One Number for "How Wrong"',
        description: 'L(w) = (w − 3)² = 25. Squaring means big misses hurt disproportionately, and the loss is a smooth bowl — exactly the landscape gradient descent needs.',
        taskState: 'Loss = 25.00 · a perfect model would score 0.',
        toolCall: 'loss = (w - 3) ** 2 // 25',
        sampleOutput: '[LOSS] Wrongness quantified. Now: which way is downhill?'
      },
      {
        id: 'gradient',
        label: 'Gradient',
        short: 'Slope = 2(w−3)',
        title: '04 / Gradient — The Slope Points Uphill',
        description: '∂L/∂w = 2(w − 3) = −10. The negative sign says loss decreases as w increases — we are on the left wall of the bowl. Backpropagation computes this slope for every weight in a real network.',
        taskState: 'Gradient = −10.00 · downhill direction: increase w.',
        toolCall: 'grad = 2 * (w - 3) // -10, via backpropagation in real nets',
        sampleOutput: '[GRADIENT] Steepest ascent found. Step the other way.'
      },
      {
        id: 'update',
        label: 'Update',
        short: 'w ← w − η·grad',
        title: '05 / Update — One Small Step Downhill',
        description: 'With learning rate η = 0.10: w ← −2 − 0.10·(−10) = −1.0. Loss falls from 25 to 16 in a single step. The stride is proportional to the slope, so steps shrink automatically near the bottom.',
        taskState: 'w = −1.00 · loss = 16.00 · next gradient = −8.00.',
        toolCall: 'w -= 0.10 * grad // -2 -> -1',
        sampleOutput: '[UPDATE] Loss 25 → 16. Repeat thousands of times.'
      },
      {
        id: 'converge',
        label: 'Converge',
        short: 'Or diverge',
        title: '06 / Converge — Or Bounce, or Explode',
        description: 'Repeat the loop and w glides to 3, loss → 0. But set η = 1.10 and each step overshoots further than the last: loss explodes and training diverges. Try it in the explorer below — same equation, three regimes.',
        taskState: 'η = 0.10 converges · η = 1.00 oscillates forever · η > 1 diverges (for this loss).',
        toolCall: 'for step in range(steps): w -= eta * 2 * (w - 3)',
        sampleOutput: '[CONVERGE] Learning = iterated small corrections, at scale.'
      }
    ],
    gradientWidget: true,
    practicalExample: {
      title: 'Reading a training loss curve like an engineer',
      context:
        'When you fine-tune a model or watch an LLM training run, the loss curve is your instrument panel. A smooth, steadily falling curve that gradually flattens is healthy convergence — the gradient shrinks as you near a good minimum, exactly like the ball slowing near the bottom of the bowl below. A curve that spikes upward or turns into NaN usually means the learning rate is too large for the batch or precision: steps overshoot and amplify. A curve that barely moves means the stride is too small, the data is not reaching the model, or gradients are vanishing. In the explorer, set η = 0.02 and run 20 steps (crawl), reset to η = 0.10 (steady), then η = 0.90 (wild bouncing that still, barely, converges) and η = 1.10 (divergence). That one slider is why real training uses learning-rate schedules and warmup instead of one fixed stride.'
    },
    codeExample: {
      filename: 'gradient_descent.js',
      language: 'javascript',
      code: `// One weight learning the target 3 under L(w) = (w - 3)^2.
// A real network does this for every weight at once; the
// gradients come from backpropagation (the chain rule).
function train({ w = -2, eta = 0.1, steps = 20 } = {}) {
  const history = [];
  for (let step = 0; step <= steps; step++) {
    const loss = (w - 3) ** 2;
    history.push({ step, w, loss });
    const grad = 2 * (w - 3);   // dL/dw: slope of the bowl
    w = w - eta * grad;         // step downhill, stride eta
  }
  return history;
}

for (const eta of [0.02, 0.1, 0.9, 1.1]) {
  const run = train({ eta });
  const last = run[run.length - 1];
  console.log(
    'eta=' + eta +
    '  final w=' + last.w.toFixed(3) +
    '  final loss=' + last.loss.toExponential(2)
  );
}
// eta=0.02  crawls toward 3
// eta=0.1   converges smoothly
// eta=0.9   bounces across the bowl, still converges
// eta=1.1   overshoots further every step: diverges`
    },
    challenge: {
      question:
        'A model trains with loss L(w) = (w − 3)², starting at w = −2. With learning rate η = 1.10, the first update is w ← −2 − 1.10 · 2(−2 − 3) = 9. What happens as training continues?',
      options: [
        {
          id: 'a',
          label: 'It converges faster — bigger steps always reach the minimum sooner.',
          correct: false,
          feedback: 'The step overshot the minimum (w = 3) all the way to 9, where the gradient is even larger (+12), so the next step overshoots back even further. Each bounce grows: loss explodes and training diverges.'
        },
        {
          id: 'b',
          label: 'It oscillates around w = 3 with the same loss forever.',
          correct: false,
          feedback: 'That is the η = 1.00 case exactly (w flips between −2 and 8). At η = 1.10 each overshoot is larger than the previous one, so the oscillation grows instead of holding steady.'
        },
        {
          id: 'c',
          label: 'It diverges — each overshoot grows, and the loss explodes.',
          correct: true,
          feedback: 'Correct. For this loss, convergence needs |1 − 2η| < 1, i.e. 0 < η < 1. Past that, gradient descent amplifies its own error every step — the classic too-large learning rate failure.'
        }
      ]
    },
    takeaways: [
      'Weights and biases are adjustable dials; a neuron is a weighted sum plus bias through a non-linear activation.',
      'Loss turns wrongness into one number; cross-entropy on next-token prediction is how LLMs are scored.',
      'The gradient points uphill in loss; training steps opposite it: w ← w − η·∂L/∂w, with backpropagation supplying every derivative.',
      'Learning rate is stride length: too small crawls, well-chosen converges, too large bounces or diverges.',
      'Tomorrow (Day 010): probability starter — distributions, mean vs median, and uncertainty.'
    ]
  },
  {
    day: 10,
    published: true,
    publishedDate: '2026-12-31',
    phaseId: 'phase-1',
    trackId: 'data-science',
    trackLabel: 'Data Science · Phase 01 Foundations',
    title: 'Probability starter: distributions, mean vs median & uncertainty',
    readingTime: '10 min read',
    summary:
      'Models do not output certainties — they output probabilities. Today: what a distribution is, why the mean and the median tell different stories when outliers appear, how spread (variance) measures uncertainty, and why a probability from 10 samples deserves less trust than one from 10,000.',
    objectives: [
      'Describe a distribution as the full pattern of possible values and how likely each one is — not just a single average.',
      'Explain when the mean misleads and the median is the honest "typical value", using an outlier example.',
      'Use spread and sample size to judge how much to trust an observed average or frequency.'
    ],
    explanation: [
      {
        heading: 'A distribution is the whole story, an average is one sentence',
        body: 'Flip a fair coin 10 times and you might get 7 heads. Flip it 10,000 times and heads lands very close to 50%. The distribution describes every outcome and its probability; any single summary — mean, median, mode — throws most of that information away. That trade is sometimes fine, but in ML it is where silent failures live: a model with 95% average accuracy can still fail on every example of a rare class, because the average hid the tail. Always ask what the distribution looks like before trusting its summary: is it symmetric or skewed, tight or spread out, one hump or two?'
      },
      {
        heading: 'Mean vs median: the outlier test',
        body: 'The mean adds every value and divides by the count, so every value pulls it — including extreme ones. The median is the middle value after sorting, so extremes barely move it. In the explorer below, 29 values cluster around 50 (mean 50.2, median 50 — they agree). Add one value of 300 and the mean jumps to 58.6 while the median stays exactly 50. Neither is "wrong": the mean answers "what is the total, shared equally?" (right for budgets and totals), the median answers "what does a typical case look like?" (right for salaries, response times, house prices). When mean and median disagree strongly, that gap itself is information — the distribution is skewed, and reporting only one number is a choice with consequences.'
      },
      {
        heading: 'Spread and sample size: how uncertain is the number?',
        body: 'Variance and its square root, the standard deviation, measure how far values typically sit from the mean. In the explorer, adding the 300 outlier inflates the standard deviation from about 9.6 to about 45.7 — the "typical distance from average" explodes even though 29 of 30 values never changed, which is why robust summaries (median, IQR) exist. Sample size controls a second kind of uncertainty: the standard error of an average shrinks like 1/√n, so quadrupling your samples only halves the wobble. This is the law of large numbers with a price tag — and it is why an A/B test with 40 users, a benchmark on 50 prompts, or a coin that came up heads 7 times in 10 flips cannot support strong conclusions. LLMs live here too: next-token probabilities are a distribution, temperature reshapes how spread out it is, and calibration asks whether "80% confident" actually means right 80% of the time.'
      }
    ],
    simulationTitle: 'Interactive Simulation · From Raw Values to an Honest Summary',
    simulationSubtitle:
      'Follow 30 values — 29 clustered near 50, plus one extreme — and watch each summary statistic react differently to the same data.',
    simulationSteps: [
      {
        id: 'collect',
        label: 'Collect',
        short: '30 values',
        title: '01 / Collect — Look at the Distribution First',
        description: 'Twenty-nine values sit between 32 and 70, centred near 50. One value is 300. Before computing anything, the shape already tells you: a tight cluster plus a far-away outlier.',
        taskState: 'n = 30 · cluster 32–70 · one value at 300.',
        toolCall: 'values = [32, 35, …, 70, 300] // plot before you summarise',
        sampleOutput: '[DATA] Right-skewed: long tail toward large values.'
      },
      {
        id: 'mean',
        label: 'Mean',
        short: 'Total ÷ n',
        title: '02 / Mean — Every Value Pulls',
        description: 'Sum everything and divide by 30: the mean is 58.6, higher than 24 of the 30 values. The single 300 dragged the "average" above almost every real case.',
        taskState: 'Mean = 58.6 · 24 of 30 values are below the mean.',
        toolCall: 'mean = sum(values) / values.length // 58.57',
        sampleOutput: '[MEAN] Correct arithmetic, misleading "typical value".'
      },
      {
        id: 'median',
        label: 'Median',
        short: 'Middle value',
        title: '03 / Median — The Typical Case Survives',
        description: 'Sort the values and take the middle: 50. Move the outlier from 300 to 3,000 and the median still does not move — it only cares about rank, not magnitude.',
        taskState: 'Median = 50 · unchanged by outlier size.',
        toolCall: 'median = sorted(values)[15] averaged with [14] // 50',
        sampleOutput: '[MEDIAN] Robust: extremes cannot hijack it.'
      },
      {
        id: 'spread',
        label: 'Spread',
        short: 'Std deviation',
        title: '04 / Spread — How Far From Typical?',
        description: 'Standard deviation jumps from about 9.6 (outlier at 70) to about 45.7 (outlier at 300). Spread statistics built on squared distances are even more outlier-sensitive than the mean.',
        taskState: 'σ ≈ 45.7 with outlier · σ ≈ 9.6 without it · IQR stays ≈ 13.5.',
        toolCall: 'std = sqrt(mean((x - mean) ** 2)) // 45.72',
        sampleOutput: '[SPREAD] Report IQR alongside σ when data is skewed.'
      },
      {
        id: 'sample',
        label: 'Sample size',
        short: '1/√n wobble',
        title: '05 / Sample Size — Small n, Big Wobble',
        description: 'An average from 10 samples wobbles roughly √1000 ≈ 32× more than one from 10,000. Uncertainty in an estimate shrinks with 1/√n — slowly, and only with genuinely independent samples.',
        taskState: 'Standard error ∝ σ/√n · 4× data → half the wobble.',
        toolCall: 'se = std / sqrt(n) // the price of precision',
        sampleOutput: '[UNCERTAINTY] 7 heads in 10 flips proves almost nothing.'
      },
      {
        id: 'models',
        label: 'Models',
        short: 'Probabilities out',
        title: '06 / Models — Distributions All the Way Down',
        description: 'A classifier outputs a probability distribution over classes; an LLM outputs one over next tokens. Temperature, calibration, and confidence thresholds are all distribution-shaping decisions.',
        taskState: 'P(next token) sums to 1 · temperature ↑ = flatter distribution.',
        toolCall: 'probs = softmax(logits / temperature)',
        sampleOutput: '[MODELS] "The model said 80%" is a claim about a distribution.'
      }
    ],
    probabilityWidget: true,
    practicalExample: {
      title: 'The average salary that nobody earns',
      context:
        'A company reports "average salary $95k" — the mean, pulled up by a handful of executives — while the median employee earns $58k. Both numbers are computed correctly; only one describes a typical employee. The same trap appears in ML dashboards: mean latency hides the slow tail users actually feel (report p50/p95/p99 instead), mean accuracy hides rare-class failure (report per-class scores), and a benchmark average over 50 prompts wobbles far more than the decimal places suggest. In the explorer below, drag the outlier from 70 to 300 and watch the mean, median, and standard deviation react — that one slider is why honest reporting shows the distribution, or at least median + spread, never a bare mean.'
    },
    codeExample: {
      filename: 'mean_vs_median.js',
      language: 'javascript',
      code: `// 29 values clustered near 50, plus one extreme value.
const cluster = [32, 35, 38, 40, 41, 42, 43, 44, 45, 46,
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

for (const outlier of [70, 120, 300]) {
  const data = [...cluster, outlier];
  console.log(
    'outlier=' + outlier +
    '  mean=' + mean(data).toFixed(1) +
    '  median=' + median(data).toFixed(1) +
    '  std=' + std(data).toFixed(1)
  );
}
// outlier=70   mean=50.9  median=50.0  std=9.6
// outlier=120  mean=52.6  median=50.0  std=15.4
// outlier=300  mean=58.6  median=50.0  std=45.7
// The median never moves. The mean and std chase the outlier.`
    },
    challenge: {
      question:
        'A startup reports: "Our average API response time is 58.6 ms." The underlying data is 29 requests clustered near 50 ms and one request at 300 ms (median 50 ms). What is the most honest reading?',
      options: [
        {
          id: 'a',
          label: 'Typical users wait about 58.6 ms — the mean is the typical value.',
          correct: false,
          feedback: '24 of the 30 requests were faster than the mean. One 300 ms outlier pulled the average above almost every real request, so 58.6 ms describes almost nobody.'
        },
        {
          id: 'b',
          label: 'A typical request is about 50 ms (the median); the mean is inflated by one extreme outlier, and the tail deserves its own number (e.g. p95/max).',
          correct: true,
          feedback: 'Correct. Median = typical case, mean = total shared equally. With skewed data, report median plus tail percentiles — the outlier is real and matters, but it is not "typical".'
        },
        {
          id: 'c',
          label: 'The data must be wrong — a mean can never exceed the median by that much.',
          correct: false,
          feedback: 'It can, whenever the distribution is right-skewed. A large mean–median gap is a signal about shape (a long tail), not an arithmetic error.'
        }
      ]
    },
    takeaways: [
      'A distribution is the full pattern of values and probabilities; every average throws information away — check the shape first.',
      'Mean = total shared equally (every value pulls it); median = typical case (rank only). A big gap between them means skew.',
      'Standard deviation measures spread but is outlier-sensitive; median + IQR (or p50/p95) summarise skewed data more honestly.',
      'Estimate uncertainty shrinks like 1/√n: small samples wobble a lot, and precision is expensive.',
      'Models output distributions — class probabilities, next-token probabilities — so calibration and temperature are probability decisions.',
      'Tomorrow (Day 011): APIs & JSON starter — requests, responses, and reading an API contract.'
    ]
  },
  {
    day: 11,
    published: true,
    publishedDate: '2027-01-01',
    phaseId: 'phase-1',
    trackId: 'llm-engineering',
    trackLabel: 'LLM Engineering · Phase 01 Foundations',
    title: 'APIs & JSON starter: requests, responses & reading a contract',
    readingTime: '10 min read',
    summary:
      'Almost every AI product you will build talks to a model through an API: your code sends a structured request, a server answers with structured data. Today: what an API contract promises, how a request is built (method, path, headers, JSON body), how to read a response (status code, headers, JSON body), and what 400, 401, 404, and 429 are really telling you.',
    objectives: [
      'Read an API contract: endpoint, method, required fields, types, and what success and failure look like.',
      'Build a request from its four parts — method, path, headers (including auth), and a JSON body — and parse the JSON response.',
      'Use status codes to decide the next action: fix the request, fix the credentials, or wait and retry.'
    ],
    explanation: [
      {
        heading: 'An API is a contract, not a website',
        body: 'A website is built for human eyes; an API (application programming interface) is built for code. The contract says: send this shape of request to this address, and you will get that shape of response back. For an LLM API the contract might be: POST to /v1/chat/completions with a JSON body containing model (string, required), messages (array, required), and temperature (number, optional) — and a successful response contains choices and usage. Reading the contract before writing code is the skill: required vs optional fields, exact field names, and types. Most beginner API bugs are contract bugs — a misspelled field, a number sent as a string, a required field left out — not logic bugs.'
      },
      {
        heading: 'Anatomy of a request: method, path, headers, body',
        body: 'Every HTTP request has four parts. The method says what kind of action: GET reads (safe to repeat), POST creates or runs something (repeating it may repeat the effect — and the bill). The path names the resource: /v1/models lists models, /v1/chat/completions runs a completion. Headers carry metadata: Content-Type: application/json says "my body is JSON", and Authorization: Bearer <API_KEY> proves who is calling — the key is a secret, so it lives in an environment variable or secret store, never hard-coded in code you publish. The body is the payload, usually JSON: objects { } for named fields, arrays [ ] for lists, and strings, numbers, booleans, and null as values. JSON is strict — double quotes only, no trailing commas, no comments — which is why code builds it with JSON.stringify instead of typing it by hand.'
      },
      {
        heading: 'Reading a response: status first, body second',
        body: 'A response also has parts: a status code, headers, and a body. The status code is the headline. 2xx means success (200 OK, 201 Created). 4xx means the request itself is the problem: 400 Bad Request (a field is missing or invalid — the error body usually names it), 401 Unauthorized (missing or wrong API key), 404 Not Found (wrong path, or a model name that does not exist), 429 Too Many Requests (you hit a rate limit — wait, ideally for the Retry-After header value, then retry with backoff). 5xx means the server failed; retrying later is reasonable. The discipline is: check the status before trusting the body, because an error body has a completely different shape from a success body. Code that blindly reads response.choices will crash on the first 400 — and that crash, far from the real cause, is why status-first handling matters.'
      }
    ],
    simulationTitle: 'Interactive Simulation · One Chat Completion, End to End',
    simulationSubtitle:
      'Follow a single POST /v1/chat/completions call from contract to parsed answer — then break it three ways and read what the server says back.',
    simulationSteps: [
      {
        id: 'contract',
        label: 'Contract',
        short: 'Read first',
        title: '01 / Contract — What the API Promises',
        description: 'Before any code: POST /v1/chat/completions requires model and messages, accepts temperature, and returns choices plus usage on success — or an error object on failure.',
        taskState: 'Required: model (string), messages (array) · Optional: temperature (number).',
        toolCall: 'docs: POST /v1/chat/completions -> 200 { choices, usage }',
        sampleOutput: '[CONTRACT] Success shape and error shape are both documented.'
      },
      {
        id: 'request',
        label: 'Request',
        short: 'Method+path',
        title: '02 / Request — Method, Path, Headers, Body',
        description: 'The client assembles the four parts: POST, the path, Content-Type and Authorization headers, and a JSON body built by JSON.stringify so the syntax is always valid.',
        taskState: 'POST /v1/chat/completions · Authorization: Bearer <API_KEY>.',
        toolCall: 'fetch(url, { method: "POST", headers, body: JSON.stringify(payload) })',
        sampleOutput: '[REQUEST] Body: { model, messages: [{ role: "user", content }] }'
      },
      {
        id: 'auth',
        label: 'Auth',
        short: 'Who calls?',
        title: '03 / Auth — The Server Checks Identity First',
        description: 'Remove the Authorization header and the same perfect body gets a 401. Servers check who is calling before they validate what you sent — try it in the explorer below.',
        taskState: 'No Authorization header -> 401 Unauthorized.',
        toolCall: 'headers: { "Content-Type": "application/json" } // auth missing',
        sampleOutput: '[401] authentication_error: Missing Authorization header.'
      },
      {
        id: 'validate',
        label: 'Validate',
        short: '400 vs 404',
        title: '04 / Validate — 400 Is Shape, 404 Is Existence',
        description: 'Forget the model field and you get 400 with the guilty field named in param. Send a model that does not exist and you get 404. Different codes, different fixes.',
        taskState: 'Missing model -> 400 · Unknown model -> 404.',
        toolCall: 'body: { messages: [...] } // model omitted',
        sampleOutput: '[400] invalid_request_error, param: "model".'
      },
      {
        id: 'success',
        label: 'Success',
        short: '200 + JSON',
        title: '05 / Success — Parse the Body, Read the Fields',
        description: 'A 200 response body is JSON text until you parse it. Then choices[0].message.content is the answer and usage tells you what the call cost in tokens.',
        taskState: '200 OK · usage.total_tokens = 23.',
        toolCall: 'const data = await response.json(); data.choices[0].message.content',
        sampleOutput: '[200] "Tokens are the chunks of text a model reads and writes."'
      },
      {
        id: 'limits',
        label: 'Limits',
        short: '429 + retry',
        title: '06 / Limits — 429 Means Wait, Not Fix',
        description: 'Rate limits protect shared infrastructure. A 429 is not a bug in your request shape — it is a timing signal. Honour Retry-After, back off exponentially, and never retry a 400 the same way.',
        taskState: '429 Too Many Requests · Retry-After: 12 (seconds).',
        toolCall: 'if (response.status === 429) await sleep(retryAfter * 1000)',
        sampleOutput: '[429] rate_limit_error: retry after the delay, with backoff.'
      }
    ],
    apiWidget: true,
    practicalExample: {
      title: 'Why your chatbot crashed at 2 a.m.',
      context:
        'A small chatbot works in testing, then crashes in production with "Cannot read properties of undefined (reading 0)". The cause is rarely the model: one night the API returned 429 (rate limit) or 400 (a user sent an empty message, so messages was invalid), the error body had no choices field, and code that assumed success exploded far from the real problem. The fix is the discipline from this lesson: check response.ok / the status code first, log the error body (type, param, message) when it is not 2xx, retry only 429 and 5xx with backoff, and surface 400/401/404 as bugs to fix — never as retries. In the explorer below, send each scenario with auth on and off and read the status, the error shape, and the "retry?" verdict until the pattern is automatic.'
    },
    codeExample: {
      filename: 'call_chat_api.js',
      language: 'javascript',
      code: `// One chat-completion call, handled status-first.
// The API key comes from the environment — never hard-code secrets.
const API_KEY = process.env.FRONTIER_API_KEY;

async function askModel(question) {
  const response = await fetch('https://api.example.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + API_KEY
    },
    body: JSON.stringify({
      model: 'frontier-small',
      messages: [{ role: 'user', content: question }],
      temperature: 0.7
    })
  });

  const data = await response.json(); // body is JSON text until parsed

  if (!response.ok) {
    // 400/401/404: fix the request. 429/5xx: wait, then retry.
    const err = data.error || {};
    throw new Error(
      'API ' + response.status + ' ' + (err.type || '') +
      (err.param ? ' (field: ' + err.param + ')' : '') +
      ': ' + (err.message || 'unknown error')
    );
  }

  console.log('answer:', data.choices[0].message.content);
  console.log('tokens used:', data.usage.total_tokens);
  return data.choices[0].message.content;
}

askModel('Explain tokens in one sentence.');`
    },
    challenge: {
      question:
        'Your code calls POST /v1/chat/completions and gets status 400 with body { "error": { "type": "invalid_request_error", "param": "model", "message": "Missing required field: model" } }. What is the right next move?',
      options: [
        {
          id: 'a',
          label: 'Retry the identical request a few times — servers sometimes reject valid calls.',
          correct: false,
          feedback: 'A 400 means the request shape is wrong; retrying it unchanged will fail identically every time. Retries are for 429 (rate limit) and 5xx (server error), with backoff.'
        },
        {
          id: 'b',
          label: 'Fix the request: add the required model field named in param, then send again.',
          correct: true,
          feedback: 'Correct. 4xx codes are instructions: 400 = fix the body (param names the field), 401 = fix credentials, 404 = fix the path or resource name. Only 429/5xx earn a retry.'
        },
        {
          id: 'c',
          label: 'Generate a new API key — a 400 means the key was rejected.',
          correct: false,
          feedback: 'That is 401 Unauthorized. Here auth passed and validation failed: the server is telling you exactly which required field is missing.'
        }
      ]
    },
    takeaways: [
      'An API is a contract for code: endpoint, method, required/optional fields with types, and documented success and error shapes — read it before coding.',
      'A request has four parts: method (GET reads, POST runs/creates), path, headers (Content-Type, Authorization), and a JSON body.',
      'JSON is strict data — objects, arrays, strings, numbers, booleans, null — build it with JSON.stringify and parse responses with response.json().',
      'Status first, body second: 2xx success, 400 fix the body, 401 fix credentials, 404 fix the path/name, 429 wait and retry with backoff, 5xx retry later.',
      'API keys are secrets: environment variables or a secret store, never hard-coded in published code.',
      'Tomorrow (Day 012): vectors & matrices starter — dot products and matrix multiplication intuition.'
    ]
  },
  {
    day: 12,
    published: true,
    publishedDate: '2027-01-02',
    phaseId: 'phase-1',
    trackId: 'data-science',
    trackLabel: 'Data Science · Phase 01 Foundations',
    title: 'Vectors & matrices starter: dot products and matrix multiplication',
    readingTime: '10 min read',
    summary:
      'Embeddings, weights, datasets, and attention scores are all vectors and matrices underneath. Today: a vector as a list of numbers with direction and length, the dot product as a measure of agreement, and a matrix as a machine that transforms vectors — the three operations behind almost every AI computation you will meet.',
    objectives: [
      'Read a vector as ordered numbers: components, length (norm), and direction — and add or scale vectors component by component.',
      'Compute a dot product and interpret its sign: positive = pointing together, zero = perpendicular, negative = pointing apart.',
      'Multiply a matrix by a vector (row-by-column dot products) and predict the output shape from the input shapes.'
    ],
    explanation: [
      {
        heading: 'A vector is a list of numbers — with a direction',
        body: 'A vector is an ordered list of numbers: [3, 4] in 2-D, or 768 numbers for a typical embedding. Order matters — [3, 4] is not [4, 3] — because each position means something (a feature, a dimension of meaning). Geometrically, a vector is an arrow from the origin: its components say how far to move along each axis, its length (the norm, written |a|) is sqrt(a1² + a2² + …) by Pythagoras, so |[3, 4]| = 5. Two operations are component-wise and easy: adding vectors adds matching positions ([1, 2] + [3, -1] = [4, 1]), and scaling multiplies every component by one number (2·[1, 2] = [2, 4], same direction, double length; -1· flips direction). Day 004 embeddings were exactly this: words as arrows, similar meanings as nearby directions.'
      },
      {
        heading: 'The dot product measures agreement',
        body: 'The dot product multiplies matching components and adds the results: [1, 2] · [3, 4] = 1·3 + 2·4 = 11. One number out, and its meaning is geometric: a · b = |a| |b| cos θ, where θ is the angle between the arrows. So the sign tells the story — positive means the vectors point broadly together (θ < 90°), zero means perpendicular (θ = 90°, no agreement at all), negative means broadly opposite (θ > 90°). Divide by both lengths and you get cosine similarity, the angle-only score from Day 004: cos θ = (a · b) / (|a| |b|), always between -1 and 1. This is also a neuron: a weighted sum of inputs is a dot product of the input vector with the weight vector, plus a bias — large positive when input and weights agree. Attention scores, recommendation scores, and search rankings are dot products too.'
      },
      {
        heading: 'A matrix is a machine that transforms vectors',
        body: 'A matrix is a grid of numbers, and multiplying a matrix by a vector applies one dot product per row: each output component is a row of the matrix dotted with the input vector. With M = [[2, 0], [0, 0.5]] and a = [3, 4], M·a = [2·3 + 0·4, 0·3 + 0.5·4] = [6, 2] — stretched horizontally, squashed vertically. Shapes must agree: an (m × n) matrix times an (n) vector gives an (m) vector; the inner numbers must match, and the outer numbers give the output size. That shape rule is the most useful debugging tool in ML — most "shape mismatch" errors are this rule being violated. A neural-network layer is exactly this machine, W·x + b: the weight matrix W transforms the input vector x into a new vector, then a nonlinearity bends it. Stack those machines and you have a deep network; run them on a GPU and you have Day 006 parallelism, because every row dot product is independent.'
      }
    ],
    simulationTitle: 'Interactive Simulation · From Arrow to Transformation',
    simulationSubtitle:
      'Follow two vectors from components to dot product to matrix transform — then drag them around in the explorer below.',
    simulationSteps: [
      {
        id: 'components',
        label: 'Vector',
        short: 'Components',
        title: '01 / Vector — Components, Length, Direction',
        description: 'a = [3, 4] means 3 along x, 4 along y. Its length is sqrt(3² + 4²) = 5, and its direction is the arrow from the origin to (3, 4).',
        taskState: 'a = [3, 4] · |a| = 5.',
        toolCall: 'norm(a) = Math.hypot(3, 4) // 5',
        sampleOutput: '[VECTOR] Length 5, pointing up-right.'
      },
      {
        id: 'scale',
        label: 'Scale',
        short: 'Stretch/flip',
        title: '02 / Scale & Add — Component-Wise Moves',
        description: 'Scaling stretches or flips the arrow without rotating it (unless the scalar is negative); adding vectors walks one arrow then the other, component by component.',
        taskState: '2a = [6, 8] · a + [1, -1] = [4, 3].',
        toolCall: 'scale(a, 2); add(a, [1, -1])',
        sampleOutput: '[OPS] Same direction, double length; sum lands at (4, 3).'
      },
      {
        id: 'dot',
        label: 'Dot',
        short: 'Agreement',
        title: '03 / Dot Product — One Number for Agreement',
        description: 'a = [3, 4] and b = [4, 3] agree strongly: a · b = 3·4 + 4·3 = 24. Make b perpendicular, like [-4, 3], and the dot product is exactly 0.',
        taskState: 'a · b = 24 (together) · a · [-4, 3] = 0 (perpendicular).',
        toolCall: 'dot([3, 4], [4, 3]) // 24',
        sampleOutput: '[DOT] Positive = together, 0 = perpendicular, negative = apart.'
      },
      {
        id: 'cosine',
        label: 'Cosine',
        short: 'Angle only',
        title: '04 / Cosine — Remove Length, Keep Direction',
        description: 'Dividing the dot product by both lengths isolates the angle: cos θ = 24 / (5 · 5) = 0.96, so θ ≈ 16°. This is the embedding similarity score from Day 004.',
        taskState: 'cos θ = 0.96 · θ ≈ 16°.',
        toolCall: 'cosine(a, b) = dot(a, b) / (norm(a) * norm(b))',
        sampleOutput: '[COSINE] Near 1 = same direction, 0 = unrelated, -1 = opposite.'
      },
      {
        id: 'matrix',
        label: 'Matrix',
        short: 'Transform',
        title: '05 / Matrix × Vector — One Dot Product per Row',
        description: 'M = [[2, 0], [0, 0.5]] transforms a = [3, 4] into [6, 2]: each output is a row of M dotted with a. A rotation matrix would turn the arrow instead of stretching it.',
        taskState: 'M·a = [6, 2] · shape (2×2)·(2) = (2).',
        toolCall: 'matVec([[2, 0], [0, 0.5]], [3, 4]) // [6, 2]',
        sampleOutput: '[MATRIX] Rows are questions; the vector answers each one.'
      },
      {
        id: 'layer',
        label: 'Layer',
        short: 'W·x + b',
        title: '06 / A Neural Layer Is This Machine',
        description: 'A dense layer computes W·x + b: every neuron is one row of W dotted with the input, plus its bias. Shapes: W (128 × 768) turns a 768-number embedding into 128 numbers.',
        taskState: '(128×768) · (768) + (128) = (128).',
        toolCall: 'y = matVec(W, x).map((v, i) => v + b[i])',
        sampleOutput: '[LAYER] Deep learning = stacked matrix machines + bends.'
      }
    ],
    vectorWidget: true,
    practicalExample: {
      title: 'Why your shapes must match',
      context:
        'The most common beginner ML error is a shape mismatch: "mat1 and mat2 shapes cannot be multiplied (1x768 and 512x128)". Read it with today\'s rule — inner numbers must match: a 768-vector needs a matrix whose rows have 768 entries, i.e. W must be (128 × 768) to produce 128 outputs, not (512 × 128). Before running code, write the shapes under every value and check each multiplication: (m × n)·(n) = (m). In the explorer below, drag b until the dot product crosses zero and watch the angle pass 90° — that sign flip is the same one that decides whether a neuron fires strongly, weakly, or not at all.'
    },
    codeExample: {
      filename: 'vectors_matrices.js',
      language: 'javascript',
      code: `// Vectors, dot products, and matrix x vector — the core of ML math.
const dot = (a, b) => a.reduce((sum, ai, i) => sum + ai * b[i], 0);
const norm = (a) => Math.hypot(...a);
const cosine = (a, b) => dot(a, b) / (norm(a) * norm(b));

// One dot product per row: (m x n) matrix times (n) vector -> (m) vector.
function matVec(M, x) {
  if (M.some((row) => row.length !== x.length)) {
    throw new Error('shape mismatch: inner dimensions must match');
  }
  return M.map((row) => dot(row, x));
}

const a = [3, 4];
const b = [4, 3];
console.log('a . b =', dot(a, b));            // 24 (pointing together)
console.log('cosine =', cosine(a, b).toFixed(2)); // 0.96, angle ~16 deg
console.log('perpendicular?', dot(a, [-4, 3]));   // 0

const M = [[2, 0], [0, 0.5]];                // stretch x, squash y
console.log('M a =', matVec(M, a));           // [6, 2]

// A neural layer is W x + b:
const W = [[0.5, -1], [2, 0.25], [-0.5, 0.5]]; // 3 neurons, 2 inputs
const bias = [0.1, -0.2, 0];
const y = matVec(W, a).map((v, i) => v + bias[i]);
console.log('layer output =', y);             // length 3, one per neuron`
    },
    challenge: {
      question:
        'A weight matrix W has shape (128 × 768) and you compute W·x. Which x works, and how long is the output?',
      options: [
        {
          id: 'a',
          label: 'x of length 128, output of length 768.',
          correct: false,
          feedback: 'That is backwards. Each row of W has 768 entries, so x must have 768 components for the dot products; the 128 rows then produce 128 outputs.'
        },
        {
          id: 'b',
          label: 'x of length 768, output of length 128.',
          correct: true,
          feedback: 'Correct: (128 × 768)·(768) = (128). Inner numbers (768) match and disappear; outer numbers (128) give the output size. This is exactly how an embedding becomes a hidden layer.'
        },
        {
          id: 'c',
          label: 'Any x works — matrix multiplication adapts to the input.',
          correct: false,
          feedback: 'It never adapts. A row of 768 numbers can only dot with a vector of 768 numbers; anything else is the classic shape-mismatch error.'
        }
      ]
    },
    takeaways: [
      'A vector is ordered numbers: components per axis/feature, length |a| = sqrt(sum of squares), direction as an arrow from the origin.',
      'Adding and scaling vectors is component-wise; a negative scalar flips direction, scaling never rotates.',
      'Dot product a · b = sum of matching products = |a||b|cos θ: positive together, zero perpendicular, negative apart.',
      'Cosine similarity divides out the lengths, leaving a pure direction score between -1 and 1 — the embedding/search score.',
      'Matrix × vector = one dot product per row; shapes follow (m × n)·(n) = (m), and a neural layer is W·x + b.',
      'Tomorrow (Day 013): how the web works starter — browser, DNS, and the HTTP request/response cycle.'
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
