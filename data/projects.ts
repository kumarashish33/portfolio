import type { Project } from "@/types/content";

export const projectCategories = ["All", "AI/ML", "Python", "Java", "Web Development", "Data Science", "Backend", "Cloud", "Stock Market", "Academic"];

export const projects: Project[] = [
  {
    slug: "ai-powered-jira-ticket-prioritization",
    title: "AI-Powered Jira Ticket Prioritization",
    type: "Personal",
    description:
      "A machine learning and software engineering project that prioritizes Jira-style tickets using NLP features, supervised classification, and a Streamlit interface.",
    categories: ["AI/ML", "Python", "Data Science", "Backend"],
    technologies: ["Python", "Scikit-learn", "NLP", "TF-IDF", "Logistic Regression", "Streamlit", "Logging"],
    status: "Case study ready",
    timeline: "2026",
    repository: "https://github.com/your-github/ai-jira-prioritization",
    demo: "https://example.com",
    businessProblem:
      "Engineering teams often receive large volumes of tickets with uneven metadata quality. A lightweight prioritization assistant can help triage work faster while keeping humans in control.",
    role: "Designed the ML pipeline, feature extraction flow, model training approach, logging, configuration structure, and deployment-ready Streamlit app.",
    engineeringApproach: [
      "Kept the project modular with separate layers for configuration, preprocessing, model training, evaluation, serialization, and UI.",
      "Used TF-IDF to transform ticket summaries and descriptions into numerical features.",
      "Trained a Logistic Regression baseline for explainable and fast prioritization.",
      "Added logging and serialized model artifacts so the app can be reproduced and deployed."
    ],
    features: [
      "Ticket text preprocessing",
      "Priority prediction",
      "Model serialization",
      "Streamlit interface",
      "Configuration-driven paths and parameters",
      "Deployment-oriented project layout"
    ],
    challenges: [
      "Balancing model simplicity with useful predictions.",
      "Designing for messy ticket descriptions and limited labeled data.",
      "Keeping the case study realistic without using confidential workplace data."
    ],
    learnings: [
      "Strong baselines are valuable before adding complex models.",
      "ML projects need engineering discipline around reproducibility, logging, and configuration.",
      "NLP workflows become easier to maintain when preprocessing and model code are separated."
    ],
    future: [
      "Add model comparison with tree-based and transformer-based approaches.",
      "Introduce confidence scores and human feedback loops.",
      "Add explainability summaries for predicted priority."
    ]
  }
];
