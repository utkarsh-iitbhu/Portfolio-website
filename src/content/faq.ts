/**
 * Questions the assistant should answer the same way every time.
 * Add an entry whenever a recruiter or client asks something the site
 * doesn't cover. The assistant treats these as facts, so keep them true.
 */
export const faq: { question: string; answer: string }[] = [
  {
    question: "How can I contact Utkarsh?",
    answer:
      "Email utkarsh.bhuiit@gmail.com or message him on LinkedIn (linkedin.com/in/utkarshkumarsahu).",
  },
  {
    question: "Can I see the code for the client projects?",
    answer:
      "No. Client code is private. The project pages describe what he built, and he can walk through the architecture on a call.",
  },
  {
    question: "Where can I get his resume?",
    answer: "Download it from /resume.pdf on this site.",
  },
];
