import type { Project } from "./types";

/**
 * All projects, newest first within each group. `featured` sets the order of
 * "Selected work" on the home page; everything else appears in the index.
 * Client code is private, so client projects describe the work without links.
 */
export const projects: Project[] = [
  // ─── Selected work ────────────────────────────────────────────────────────
  {
    slug: "zodiaq",
    title: "Zodiaq astrology engine",
    client: "Zodiaq",
    kind: "client",
    year: 2025,
    period: "Sep 2025",
    summary:
      "An API that turns a birth chart into long-form Vedic astrology readings, written by a pipeline of LLM stages running on Azure Kubernetes.",
    role: "Main engineer. Wrote 26 of the repository's 28 commits, from the API and workers to the Kubernetes deployment.",
    context:
      "Zodiaq needed readings that combine chart data from an astrology data vendor with passages from classical texts, generated reliably for many users at once rather than one request at a time.",
    built: [
      "A FastAPI service that validates each run with Pydantic and queues it for Celery workers over RabbitMQ.",
      "An orchestrator that fetches chart data, retrieves supporting passages from Pinecone, then runs the personality, life, house, dasha and proactive Q&A stages in parallel on Azure OpenAI.",
      "Run tracking in PostgreSQL, so every stage's status, timing and output can be inspected.",
      "The dasha analysis stage, including the shlokas it cites.",
      "Worker heartbeats, so a stuck job is noticed instead of hanging silently.",
      "Docker images for the API and worker, Kubernetes manifests with horizontal autoscaling, and a GitHub Actions pipeline that builds to Azure Container Registry and rolls out to AKS.",
    ],
    outcome: [
      "The API and the workers each scale from 2 to 10 pods based on CPU and memory load.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Celery",
      "RabbitMQ",
      "PostgreSQL",
      "Pinecone",
      "Azure OpenAI",
      "Docker",
      "Kubernetes (AKS)",
      "GitHub Actions",
    ],
    tags: ["LLMs", "RAG", "Backend", "Infra"],
    flow: [
      "FastAPI",
      "RabbitMQ",
      "Celery workers",
      ["Chart data", "Pinecone retrieval"],
      ["Personality", "Life", "House", "Dasha", "Q&A"],
      "PostgreSQL",
    ],
    flowNote:
      "Runs on Azure Kubernetes Service. GitHub Actions builds both images and rolls them out.",
    privateCode: true,
    featured: 1,
  },
  {
    slug: "aiscribe",
    title: "AIScribe",
    client: "Kuzushi Labs",
    kind: "client",
    year: 2026,
    period: "Jan – May 2026",
    summary:
      "Records real-estate agents' client meetings, transcribes them, pulls out insights with an LLM and files a debrief into the brokerage's CRM.",
    role: "Backend and deployment on a four-person team. 40 of the repository's 143 commits.",
    context:
      "Agents record meetings in a Flutter app. A FastAPI backend stores the audio, and a Celery worker transcribes it, extracts insights and syncs a debrief to the CRM. Admins manage users and integrations from a Next.js dashboard.",
    built: [
      "The production deployment: an Nginx API gateway with root-path routing, Redis, Alembic migrations, and PM2-managed API and Celery processes.",
      "Audio storage on MinIO and S3, with presigned URLs that work behind the proxy and retries for failed uploads.",
      "The Kintone CRM integration, driven by webhooks: new recordings create debrief records, and a guard stops webhooks from triggering each other in a loop.",
      "A fallback from Anthropic to OpenAI when a provider fails, and clear errors when an API key is missing.",
      "Password reset and transactional email through Brevo.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Celery",
      "Redis",
      "PostgreSQL",
      "MinIO / S3",
      "Nginx",
      "Kintone API",
      "Anthropic",
      "OpenAI",
      "Flutter",
      "Next.js",
    ],
    tags: ["LLMs", "Backend", "Infra"],
    flow: [
      "Flutter app",
      "FastAPI",
      "Audio on S3",
      ["Transcription", "LLM insights"],
      "Kintone CRM",
    ],
    flowNote:
      "A single Celery worker runs transcription, insight extraction and the CRM sync in order.",
    privateCode: true,
    featured: 2,
  },
  {
    slug: "remembermycontext",
    title: "RememberMyContext",
    kind: "product",
    year: 2025,
    period: "Oct – Dec 2025",
    summary:
      "A Chrome extension and API that store your personal context once and fill it into ChatGPT, Claude or Gemini, so you stop re-explaining yourself.",
    role: "Wrote all 38 commits in the repository: the FastAPI backend, the Chrome extension, the dashboard and the admin panel.",
    context:
      "People who switch between AI assistants keep pasting the same background about their work, projects and preferences. RememberMyContext keeps that context in organised, versioned boxes and fills it in on whichever assistant you're using.",
    built: [
      "A FastAPI and SQLModel backend on PostgreSQL with JWT auth, bcrypt passwords, email verification and password reset through Resend.",
      "Context encrypted at rest with Fernet, organised into boxes (career, work, health, travel, custom), versioned automatically, with unused versions cleaned up after 30 days.",
      "Per-endpoint rate limits with SlowAPI and Pydantic validation on every request.",
      "The Chrome extension, which detects the assistant you're on and inserts the context you pick.",
      "A user dashboard, onboarding flow, feedback form and an admin panel with usage analytics.",
    ],
    outcome: ["Live on the Chrome Web Store and at remembermycontext.com."],
    stack: [
      "Python",
      "FastAPI",
      "SQLModel",
      "PostgreSQL",
      "JWT",
      "Fernet encryption",
      "SlowAPI",
      "Resend",
      "Chrome extension (JavaScript)",
    ],
    tags: ["Backend", "LLMs", "Frontend"],
    flow: [
      "Context boxes",
      "Encrypted API",
      "Chrome extension",
      ["ChatGPT", "Claude", "Gemini"],
    ],
    flowNote:
      "The extension is published on the Chrome Web Store. The code is open source under the MIT licence.",
    links: {
      live: "https://remembermycontext.com",
      store:
        "https://chromewebstore.google.com/detail/nbejjpdcfohobpanabandnpaldklgjfn",
      repo: "https://github.com/shegde/remembermycontext",
    },
    live: true,
    featured: 3,
  },
  {
    slug: "citypulse",
    title: "CityPulse",
    kind: "personal",
    year: 2025,
    period: "Jul 2025",
    summary:
      "Spots traffic incidents in Bengaluru camera footage with YOLO, then has a chain of Google ADK agents assess, verify and report them.",
    context:
      "A detection alone doesn't tell a traffic control room what to do. CityPulse adds context from history, the web and the weather, checks its own conclusion, and only then sends alerts.",
    built: [
      "YOLO detection over traffic footage, with a critic agent that validates each detection and grades its severity from low to critical.",
      "A router agent that fans out to summary, history, web-scraping and weather agents running in parallel.",
      "An evaluator agent that merges their findings, and a judge agent that approves the result or sends it back for another pass.",
      "Action agents that send email, write reports, push notifications and update a monitoring dashboard once an incident is approved.",
    ],
    stack: [
      "Python",
      "Google ADK",
      "Gemini 2.5 Flash",
      "YOLO11 (Ultralytics)",
      "OpenCV",
    ],
    tags: ["Agents", "LLMs", "Vision"],
    flow: [
      "YOLO detection",
      "Critic",
      "Router",
      ["Summary", "History", "Web scraper", "Weather"],
      "Evaluator",
      "Judge",
      ["Email", "Report", "Alerts", "Dashboard"],
    ],
    flowNote:
      "If the judge rejects the assessment, it goes back to the evaluator with feedback.",
    links: { repo: "https://github.com/utkarsh-iitbhu/CityPulse-AgenticAI" },
    featured: 4,
  },
  {
    slug: "teradata-to-dbt",
    title: "Teradata to dbt migration",
    kind: "personal",
    year: 2025,
    period: "Oct 2025",
    summary:
      "An LLM-assisted workflow that converts legacy Teradata BTEQ scripts into a layered dbt project, built alongside a hand-written dbt analytics project on Snowflake.",
    context:
      "Moving a warehouse off Teradata means rewriting hundreds of BTEQ scripts by hand. This project tests how far an LLM can take that rewrite when it has to follow dbt conventions and flag what it can't translate safely.",
    built: [
      "A migration prompt that reads BTEQ scripts and returns a JSON spec: staging, intermediate and mart models, macros, naming rules, and guardrails for unsupported SQL, ambiguous transforms and missing dependencies.",
      "A generator that writes the spec out as a runnable dbt project. The repo includes two sample migrations of five BTEQ scripts each.",
      "An order-management analytics project on Snowflake: incremental loading for orders, customer and store marts, regional profit models, a customer-history snapshot and data tests with dbt_expectations.",
    ],
    stack: [
      "dbt",
      "Snowflake",
      "SQL",
      "Teradata BTEQ",
      "Python",
      "LLM prompting",
    ],
    tags: ["Data", "LLMs"],
    flow: [
      "BTEQ scripts",
      "LLM migration spec",
      "Generator",
      ["Staging", "Intermediate", "Marts"],
    ],
    flowNote:
      "The spec is platform-agnostic, so the generated project isn't tied to one warehouse.",
    links: { repo: "https://github.com/utkarsh-iitbhu/dbt-snowflake" },
    featured: 5,
  },

  // ─── Client work ──────────────────────────────────────────────────────────
  {
    slug: "alishan-catalogue",
    title: "Catalogue admin with image search",
    client: "Kuzushi Labs, for Alishan Ply",
    kind: "client",
    year: 2026,
    period: "Jan – Apr 2026",
    summary:
      "An admin app for a plywood maker's 270-product catalogue: search products by image, ingest new ones, and manage the prompts that describe them.",
    role: "25 of the repository's 36 commits.",
    built: [
      "Role-based access control across the admin.",
      "Dynamic prompt templates with versioning, so product descriptions can be regenerated when a prompt changes.",
      "The product ingestion flow, image previews and an audit trail of who created or changed each product.",
      "Deployment configuration, including the app's base path and PM2 process setup.",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS",
    ],
    tags: ["Frontend", "LLMs"],
    privateCode: true,
  },
  {
    slug: "legal-ai-assistant",
    title: "Legal document assistant",
    client: "Legal-tech startup",
    kind: "client",
    year: 2025,
    period: "Feb 2025",
    summary:
      "An assistant for legal teams: upload a contract, get its key points and risks, research related law, translate documents and draft agreements.",
    role: "Added the translation and agreement-drafting features and documented the API.",
    built: [
      "Document translation: an endpoint and LLM prompts that translate uploaded legal documents.",
      "Agreement drafting: data model, routes and a handler that generate agreements from a brief.",
      "Swagger documentation for the AI, conversation, legal, PDF and storage routes.",
    ],
    stack: [
      "TypeScript",
      "Express",
      "LangChain",
      "OpenAI",
      "Pinecone",
      "MongoDB",
      "Swagger",
    ],
    tags: ["LLMs", "RAG", "Backend"],
    privateCode: true,
  },

  // ─── Personal projects ────────────────────────────────────────────────────
  {
    slug: "smollm-code-generator",
    title: "Python code generator",
    kind: "personal",
    year: 2025,
    period: "May 2025",
    summary:
      "Turns plain-English descriptions into Python with a fine-tuned SmolLM, then lets you edit and run the result in a sandbox.",
    built: [
      "Supervised fine-tuning of SmolLM with parameter-efficient methods.",
      "A Streamlit app with a code editor, sandboxed execution, on-the-fly package installs and error reporting.",
    ],
    stack: ["Python", "SmolLM", "PEFT", "Hugging Face", "Streamlit"],
    tags: ["Fine-tuning", "LLMs"],
    links: { repo: "https://github.com/utkarsh-iitbhu/slm-code-sft-peft" },
  },
  {
    slug: "medical-qa-lora",
    title: "Medical Q&A with LoRA",
    kind: "personal",
    year: 2025,
    period: "Apr 2025",
    summary:
      "FLAN-T5 fine-tuned with LoRA to answer medical questions in a Kenyan clinical context, training about 0.5% of the model's weights.",
    built: [
      "LoRA fine-tuning of FLAN-T5 on clinical question-answer pairs.",
      "Evaluation with ROUGE, BLEU and response similarity against the base model.",
      "A Streamlit app to compare the base and fine-tuned models side by side.",
    ],
    stack: ["Python", "FLAN-T5", "LoRA", "PEFT", "Hugging Face", "Streamlit"],
    tags: ["Fine-tuning", "LLMs"],
    links: { repo: "https://github.com/utkarsh-iitbhu/slm-finetuning-peft" },
  },
  {
    slug: "review-insights",
    title: "Review insights with RAG and LSTM",
    kind: "personal",
    year: 2025,
    period: "Apr 2025",
    summary:
      "Scores B2B customer reviews with an LSTM sentiment model and lets you ask questions about them through RAG.",
    built: [
      "An LSTM sentiment classifier for review text.",
      "Retrieval over the reviews in Pinecone, so questions are answered from real feedback.",
      "A Docker image for running the whole tool locally.",
    ],
    stack: [
      "Python",
      "Keras",
      "LangChain",
      "Pinecone",
      "OpenAI",
      "Streamlit",
      "Docker",
    ],
    tags: ["RAG", "ML"],
    links: { repo: "https://github.com/utkarsh-iitbhu/rag-lstm-analyser" },
  },
  {
    slug: "hate-speech-api",
    title: "Hate speech classifier",
    kind: "personal",
    year: 2024,
    period: "Oct 2024",
    summary:
      "A RoBERTa model fine-tuned to detect hate speech, with a data pipeline, training script and prediction API.",
    built: [
      "Data processing and fine-tuning of a pre-trained RoBERTa classifier.",
      "An API that serves predictions, callable from a script or curl.",
    ],
    stack: ["Python", "RoBERTa", "Hugging Face", "Flask"],
    tags: ["ML", "Backend"],
    links: { repo: "https://github.com/utkarsh-iitbhu/Inception-analyser" },
  },
  {
    slug: "us-visa-mlops",
    title: "US visa approval prediction",
    kind: "personal",
    year: 2024,
    period: "Sep 2024",
    summary:
      "An end-to-end MLOps project that predicts US visa approvals, from data validation and drift checks to CI/CD and deployment on AWS.",
    built: [
      "Pipeline stages for ingestion, validation, transformation, training, evaluation and model promotion.",
      "Data drift reports with Evidently.",
      "XGBoost and tree-based models tuned with grid search.",
      "CI/CD with GitHub Actions and Docker, serving from AWS EC2 with artifacts on S3.",
    ],
    stack: [
      "Python",
      "XGBoost",
      "Evidently",
      "FastAPI",
      "Docker",
      "GitHub Actions",
      "AWS EC2",
      "AWS S3",
    ],
    tags: ["MLOps", "ML", "Infra"],
    links: { repo: "https://github.com/utkarsh-iitbhu/USA-visa-mlops" },
  },
  {
    slug: "proposal-generator",
    title: "Project proposal generator",
    kind: "personal",
    year: 2024,
    period: "Aug – Sep 2024",
    summary:
      "Drafts detailed project proposals, feature lists and cost breakdowns from a short brief using Gemini.",
    built: [
      "A Flask app with LangChain prompt chains that return structured JSON proposals.",
    ],
    stack: ["Python", "Flask", "LangChain", "Gemini"],
    tags: ["LLMs"],
    links: { repo: "https://github.com/utkarsh-iitbhu/no-agency-draft" },
  },
  {
    slug: "chat-with-sql",
    title: "Chat with a SQL database",
    kind: "personal",
    year: 2024,
    period: "Aug 2024",
    summary:
      "Ask a database questions in plain English: a LangChain SQL agent on Groq writes and runs the queries.",
    built: [
      "A Streamlit chat UI over a LangChain SQL agent with streamed reasoning.",
    ],
    stack: ["Python", "LangChain", "Groq", "SQLite", "Streamlit"],
    tags: ["LLMs", "Agents", "Data"],
    links: { repo: "https://github.com/utkarsh-iitbhu/SQL-CodeHelp" },
  },
  {
    slug: "mlops-practice",
    title: "Production ML practice",
    kind: "personal",
    year: 2024,
    period: "Jul – Nov 2024",
    summary:
      "Small repos that each practise one production-ML habit: pipeline structure, packaging, data versioning, experiment tracking, serving and CI/CD.",
    built: [
      "Modular training pipelines with config, entity and component layers.",
      "Poetry packaging, DVC with DagsHub, MLflow tracking, FastAPI serving and a CI/CD deployment to AWS.",
    ],
    stack: [
      "Python",
      "Poetry",
      "DVC",
      "DagsHub",
      "MLflow",
      "FastAPI",
      "GitHub Actions",
      "AWS",
    ],
    tags: ["MLOps"],
    related: [
      {
        label: "housereg-cicd-aws",
        href: "https://github.com/utkarsh-iitbhu/housereg-cicd-aws",
      },
      {
        label: "titanic-automate",
        href: "https://github.com/utkarsh-iitbhu/titanic-automate",
      },
      {
        label: "poetry-titanic",
        href: "https://github.com/utkarsh-iitbhu/poetry-titanic",
      },
      {
        label: "mlflow-dvc-classification-tf",
        href: "https://github.com/utkarsh-iitbhu/mlflow-dvc-classification-tf",
      },
      {
        label: "dvc-dagshub-setup",
        href: "https://github.com/utkarsh-iitbhu/dvc-dagshub-setup",
      },
      {
        label: "FastAPI-demo",
        href: "https://github.com/utkarsh-iitbhu/FastAPI-demo",
      },
    ],
  },
  {
    slug: "medical-chatbot",
    title: "Medical chatbot",
    kind: "personal",
    year: 2024,
    period: "May – Jun 2024",
    summary:
      "Answers medical questions from a reference book with RAG, remembers the conversation, and falls back to web search when the book has no answer.",
    built: [
      "Retrieval over OpenAI embeddings stored in Pinecone.",
      "Conversation memory, so follow-up questions work without repeating context.",
      "A SerpAPI agent that searches the web when retrieval comes back empty.",
    ],
    stack: ["Python", "Flask", "LangChain", "OpenAI", "Pinecone", "SerpAPI"],
    tags: ["RAG", "Agents", "LLMs"],
    links: {
      repo: "https://github.com/utkarsh-iitbhu/Medical-chatbot-RAG-Langchain-Agents",
    },
  },
  {
    slug: "mcq-generator",
    title: "MCQ generator",
    kind: "personal",
    year: 2024,
    period: "Jun 2024",
    summary:
      "Generates multiple-choice questions from a PDF or text file, with a review of how hard each question is.",
    built: [
      "LangChain chains that write questions and then critique their difficulty.",
    ],
    stack: ["Python", "LangChain", "OpenAI", "Streamlit"],
    tags: ["LLMs"],
    links: {
      repo: "https://github.com/utkarsh-iitbhu/MCQ-Generator-Langchain-OpenAI",
    },
  },
  {
    slug: "memor-ai",
    title: "Memor.AI",
    kind: "team",
    year: 2023,
    period: "Jan – Mar 2023",
    summary:
      "An ed-tech app for active recall, built for Inter-IIT: spaced repetition, flashcards, summaries and question answering.",
    built: [
      "The spaced-repetition, BERT-based generation, summarisation, similarity and question-answering features.",
      "Deployed the Django backend on Heroku for the Flutter app, and made the pitch deck.",
    ],
    stack: ["Python", "Django", "BERT", "Transformers", "Flutter", "Heroku"],
    tags: ["ML", "Backend"],
    links: {
      repo: "https://github.com/utkarsh-iitbhu/AI-Peer-EdTech",
      video: "https://www.youtube.com/watch?v=qk54SFoU4wk",
    },
  },
  {
    slug: "crack-detection",
    title: "Concrete crack detection",
    kind: "team",
    year: 2023,
    period: "Jan 2023",
    summary:
      "Team entry for the L&T EduTech hackathon at Shaastra, IIT Madras. Filtering and morphology to clean noisy images, then a CNN classifier that scored an F1 of 1.0.",
    built: [
      "Bilateral filtering and morphological opening to remove concrete texture while keeping crack edges.",
      "Grayscale conversion and augmentation before training the classifier.",
    ],
    stack: ["Python", "OpenCV", "TensorFlow"],
    tags: ["Vision", "ML"],
    links: {
      repo: "https://github.com/utkarsh-iitbhu/IIT-Madras-ML-Crack-Detection",
    },
  },
  {
    slug: "blogify",
    title: "Blogify 360",
    kind: "personal",
    year: 2023,
    period: "Jul 2023",
    summary:
      "A full-stack MERN blog with authentication, Redux state and image uploads.",
    built: [
      "React front end with React Router and Redux, Express and MongoDB API, secure auth and file uploads.",
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "Redux"],
    tags: ["Frontend", "Backend"],
    links: { repo: "https://github.com/utkarsh-iitbhu/Blogify360-with-MERN" },
  },
  {
    slug: "anime-vae-gan",
    title: "Anime faces with VAE-GAN",
    kind: "personal",
    year: 2022,
    period: "Sep – Oct 2022",
    summary:
      "Generates new anime-style character faces with a variational autoencoder and a DCGAN, served through FastAPI.",
    built: [
      "VAE and DCGAN models in PyTorch, trained on a diverse set of anime faces, with a FastAPI demo.",
    ],
    stack: ["Python", "PyTorch", "FastAPI", "Jinja"],
    tags: ["ML", "Vision"],
    links: {
      repo: "https://github.com/utkarsh-iitbhu/Synthetic-Serendipity-EnigmaticAnimeVAE-GAN",
    },
  },
  {
    slug: "mami-semeval",
    title: "Misogyny detection in memes",
    kind: "personal",
    year: 2022,
    period: "Jan 2022",
    summary:
      "An approach for SemEval-2022 Task 5 (MAMI): detecting misogyny in memes from the image and the caption together.",
    built: [
      "The approach, architecture and write-up for a multimodal classifier.",
    ],
    stack: ["Multimodal ML", "NLP", "Computer vision"],
    tags: ["ML", "Vision"],
    links: { repo: "https://github.com/utkarsh-iitbhu/MAMI_Sem_Eval" },
  },
  {
    slug: "missing-data-imputation",
    title: "Recovering missing time-series data",
    kind: "personal",
    year: 2021,
    period: "2021",
    summary:
      "Research on a sequence-to-sequence imputation model that fills gaps in time series, trained on samples from a sliding window.",
    built: [
      "The seq2seq imputation model and the sliding-window sampler for training data.",
    ],
    stack: ["Python", "Seq2seq", "Time series"],
    tags: ["ML"],
    links: {
      slides:
        "https://docs.google.com/presentation/d/1YxHI6YyLK5cazmjOTId9HAcPmz_hsD_tdOZVJKdKbE4/edit?usp=sharing",
    },
  },
  {
    slug: "early-ml",
    title: "Early ML projects",
    kind: "personal",
    year: 2021,
    period: "2021 – 2022",
    summary:
      "Where I started: classic ML and first neural networks, from recommenders and spam filters to depth estimation with an existing vision transformer.",
    built: [
      "Movie recommender, traffic-sign CNN, email spam filter, sentiment classifier, breast-cancer and price-prediction networks, SVM, tree and KNN studies, and a run of the DPT model for monocular depth.",
    ],
    stack: ["Python", "scikit-learn", "TensorFlow", "Keras"],
    tags: ["ML"],
    related: [
      {
        label: "Movie recommender",
        href: "https://github.com/utkarsh-iitbhu/Movie_Recommender_Systems",
      },
      {
        label: "Traffic signs CNN",
        href: "https://github.com/utkarsh-iitbhu/Traffic_Sign_Detection_Using_CNN_Classifier",
      },
      {
        label: "Email spam classifier",
        href: "https://github.com/utkarsh-iitbhu/NLP_Email_Spam_Classifier",
      },
      {
        label: "Sentiment analysis",
        href: "https://github.com/utkarsh-iitbhu/Sentimental-Analysis",
      },
      {
        label: "Breast cancer classifier",
        href: "https://github.com/utkarsh-iitbhu/Breast-Cancer-Classification_using_Neural-Network-Binary_Classification",
      },
      {
        label: "Price prediction",
        href: "https://github.com/utkarsh-iitbhu/Neural_Network_Regression_Price_Prediction",
      },
      {
        label: "SVM and grid search",
        href: "https://github.com/utkarsh-iitbhu/Grid-Search_and_Support-Vector-Machines_Implementation",
      },
      {
        label: "Decision trees vs random forests",
        href: "https://github.com/utkarsh-iitbhu/Comparision_between_Decision-Trees_and_Random-Forests-",
      },
      {
        label: "KNN tuning",
        href: "https://github.com/utkarsh-iitbhu/Improvising_K-Nearest-Neighbors_with_Parameter_Tuning",
      },
      {
        label: "Monocular depth (DPT)",
        href: "https://github.com/utkarsh-iitbhu/Depth-Estimation-in-monocular-image",
      },
    ],
  },
];

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const kindLabel: Record<Project["kind"], string> = {
  client: "Client work",
  product: "Open-source product",
  personal: "Personal project",
  team: "Team project",
};
