export const profile = {
  name: "Utkarsh Kumar Sahu",
  firstName: "Utkarsh",
  role: "AI & backend engineer",
  location: "India",
  email: "utkarsh.bhuiit@gmail.com",
  resume: "/resume.pdf",
  links: {
    github: "https://github.com/utkarsh-iitbhu",
    linkedin: "https://www.linkedin.com/in/utkarshkumarsahu/",
    x: "https://x.com/UtkarshKum73665",
  },

  /** The line under the name in the hero. */
  headline:
    "I build the backend under AI products: retrieval pipelines, agent workflows, and the queues, clusters and CI that keep them running.",

  /** About section, one paragraph per entry. */
  about: [
    "I studied at IIT (BHU) Varanasi and started out in machine learning: forecasting at Univ.AI, object detection at TMLC, supply-chain optimisation at Publicis Sapient and RLHF data work at Scale AI.",
    "Since 2025 I've worked as a freelance AI and backend engineer. For Zodiaq I built an LLM pipeline and deployed it on Azure Kubernetes. For Kuzushi Labs I shipped the deployment and CRM integration of AIScribe, a call-recording product for real-estate agents. I also wrote the backend and Chrome extension for RememberMyContext.",
    "Most of my commits are the unglamorous half of AI work: retries, worker heartbeats, deployment manifests, migrations and the documentation that lets the next engineer take over.",
  ],

  /**
   * Current status, shown in the hero and used by the assistant.
   * Leave null to hide it. Example: "Open to full-time roles from November 2026".
   */
  availability: null as string | null,
} as const;

export type Profile = typeof profile;
