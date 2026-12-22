import { Link } from "react-router-dom";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";

function NavBar() {
  return (
    <Disclosure
      as="nav"
      className="navbar sticky top-0 z-40 border-b border-white/10 bg-terminal-bg-secondary/85 backdrop-blur-md px-4 py-3 md:px-8"
      aria-label="Main navigation"
    >
      {({ open, close }) => (
        <>
          <div className="flex justify-between items-center">
            <Link
              to="/"
              className="navbar-brand terminal-text text-2xl font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terminal-green rounded-sm"
              aria-label="John P. Vajda, home"
            >
              &gt; John P. Vajda
              <span className="terminal-cursor" aria-hidden="true">
                _
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div
              className="hidden md:flex items-center gap-6"
              aria-label="Desktop navigation links"
            >
              <Link
                className="navLink font-mono text-sm text-terminal-text-secondary hover:text-terminal-green transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terminal-green rounded-sm"
                to="/#competencies"
                aria-label="Navigate to Core Competencies section"
              >
                [Competencies]
              </Link>
              <Link
                className="navLink font-mono text-sm text-terminal-text-secondary hover:text-terminal-green transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terminal-green rounded-sm"
                to="/#skills"
                aria-label="Navigate to Technical Skills section"
              >
                [Skills]
              </Link>
              <Link
                className="navLink font-mono text-sm text-terminal-text-secondary hover:text-terminal-green transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terminal-green rounded-sm"
                to="/#certifications"
                aria-label="Navigate to Certifications section"
              >
                [Certifications]
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <DisclosureButton
              className="md:hidden font-mono text-terminal-green hover:text-terminal-green-dim focus:outline-none focus:ring-2 focus:ring-terminal-green rounded-sm"
              aria-label={
                open ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={open}
            >
              <span className="sr-only">
                {open ? "Close menu" : "Open menu"}
              </span>
              {open ? (
                <span className="text-2xl" aria-hidden="true">
                  ×
                </span>
              ) : (
                <span className="text-xl" aria-hidden="true">
                  ☰
                </span>
              )}
            </DisclosureButton>
          </div>

          {/* Mobile Navigation */}
          <DisclosurePanel
            className="md:hidden mt-4 space-y-2"
            aria-label="Mobile navigation menu"
          >
            <Link
              onClick={() => close()}
              className="block navLink font-mono text-sm text-terminal-text-secondary hover:text-terminal-green transition-colors py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terminal-green rounded-sm"
              to="/#competencies"
              aria-label="Navigate to Core Competencies section"
            >
              &gt; Competencies
            </Link>
            <Link
              onClick={() => close()}
              className="block navLink font-mono text-sm text-terminal-text-secondary hover:text-terminal-green transition-colors py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terminal-green rounded-sm"
              to="/#skills"
              aria-label="Navigate to Technical Skills section"
            >
              &gt; Skills
            </Link>
            <Link
              onClick={() => close()}
              className="block navLink font-mono text-sm text-terminal-text-secondary hover:text-terminal-green transition-colors py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terminal-green rounded-sm"
              to="/#certifications"
              aria-label="Navigate to Certifications section"
            >
              &gt; Certifications
            </Link>
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  );
}

export default NavBar;
