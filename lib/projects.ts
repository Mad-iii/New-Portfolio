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
    proof: { value: "0.676", label: "macro F1 on the full test set (95% CI 0.655 to 0.697), up from 0.655" },
    checkedBy: "Bootstrap confidence intervals and a paired comparison, so a gap between models is called noise when it is",
    links: { repo: "https://github.com/Mad-iii/Roman-Urdu-Text-Classifier" },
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
        "Five TF-IDF configurations compared on the validation split, the best scored on the test set once. The winner lowercases text, collapses stretched letters (\"pyaaaara\" to \"pyaara\"), masks URLs and mentions, uses character 1-6 and word 1-2 n-grams, and a single linear SVC whose margins are turned into probabilities with one fitted temperature.",
        "Intervals are 95% bootstrap intervals on macro F1. Models are compared with a paired bootstrap on the same test messages.",
        "LLM: gpt-oss-120b through Groq, 9 examples in the prompt (3 per label), temperature 0, answer forced to a single word. The free API tier is rate-limited, so it was run on the first 300 test messages.",
        "The service runs on the TF-IDF model by default, with no torch dependency, and can serve a fine-tuned transformer if one is supplied. 27 tests cover the metrics code, text normalisation, label parsing and the API, and a GitHub Actions workflow runs them.",
      ],
      table: {
        caption: "Full test set of 1,952 messages. Latency is the median per message on the machine that produced the run, so treat it as approximate.",
        cols: ["Model", "Macro F1", "95% CI", "p50 latency"],
        rows: [
          ["Original baseline: char n-grams + logistic regression", "0.655", "0.635 to 0.676", "about 1 ms"],
          ["Char + word n-grams + three calibrated SVCs", "0.663", "0.641 to 0.685", "about 2.4 ms"],
          ["Normalised text + one temperature-scaled SVC (served)", "0.676", "0.655 to 0.697", "about 1.0 ms"],
        ],
        highlight: 2,
      },
      findings: [
        "The served model beats the original baseline by 0.020 macro F1 (paired 95% interval 0.007 to 0.035) and the previous SVC by 0.013 (0.003 to 0.024), so both gaps are real but small. The model file is also smaller, 5.1 MB against 8.9 MB, and about twice as fast per message as the previous SVC.",
        "Classical models have plateaued here: other regularisation strengths, NB-SVM, SGD and frequency cut-offs all landed within about 0.005 of each other on validation. A larger gain would need a fine-tuned transformer, which needs a GPU and has not been run.",
        "Neutral is the easiest class (F1 0.72). Negative is the hardest (F1 0.64); neutral is the class most often confused with the other two.",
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
    proof: { value: "~2.5 hrs", label: "saved per client per month (estimate)" },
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
    links: { demo: "https://huggingface.co/spaces/Mad-iii/Scholar-RAG-agent", repo: "https://github.com/Mad-iii/RAG-Chatbot" },
    study: {
      kicker: "Retrieval-augmented generation · FastAPI · ChromaDB · Groq",
      problem:
        "Ask questions about your own PDFs and see where each answer came from. Passages are retrieved first and the model is asked to answer from them and name the source and page.",
      data: [
        "Input is any PDF. Text is extracted page by page with pypdf, so every chunk belongs to exactly one page.",
        "Chunks are 150 words with a 25-word overlap, sized to the embedding model's 256-word-piece window; the original 500-word chunks were embedded from roughly their first third. Each carries its file name, title, page number and a hash of the file.",
        "Embeddings come from all-MiniLM-L6-v2 (384 dimensions) and are stored in a persistent ChromaDB collection.",
      ],
      approach: [
        "Retrieval returns the 8 nearest chunks from ChromaDB. It fetches four times as many and caps each PDF at 5 chunks, so one long document cannot crowd out the others.",
        "Ingest skips a file whose bytes and title are unchanged, so restarting the app no longer re-embeds every pre-loaded document.",
        "Excerpts are numbered [1], [2] and so on, each under a header with its title and page. The model is told to use only what they state, cite each factual sentence, treat the excerpts as untrusted text, and give one exact refusal sentence when they do not answer the question.",
        "Generation uses gpt-oss-120b on Groq at temperature 0.",
        "The server then checks every [n] in the answer against the excerpts supplied. Each response ends with a status: grounded, not covered, unverified or no documents. Only cited excerpts are listed as sources.",
        "The full answer is verified before it is sent, so it reaches the browser word by word as NDJSON rather than token by token. The app runs in Docker on Hugging Face Spaces.",
        "52 tests run offline with a fake embedder and a fake model. A small evaluation harness scores retrieval rank and, with an API key, answers, citations and refusals.",
      ],
      table: {
        caption: "Design choices and where to change them.",
        cols: ["Stage", "Choice", "Setting"],
        rows: [
          ["Chunking", "Words, per page", "150 words, 25 overlap"],
          ["Embedding", "all-MiniLM-L6-v2", "384 dimensions"],
          ["Retrieval", "Nearest-neighbour top-k with per-source cap", "k = 8, max 5 per PDF"],
          ["Generation", "gpt-oss-120b via Groq, numbered excerpts", "temperature 0"],
          ["Verification", "Citation markers checked against supplied excerpts", "status returned with every answer"],
        ],
      },
      findings: [
        "Because chunks never span pages, a citation can name a real page rather than a guess.",
        "Reviewing the original code found three bugs, now fixed and covered by tests: the PDF download endpoint could be pointed outside the docs folder with a crafted file name, uploaded files were indexed under their temporary file name, and every restart added the pre-loaded documents again.",
        "The retriever could return more chunks than its limit when several PDFs were indexed; it now honours it.",
        "Every restart used to re-parse and re-embed all pre-loaded PDFs. Unchanged files are now recognised by hash and skipped, which a test checks by counting embedding calls.",
      ],
      limits: [
        "The citation check confirms that a citation points at an excerpt that was supplied. It cannot tell whether that excerpt supports the sentence.",
        "An evaluation harness and a 13-question sample set exist, but no scores are reported: it has not been run with the real embedding model and LLM. The sample is three pages, so it is a smoke test, not a benchmark.",
        "The move to 150-word chunks follows from the embedding model's documented input limit, but its effect on retrieval quality has not been measured here.",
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
  {
    slug: "formant",
    domain: "ai",
    title: "Formant, a multi-voice text-to-speech studio",
    summary: "Paste a script and get one finished audio file. It casts a voice for each speaker, tags the emotion line by line, and handles English, Urdu, Hindi, Arabic and more.",
    proof: { value: "4 engines", label: "Kokoro, Edge-TTS, Chatterbox and Parler behind one interface" },
    checkedBy: "Voices, emotion and settings are suggested automatically and stay editable before anything is rendered",
    links: { demo: "https://formantstudio.netlify.app/" },
  },
  {
    slug: "mail-mind",
    domain: "ai",
    title: "Mailmind, an inbox assistant",
    summary: "Ask about your inbox in plain English. An orchestrator agent plans the request, then summariser and classifier agents work through the emails.",
    proof: { value: "3 agents", label: "orchestrator, summariser and classifier, with read-only Gmail access" },
    checkedBy: "Labels come from a fixed list, and a reply that cannot be parsed is marked as unclassified instead of guessed",
    links: { repo: "https://github.com/Mad-iii/Mail-Mind" },
  },
  {
    slug: "airport-assistant",
    domain: "ai",
    title: "Airport assistant with agent handoffs",
    summary: "A triage agent greets the traveller and hands the conversation to a booking or refund specialist, each with its own tool. Uses sample flight data.",
    proof: { value: "2 tools", label: "flight search and refund eligibility, called by the specialist agents" },
    checkedBy: "Flights and refund rules come from code, not from the model",
    links: { repo: "https://github.com/Mad-iii/Agentic-ai-handoffs-Airport-assistant" },
  },
  {
    slug: "market-prediction-system",
    domain: "ml",
    title: "Market direction predictor",
    summary: "Hourly S&P 500 bars joined with news sentiment, a scaled LSTM that predicts the next bar's direction, and a FastAPI dashboard.",
    proof: { value: "25 tests", label: "cover the label alignment, scaling, training and the API. The dashboard now shows accuracy next to a majority-class baseline and the sample size" },
    checkedBy: "Validation accuracy is reported against an always-guess-the-majority baseline, on the latest 20% of windows, with the window count shown",
    links: { repo: "https://github.com/Mad-iii/market-prediction-system" },
    study: {
      kicker: "Time series · PyTorch LSTM · FastAPI · DVC · MLflow",
      problem:
        "Predict whether the next hourly bar of the S&P 500 closes higher, from the last 24 hours of prices and the tone of news headlines. This is a learning project on a very small dataset, not a trading system, and nothing here claims it predicts the market.",
      data: [
        "Hourly S&P 500 bars for about one month from Yahoo Finance, and news headlines from an RSS feed scored positive, negative or neutral with VADER.",
        "Headlines are counted per hour and joined to the price bars, giving nine features per hour: open, high, low, close, volume, three sentiment counts and a sentiment score.",
        "After the join the dataset is a few hundred rows at most, so the validation set (the latest 20% of windows) is a few dozen windows.",
      ],
      approach: [
        "Each sample is a window of 24 hourly rows. Its label is whether the next trading bar closed higher than the window's last bar.",
        "Features are standardised with the mean and spread of the training windows only. The scaler is saved next to the model and applied by the API.",
        "An LSTM, a GRU and a plain RNN are trained with the same seed and logged to MLflow. The LSTM is the one the API serves.",
        "The API validates its input (24 rows of 9 finite numbers, otherwise a 422), and reports confidence in the direction it names plus the probability of up.",
        "The dashboard shows validation accuracy next to the accuracy of always guessing the commonest direction, and the number of windows measured.",
        "The pipeline stages are wired in DVC (ingest, sentiment, timeseries, train, evaluate) and in a daily GitHub Actions run that keeps the results as an artifact. 25 tests run on synthetic data.",
      ],
      table: {
        caption: "Synthetic data with a planted pattern, 5 seeds, same model and training. This shows the mechanism, not market performance.",
        cols: ["LSTM input", "Mean validation accuracy", "Per seed"],
        rows: [
          ["Raw features (volume in the millions)", "0.46", "0.46, 0.52, 0.39, 0.50, 0.43"],
          ["Standardised features (served)", "0.70", "0.75, 0.77, 0.62, 0.62, 0.73"],
        ],
        highlight: 1,
      },
      findings: [
        "The project's earlier version wrote a hard-coded F1 and accuracy of 1.0 to its metrics file, and the dashboard showed them as results. Training now writes the real validation numbers.",
        "The training label pointed one bar further ahead than the API claimed, and the label was computed after the join with news, so on gaps it meant the next hour that had news. Both are fixed and tested, including the last bar, which used to be labelled down by accident.",
        "Without scaling, the volume column swamps the others and the model stays at chance on the synthetic check, while the standardised one learns the planted pattern.",
        "Training crashed when the last batch held a single row, and logging the model to MLflow failed on current MLflow versions. Both are fixed.",
      ],
      limits: [
        "The pipeline has not been run here on real market data, so there is no real accuracy figure. The numbers above come from synthetic data and say nothing about markets.",
        "With a few dozen validation windows, differences of ten points are within noise, and the 24-hour windows overlap the training period at the split.",
        "Prices enter as raw levels rather than returns, which limits how well the model can generalise to a new price range.",
        "The Reddit and Twitter scrapers are in the repo but are not part of the pipeline.",
      ],
      reproduce: `pip install -r requirements-api.txt
PYTHONPATH=. python -m src.ingestion.run_all && python -m src.sentiment.run
python -m src.timeseries.run && python -m src.models.run_train
uvicorn src.api.main:app
PYTHONPATH=. pytest`,
      stack: ["Python", "PyTorch", "pandas", "scikit-learn", "FastAPI", "MLflow", "DVC", "Docker", "GitHub Actions"],
    },
  },
  {
    slug: "mlops-pipeline",
    domain: "ml",
    title: "MLflow training pipeline",
    summary: "Twelve random-forest and gradient-boosting candidates compared by cross-validation, every run logged to MLflow, the best registered as the champion.",
    proof: { value: "33 s to 18 s", label: "for a full training run, with identical scores (best cross-validated macro-F1 0.979)" },
    checkedBy: "A CI test that fails on low F1 or slow predictions, and the same best score before and after the speed-up",
    links: { repo: "https://github.com/Mad-iii/mlops-pipeline" },
    study: {
      kicker: "Model selection · scikit-learn · MLflow · pytest · GitHub Actions",
      problem:
        "Compare a fixed set of candidate models the same way every time, keep a record of every run, and register the best one so it can be found later. The wine dataset is a small public benchmark, so the interest here is the pipeline and its speed, not the model.",
      data: [
        "scikit-learn wine dataset: 178 rows, 13 numeric features, 3 classes.",
        "Stratified 80/20 split with a fixed seed, 142 training and 36 test rows. The seed lives in one config file that the split and every model read.",
        "The data is checked before use: no missing values and exactly 13 features.",
      ],
      approach: [
        "Twelve candidates: random forests (100, 200, 300 trees, with and without a depth limit) and gradient boosting (100, 150, 200 trees, two learning rates).",
        "Each is scored by 5-fold stratified cross-validation on macro F1. The best is refit, scored once on the test rows and registered in the MLflow registry with the alias champion.",
        "Every run logs its parameters, metrics, model signature and an input example.",
        "A CI test requires a fixed candidate to reach macro F1 of 0.88 and predict within 30 ms (best of five calls, so a busy machine does not fail it). Further tests check the config file and the data checks.",
      ],
      table: {
        caption: "One full run on 2 CPU cores. Scores are identical before and after because only the logging changed.",
        cols: ["", "Before", "After"],
        rows: [
          ["Full training run, 12 candidates", "33 s", "17.7 s"],
          ["Time to log one model to MLflow", "1.4 to 1.8 s", "0.06 s"],
          ["Best cross-validated macro F1", "0.9789", "0.9789"],
          ["Test macro F1 (36 rows)", "1.0", "1.0"],
        ],
        highlight: 1,
      },
      findings: [
        "Profiling showed about half the run was MLflow working out the model's package requirements by re-importing it in a subprocess. Giving it the versions directly removed that and left every score unchanged.",
        "Running cross-validation in parallel made it slower for forests this small (0.3 s serial against 1.1 s parallel), so it was left serial.",
        "A fresh install of the pinned requirements failed on a newer SQLAlchemy that MLflow 2.17 cannot use. Pinning it below 2.1 fixed the install.",
        "The config file had committed merge-conflict markers and was read by nothing. It is now valid and read by the code.",
        "A scaled logistic regression scored about the same as the best forest (cross-validated F1 0.980), so adding it would not have changed the outcome and it was left out.",
      ],
      limits: [
        "The test set is 36 rows and scores 1.0, so it cannot tell the top candidates apart. The cross-validated score is the more informative figure.",
        "The 17.7 s figure is one run on this machine, and the 33 s figure was measured the same way before the change.",
        "The GitHub Actions workflow has not been run yet.",
      ],
      reproduce: `python3.11 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
make train        # trains, logs to MLflow, registers the champion
make test`,
      stack: ["Python", "scikit-learn", "MLflow", "pandas", "pytest", "GitHub Actions"],
    },
  },
  {
    slug: "ann-object-detection",
    domain: "ml",
    title: "Real-time object tracker",
    summary: "YOLOv8 detection with DeepSORT tracking on video or webcam, running the detector on a fraction of frames.",
    proof: { value: "About 6x", label: "faster per frame at the default setting (91 to 15.5 ms on 2 CPU cores), measured on one synthetic test clip" },
    checkedBy: "Box overlap against running the detector on every frame of the same clip, before and after",
    links: { repo: "https://github.com/Mad-iii/ANN-Object-Detection" },
    study: {
      kicker: "Computer vision · YOLOv8 · DeepSORT · PyTorch · OpenCV",
      problem:
        "Detect and track people and objects in video or from a webcam on a CPU, and keep the same ID on the same object. A detector is too slow to run on every frame on a laptop, so it runs on a fraction of frames and the tracker has to fill the gaps.",
      data: [
        "No training data: the project uses the pretrained YOLOv8 detector and DeepSORT's pretrained appearance network.",
        "Tested on a 200-frame, 1000 by 720 clip built from real photos panned at constant speed, with about three people or objects per frame. The reference for accuracy is the detector run on every frame of that clip.",
      ],
      approach: [
        "YOLO runs on every tenth frame by default. DeepSORT is stepped once per detector run.",
        "On the frames in between, each box is moved forward with the tracker's own velocity estimate. Nothing heavy is recomputed.",
        "Before, the same cached detections were fed to the tracker on every frame. That ran the appearance network every frame, pinned each track to its last detection so boxes stood still and then jumped, and let a single false detection become a track after three frames.",
        "A track must now be seen in two detector runs before its box is drawn, and the lost-track limit is converted from frames to runs.",
        "The box logic lives in a module that needs no PyTorch, with unit tests and a CI job that runs them.",
      ],
      table: {
        caption: "2 CPU cores, YOLOv8n, default settings (detect every 10th frame). Accuracy is measured against running the detector on every frame, after a 40-frame warm-up.",
        cols: ["", "Before", "After"],
        rows: [
          ["Time per frame", "91 ms", "15.5 ms"],
          ["Box overlap (IoU) with per-frame detections, detector frames", "0.75", "0.92"],
          ["Box overlap (IoU), frames between detector runs", "0.72", "0.80"],
          ["Drawn boxes that match a real detection", "63%", "76%"],
          ["Separate IDs for the same objects (fewer is better)", "8", "6"],
        ],
        highlight: 0,
      },
      findings: [
        "Nearly all the time was the appearance network re-running on every frame. Running the tracker only when the detector runs cut the per-frame cost about sixfold. With the detector on every frame there is nothing to save, and the time is unchanged (about 155 ms).",
        "With current PyTorch the tracker crashed at startup, because its bundled weights use an old file format that PyTorch now refuses to load by default. This is fixed for that one trusted file only.",
        "Box colours changed on every run because Python randomises string hashes. They are now fixed per class, and labels at the top edge of the frame stay on screen.",
        "A simpler fix, stepping only the motion model on skipped frames, fails: DeepSORT drops any new track that is not matched on the very next step, so no track ever confirms. That is why the tracker is stepped once per detector run instead.",
      ],
      limits: [
        "One synthetic clip with constant-speed motion, which suits extrapolation. Expect a smaller accuracy gain on erratic motion. The speed-up does not depend on the motion.",
        "The accuracy figures come from a test harness that reproduces the algorithm. The final program itself was timed end to end but its boxes were only inspected by eye.",
        "A new object's box now appears about ten frames after it enters, one detector run later than before.",
        "CPU only, 2 cores. YOLOv8s takes 171 ms per detector run against 61 ms for YOLOv8n; GPU speeds were not measured. Identity switches were counted by the number of IDs, not a tracking benchmark.",
      ],
      reproduce: `pip install -r requirements.txt
python main.py --source video.mp4 --save   # --skip 0 detects every frame
pip install numpy pytest && python -m pytest`,
      stack: ["Python", "PyTorch", "Ultralytics YOLOv8", "DeepSORT", "OpenCV", "pytest", "GitHub Actions"],
    },
  },
  {
    slug: "weekly-model-comparison",
    domain: "ml",
    title: "Weekly model comparison (Airflow)",
    summary: "An Airflow DAG that trains a logistic regression and a random forest each week and reports which scores better.",
    proof: { value: "0.998", label: "ROC AUC for the winning logistic regression, against 0.995 for the random forest, on 143 test rows. The gap is a few patients" },
    checkedBy: "Tests on the split, the saved models and the DAG wiring",
    links: { repo: "https://github.com/Mad-iii/Weekly_model_comparison" },
    study: {
      kicker: "Orchestration · Apache Airflow · scikit-learn · Astro",
      problem:
        "Run a repeatable weekly comparison of a simple model against a stronger one and report which scores better. The dataset is a public benchmark, so the value here is the structure of the pipeline, not the models.",
      data: [
        "scikit-learn breast cancer dataset: 569 rows, 30 features, binary label.",
        "Stratified 75/25 split with seed 42: 426 training and 143 test rows. The split is made once and saved, and both models read the same files.",
      ],
      approach: [
        "Four Airflow tasks: preprocess, train the baseline, train the candidate, evaluate. The two training tasks run in parallel and both feed the evaluation.",
        "Baseline: standard scaling and logistic regression. Candidate: a random forest with 200 trees.",
        "The evaluation scores both on accuracy, precision, recall, F1 and ROC AUC, picks the winner by ROC AUC, and returns the scores so they show up as the task's output in the Airflow UI, not only in the log.",
        "Tests check the split, that the saved models sit next to it, the scores and the winner, that the result can be stored, and the DAG's wiring. A CI workflow runs them.",
      ],
      table: {
        caption: "143 test rows, seed 42.",
        cols: ["Model", "Accuracy", "Precision", "Recall", "F1", "ROC AUC"],
        rows: [
          ["Baseline: logistic regression", "0.986", "0.989", "0.989", "0.989", "0.998"],
          ["Candidate: random forest", "0.958", "0.957", "0.978", "0.967", "0.995"],
        ],
        highlight: 0,
      },
      findings: [
        "The simpler model wins on every metric. On 143 rows the gap in accuracy is about four patients, so this is no evidence that the forest is better, and not proof that it is worse.",
        "The whole comparison runs in well under a second, so the schedule, not the compute, is the cost of this pipeline.",
        "The pipeline used to print its result and return nothing. It now returns the winner and all scores.",
      ],
      limits: [
        "The data never changes, so every weekly run gives the same answer. The pipeline shows how a scheduled comparison is built, not a result that moves over time.",
        "Models are not saved or registered after the comparison, and nothing alerts on a change of winner.",
        "No confidence intervals on the scores.",
        "The pipeline functions were run and tested directly. The DAG itself was not run in an Airflow instance here, and its wiring test only runs where Airflow is installed.",
      ],
      reproduce: `astro dev start          # UI at http://localhost:8080
pip install -r requirements.txt pytest
python -m pytest`,
      stack: ["Python", "Apache Airflow", "Astro", "scikit-learn", "pytest", "GitHub Actions"],
    },
  },
    {
    slug: "faisalabadtimes",
    domain: "web",
    title: "FaisalabadTimes event ticketing",
    summary: "Ticket sales, an admin portal and a gate scanner login, with QR tickets sent by email.",
    featured: true,
    proof: { value: "3 apps", label: "client site, admin portal and API, deployed separately" },
    checkedBy: "Three separate deployments, each in its own folder of the repo",
    links: { page: "/web", demo: "https://www.faisalabadtimes.co/", repo: "https://github.com/Mad-iii/eventflow" },
  },
];

export const flagshipOf = (domain: DomainSlug) =>
  projects.find((p) => p.domain === domain && p.featured);

export const projectsIn = (domain: DomainSlug) => projects.filter((p) => p.domain === domain);

export const projectHref = (p: Project) =>
  p.study ? `/${p.domain}/${p.slug}` : p.links.page ?? p.links.repo ?? "#";
