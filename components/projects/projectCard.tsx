'use client';

import { Card, CardHeader, CardBody, CardFooter } from '@nextui-org/card';
import { Chip } from '@nextui-org/chip';
import { Divider } from '@nextui-org/divider';
import { Image } from '@nextui-org/image';
import { Link } from '@nextui-org/link';
import React from 'react';
import type { ProjectItem } from '@/constants/data';

const ProjectCard: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const card = (
    <Card
      className={`h-full w-full ${project.link ? 'cursor-pointer' : ''}`}
      isHoverable={!!project.link}
    >
      <CardHeader className="flex gap-4 items-center px-5 pt-5">
        <Image
          alt={project.title}
          height={56}
          radius="sm"
          src={project.img}
          width={56}
        />
        <div className="flex flex-col">
          <h3 className="text-md font-semibold leading-tight">{project.title}</h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">{project.period}</p>
        </div>
      </CardHeader>
      <CardBody className="px-5 flex flex-col gap-4">
        <p className="text-sm">{project.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <Chip key={s} size="sm" radius="sm" variant="flat">
              {s}
            </Chip>
          ))}
        </div>
      </CardBody>
      <Divider />
      <CardFooter className="text-sm px-5 py-4 text-neutral-600 dark:text-neutral-400">
        {project.link ? `${project.label} ↗` : project.label}
      </CardFooter>
    </Card>
  );

  if (!project.link) return card;
  return (
    <Link isExternal href={project.link} className="block h-full w-full text-inherit">
      {card}
    </Link>
  );
};

export default ProjectCard;
