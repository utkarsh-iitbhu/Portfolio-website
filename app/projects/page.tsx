import { Metadata } from 'next';
import { subtitle, title } from '@/components/common/primitives';
import ProjectsBrowser from '@/components/projects/projectsBrowser';
import { projects } from '@/constants/data';
import { Spacer } from '@nextui-org/spacer';

export const metadata: Metadata = {
  title: 'Projects',
  description: `${projects.length} projects by Utkarsh Kumar Sahu: client AI products, agents, fine-tuning, RAG, MLOps, research, talks and early ML work.`,
  alternates: { canonical: '/projects' },
};

export default function ProjectPage() {
  return (
    <div className="flex flex-col space-y-5 w-full">
      <h1 className={title()}>My Work</h1>
      <p className={subtitle()}>
        {projects.length} projects across client work, AI systems and research.
      </p>
      <ProjectsBrowser />
      <Spacer y={8} />
    </div>
  );
}
