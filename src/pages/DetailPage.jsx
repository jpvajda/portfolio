import React from "react";
import PropTypes from "prop-types";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import { getIcon } from "../utils/icons";
import { ROLES } from "../data/details";
import { getDetail, detailPath } from "../utils/sections";
import NotFound from "./NotFound";

const SITE_URL = "https://johnpvajda.com";

const WindowDots = () => (
  <span className="card-window-dots flex shrink-0 items-center gap-1" aria-hidden="true">
    <span className="h-2.5 w-2.5 rounded-[2px] border border-current bg-current" />
    <span className="h-2.5 w-2.5 rounded-[2px] border border-current bg-current" />
    <span className="h-2.5 w-2.5 rounded-[2px] border border-current bg-current" />
  </span>
);

const WorkPanel = ({ org, points }) => {
  const { company, role, period } = ROLES[org];
  return (
    <li className="panel overflow-hidden">
      <div className="flex items-center gap-2.5 px-5 py-3 border-b border-white/10 text-terminal-green">
        <WindowDots />
        <span className="font-mono text-[11px] uppercase tracking-[0.16em]">
          {period}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-terminal-text-primary font-sans">
          {company}
        </h3>
        <p className="font-mono text-xs text-terminal-text-tertiary mb-3">{role}</p>
        <ul className="space-y-2">
          {points.map((point) => (
            <li
              key={point}
              className="flex gap-2 text-sm leading-relaxed text-terminal-text-secondary"
            >
              <span className="font-mono text-terminal-green" aria-hidden="true">
                &gt;
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
};

WorkPanel.propTypes = {
  org: PropTypes.oneOf(Object.keys(ROLES)).isRequired,
  points: PropTypes.arrayOf(PropTypes.string).isRequired,
};

const DetailPage = ({ section }) => {
  const { slug } = useParams();
  const detail = getDetail(section, slug);

  if (!detail) return <NotFound />;

  const { item, content, prev, next } = detail;
  const Icon = getIcon(item.icon);
  const url = `${SITE_URL}${detailPath(section, slug)}`;

  return (
    <article
      className="py-14 px-4 md:px-8 lg:px-16"
      aria-labelledby="detail-heading"
    >
      <Helmet>
        <title>{`${item.title} | John P. Vajda`}</title>
        <meta name="description" content={content.summary} />
        <meta property="og:title" content={`${item.title} | John P. Vajda`} />
        <meta property="og:description" content={content.summary} />
        <meta property="og:url" content={url} />
        <link rel="canonical" href={url} />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <nav aria-label="Breadcrumb" className="mb-10 font-mono text-sm">
          <ol className="flex flex-wrap items-center gap-1 text-terminal-text-tertiary">
            <li>
              <Link to="/" className="hover:text-terminal-green transition-colors">
                ~
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                to={`/#${section}`}
                className="hover:text-terminal-green transition-colors"
              >
                {section}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-terminal-green">
              {slug}
            </li>
          </ol>
        </nav>

        <header className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <Icon className="w-10 h-10 text-terminal-green shrink-0" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-terminal-green">
              [{item.category}]
            </span>
          </div>
          <h1
            id="detail-heading"
            className="text-4xl md:text-5xl font-semibold tracking-tight text-terminal-text-primary font-sans mb-4"
          >
            {item.title}
          </h1>
          <p className="text-base md:text-lg text-terminal-text-secondary leading-relaxed max-w-2xl">
            {content.summary}
          </p>
        </header>

        <section aria-labelledby="experience-heading" className="mb-12">
          <h2
            id="experience-heading"
            className="text-2xl md:text-3xl font-bold font-mono text-terminal-text-primary mb-6"
          >
            /experience
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {content.work.map((entry) => (
              <WorkPanel key={entry.org} org={entry.org} points={entry.points} />
            ))}
          </ul>
        </section>

        {content.links.length > 0 && (
          <section aria-labelledby="proof-heading" className="mb-14">
            <h2
              id="proof-heading"
              className="text-2xl md:text-3xl font-bold font-mono text-terminal-text-primary mb-6"
            >
              /proof
            </h2>
            <ul className="flex flex-wrap gap-3">
              {content.links.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-2 font-mono text-sm text-terminal-text-secondary hover:border-terminal-green hover:text-terminal-green transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terminal-green"
                  >
                    [{link.label}]
                    <span aria-hidden="true">↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <nav
          aria-label={`More ${section}`}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/10 pt-8 font-mono text-sm"
        >
          <Link
            to={detailPath(section, prev.slug)}
            className="text-terminal-text-secondary hover:text-terminal-green transition-colors"
            aria-label={`Previous: ${prev.title}`}
          >
            {`← ${prev.title}`}
          </Link>
          <Link
            to={`/#${section}`}
            className="accent-button text-center"
            aria-label={`Back to all ${section}`}
          >
            cd ..
          </Link>
          <Link
            to={detailPath(section, next.slug)}
            className="text-terminal-text-secondary hover:text-terminal-green transition-colors sm:text-right"
            aria-label={`Next: ${next.title}`}
          >
            {`${next.title} →`}
          </Link>
        </nav>
      </div>
    </article>
  );
};

DetailPage.propTypes = {
  section: PropTypes.oneOf(["competencies", "skills"]).isRequired,
};

export default DetailPage;
