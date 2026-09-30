/**
 * Content model for the site and the chat assistant.
 *
 * Everything the site shows, and everything the assistant knows, comes from
 * the files in this folder. Entries are keyed by `slug` (not a numeric id),
 * so reordering or deleting one never breaks another, and a slug doubles as
 * the URL for a project page (/work/<slug>).
 */

export type ProjectKind = "client" | "work" | "product" | "personal" | "team";

export type Tag =
  | "LLMs"
  | "Agents"
  | "RAG"
  | "Fine-tuning"
  | "Backend"
  | "Infra"
  | "Data"
  | "MLOps"
  | "Vision"
  | "ML"
  | "Frontend";

/**
 * One stage of an architecture sketch. A string is a single box; an array is
 * a set of boxes that run side by side (for example, parallel agents).
 */
export type FlowStep = string | string[];

export type ProjectLinks = {
  repo?: string;
  live?: string;
  store?: string;
  video?: string;
  slides?: string;
  demo?: string;
};

export type Project = {
  slug: string;
  title: string;
  /** Who the work was for, when it wasn't a personal project. */
  client?: string;
  kind: ProjectKind;
  /** Used for sorting. */
  year: number;
  /** Human-readable period, e.g. "Jan – May 2026". */
  period: string;
  /** One sentence: what it is. Shown in lists. */
  summary: string;
  /** Utkarsh's part in the work. Shown on the project page. */
  role?: string;
  /** Short paragraph of context shown on the project page. */
  context?: string;
  /** What Utkarsh built, one line each. */
  built: string[];
  /** Results, numbers and where it runs now. */
  outcome?: string[];
  stack: string[];
  tags: Tag[];
  /** Architecture sketch, drawn left to right. Featured projects only. */
  flow?: FlowStep[];
  /** One sentence under the sketch, e.g. where it runs. */
  flowNote?: string;
  links?: ProjectLinks;
  /** Extra repositories or references, e.g. a group of related repos. */
  related?: { label: string; href: string }[];
  /** Code isn't public (client work). */
  privateCode?: boolean;
  /** Product is running in production right now. */
  live?: boolean;
  /** Shown in "Selected work" on the home page, in this order. */
  featured?: number;
};

export type Role = {
  slug: string;
  org: string;
  title: string;
  period: string;
  location?: string;
  summary: string;
  points: string[];
  stack?: string[];
  /** Offer letter or certificate. */
  proof?: string;
};

export type EducationEntry = {
  slug: string;
  school: string;
  degree: string;
  period: string;
  detail?: string;
};

export type Highlight = {
  slug: string;
  title: string;
  detail: string;
  year?: string;
  link?: string;
};

export type SkillGroup = {
  name: string;
  items: string[];
};
