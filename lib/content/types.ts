export type PortfolioProject = {
  id: string;
  status: "placeholder" | "published";
  title?: string;
  category?: string;
  year?: string;
  image?: string;
  imageAlt?: string;
  productionCredit?: string;
};

export type PortfolioCredit = {
  project: string;
  person: string;
  role: string;
  source: string;
};

export type PortfolioContent = {
  identity: { name: string; role: string; location: string };
  profile: { eyebrow: string; title: string; biography: string; areas: string[] };
  work: {
    eyebrow: string;
    title: string;
    description: string;
    emptyState: string;
    projects: PortfolioProject[];
  };
  credits: { title: string; introduction: string; entries: PortfolioCredit[] };
  contact: { title: string; introduction: string; email: string; instagram: string };
};
