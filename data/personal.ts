import type { SocialLink } from "@/types/content";

export const personalInfo = {
  name: "Ashish Kumar",
  role: "Senior Application Engineer at Oracle India",
  tagline: "Software Engineer | AI & ML Enthusiast | Building Intelligent and Scalable Systems",
  location: "India",
  email: "ashish.kumar@example.com",
  summary:
    "Senior application engineer focused on enterprise applications, Oracle CPQ, backend services, REST APIs, integrations, Java, Python, SQL, OCI, and practical AI/ML learning.",
  socials: [
    { label: "GitHub", href: "https://github.com/your-github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/your-linkedin" },
    { label: "Facebook", href: "https://www.facebook.com/your-profile" }
  ] satisfies SocialLink[]
};

export const skills = [
  { group: "Languages", items: ["Java", "Python", "SQL", "TypeScript", "JavaScript"] },
  { group: "Backend", items: ["REST APIs", "Integrations", "System Design", "Configuration Management", "Logging"] },
  { group: "Oracle", items: ["Oracle CPQ", "OCI", "Enterprise Applications"] },
  { group: "AI/ML", items: ["Scikit-learn", "NLP", "TF-IDF", "Logistic Regression", "Data Science"] },
  { group: "Tools", items: ["Git", "Streamlit", "Vercel", "Markdown", "Linux"] }
];
