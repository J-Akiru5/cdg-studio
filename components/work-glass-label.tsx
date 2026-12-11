import { ArrowUpRight } from "@/components/icons";
import type { Project } from "@/lib/content";

export default function WorkGlassLabel({ project }: { project: Project }) {
  return (
    <div className="work-glass">
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3">
          <span className="micro text-muted">
            STUDY {project.no} / {project.category.toUpperCase()}
          </span>
          <span
            className="h-1.5 w-1.5 flex-none rounded-full bg-orange"
            aria-hidden="true"
          />
        </div>

        <h3 className="h3 mt-2 text-[1.15rem]">{project.title}</h3>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="micro text-muted">PLACEHOLDER</span>
          <span className="work-glass-arrow">
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </div>
    </div>
  );
}
