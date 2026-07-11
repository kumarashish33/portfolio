export type SocialLink = {
  label: string;
  href: string;
};

export type Experience = {
  company: string;
  title: string;
  duration: string;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
  learnings: string[];
};

export type Project = {
  slug: string;
  title: string;
  type: "Professional" | "Personal" | "Academic";
  description: string;
  categories: string[];
  technologies: string[];
  status: string;
  timeline: string;
  repository?: string;
  demo?: string;
  businessProblem: string;
  role: string;
  engineeringApproach: string[];
  features: string[];
  challenges: string[];
  learnings: string[];
  future: string[];
};

export type TimelineItem = {
  date: string;
  title: string;
  description: string;
  category: string;
};

export type ContentMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  category: string;
  readingTime: string;
};
