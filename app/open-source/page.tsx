import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ProjectCard } from "@/components/ProjectCard";
import { org } from "@/data/profile";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Open source",
  description: "scormflow, plus open-source tools for Indian payments, GST and coding-agent automation, by Sushant Ipte.",
  alternates: { canonical: "/open-source" },
};

export default function OpenSourcePage() {
  const [featured, ...rest] = projects;
  return (
    <>
      <PageIntro eyebrow="Open source" title={<>Built in the open</>}>
        <p>
          I maintain{" "}
          <a href={org.url} className="link text-ink">
            {org.name}
          </a>
          , {org.blurb}. Alongside it: small tools for Indian payments and tax, and for running
          coding agents safely on my own machine.
        </p>
      </PageIntro>

      <ProjectCard project={featured} featured />

      <ul className="mt-6 grid gap-6 lg:grid-cols-2">
        {rest.map((project) => (
          <li key={project.url}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>

      <aside className="mt-16 grid gap-6 border-t border-rule pt-10 md:grid-cols-12">
        <h2 className="font-serif text-3xl font-medium md:col-span-4">Contributing</h2>
        <p className="max-w-2xl text-lg leading-relaxed text-muted md:col-span-8">
          Issues, ideas and pull requests are welcome. Start with an issue on the{" "}
          <a href={org.url} className="link text-ink">
            {org.name} organisation
          </a>{" "}
          so we can agree on the shape of a change before you write it.
        </p>
      </aside>
    </>
  );
}
