import type { Role } from "./types";

/** Newest first. */
export const experience: Role[] = [
  {
    slug: "freelance",
    org: "Freelance",
    title: "AI & backend engineer",
    period: "2024 – now",
    location: "Remote",
    summary:
      "LLM pipelines, backend services and deployments for early-stage products.",
    points: [
      "Zodiaq: built an astrology API whose Celery workers run parallel LLM stages on Azure OpenAI, and deployed it on Azure Kubernetes with autoscaling and GitHub Actions.",
      "Kuzushi Labs: deployed AIScribe (FastAPI, Celery, Redis, MinIO, Nginx) and connected it to the Kintone CRM through webhooks. Built the backend of a plywood catalogue with CLIP image search, Whisper voice notes and LLM-extracted product details, plus most of its admin app.",
      "RememberMyContext: wrote the encrypted, versioned context API in FastAPI and the Chrome extension that inserts context into ChatGPT, Claude and Gemini.",
      "Legal-tech startup: added document translation, agreement drafting and API docs to an Express and LangChain backend.",
      "Upwork client: extracted licensor and licensee data from license agreements with OCR, BERT and LLM prompts, and matched the companies to FDA product approvals.",
    ],
    stack: [
      "FastAPI",
      "Celery",
      "Kubernetes",
      "Azure",
      "PostgreSQL",
      "pgvector",
      "LangChain",
      "Next.js",
    ],
  },
  {
    slug: "bodhiecg",
    org: "BodhiECG",
    title: "Intern",
    period: "2026",
    summary:
      "Six-week internship on the Bodhi Enterprise Context Graph, a semantic knowledge graph for company data.",
    points: [
      "Built semantic extraction and entity resolution across the structured, semi-structured and unstructured ingestion pipelines.",
      "Wrote the system's technical documentation and a future-scope roadmap.",
    ],
    stack: ["Knowledge graphs", "Entity resolution", "LLM extraction"],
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
