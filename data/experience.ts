export type ExperienceItem = {
  slug: string;
  shortPath: string;
  path: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  current: boolean;
  highlights: string[];
  tech: string[];
};

export const experience: ExperienceItem[] = [
  {
    slug: "kib",
    shortPath: "~/kib",
    path: "~/experience/kib-kuwait",
    company: "KIB Kuwait",
    role: "Software Engineer",
    period: "Mar 2025 - Present",
    location: "Remote",
    summary: "Cloud-native microservices for digital banking, reducing infrastructure costs by 50%.",
    current: true,
    highlights: [
      "Architected and deployed cloud-native solutions using AWS (ECS, EC2, CloudWatch, SSM, IAM, Amplify), reducing infrastructure costs by 50%.",
      "Developed scalable microservices for Kuwait International Bank's digital factory across on-premises Kubernetes and AWS infrastructure.",
      "Led cross-functional team of junior backend and frontend engineers, establishing QA-integrated workflows and fixed deployment schedules.",
      "Built robust backend systems with Node.js, NestJS, and TypeScript, integrating Redis, RabbitMQ, Keycloak, and MSSQL.",
    ],
    tech: ["Node.js", "TypeScript", "NestJS", "AWS", "Kubernetes", "Docker", "Redis", "RabbitMQ", "MSSQL"],
  },
  {
    slug: "camlist",
    shortPath: "~/camlist",
    path: "~/experience/camlist-london",
    company: "Camlist London",
    role: "Software Engineer",
    period: "Jan 2022 - Feb 2025",
    location: "Remote",
    summary: "Video marketplace serving users across US, UK, and UAE with payment integrations and AI features.",
    current: false,
    highlights: [
      "Contributed to a world-class video marketplace in an Agile environment, delivering across the US, UK, and UAE.",
      "Maintained and integrated payment gateways including Stripe, PayPal, and Tamara across multiple countries.",
      "Managed deployment cycles from merging PRs to production using GitHub Actions, Bitbucket Pipelines, and Terraform.",
      "Reduced monthly infrastructure billing by 15%, maintaining stable costs despite growing daily traffic.",
      "Developed features using serverless and event-driven architecture: Serverless Framework, Cloudflare Workers, PubSub, Redis Queues.",
      "Built AI features like Voice-Agent (RAG model) and Pet recommendation using OpenAI, LangChain, ChromaDB, Pinecone, and Python.",
    ],
    tech: ["Node.js", "TypeScript", "NestJS", "GCP", "Docker", "Serverless", "OpenAI", "Python", "Redis", "Vue.js"],
  },
  {
    slug: "north49",
    shortPath: "~/north49",
    path: "~/experience/north49-toronto",
    company: "North 49 Digital",
    role: "Software Engineer",
    period: "Sep 2019 - Sep 2020",
    location: "Remote",
    summary: "Delivered 15+ pixel-perfect web apps from design mockups.",
    current: false,
    highlights: [
      "Delivered more than 15 projects converting XD, PSD, and InVision designs into pixel-perfect web apps.",
      "Collaborated closely with designers and project managers to plan and execute website development.",
    ],
    tech: ["Node.js", "Express", "HTML", "CSS", "JavaScript", "jQuery", "Bootstrap"],
  },
];
