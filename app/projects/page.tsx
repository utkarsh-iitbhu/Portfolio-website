import { subtitle, title } from '@/components/common/primitives';
import ProjectCard from '@/components/projects/projectCard';
import { notableIds, projects, ProjectCategory, ProjectItem } from '@/constants/data';
import { Spacer } from '@nextui-org/spacer';

const rank = (p: ProjectItem) => {
  const i = notableIds.indexOf(p.id);
  return i === -1 ? notableIds.length : i;
};

const sections: { key: ProjectCategory; heading: string; blurb: string }[] = [
  {
    key: 'client',
    heading: 'Client and freelance work',
    blurb: 'Products I designed and built end to end for clients, from AI platforms to data migrations.',
  },
  {
    key: 'project',
    heading: 'All projects',
    blurb: 'Agents, fine-tuning, RAG, MLOps, research and talks, starting with the projects on my resume.',
  },
  {
    key: 'foundation',
    heading: 'Foundations',
    blurb: 'Where it started: the models, pipelines and hackathon builds from 2021 onward.',
  },
];

export default function ProjectPage() {
  return (
    <div className="flex flex-col space-y-5 w-full">
      <h1 className={title()}>My Work</h1>
      <h3 className={subtitle()}>
        {projects.length} projects across client work, AI systems and research.
      </h3>
      {sections.map((s) => {
        const items = projects
          .map((p, i) => ({ p, i }))
          .filter(({ p }) => p.category === s.key)
          .sort((a, b) => rank(a.p) - rank(b.p) || a.i - b.i)
          .map(({ p }) => p);
        return (
          <section key={s.key} className="flex flex-col gap-4 pt-8">
            <div>
              <h2 className="text-2xl font-semibold">
                {s.heading}{' '}
                <span className="text-neutral-500 text-lg font-normal">({items.length})</span>
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">{s.blurb}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
              {items.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </section>
        );
      })}
      <Spacer y={8} />
    </div>
  );
}
