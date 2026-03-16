export type Project = {
  name: string;
  description: string;
  tags: string[];
  image: string;
  githubUrl: string;
};

export const projects: Project[] = [
  {
    name: "Portfolio Site",
    description: "Personal portfolio with 3D icon cloud, glassmorphism, and smooth page transitions.",
    tags: ["Next.js", "Tailwind", "Framer Motion", "TypeScript"],
    image: "/images/projects/portfolio.png",
    githubUrl: "https://github.com/lwx-amr/portfolio-site",
  },
];
