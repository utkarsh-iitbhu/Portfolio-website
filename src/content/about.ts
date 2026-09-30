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
    name: "LLMs and agents",
    items: [
      "RAG",
      "LangChain",
      "Google ADK",
      "Pinecone",
      "pgvector",
      "OpenAI and Azure OpenAI",
      "Anthropic",
      "Gemini",
      "LoRA and PEFT fine-tuning",
      "Hugging Face",
    ],
  },
  {
    name: "Backend",
    items: [
      "Python",
      "FastAPI",
      "Celery",
      "RabbitMQ",
      "Redis",
      "PostgreSQL",
      "MongoDB",
      "Node.js and Express",
      "Django",
      "Flask",
    ],
  },
  {
    name: "Infrastructure",
    items: [
      "Docker",
      "Kubernetes (AKS)",
      "GitHub Actions",
      "Azure",
      "AWS (EC2, S3)",
      "Nginx",
      "MinIO",
      "PM2",
    ],
  },
  {
    name: "Data and ML",
    items: [
      "dbt",
      "Snowflake",
      "SQL",
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "XGBoost",
      "YOLO",
      "MLflow",
      "DVC",
    ],
  },
  {
    name: "Frontend",
    items: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Streamlit"],
  },
];
