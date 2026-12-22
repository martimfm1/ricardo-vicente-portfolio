import type { PortfolioContent } from "./types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requiredText(value: unknown, path: string, errors: string[]): void {
  if (typeof value !== "string" || value.trim().length === 0) {
    errors.push(`${path}: tem de ser texto não vazio.`);
  }
}

function validWebUrl(value: unknown): boolean {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function getPortfolioContentErrors(input: unknown): string[] {
  const errors: string[] = [];
  if (!isRecord(input)) return ["conteúdo: tem de ser um objeto."];

  for (const section of ["identity", "profile", "work", "credits", "contact"]) {
    if (!isRecord(input[section])) errors.push(`${section}: secção obrigatória em falta.`);
  }
  if (errors.length > 0) return errors;

  const identity = input.identity as Record<string, unknown>;
  const profile = input.profile as Record<string, unknown>;
  const work = input.work as Record<string, unknown>;
  const credits = input.credits as Record<string, unknown>;
  const contact = input.contact as Record<string, unknown>;

  for (const key of ["name", "role", "location"]) requiredText(identity[key], `identity.${key}`, errors);
  for (const key of ["eyebrow", "title", "biography"]) requiredText(profile[key], `profile.${key}`, errors);
  if (!Array.isArray(profile.areas) || profile.areas.length === 0 ||
    profile.areas.some((area) => typeof area !== "string" || area.trim().length === 0)) {
    errors.push("profile.areas: tem de conter áreas de trabalho válidas.");
  }

  for (const key of ["eyebrow", "title", "description", "emptyState"]) {
    requiredText(work[key], `work.${key}`, errors);
  }
  if (!Array.isArray(work.projects)) {
    errors.push("work.projects: tem de ser uma lista.");
  } else {
    const ids = new Set<string>();
    work.projects.forEach((value, index) => {
      const path = `work.projects[${index}]`;
      if (!isRecord(value)) {
        errors.push(`${path}: projeto inválido.`);
        return;
      }
      requiredText(value.id, `${path}.id`, errors);
      if (typeof value.id === "string") {
        if (ids.has(value.id)) errors.push(`${path}.id: identificador duplicado.`);
        ids.add(value.id);
      }
      if (value.status !== "placeholder" && value.status !== "published") {
        errors.push(`${path}.status: tem de ser placeholder ou published.`);
        return;
      }
      if (value.status === "published") {
        for (const key of ["title", "category", "year", "image", "imageAlt", "productionCredit"]) {
          requiredText(value[key], `${path}.${key}`, errors);
        }
        if (typeof value.image === "string" && !value.image.startsWith("/") && !validWebUrl(value.image)) {
          errors.push(`${path}.image: tem de ser um caminho local ou URL válida.`);
        }
      } else if (["title", "category", "year", "image", "imageAlt", "productionCredit"].some((key) => value[key] !== undefined)) {
        errors.push(`${path}: um placeholder não pode apresentar dados de um projeto.`);
      }
    });
  }

  requiredText(credits.title, "credits.title", errors);
  requiredText(credits.introduction, "credits.introduction", errors);
  if (!Array.isArray(credits.entries)) {
    errors.push("credits.entries: tem de ser uma lista.");
  } else {
    credits.entries.forEach((value, index) => {
      const path = `credits.entries[${index}]`;
      if (!isRecord(value)) {
        errors.push(`${path}: crédito inválido.`);
        return;
      }
      for (const key of ["project", "person", "role", "source"]) requiredText(value[key], `${path}.${key}`, errors);
    });
  }

  for (const key of ["title", "introduction", "email", "instagram"]) requiredText(contact[key], `contact.${key}`, errors);
  if (typeof contact.email === "string" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
    errors.push("contact.email: endereço de email inválido.");
  }
  if (!validWebUrl(contact.instagram)) errors.push("contact.instagram: tem de ser uma URL HTTP(S) válida.");
  return errors;
}

export function validatePortfolioContent(input: unknown): asserts input is PortfolioContent {
  const errors = getPortfolioContentErrors(input);
  if (errors.length > 0) throw new Error(`Conteúdo do portfólio inválido:\n- ${errors.join("\n- ")}`);
}
