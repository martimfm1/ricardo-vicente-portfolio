import test from "node:test";
import assert from "node:assert/strict";
import { portfolioContent } from "../config/portfolio-content";
import { getPortfolioContentErrors, validatePortfolioContent } from "../lib/content/validate-portfolio";

test("o conteúdo editorial atual passa a validação", () => {
  assert.deepEqual(getPortfolioContentErrors(portfolioContent), []);
  assert.doesNotThrow(() => validatePortfolioContent(portfolioContent));
});

test("um projeto publicado exige os campos editoriais e de autorização", () => {
  const candidate = {
    ...portfolioContent,
    work: { ...portfolioContent.work, projects: [{ id: "project-a", status: "published" }] },
  };
  const errors = getPortfolioContentErrors(candidate);
  assert.ok(errors.some((error) => error.includes("projects[0].title")));
  assert.ok(errors.some((error) => error.includes("projects[0].image")));
  assert.ok(errors.some((error) => error.includes("projects[0].productionCredit")));
});

test("um placeholder não pode apresentar dados fictícios", () => {
  const candidate = {
    ...portfolioContent,
    work: { ...portfolioContent.work, projects: [{ id: "pending", status: "placeholder", title: "Projeto 01" }] },
  };
  assert.ok(getPortfolioContentErrors(candidate).some((error) => error.includes("placeholder não pode apresentar dados")));
});

test("os identificadores dos projetos têm de ser únicos", () => {
  const candidate = {
    ...portfolioContent,
    work: { ...portfolioContent.work, projects: [
      { id: "same", status: "placeholder" },
      { id: "same", status: "placeholder" },
    ] },
  };
  assert.ok(getPortfolioContentErrors(candidate).some((error) => error.includes("identificador duplicado")));
});

test("os créditos exigem projeto, pessoa, função e fonte", () => {
  const candidate = {
    ...portfolioContent,
    credits: { ...portfolioContent.credits, entries: [{ project: "Projeto", person: "Pessoa", role: "Função", source: "" }] },
  };
  assert.ok(getPortfolioContentErrors(candidate).some((error) => error.includes("credits.entries[0].source")));
});

test("os contactos rejeitam email e URL inválidos", () => {
  const candidate = {
    ...portfolioContent,
    contact: { ...portfolioContent.contact, email: "email-inválido", instagram: "javascript:alert(1)" },
  };
  const errors = getPortfolioContentErrors(candidate);
  assert.ok(errors.some((error) => error.includes("contact.email")));
  assert.ok(errors.some((error) => error.includes("contact.instagram")));
});
