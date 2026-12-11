import type { Project } from "@/data/projects";

/** Card for one open-source repository. The whole card is one link target. */
export function ProjectCard({ project }: { project: Project }) {
  const repoPath = project.url.replace("https://github.com/", "");
  return (
    <article className="group relative flex h-full flex-col border border-rule bg-paper-raised p-6 transition-colors hover:border-accent has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-accent">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-accent" />
      <h3 className="font-mono text-lg font-medium">
        <a
          href={project.url}
          className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
        >
          {project.name}
        </a>
      </h3>
      <p className="mt-1 font-mono text-xs text-muted">{repoPath}</p>
      <p className="mt-4 text-[0.97rem] leading-relaxed">{project.description}</p>
      {project.tags && project.tags.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tags">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="border border-rule px-2 py-0.5 font-mono text-[0.7rem] tracking-wide text-muted uppercase"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-auto pt-6 font-mono text-sm text-accent" aria-hidden="true">
        View on GitHub <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
      </p>
    </article>
  );
}
