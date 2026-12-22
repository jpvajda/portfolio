import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet";

const NotFound = () => {
  const { pathname } = useLocation();
  return (
  <section
    className="py-24 px-4 md:px-8 text-center"
    aria-labelledby="not-found-heading"
  >
    <Helmet>
      <title>Not found | John P. Vajda</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <p className="font-mono text-sm text-terminal-text-tertiary mb-4">
      $ cd {pathname}
    </p>
    <h1
      id="not-found-heading"
      className="text-3xl md:text-4xl font-mono font-bold text-terminal-text-primary mb-6"
    >
      404: no such file or directory
    </h1>
    <Link to="/" className="accent-button">
      cd ~
    </Link>
  </section>
  );
};

export default NotFound;
