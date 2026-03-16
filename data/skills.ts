export type SkillGroup = {
  name: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    name: "/languages-frameworks",
    items: ["JavaScript", "TypeScript", "Node.js", "NestJS", "Express.js", "Vue.js"],
  },
  {
    name: "/cloud-devops",
    items: [
      "AWS",
      "GCP",
      "Kubernetes",
      "Docker",
      "Terraform",
      "GitLab CI/CD",
      "GitHub Actions",
      "Linux",
    ],
  },
  {
    name: "/databases-messaging",
    items: ["MongoDB", "PostgreSQL", "MSSQL", "Redis", "Firebase", "RabbitMQ"],
  },
  {
    name: "/ai-ml",
    items: ["OpenAI", "LangChain", "ChromaDB", "Pinecone", "RAG Models"],
  },
  {
    name: "/architecture",
    items: ["Microservices", "Serverless", "REST API", "Event-Driven Architecture", "Design Patterns"],
  },
];
