import { Label } from "@/components/ui/Editorial";
import { projectsData } from "@/data/projects";
import { ProjectArchive } from "@/features/work/ProjectArchive";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/work", "Project archive", "Explore Om Parmar's full-stack projects, technical decisions, and source code.");

export default function WorkPage() {
  return (
    <section className="site-container editorial-page">
      <Label>Case studies and source code</Label>
      <h1 className="editorial-display">Project <em>archive.</em></h1>
      <p className="editorial-intro">Explore the workflows, interfaces, and technical decisions behind my applications.</p>
      <ProjectArchive projects={projectsData} />
    </section>
  );
}
