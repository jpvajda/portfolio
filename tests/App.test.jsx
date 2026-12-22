import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import React from "react";
import { MemoryRouter } from "react-router-dom";
import App from "../src/App";

const renderApp = (path = "/") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );

describe("App", () => {
  it("renders portfolio app with main sections", () => {
    renderApp();

    // Check main sections are present
    expect(
      screen.getByRole("navigation", { name: /Main navigation/i })
    ).toBeInTheDocument(); // NavBar
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument(); // Footer
  });

  it("renders hero section", () => {
    renderApp();
    expect(screen.getByText("John P. Vajda")).toBeInTheDocument();
  });

  it("renders competencies section", () => {
    renderApp();
    expect(
      screen.getByRole("region", { name: /competencies/i })
    ).toBeInTheDocument();
  });

  it("renders skills section", () => {
    renderApp();
    expect(screen.getByRole("region", { name: /skills/i })).toBeInTheDocument();
  });

  it("renders MCP Design skill card", () => {
    renderApp();
    expect(
      screen.getByRole("article", { name: /MCP Design/i })
    ).toBeInTheDocument();
  });

  it("renders certifications section", () => {
    renderApp();
    expect(
      screen.getByRole("region", { name: /certifications/i })
    ).toBeInTheDocument();
  });

  it("renders newest certifications first", () => {
    renderApp();
    const section = screen.getByRole("region", { name: /certifications/i });
    const cards = within(section).getAllByRole("article");

    expect(cards[0]).toHaveAccessibleName("AI Product Manager Foundations");
    expect(cards[1]).toHaveAccessibleName("Pain Reprocessing Coaching");
    expect(
      screen.getByRole("link", { name: /AI Product Manager Foundations/i })
    ).toHaveAttribute(
      "href",
      "https://lms.productfaculty.com/verify/john-vajda-48015"
    );
  });

  it("renders Pain Reprocessing Therapy certification", () => {
    renderApp();
    expect(
      screen.getByRole("article", {
        name: /Pain Reprocessing Coaching/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: /Pain Reprocessing Coaching/i,
      })
    ).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/johnpvajda/overlay/Education/1269232600/treasury/?profileId=ACoAAADpXKQBgr-cM6S5vcfA2mzehmoMMhi36oo"
    );
  });

  it("has skip to main content link", () => {
    renderApp();
    const skipLink = screen.getByRole("link", {
      name: /Skip to main content/i,
    });
    expect(skipLink).toBeInTheDocument();
    expect(skipLink).toHaveAttribute("href", "#main-content");
  });

  it("links competency and skill cards to their detail pages", () => {
    renderApp();
    expect(
      screen.getByRole("link", { name: "Product Management" })
    ).toHaveAttribute("href", "/competencies/product-management");
    expect(screen.getByRole("link", { name: "MCP Design" })).toHaveAttribute(
      "href",
      "/skills/mcp-design"
    );
  });

  it("renders a competency detail page at its route", () => {
    renderApp("/competencies/developer-community");
    expect(
      screen.getByRole("heading", { level: 1, name: "Developer Community" })
    ).toBeInTheDocument();
    expect(screen.getByText(/grew it to 7,000 members/)).toBeInTheDocument();
  });

  it("renders a skill detail page at its route", () => {
    renderApp("/skills/go");
    expect(
      screen.getByRole("heading", { level: 1, name: "Go" })
    ).toBeInTheDocument();
  });

  it("renders the not found page for unknown routes", () => {
    renderApp("/nope");
    expect(
      screen.getByRole("heading", { name: /no such file or directory/i })
    ).toBeInTheDocument();
  });
});
