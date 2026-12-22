import React from "react";
import PropTypes from "prop-types";

/**
 * Home page section with a terminal-style heading and card grid.
 */
const SectionGrid = ({ id, columns = "lg:grid-cols-4", children }) => (
  <section
    id={id}
    className={`${id} py-14 px-4 md:px-8 lg:px-16`}
    aria-labelledby={`${id}-heading`}
  >
    <div className="max-w-5xl mx-auto">
      <div className="mb-12">
        <h2
          id={`${id}-heading`}
          className="text-4xl md:text-5xl font-bold text-terminal-text-primary font-mono mb-2"
        >
          /{id}
        </h2>
      </div>
      <div className={`grid grid-cols-1 md:grid-cols-2 ${columns} gap-6`}>
        {children}
      </div>
    </div>
  </section>
);

SectionGrid.propTypes = {
  id: PropTypes.string.isRequired,
  columns: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default SectionGrid;
