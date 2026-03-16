export type Post = {
  date: string;
  title: string;
  summary: string;
  tags: string[];
  url: string;
  image: string;
};

export const posts: Post[] = [
  {
    date: "Sep 2025",
    title: "Git Cherry-Pick Explained: Simple Guide with Real Examples",
    summary:
      "How to selectively deploy specific features using git cherry-pick, move commits between branches without disrupting your workflow.",
    tags: ["git", "devops"],
    url: "https://www.linkedin.com/pulse/git-cherry-pick-amr-hussien-qbnif/",
    image:
      "https://media.licdn.com/dms/image/v2/D4D12AQGaoTHR6L4JHA/article-cover_image-shrink_720_1280/B4DZjhOHy9G8AU-/0/1756125239480?e=2147483647&v=beta&t=tc1M82DaA-aQ-n5gnBntkWmaz9qdai4EFOAMly-98UA",
  },
];
