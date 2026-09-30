import type { Project } from "./types";

/**
 * All projects, newest first within each group. `featured` sets the order of
 * "Selected work" on the home page; everything else appears in the index.
 * Client code is private, so client projects describe the work without links.
 */
export const projects: Project[] = [
  // ─── Work at RemoteDesk and Publicis Sapient ───────────────────────────────────
  {
    slug: "efforti",
    title: "Efforti",
    client: "RemoteDesk",
    kind: "work",
    year: 2026,
    period: "Jun 2026 – now",
    summary:
      "A multi-tenant agentic B2B SaaS platform. I'm its technical lead, responsible for architecture, CI/CD and release quality across four backend services.",
    role: "Technical lead. I introduced the feature → dev → staging → production promotion model the team ships through.",
    context:
      "Efforti runs AI agents for many companies at once, so every feature has to answer three questions: can one tenant ever see another's data, who pays for each model call, and what happens when a model misbehaves.",
    built: [
      "Workspace-level tenant isolation with a per-workspace RBAC model, then an adversarial security audit that found cross-tenant data-leak paths; each one was fixed and locked with a regression test.",
      "The credits and metering system: an append-only ledger, per-tenant quotas and Stripe billing. LLM metering now writes straight to the database, removing a network hop per billable call and closing a fail-open billing gap.",
      "The conversational agent runtime on LangChain with Claude and OpenAI, with fail-closed limits on tokens, time and recursion, and a fix for a prompt-cache bug that re-billed 23k static tokens on every turn.",
      "Faster in-chat document search: EXPLAIN showed 200 ms of a 218 ms query going to rank parsing rather than the index scan, so the search vector now lives in a generated column.",
      "A WhatsApp Business channel with HMAC-SHA256 webhook verification, blind-index lookup over encrypted phone numbers and a 24-hour-window state machine that collapses pending items into one notification.",
    ],
    outcome: [
      "Document search went from 407 ms to 27 ms, 93% faster.",
      "Cross-tenant leak paths found in the audit are fixed and covered by regression tests.",
    ],
    stack: [
      "Python",
      "Django / DRF",
      "FastAPI",
      "Celery",
      "PostgreSQL",
      "LangChain",
      "Claude",
      "OpenAI",
      "Stripe",
      "WhatsApp Cloud API",
      "GCP",
    ],
    tags: ["Agents", "LLMs", "Backend", "Infra"],
    flow: [
      ["Web app", "WhatsApp"],
      "Django + FastAPI",
      "Agent runtime",
      ["Claude", "OpenAI", "Document search"],
      "Credits ledger",
    ],
    flowNote:
      "Four services on GCP. Every workspace is isolated, and every billable model call is metered.",
    privateCode: true,
    featured: 1,
  },
  {
    slug: "audience-segmentation",
    title: "Audience segmentation platform",
    client: "Publicis Sapient",
    kind: "work",
    year: 2025,
    period: "Oct 2024 – Jun 2026",
    summary:
      "APIs and SDKs that let marketing teams build audience segments from large customer datasets.",
    built: [
      "15+ REST endpoints for audience segmentation, with asynchronous processing on Celery and Redis.",
      "A reusable Python SDK with 10+ data connectors.",
      "A PySpark SDK for distributed segmentation over big data, with job scheduling.",
      "The Kubernetes deployment architecture, with Docker images and GitLab CI/CD.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Celery",
      "Redis",
      "PySpark",
      "Docker",
      "Kubernetes",
      "GitLab CI",
    ],
    tags: ["Backend", "Data", "Infra"],
    privateCode: true,
  },
  {
    slug: "audience-to-sql",
    title: "Natural language to SQL for audiences",
    client: "Publicis Sapient, for a consumer-goods client",
    kind: "work",
    year: 2025,
    period: "2025",
    summary:
      "Marketers describe an audience in plain English and get back the SQL that selects it from the client's customer data.",
    role: "Led the development.",
    built: [
      "An LLM step that breaks the description into segments and tags each one, such as age, gender or geography.",
      "Hybrid column search that combines vector similarity with retrieval over the schema, followed by an LLM pass that picks the right columns and explains why.",
      "Joins resolved over a graph of the schema, and SQL WHERE conditions with AND/OR logic for each segment.",
      "Human feedback built into the loop, and a modular FastAPI library with a Streamlit front end.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "LangChain",
      "OpenAI",
      "Milvus",
      "PostgreSQL",
      "Streamlit",
    ],
    tags: ["LLMs", "RAG", "Data"],
    flow: [
      "Audience in plain English",
      "LLM segments + tags",
      "Hybrid column search",
      "Join graph",
      "SQL",
    ],
    flowNote:
      "Built at Publicis Sapient for a consumer-goods client, with human feedback as part of the loop.",
    privateCode: true,
    featured: 2,
  },
  {
    slug: "text-to-video-research",
    title: "Text-to-video inference research",
    client: "Publicis Sapient",
    kind: "work",
    year: 2025,
    period: "2025",
    summary:
      "Compared 10+ text-to-video models and made generation cheaper to run.",
    built: [
      "Researched and compared 10+ text-to-video models.",
      "Optimised inference with Flash Attention 2, tiled VAE decoding and quantization.",
    ],
    outcome: ["Cut the memory footprint by 47%."],
    stack: ["Python", "PyTorch", "Flash Attention 2", "Quantization"],
    tags: ["ML", "Vision"],
    privateCode: true,
  },
  {
    slug: "warehouse-optimisation",
    title: "Warehouse location optimisation",
    client: "Publicis Sapient",
    kind: "work",
    year: 2023,
    period: "May – Jul 2023",
    summary:
      "An internship project that chooses where to put warehouses by clustering customers and solving a cost-minimising facility model.",
    role: "Built during my data science internship.",
    built: [
      "Customer clustering with k-means and a Lloyd's algorithm variant that optimises total cost.",
      "A PuLP facility-location model with capacity constraints and capacity metrics per site.",
      "A Streamlit app with Folium maps of customer density and cluster assignments.",
      "Docker packaging and deployment to Kubernetes through GitLab CI.",
    ],
    outcome: [
      "Improved the delivery chain's objective by 3.1% and overall efficiency by 2.1%.",
    ],
    stack: [
      "Python",
      "scikit-learn",
      "PuLP",
      "Streamlit",
      "Folium",
      "Docker",
      "Kubernetes",
      "GitLab CI",
    ],
    tags: ["ML", "Data", "Infra"],
    privateCode: true,
  },

  // ─── Client, freelance and open-source work ────────────────────────────────────
  {
    slug: "alishan-catalogue",
    title: "Plywood catalogue with image search",
    client: "Alishan Ply, via Kuzushi Labs",
    kind: "client",
    year: 2026,
    period: "Jan – Apr 2026",
    summary:
      "Staff photograph a plywood sheet and describe it by voice; the system catalogues it, and anyone can later find it by photo, colour or a plain-language search.",
    role: "Built the backend on my own (all 57 commits) and wrote 25 of the admin app's 36 commits.",
    context:
      "A plywood maker's catalogue of 270+ products is organised by lot codes and veneer types. The system had to capture new products quickly from photos and make the whole catalogue searchable by what the products look like.",
    built: [
      "A FastAPI backend with Celery and Redis workers, S3 or MinIO storage, Alembic migrations, JWT auth and role-based access.",
      "Ingestion from a photo and a voice note: Whisper transcribes the note, and a Gemini or OpenAI vision model extracts structured product details using versioned prompt templates.",
      "Bulk ingestion with duplicate detection, retries and rate limiting.",
      "CLIP embeddings for images and text in pgvector, and a hybrid search where an LLM turns the query into SQL filters (lot code, veneer class) and results are ranked by visual similarity.",
      "The Next.js admin's role-based access, prompt template editor, ingestion flow and product audit trail.",
      "Deployment on Render, later moved to a VPS behind an API gateway with PM2.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Celery",
      "Redis",
      "PostgreSQL",
      "pgvector",
      "CLIP",
      "OpenAI Whisper",
      "Gemini",
      "MinIO / S3",
      "Next.js 16",
      "TypeScript",
    ],
    tags: ["LLMs", "Vision", "Backend", "Frontend"],
    flow: [
      ["Product photo", "Voice note"],
      ["Vision LLM", "Whisper"],
      ["CLIP embeddings", "Product details"],
      "Postgres + pgvector",
      "Hybrid search",
    ],
    flowNote:
      "Search turns a plain-language query into SQL filters with an LLM, then ranks the matches by CLIP similarity.",
    privateCode: true,
    featured: 3,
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
    featured: 4,
  },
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
  {
    slug: "license-data-extraction",
    title: "License agreement data extraction",
    client: "Upwork client",
    kind: "client",
    year: 2025,
    period: "Nov 2024 – Apr 2025",
    summary:
      "Pulled licensor and licensee details out of license agreements, including scanned ones, and matched the companies to FDA product approvals.",
    role: "Sole developer.",
    built: [
      "Text extraction from digital PDFs with PDFMiner, scanned documents with Tesseract OCR, and web pages with Beautiful Soup.",
      "Entity extraction for licensors, licensees and their addresses with a fine-tuned BERT model and LLM prompts, backed up by regex for addresses and dates.",
      "A two-pass fill: build a reference dictionary of every licensor and licensee, then use it to complete missing fields in other rows.",
      "Matching of companies to FDA 510(k) and PMA product records, delivered as cleaned, validated CSV datasets.",
    ],
    stack: [
      "Python",
      "Tesseract OCR",
      "PDFMiner",
      "BERT",
      "LLM prompting",
      "pandas",
      "Regex",
    ],
    tags: ["LLMs", "Data", "ML"],
    privateCode: true,
  },

  // ─── Personal and team projects ────────────────────────────────────────────────
  {
    slug: "citypulse",
    title: "CityPulse",
    kind: "team",
    year: 2025,
    period: "Jul – Aug 2025",
    summary:
      "Spots traffic incidents in Bengaluru camera footage with YOLO, then has a chain of Google ADK agents assess, verify and report them.",
    role: "Built with Yashika Malhotra. I wrote 15 of the 32 commits: the YOLO detection, the agent skeleton, alerts, storage and the frontend flow. Yashika wrote most of the ADK agents.",
    context:
      "A detection alone doesn't tell a traffic control room what to do. CityPulse adds context from history, the web and the weather, checks its own conclusion, and only then sends alerts.",
    built: [
      "The first YOLO11 detection pipeline over traffic footage, including the labelled output the critic agent reviews.",
      "The skeleton of the multi-agent system and its architecture: critic, router, parallel analysis agents, evaluator, judge and action agents.",
      "Incident alerts, agent callbacks and Google Cloud Storage for detection media.",
      "The frontend flow that shows detections and the agents' verdicts.",
    ],
    stack: [
      "Python",
      "Google ADK",
      "Gemini 2.5 Flash",
      "YOLO11 (Ultralytics)",
      "OpenCV",
      "FastAPI",
      "Google Cloud Run",
      "Google Cloud Storage",
      "Docker",
    ],
    outcome: [
      "97% accuracy on real-time incident detection.",
      "Runs as a Dockerized FastAPI service on Google Cloud Run with CI/CD, and has produced 1,000+ automated incident reports with real-time notifications.",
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
    featured: 5,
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
  },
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
    slug: "echocardiogram-analysis",
    title: "Echocardiogram analysis",
    kind: "personal",
    year: 2024,
    period: "Dec 2024",
    summary:
      "Segments the heart's left ventricle in ultrasound images to estimate ejection fraction, with a RAG chatbot for follow-up questions.",
    built: [
      "U-Net segmentation of two-chamber echocardiograms from the CAMUS dataset, in Keras and PyTorch.",
      "An ejection-fraction estimate from the segmented ventricle.",
      "A Streamlit app with segmentation and chatbot pages; the chatbot answers from medical references in Pinecone.",
      "Docker Compose setup for the app.",
    ],
    stack: [
      "Python",
      "U-Net",
      "Keras",
      "PyTorch",
      "LangChain",
      "OpenAI",
      "Pinecone",
      "Streamlit",
      "Docker",
    ],
    tags: ["Vision", "ML", "RAG"],
    privateCode: true,
  },
  {
    slug: "farmers-app",
    title: "Farmer's one-stop app",
    kind: "team",
    year: 2024,
    period: "Nov 2024 – Feb 2025",
    summary:
      "Helps farmers with climate and crop data, plant-disease detection from a leaf photo with suggested remedies, and full agricultural reports.",
    role: "Five-person team. I set up the project, built the app's pages and styling, and packaged it with Docker.",
    built: [
      "The Streamlit app structure, pages and styling.",
      "Docker image and deployment setup.",
    ],
    stack: ["Python", "Streamlit", "TensorFlow", "Docker", "AWS"],
    tags: ["ML", "Vision"],
    privateCode: true,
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
    title: "VisaXpert MLOps system",
    kind: "personal",
    year: 2024,
    period: "Aug – Oct 2024",
    summary:
      "An end-to-end MLOps project that predicts US visa approvals, from data validation and drift checks to CI/CD and deployment on AWS.",
    built: [
      "Pipeline stages for ingestion, validation, transformation, training, evaluation and model promotion.",
      "Data drift reports with Evidently.",
      "XGBoost and tree-based models tuned with grid search.",
      "CI/CD with GitHub Actions and Docker, serving from AWS EC2 with artifacts on S3.",
    ],
    outcome: [
      "95.3% accuracy across 100,000+ records, and 12% better than the first model after data exploration and tuning.",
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
      demo: "https://drive.google.com/file/d/1n5UrhL2EOMOGEAYQf3yExPq6yStutlNw/view?usp=drive_link",
      slides:
        "https://drive.google.com/file/d/15DorO1BWcluRtvGeBtyC_Z2VjrnSxZYE/view?usp=drive_link",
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
  work: "Work project",
  product: "Open-source product",
  personal: "Personal project",
  team: "Team project",
};
