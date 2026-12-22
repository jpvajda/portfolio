import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import DetailPage from "../../src/pages/DetailPage";

const renderDetail = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route
          path="/competencies/:slug"
          element={<DetailPage section="competencies" />}
        />
        <Route path="/skills/:slug" element={<DetailPage section="skills" />} />
      </Routes>
    </MemoryRouter>
  );

describe("DetailPage", () => {
  it("should render title, summary and breadcrumb", () => {
    renderDetail("/competencies/plg-growth");
    expect(
      screen.getByRole("heading", { level: 1, name: "PLG Growth" })
    ).toBeInTheDocument();
    expect(screen.getByText(/turn developers into users/)).toBeInTheDocument();

    const crumbs = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(within(crumbs).getByRole("link", { name: "competencies" })).toHaveAttribute(
      "href",
      "/#competencies"
    );
    expect(within(crumbs).getByText("plg-growth")).toHaveAttribute(
      "aria-current",
      "page"
    );
  });

  it("should list companies and resume points under experience", () => {
    renderDetail("/competencies/plg-growth");
    const experience = screen.getByRole("region", { name: "/experience" });
    expect(within(experience).getByText("Sixtyfour AI")).toBeInTheDocument();
    expect(within(experience).getByText("Head of Product")).toBeInTheDocument();
    expect(
      within(experience).getByText(/Doubled MRR in 6 months/)
    ).toBeInTheDocument();
  });

  it("should open proof links in a new tab", () => {
    renderDetail("/skills/sdk-development");
    const proof = screen.getByRole("region", { name: "/proof" });
    const link = within(proof).getByRole("link", { name: /deepgram-python-sdk/ });
    expect(link).toHaveAttribute(
      "href",
      "https://github.com/deepgram/deepgram-python-sdk"
    );
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("should navigate to the next item in the section", async () => {
    const user = userEvent.setup();
    renderDetail("/skills/python");
    const more = screen.getByRole("navigation", { name: "More skills" });
    expect(within(more).getByRole("link", { name: /Previous: JavaScript/ })).toHaveAttribute(
      "href",
      "/skills/javascript-typescript"
    );
    expect(within(more).getByRole("link", { name: /Back to all skills/ })).toHaveAttribute(
      "href",
      "/#skills"
    );

    await user.click(within(more).getByRole("link", { name: /Next: \.NET/ }));
    expect(
      screen.getByRole("heading", { level: 1, name: ".NET" })
    ).toBeInTheDocument();
  });

  it("should show not found for an unknown slug", () => {
    renderDetail("/skills/cobol");
    expect(
      screen.getByRole("heading", { name: /no such file or directory/i })
    ).toBeInTheDocument();
  });
});

describe("DetailPage without proof links", () => {
  it("should hide the proof section when a page has no links", () => {
    renderDetail("/competencies/strategy");
    expect(screen.getByRole("region", { name: "/experience" })).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "/proof" })).not.toBeInTheDocument();
  });
});
