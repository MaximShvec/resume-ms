export type ContactKind = "phone" | "email" | "telegram";

export type ContactChannel =
  | {
      kind: "phone";
      label: "M";
      value: string;
      href: `tel:${string}`;
    }
  | {
      kind: "email";
      label: "E";
      value: string;
      href: `mailto:${string}`;
    }
  | {
      kind: "telegram";
      label: "TG";
      value: string;
      href: `https://${string}`;
    };

export type SkillGroup = {
  title: string;
  items: string;
};

export type CareerStep = {
  year: string;
  level: string;
  role: string;
  companies: string;
};

export type Employment = {
  company: string;
  link?: { href: string; host: string };
  details: string[];
};

/** Строки `tasks` и `achievements` поддерживают выделение `**жирным**`. */
export type ExperienceRole = {
  title: string;
  employments: Employment[];
  tasks: string[];
  achievements: string[];
};

export type Project = {
  name: string;
  description: string;
  href: string;
  host: string;
};

export type Fact = {
  title: string;
  text: string;
};

export type GithubProfile = {
  login: string;
  name: string | null;
  htmlUrl: string;
  publicRepos: number;
};

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export function isApiOk<T>(result: ApiResult<T>): result is { ok: true; data: T } {
  return result.ok;
}
