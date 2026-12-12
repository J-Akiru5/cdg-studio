import { ArrowUpRight } from "@/components/icons";
import type { Project } from "@/lib/content";

export default function WorkGlassLabel({ project }: { project: Project }) {
  return (
    <span className="work-glass">
      <span className="relative z-10 flex w-full items-center justify-between gap-4">
        <span className="flex min-w-0 items-center gap-2.5">
          <span className="micro text-ink">{project.no}</span>
          <span
            className="h-1.5 w-1.5 flex-none rounded-full bg-orange"
            aria-hidden="true"
          />
          <span
            className="work-title h3 block min-w-0 truncate text-[1.05rem]"
            title={project.title}
          >
            {project.title}
          </span>
        </span>

        <span className="work-glass-arrow">
          <ArrowUpRight className="h-3 w-3" />
        </span>
      </span>
    </span>
  );
}
