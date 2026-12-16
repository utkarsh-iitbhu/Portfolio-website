import { notableIds, projects } from '@/constants/data';
import ProjectCard from './projectCard';
import { title } from '../common/primitives';
import { Button } from '@nextui-org/button';
import NextLink from 'next/link';

const ProjectsSection = () => {
  const featured = notableIds
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is (typeof projects)[number] => !!p);
  return (
    <section id="projects" className="flex flex-col gap-8 w-full scroll-mt-24">
      <div className="flex justify-start gap-8 items-center">
        <h2 className={title()}>Notable Projects</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {featured.map((project) => (
          <ProjectCard project={project} key={project.id} />
        ))}
      </div>
      <Button as={NextLink} href="/projects" className="w-1/2 sm:w-1/4 mx-auto">
        All {projects.length} projects
      </Button>
    </section>
  );
};

export default ProjectsSection;
