import type { EducationEntry, Highlight, SkillGroup } from "./types";

export const education: EducationEntry[] = [
  {
    slug: "iit-bhu",
    school: "Indian Institute of Technology (BHU), Varanasi",
    degree: "B.Tech, Ceramic Engineering",
    period: "2020 – 2024",
    detail: "CGPA 8.17",
  },
];

export const highlights: Highlight[] = [
  {
    slug: "umeed",
    title: "ML and AI instructor, Umeed Foundation",
    detail:
      "Led a 15-day hands-on programme for college students covering Python, machine learning, deep learning, NLP, computer vision and applied statistics.",
    link: "https://drive.google.com/file/d/14tUIUmUFe_0JJeBbgc5iS_Qd3yf4LN15/view?usp=sharing",
  },
  {
    slug: "python-talk",
    title: "Intro to Python, live for GDSC",
    detail:
      "A 2.5-hour live tutorial covering 30 topics for the Google Developer Student Club. 3,000+ views on YouTube.",
    link: "https://www.youtube.com/watch?v=-XQxJSCjh40",
  },
  {
    slug: "gpt-neo-demo",
    title: "Code generation with GPT-Neo",
    detail:
      "A walkthrough of generating code from comments and commands with the 1.3B-parameter GPT-Neo model.",
    link: "https://www.youtube.com/watch?v=9oxwWp9TsmE&t=10s",
  },
  {
    slug: "cops",
    title: "Technical events head, COPS (IG), IIT (BHU)",
    detail: "Ran hackathons, workshops and events for first-year students.",
    year: "2022 – 2023",
  },
  {
    slug: "cntrl-shift",
    title: "Hackathon moderator, Cntrl Shift Intelligence",
    detail: "Organised and mentored a three-day hackathon hosted on Kaggle.",
    year: "2022",
  },
];

export const skills: SkillGroup[] = [
  {
    name: "AI and agents",
    items: [
      "LLMs",
      "Agents",
      "RAG",
      "LangChain",
      "Google ADK",
      "Claude",
      "OpenAI and Azure OpenAI",
      "Gemini",
      "pgvector, Pinecone and Milvus",
      "PEFT and SFT fine-tuning",
    ],
  },
  {
    name: "Backend and architecture",
    items: [
      "Python",
      "Django and DRF",
      "FastAPI",
      "Celery and Redis",
      "PostgreSQL",
      "System design (HLD and LLD)",
      "Multi-tenant SaaS",
      "Distributed systems",
      "AppSec",
      "Stripe",
    ],
  },
  {
    name: "Infrastructure",
    items: [
      "Docker",
      "Kubernetes",
      "GitLab CI and GitHub Actions",
      "GCP",
      "Azure",
      "AWS",
      "Grafana and Loki",
      "Nginx",
    ],
  },
  {
    name: "Data and ML",
    items: [
      "SQL",
      "PySpark",
      "dbt and Snowflake",
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "XGBoost",
      "YOLO",
      "MLflow",
    ],
  },
  {
    name: "Also",
    items: ["C++", "TypeScript", "Next.js", "React", "pytest", "Streamlit"],
  },
];
