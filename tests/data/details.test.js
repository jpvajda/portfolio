import { describe, it, expect } from "vitest";
import { competencies } from "../../src/data/competencies";
import { skills } from "../../src/data/skills";
import { details, ROLES } from "../../src/data/details";
import { getAllDetailPaths, getDetail } from "../../src/utils/sections";

const allItems = [...competencies, ...skills];

describe("detail page content", () => {
  it("gives every competency and skill a unique slug", () => {
    const slugs = allItems.map((item) => item.slug);
    expect(slugs.every(Boolean)).toBe(true);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("should have detail content for every card", () => {
    allItems.forEach(({ slug }) => {
      expect(details[slug], slug).toBeDefined();
    });
    expect(Object.keys(details)).toHaveLength(allItems.length);
  });

  it("should tie every entry to a known role with concrete points", () => {
    Object.entries(details).forEach(([slug, { summary, work }]) => {
      expect(summary.length, slug).toBeGreaterThan(0);
      expect(work.length, slug).toBeGreaterThan(0);
      work.forEach(({ org, points }) => {
        expect(ROLES[org], `${slug}: ${org}`).toBeDefined();
        expect(points.length, `${slug}: ${org}`).toBeGreaterThan(0);
      });
    });
  });

  it("should only link to https URLs", () => {
    Object.entries(details).forEach(([slug, { links }]) => {
      expect(links.length, slug).toBeGreaterThan(0);
      links.forEach(({ label, url }) => {
        expect(label, slug).toBeTruthy();
        expect(url, slug).toMatch(/^https:\/\//);
      });
    });
  });
});

describe("sections utils", () => {
  it("should list one path per card", () => {
    const paths = getAllDetailPaths();
    expect(paths).toHaveLength(allItems.length);
    expect(paths).toContain("/competencies/strategy");
    expect(paths).toContain("/skills/dotnet");
  });

  it("should wrap prev/next around the section", () => {
    const first = getDetail("competencies", competencies[0].slug);
    expect(first.prev.slug).toBe(competencies.at(-1).slug);
    expect(first.next.slug).toBe(competencies[1].slug);
  });

  it("should return null for unknown sections or slugs", () => {
    expect(getDetail("certifications", "anything")).toBeNull();
    expect(getDetail("skills", "missing")).toBeNull();
  });
});
