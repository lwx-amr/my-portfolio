export const tabs = [
  { id: "home", label: "home" },
  { id: "experience", label: "experience" },
  { id: "writing", label: "writing" },
  { id: "projects", label: "projects" },
] as const;

export type TabId = (typeof tabs)[number]["id"];
