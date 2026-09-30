import type { Role } from "./types";

/** Newest first. */
export const experience: Role[] = [
  {
    slug: "remotedesk",
    org: "RemoteDesk",
    title: "AI engineer",
    period: "Jun 2026 – now",
    summary:
      "Technical lead for Efforti, a multi-tenant agentic B2B SaaS platform, owning architecture, CI/CD and release quality across a four-service backend on GCP.",
    points: [
      "Introduced the feature, dev, staging and production promotion model the team ships through.",
      "Cut in-chat document search from 407 ms to 27 ms (93%) by storing the search vector as a generated column, after EXPLAIN showed rank parsing, not the index scan, was the cost.",
      "Designed workspace-level tenant isolation with per-workspace RBAC, then led an adversarial security audit; every cross-tenant leak path it found is fixed and regression-tested.",
      "Built the credits and metering system (append-only ledger, per-tenant quotas, Stripe) and moved LLM metering into the database, closing a fail-open billing gap.",
      "Engineered the agent runtime on LangChain with Claude and OpenAI, with fail-closed token, timeout and recursion limits, and fixed a prompt-cache bug that re-billed 23k static tokens every turn.",
      "Architected a WhatsApp Business channel with HMAC-SHA256 webhook verification and blind-index lookup over encrypted phone numbers.",
    ],
    stack: [
      "Django / DRF",
      "FastAPI",
      "Celery",
      "PostgreSQL",
      "LangChain",
      "GCP",
      "Stripe",
    ],
  },
  {
    slug: "publicis-sapient-senior",
    org: "Publicis Sapient",
    title: "Senior associate data scientist",
    period: "Oct 2024 – Jun 2026",
    summary:
      "Built audience-segmentation services and led natural-language-to-SQL work for a consumer-goods client.",
    points: [
      "Built and deployed 15+ REST endpoints for audience segmentation with asynchronous processing on Celery and Redis, plus a reusable Python SDK spanning 10+ data connectors.",
      "Engineered the Kubernetes deployment architecture with Docker and GitLab CI/CD, and a PySpark SDK for distributed segmentation with job scheduling.",
      "Led NL2SQL development for a consumer-goods client: graph-based joins, hybrid vector search, LLM orchestration and human feedback.",
      "Researched text-to-video generation across 10+ models and cut inference memory by 47% with Flash Attention 2, tiled VAE and quantization.",
      "Fine-tuned small language models with PEFT and SFT on medical Q&A and code-search data, improving ROUGE scores and latency.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Celery",
      "PySpark",
      "Kubernetes",
      "GitLab CI",
      "LangChain",
    ],
  },
  {
    slug: "freelance",
    org: "Freelance",
    title: "AI & backend engineer",
    period: "2024 – 2026",
    location: "Remote, alongside full-time work",
    summary:
      "LLM backends, integrations and deployments for startups and small teams.",
    points: [
      "Kuzushi Labs: shipped the deployment and CRM integration of AIScribe, and built the backend of a plywood catalogue with CLIP image search and voice-note ingestion.",
      "RememberMyContext: wrote the backend and Chrome extension of an open-source context manager for AI assistants.",
      "Also built an LLM astrology API on Azure Kubernetes, license-agreement data extraction for an Upwork client, and features for a legal-tech startup.",
    ],
    stack: [
      "FastAPI",
      "Celery",
      "PostgreSQL",
      "pgvector",
      "Kubernetes",
      "Next.js",
    ],
  },
  {
    slug: "scale-ai",
    org: "Scale AI",
    title: "AI trainer",
    period: "Feb – May 2024",
    location: "Remote",
    summary: "Worked on RLHF to improve how chatbots answer.",
    points: [
      "Developed RLHF strategies to make chatbot responses more accurate and useful.",
      "Applied quality-control practices so task output stayed precise and consistent.",
    ],
    stack: ["LLMs", "RLHF", "Prompt design"],
  },
  {
    slug: "publicis-sapient",
    org: "Publicis Sapient",
    title: "Data scientist",
    period: "May – Jul 2023",
    location: "Bengaluru",
    summary:
      "Optimised warehouse locations and delivery routes for a supply chain.",
    points: [
      "Built clustering and PuLP optimisation models to choose warehouse facility locations.",
      "Solved inventory and route optimisation for the delivery chain, improving the objective by 3.1%.",
      "Deployed the models with Docker as service pods on an AWS Kubernetes cluster, improving efficiency by 2.1%.",
    ],
    stack: [
      "Python",
      "PuLP",
      "Operations research",
      "Docker",
      "Kubernetes",
      "AWS",
      "Streamlit",
    ],
    proof:
      "https://drive.google.com/file/d/1oBrPQhRraRcCQ4s7PY_XDKyw7hs369sf/view?usp=drive_link",
  },
  {
    slug: "tmlc",
    org: "TMLC",
    title: "Deep learning engineer",
    period: "Dec 2022 – Feb 2023",
    location: "Pune",
    summary: "Detected and counted birds in CCTV footage.",
    points: [
      "Trained YOLOv5, v7 and v8 detectors on 100+ CCTV feeds and raised accuracy by 7.8% with feature pyramid networks.",
      "Sped up inference by 80 fps and deployed the model on AWS EC2.",
      "Built Streamlit dashboards for detections and the intervals between them.",
    ],
    stack: ["YOLO", "TensorFlow", "Roboflow", "AWS EC2", "Streamlit"],
    proof:
      "https://drive.google.com/file/d/16fut2WEceDPIY6uvlw9Mbz1bqGljeW6E/view?usp=sharing",
  },
  {
    slug: "univ-ai",
    org: "Univ.AI",
    title: "Machine learning engineer",
    period: "Oct – Dec 2021",
    location: "Mumbai",
    summary: "Forecast phone sales and ran a student ML hackathon.",
    points: [
      "Scraped and assembled a phone-sales dataset with Octoparse; forecasts reached a MAPE of 0.029.",
      "Compared statistical, ARIMA, LSTM and XGBoost forecasts, reaching 97.31% accuracy.",
      "Organised an ML hackathon for 250+ students and ran its leaderboard.",
    ],
    stack: ["Time series", "ARIMA", "LSTM", "XGBoost", "Octoparse"],
    proof:
      "https://drive.google.com/file/d/1l23SvUVxbth-zxNje3mggVyWogsh-sB9/view?usp=sharing",
  },
];
