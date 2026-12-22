import { competencies } from "../data/competencies.js";
import { skills } from "../data/skills.js";
import { details } from "../data/details.js";

export const SECTIONS = {
  competencies: { key: "competencies", items: competencies },
  skills: { key: "skills", items: skills },
};

export const detailPath = (section, slug) => `/${section}/${slug}`;

export const getDetail = (section, slug) => {
  const group = SECTIONS[section];
  if (!group) return null;
  const index = group.items.findIndex((item) => item.slug === slug);
  if (index === -1 || !details[slug]) return null;

  const items = group.items;
  const prev = items[(index - 1 + items.length) % items.length];
  const next = items[(index + 1) % items.length];

  return { item: items[index], content: details[slug], prev, next };
};

export const getAllDetailPaths = () =>
  Object.values(SECTIONS).flatMap(({ key, items }) =>
    items.map((item) => detailPath(key, item.slug))
  );
