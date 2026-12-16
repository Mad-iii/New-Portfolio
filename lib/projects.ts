// Projects shown on the hub and on domain pages. Every number here was read from the project's own repo.
// To add a project: add an entry. Give it a `study` and it gets a case-study page at /{domain}/{slug}.
import type { DomainSlug } from "./domains";

export type Study = {
  kicker: string;
  problem: string;
  data: string[];
  approach: string[];
  table?: { caption: string; cols: string[]; rows: string[][]; highlight?: number };
  findings: string[];
  limits: string[]; // honest gaps: what the numbers do not show
  reproduce: string;
  stack: string[];
};

export type Project = {
  slug: string;
  domain: DomainSlug;
  title: string;
  summary: string;
  featured?: boolean;
  proof: { value: string; label: string };
  checkedBy: string; // how this project's output is verified, the thread across every domain
  links: { demo?: string; repo?: string; page?: string };
  study?: Study;
};

export const projects: Project[] = [
  {
    slug: "breast-cancer-triage",
    domain: "ml",
    title: "Breast cancer triage service",
    summary: "A tabular classifier selected on malignant recall, versioned with DVC and served from a FastAPI container.",
    featured: true,
    proof: { value: "97.5%", label: "malignant recall on the held-out test set (39 of 40)" },
    checkedBy: "Held-out test set, with a recall gate that fails the training run",
    links: { repo: "https://github.com/Mad-iii/Breast-Cancer-Triage-Service" },
    study: {
      kicker: "Tabular classification · scikit-learn · FastAPI · DVC · Docker",
      problem:
        "Flag tumour measurements that look malignant so they can be reviewed first. Missing a malignant case is worse than a false alarm, so the model is chosen and gated on malignant recall, not accuracy. This is a public benchmark dataset, not a clinical tool.",
      data: [
        "539 rows and 30 features: mean, error and worst values of 10 cell-nucleus measurements. 200 malignant, 339 benign.",
        "Stratified 80/20 split with a fixed seed: 431 training rows and 108 test rows, 40 of them malignant.",
        "The dataset file is versioned with DVC and pinned by content hash, so a run can be tied to exact data.",
      ],
      approach: [
        "Two candidates, logistic regression and random forest, both behind a scaler with balanced class weights.",
        "Selection by 5-fold cross-validated malignant recall on the training set, with ROC-AUC as the tie-break. The test set is not used to choose.",
        "Training exits with an error if the selected model's test recall is below 0.95, so a weak model cannot be packaged.",
        "Each run writes a model card: version, feature names, metrics, seed and scikit-learn version.",
        "Served by FastAPI. Inputs are validated as 30 finite, non-negative numbers, and the API refuses to start if the model's features do not match its schema.",
        "Multi-stage Docker build: train in one stage, serve from a slim non-root image with a health check. A single-stage Ubuntu Dockerfile is kept for comparison.",
      ],
      table: {
        caption: "Malignant recall is the selection metric. Test figures are from the 108-row held-out set.",
        cols: ["Model", "CV recall", "Test recall", "Test accuracy", "Test ROC-AUC"],
        rows: [
          ["Logistic regression (selected)", "96.3%", "97.5%", "99.1%", "0.998"],
          ["Random forest", "92.5%", "95.0%", "97.2%", "0.994"],
        ],
        highlight: 0,
      },
      findings: [
        "The simpler model won on every metric reported, so it is the one served.",
        "At the 0.5 threshold the selected model made one error on the 108 test rows: one missed malignant case (39 of 40 caught, no false alarms).",
        "The API returns the label, the malignant probability, the threshold used and the model version, and exposes /model/info with the stored test metrics.",
      ],
      limits: [
        "The test set is small. One more miss would move recall by 2.5 points, so the cross-validated 96.3% is the steadier estimate.",
        "The decision threshold is the default 0.5. It is configurable, but it has not been tuned on a recall and precision curve.",
        "No calibration check or confidence interval on recall yet.",
        "Public benchmark data only. Not validated for any clinical use.",
      ],
      reproduce: `dvc pull                      # fetch the pinned dataset
dvc repro                     # train, gate on recall, write metrics.json + model card
docker compose up --build     # API on :8000 (set DOCKERHUB_USER in .env)
curl localhost:8000/model/info`,
      stack: ["Python", "scikit-learn", "FastAPI", "Pydantic", "DVC", "Docker", "Redis (optional counter)"],
    },
  },
  {
    slug: "roman-urdu-classifier",
    domain: "ml",
    title: "Roman Urdu sentiment classifier",
    summary: "A character n-gram baseline against a few-shot LLM on Urdu written in Latin script.",
    proof: { value: "0.655", label: "macro F1 for the baseline on the full test set" },
    checkedBy: "Both approaches scored on the same messages, with latency reported next to accuracy",
    links: { repo: "https://github.com/Mad-iii/Roman-Urdu-Text-Classifier" },
    study: {
      kicker: "Text classification · scikit-learn · few-shot LLM · low-resource language",
      problem:
        "Classify Roman Urdu messages as negative, neutral or positive. The question is whether an LLM is worth its latency over a cheap baseline, so both are measured the same way.",
      data: [
        "20,229 labelled messages. Neutral 44%, positive 30%, negative 26%.",
        "Texts are deduplicated (case and whitespace normalised) before splitting, so repeats cannot leak into the test set.",
        "Stratified 80/10/10 split with a fixed seed: 15,614 train, 1,952 validation and 1,952 test messages.",
      ],
      approach: [
        "Baseline: TF-IDF on character n-grams (2 to 5) with balanced logistic regression, run on the full test set.",
        "LLM: gpt-oss-120b through Groq, 9 examples in the prompt (3 per label), temperature 0, answer forced to a single word.",
        "The free API tier is rate-limited, so the LLM was run on the first 300 test messages. The test file is shuffled, so that is a random sample. The baseline is scored on the same 300 for a fair comparison.",
      ],
      table: {
        caption: "Same 300 test messages for both rows. Latency per message; the LLM figure includes the network call.",
        cols: ["Approach", "Macro F1", "p50 latency", "p95 latency"],
        rows: [
          ["TF-IDF + logistic regression", "0.695", "1.1 ms", "1.4 ms"],
          ["Few-shot LLM (9 examples)", "0.715", "272 ms", "667 ms"],
        ],
      },
      findings: [
        "On the full 1,952-message test set the baseline scores 0.655 macro F1.",
        "The LLM is ahead by 0.02 and about 250 times slower at the median. None of its 300 answers failed to parse.",
        "The baseline moved by 0.04 between the 300-message sample (0.695) and the full set (0.655). That is twice the LLM's lead, so on 300 messages the gap is within sampling noise. I have not run a significance test.",
      ],
      limits: [
        "The LLM has only been scored on 300 messages, not the full test set.",
        "Latency is not like-for-like: the baseline runs locally and the LLM is a hosted API call.",
        "Encoder and LoRA fine-tuning scripts are in the repo, but there are no results from them yet.",
        "Macro F1 only. No per-class scores or confusion matrix published yet.",
      ],
      reproduce: `pip install scikit-learn pandas openai numpy
python src/baseline.py                               # TF-IDF, full test set
python src/baseline_subset.py                        # TF-IDF, first 300 rows
LLM_API_KEY=your_key N=300 python src/llm_prompt.py  # few-shot LLM`,
      stack: ["Python", "scikit-learn", "pandas", "Groq API", "Docker"],
    },
  },
  {
    slug: "client-reporting",
    domain: "automation",
    title: "Client reporting automation",
    summary: "Weekly PDF, dashboard and email, with an AI summary checked against computed numbers.",
    featured: true,
    proof: { value: "~7 hrs", label: "saved per client per month (estimate)" },
    checkedBy: "Every number in the AI text is matched to a fact sheet",
    links: {
      demo: "https://mad-iii.github.io/client-reporting-automation/",
      repo: "https://github.com/Mad-iii/client-reporting-automation",
      page: "/automation#cases",
    },
  },
  {
    slug: "scholar-rag",
    domain: "ai",
    title: "Scholar, a PDF question-answering bot",
    summary: "Upload PDFs, ask questions, and get streamed answers that point to a file and page.",
    featured: true,
    proof: { value: "Page-level", label: "every retrieved chunk carries its file and page" },
    checkedBy: "Retrieved passages are labelled with source and page before the model sees them",
    links: { repo: "https://github.com/Mad-iii/RAG-Chatbot" },
    study: {
      kicker: "Retrieval-augmented generation · FastAPI · ChromaDB · Groq",
      problem:
        "Ask questions about your own PDFs and see where each answer came from. Passages are retrieved first and the model is asked to answer from them and name the source and page.",
      data: [
        "Input is any PDF. Text is extracted page by page with pypdf, so every chunk belongs to exactly one page.",
        "Chunks are 500 words with a 50-word overlap. Each carries its file name, title and page number as metadata.",
        "Embeddings come from all-MiniLM-L6-v2 (384 dimensions) and are stored in a persistent ChromaDB collection.",
      ],
      approach: [
        "Retrieval returns the 5 nearest chunks from ChromaDB. It fetches four times as many and caps each PDF at 3 chunks, so one long document cannot crowd out the others.",
        "Each chunk is passed to the model under a header with its source and page, so the model can cite what it was shown.",
        "Generation uses gpt-oss-120b on Groq at temperature 0.2. The prompt tells it to answer from the context, not to invent facts, numbers or citations, and to say so when something is not covered.",
        "Answers stream token by token as NDJSON. The app runs in Docker on Hugging Face Spaces.",
      ],
      table: {
        caption: "Design choices and where to change them.",
        cols: ["Stage", "Choice", "Setting"],
        rows: [
          ["Chunking", "Words, per page", "500 words, 50 overlap"],
          ["Embedding", "all-MiniLM-L6-v2", "384 dimensions"],
          ["Retrieval", "Nearest-neighbour top-k with per-source cap", "k = 5, max 3 per PDF"],
          ["Generation", "gpt-oss-120b via Groq", "temperature 0.2"],
        ],
      },
      findings: [
        "Because chunks never span pages, a citation can name a real page rather than a guess.",
        "A refusal path is built in: with an empty index the app says nothing is indexed, and the prompt tells the model to say when a topic is not covered.",
      ],
      limits: [
        "No evaluation yet: there is no question set, retrieval hit rate or answer-quality score.",
        "Grounding is requested by the prompt, not checked in code. Citations are not verified against the retrieved chunks, and the prompt allows inference across them.",
        "PDF only. The deployed Space shares one vector store across all users.",
      ],
      reproduce: `pip install -r requirements.txt
echo "GROQ_API_KEY=your_key" > .env
uvicorn main:app --reload   # http://localhost:8000`,
      stack: ["Python", "FastAPI", "ChromaDB", "sentence-transformers", "pypdf", "Groq API", "Docker"],
    },
  },
];

export const flagshipOf = (domain: DomainSlug) =>
  projects.find((p) => p.domain === domain && p.featured);

export const projectsIn = (domain: DomainSlug) => projects.filter((p) => p.domain === domain);

export const projectHref = (p: Project) =>
  p.study ? `/${p.domain}/${p.slug}` : p.links.page ?? p.links.repo ?? "#";
