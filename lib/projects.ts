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
    proof: { value: "97.5%", label: "malignant recall on the held-out test set (39 of 40, 95% CI 87% to 99.6%)" },
    checkedBy: "Held-out test set, a recall gate that fails the training run, and a CI job that retrains and compares metrics",
    links: { repo: "https://github.com/Mad-iii/Breast-Cancer-Triage-Service/tree/improve/evaluation-tests-docs" },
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
        "The decision threshold is chosen from out-of-fold predictions on the training set, as the most precise cut-off that still reaches 98% recall. It is stored in the model card and used by the API, and can be overridden with an environment variable.",
        "Training exits with an error if the selected model's test recall, at that threshold, is below 0.95, so a weak model cannot be packaged.",
        "Each run writes a model card: version, feature names, metrics, seed and scikit-learn version.",
        "Served by FastAPI. Inputs are validated as 30 finite, non-negative numbers, and the API refuses to start if the model's features do not match its schema.",
        "Multi-stage Docker build: train in one stage, serve from a slim non-root image with a health check. A single-stage Ubuntu Dockerfile is kept for comparison.",
        "18 tests cover the metrics code, threshold selection and the API, including malformed input. A GitHub Actions workflow runs them, retrains and compares the metrics with the committed ones, and smoke-tests the Docker image.",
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
        "At the 0.5 threshold the selected model made one error on the 108 test rows: one missed malignant case (39 of 40 caught, no false alarms, precision 100%).",
        "The tuned threshold of 0.2346 caught the same 39 of 40 on the test set but added 3 false alarms (precision 92.9%). The missed case scores 0.12, far below either cut-off. On the training set's out-of-fold predictions the lower threshold did help: 157 of 160 malignant caught instead of 154, at the cost of 18 false alarms instead of 4.",
        "The API returns the label, the malignant probability, the threshold used and the model version, and exposes /model/info with the stored test metrics.",
      ],
      limits: [
        "The test set is small. One more miss would move recall by 2.5 points, which is why the interval on 39 of 40 runs from 87% to 99.6%. The cross-validated 96.3% is the steadier estimate.",
        "The service now defaults to the tuned threshold, which trades extra false alarms for recall that the test set could not confirm. Set DECISION_THRESHOLD=0.5 to serve the default cut-off.",
        "No calibration curve yet. The Brier score is reported, but probabilities have not been checked against observed frequencies.",
        "Public benchmark data only. Not validated for any clinical use.",
      ],
      reproduce: `dvc pull                      # fetch the pinned dataset
dvc repro                     # train, gate on recall, write metrics.json + model card
pytest                        # 18 tests, no data download needed
docker compose up --build     # API on :8000
curl localhost:8000/model/info`,
      stack: ["Python", "scikit-learn", "FastAPI", "Pydantic", "DVC", "Docker", "Redis (optional counter)"],
    },
  },
  {
    slug: "roman-urdu-classifier",
    domain: "ml",
    title: "Roman Urdu sentiment classifier",
    summary: "Classical text models with confidence intervals, compared against a few-shot LLM on Urdu written in Latin script.",
    proof: { value: "0.663", label: "macro F1 on the full test set (95% CI 0.641 to 0.685)" },
    checkedBy: "Bootstrap confidence intervals and a paired comparison, so a gap between models is called noise when it is",
    links: { repo: "https://github.com/Mad-iii/Roman-Urdu-Text-Classifier/tree/improve/evaluation-tests-docs" },
    study: {
      kicker: "Text classification · scikit-learn · few-shot LLM · low-resource language",
      problem:
        "Classify Roman Urdu messages as negative, neutral or positive. The question is whether an LLM is worth its latency over a cheap baseline, so every approach is measured the same way and reported with an interval, not a single number.",
      data: [
        "20,229 labelled messages. Neutral 44%, positive 30%, negative 26%.",
        "Texts are deduplicated (case and whitespace normalised) before splitting, so repeats cannot leak into the test set.",
        "Stratified 80/10/10 split with a fixed seed: 15,614 train, 1,952 validation and 1,952 test messages.",
      ],
      approach: [
        "Four TF-IDF configurations (character or character plus word n-grams, with logistic regression or a calibrated linear SVC). The best on the validation split was picked, then scored on the test set once.",
        "Intervals are 95% bootstrap intervals on macro F1. Models are compared with a paired bootstrap on the same test messages.",
        "LLM: gpt-oss-120b through Groq, 9 examples in the prompt (3 per label), temperature 0, answer forced to a single word. The free API tier is rate-limited, so it was run on the first 300 test messages.",
        "The service runs on the TF-IDF model by default, with no torch dependency, and can serve a fine-tuned transformer if one is supplied. 25 tests cover the metrics code, label parsing and the API, and a GitHub Actions workflow runs them.",
      ],
      table: {
        caption: "Full test set of 1,952 messages. Latency is the median per message on the machine that produced the run, so treat it as approximate.",
        cols: ["Model", "Macro F1", "95% CI", "p50 latency"],
        rows: [
          ["TF-IDF char n-grams + logistic regression", "0.655", "0.635 to 0.676", "about 1 ms"],
          ["TF-IDF char + word n-grams + calibrated SVC (served)", "0.663", "0.641 to 0.685", "about 3 ms"],
        ],
        highlight: 1,
      },
      findings: [
        "The tuned model is ahead of the baseline by 0.007 macro F1. The paired interval for that gap runs from -0.008 to +0.023, so it is not distinguishable from noise.",
        "Neutral is the easiest class (F1 0.72). Negative has the lowest recall (57%): about a third of negative messages are read as neutral.",
        "On the first 300 test messages the few-shot LLM scored 0.715 against 0.695 for the baseline, at 272 ms against about 1 ms per message. The baseline's own interval on that sample (0.639 to 0.750) contains the LLM's score, and the baseline moved by 0.04 between the sample and the full set, so the data shows the LLM is far slower but not that it is better.",
      ],
      limits: [
        "The LLM has only been scored on 300 messages, and its predictions were not saved, so there is no paired test against it. The script now saves them for a full-set run.",
        "Latency is not like-for-like: the classical models run locally and the LLM is a hosted API call.",
        "Where the labels came from is not documented in the repo.",
        "Encoder and LoRA fine-tuning scripts are in the repo, but there are no results from them yet.",
      ],
      reproduce: `pip install -r requirements-dev.txt
python src/baseline.py          # reference model, full test set, with CI
python src/baseline_search.py   # pick on validation, score test once
python src/train_baseline.py && uvicorn app:app --app-dir src
pytest`,
      stack: ["Python", "scikit-learn", "pandas", "FastAPI", "pytest", "Groq API", "Docker"],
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
    proof: { value: "Checked", label: "every [n] citation is verified against the excerpts the model was shown" },
    checkedBy: "Citations are checked in code, and answers without a valid one are flagged unverified",
    links: { repo: "https://github.com/Mad-iii/rag-chatbot/tree/improve/grounding-eval-tests" },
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
        "Excerpts are numbered [1], [2] and so on, each under a header with its title and page. The model is told to use only what they state, cite each factual sentence, treat the excerpts as untrusted text, and give one exact refusal sentence when they do not answer the question.",
        "Generation uses gpt-oss-120b on Groq at temperature 0.",
        "The server then checks every [n] in the answer against the excerpts supplied. Each response ends with a status: grounded, not covered, unverified or no documents. Only cited excerpts are listed as sources.",
        "The full answer is verified before it is sent, so it reaches the browser word by word as NDJSON rather than token by token. The app runs in Docker on Hugging Face Spaces.",
        "48 tests run offline with a fake embedder and a fake model. A small evaluation harness scores retrieval rank and, with an API key, answers, citations and refusals.",
      ],
      table: {
        caption: "Design choices and where to change them.",
        cols: ["Stage", "Choice", "Setting"],
        rows: [
          ["Chunking", "Words, per page", "500 words, 50 overlap"],
          ["Embedding", "all-MiniLM-L6-v2", "384 dimensions"],
          ["Retrieval", "Nearest-neighbour top-k with per-source cap", "k = 5, max 3 per PDF"],
          ["Generation", "gpt-oss-120b via Groq, numbered excerpts", "temperature 0"],
          ["Verification", "Citation markers checked against supplied excerpts", "status returned with every answer"],
        ],
      },
      findings: [
        "Because chunks never span pages, a citation can name a real page rather than a guess.",
        "Reviewing the original code found three bugs, now fixed and covered by tests: the PDF download endpoint could be pointed outside the docs folder with a crafted file name, uploaded files were indexed under their temporary file name, and every restart added the pre-loaded documents again.",
        "The retriever could return more than the 5 chunks it advertised when several PDFs were indexed; it now honours the limit.",
      ],
      limits: [
        "The citation check confirms that a citation points at an excerpt that was supplied. It cannot tell whether that excerpt supports the sentence.",
        "An evaluation harness and a 13-question sample set exist, but no scores are reported: it has not been run with the real embedding model and LLM. The sample is three pages, so it is a smoke test, not a benchmark.",
        "No relevance cut-off in retrieval, so an off-topic question still receives the nearest chunks and relies on the prompt to refuse.",
        "Text PDFs only. The deployed Space shares one vector store across all users.",
      ],
      reproduce: `pip install -r requirements.txt
echo "GROQ_API_KEY=your_key" > .env
uvicorn main:app --reload   # http://localhost:8000
pip install -r requirements-dev.txt && pytest
python eval/run_eval.py`,
      stack: ["Python", "FastAPI", "ChromaDB", "sentence-transformers", "pypdf", "Groq API", "pytest", "Docker"],
    },
  },
];

export const flagshipOf = (domain: DomainSlug) =>
  projects.find((p) => p.domain === domain && p.featured);

export const projectsIn = (domain: DomainSlug) => projects.filter((p) => p.domain === domain);

export const projectHref = (p: Project) =>
  p.study ? `/${p.domain}/${p.slug}` : p.links.page ?? p.links.repo ?? "#";
