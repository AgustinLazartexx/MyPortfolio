export type Locale = "es" | "en";

export interface LocalizedText {
  es: string;
  en: string;
}

export interface NavItem {
  id: string;
  label: LocalizedText;
}

export interface ImpactMetric {
  value: string;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface EngineeringPillar {
  id: "architecture" | "security" | "performance" | "devops";
  title: LocalizedText;
  description: LocalizedText;
}

export interface StackCategory {
  id: "backend" | "frontend" | "databases" | "devops";
  index: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: string[];
}

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
}

export interface ProjectAchievement {
  title: LocalizedText;
  description: LocalizedText;
  highlight?: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: LocalizedText;
  role: LocalizedText;
  type: LocalizedText;
  period: LocalizedText;
  location: string;
  summary: LocalizedText;
  metrics: ProjectMetric[];
  achievements: ProjectAchievement[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface ContactPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
}
