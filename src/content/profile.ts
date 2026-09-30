export const profile = {
  name: "Utkarsh Kumar Sahu",
  firstName: "Utkarsh",
  role: "AI engineer",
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
    "I build AI products end to end: the agents and retrieval, and the multi-tenant backend, billing and security they run on.",

  /** About section, one paragraph per entry. */
  about: [
    "I'm an AI engineer at RemoteDesk, where I'm the technical lead for Efforti, a multi-tenant agentic SaaS platform. I own its architecture, CI/CD and release quality, from tenant isolation and billing to the agent runtime itself.",
    "Before that I spent almost two years at Publicis Sapient as a senior associate data scientist, building audience-segmentation APIs and SDKs on Kubernetes and leading natural-language-to-SQL work for a consumer-goods client. Earlier I did machine learning at Univ.AI, TMLC and Scale AI, and studied at IIT (BHU) Varanasi.",
    "Alongside full-time work I take on freelance builds, mostly LLM backends and deployments. I also teach: I ran a 15-day ML programme for the Umeed Foundation and gave a Python session for GDSC that has 3,000+ views.",
  ],

  /**
   * Current status, shown in the hero and used by the assistant.
   * Leave null to hide it. Example: "Open to full-time roles from November 2026".
   */
  availability: null as string | null,
} as const;

export type Profile = typeof profile;
