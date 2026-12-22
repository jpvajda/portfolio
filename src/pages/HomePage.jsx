import React from "react";
import Hero from "../components/Hero";
import GenericCard from "../components/GenericCard";
import SectionGrid from "../components/SectionGrid";
import { competencies } from "../data/competencies";
import { skills } from "../data/skills";
import { certifications } from "../data/certifications";
import { detailPath } from "../utils/sections";

const HomePage = () => (
  <>
    <Hero />

    <SectionGrid id="competencies">
      {competencies.map((competency) => (
        <GenericCard
          key={competency.id}
          item={competency}
          to={detailPath("competencies", competency.slug)}
        />
      ))}
    </SectionGrid>

    <SectionGrid id="skills">
      {skills.map((skill) => (
        <GenericCard
          key={skill.id}
          item={skill}
          to={detailPath("skills", skill.slug)}
        />
      ))}
    </SectionGrid>

    <SectionGrid id="certifications" columns="lg:grid-cols-3">
      {certifications.map((cert) => (
        <GenericCard
          key={cert.id}
          item={{ ...cert, icon: "ClipboardDocumentCheckIcon" }}
        />
      ))}
    </SectionGrid>
  </>
);

export default HomePage;
