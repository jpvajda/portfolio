# John P. Vajda - Portfolio

A modern, terminal-themed portfolio website showcasing Developer Experience, Product Led Growth, and Engineering Leadership expertise.

**Live Site:** https://johnpvajda.com

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ (LTS recommended)
- **pnpm** 10+ (package manager)

### Installation

```bash
# Clone the repository
git clone https://github.com/jpvajda/portfolio.git
cd portfolio

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Visit `http://localhost:3000/` in your browser.

## 🏗️ Architecture

### Tech Stack

- **React** - Modern React with hooks and concurrent features
- **JavaScript** - Modern JS practices
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Vitest** - Fast unit test framework
- **React Router** - Client-side routing for skill and competency pages
- **Headless UI** - Unstyled, accessible UI components
- **Heroicons** - Beautiful hand-crafted SVG icons

### Project Structure

```
portfolio/
├── src/
│   ├── components/          # React components
│   │   ├── GenericCard.jsx  # Card for competencies, skills, certs (links to detail pages)
│   │   ├── Hero.jsx         # Intro with profile portrait
│   │   ├── NavBar.jsx       # Navigation bar
│   │   ├── SectionGrid.jsx  # Home page section heading + card grid
│   │   ├── ScrollManager.jsx # Scroll to top / hash target on route change
│   │   ├── Footer.jsx       # Footer with social links
│   │   └── MyModal.jsx      # Contact modal
│   ├── pages/
│   │   ├── HomePage.jsx     # /
│   │   ├── DetailPage.jsx   # /competencies/:slug and /skills/:slug
│   │   └── NotFound.jsx     # Unknown routes
│   ├── data/
│   │   ├── competencies.js  # Competency cards (with slugs)
│   │   ├── skills.js        # Skill cards (with slugs)
│   │   ├── details.js       # Detail page content: roles, resume points, proof links
│   │   ├── certifications.js
│   │   └── references.js    # Social links
│   ├── utils/
│   │   ├── sections.js      # Slug lookup, prev/next, route list
│   │   └── icons.js         # Explicit Heroicons map
│   ├── assets/              # Profile image (WebP)
│   ├── index.css            # Global styles and CSS variables
│   └── App.jsx              # Layout + routes
├── tests/                   # Vitest + Testing Library
├── public/                  # Static files
├── tailwind.config.js
├── vite.config.js           # Also writes dist/<route>/index.html + 404.html for GitHub Pages
└── vitest.config.js
```

### Routing on GitHub Pages

GitHub Pages has no SPA fallback, so the build copies `index.html` into a folder for every detail route (for example `dist/skills/go/index.html`). Deep links return 200, and any other path falls back to `404.html`, which renders the in-app not-found page. To add a page, add a card with a `slug` and a matching entry in `src/data/details.js`.

## 🧪 Testing

### Run Tests

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage
```

### Testing Stack

- **Vitest** - Test runner
- **React Testing Library** - Component testing
- **@testing-library/user-event** - User interaction simulation
- **@testing-library/jest-dom** - DOM matchers


## 📦 Build & Deployment

### Build for Production

```bash
pnpm build
```

Build output goes to `dist/` directory.

```bash
pnpm preview
```
Runs production build.

### Manual Deploy to GitHub Pages

```bash
# Build and deploy manually
pnpm deploy
```

This runs `pnpm build` then `gh-pages -d dist` to deploy to GitHub Pages.

> The `homepage` field in `package.json` must be set to `https://johnpvajda.com` for the custom domain to work correctly. Deploy with `pnpm deploy` (includes `--cname johnpvajda.com`).

### GitHub Actions CI/CD

This repository uses GitHub Actions for automated testing and deployment:

- **CI Workflow** (`.github/workflows/ci.yml`) - Runs tests on pull requests and pushes to `main`
- **Deploy Workflow** (`.github/workflows/deploy.yml`) - Automatically builds and deploys to GitHub Pages when changes are pushed to `main`

Both workflows run tests, install dependencies with pnpm, and use Node.js 20.

## 🛠️ Development

### Available Scripts

- `pnpm dev` - Start development server (Vite)
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build locally
- `pnpm test` - Run tests once
- `pnpm test:watch` - Run tests in watch mode
- `pnpm test:coverage` - Run tests with coverage report
- `pnpm deploy` - Build and deploy to GitHub Pages

### Code Style

- **Components:** PascalCase (e.g., `GenericCard.jsx`)
- **Hooks:** camelCase with 'use' prefix (e.g., `useTheme.js`)
- **Utilities:** camelCase (e.g., `formatDate.js`)
- **Constants:** UPPER_SNAKE_CASE (e.g., `API_URL`)

### Git Workflow

This project uses **Conventional Commits** format:

```
<type>(<scope>): <description>
```

**Types:**
- `feat:` New feature
- `fix:` Bug fix
- `style:` Formatting, CSS changes
- `test:` Adding tests
- `chore:` Maintenance tasks
- `docs:` Documentation update

## 🤖 Agentic Development Process

This portfolio was redesigned using **Cursor AI agents** following a multi-phase, multi-PR workflow. Each phase was developed on a separate feature branch with its own PR, simulating an autonomous agentic development workflow.

**See `refactor_specs/AGENTIC_WORKFLOW_PHASES.md` for complete workflow documentation.**

### How It Was Built

The redesign was completed using Cursor's agent mode with the following approach:

1. **Planning:** Created comprehensive requirements documents (`REDESIGN_REQUIREMENTS.md`, `AGENTS.md`)
2. **Phased Development:** Broke work into 8 logical phases, each with clear success criteria
3. **Incremental PRs:** Each phase resulted in a separate PR for review
4. **Agent Autonomy:** Agents worked autonomously on each phase, making commits and creating PRs
5. **Continuous Testing:** Tests run after each major change to ensure stability

## 📄 License

Copyright (c) 2026 John P. Vajda. All rights reserved.

This project is private and proprietary. Unauthorized copying, modification,
distribution, or use of this project, via any medium, is strictly prohibited.

## 👤 Author

**John P. Vajda**

