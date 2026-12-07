"use client";

import { useState } from "react";
import type { ProjectItem } from "@/data/projects";
import { ProjectIndex } from "./ProjectIndex";

export function ProjectArchive({ projects }: { projects: ProjectItem[] }) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const matches = projects.filter(({ title, category, tagline, techStack }) =>
    [title, category, tagline, ...techStack].some((value) => value.toLowerCase().includes(term)),
  );
  return (
    <>
      <div className="editorial-filters">
        <label>
          <span>Search projects</span>
          <input className="ui-field" type="search" placeholder="Project name or technology" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <p role="status">{matches.length ? matches.length + (matches.length === 1 ? " project" : " projects") : "No projects match your search."}</p>
      </div>
      <ProjectIndex projects={matches} heading="h2" />
    </>
  );
}
