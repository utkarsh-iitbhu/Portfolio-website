import { Image } from '@nextui-org/image';
import Experience from '@/components/experience/experience';
import { Spacer } from '@nextui-org/spacer';
import Marquee from 'react-fast-marquee';
import { skills } from '@/constants/data';
import Education from '@/components/education';
import ProjectsSection from '@/components/projects/project';
import Hero from '@/components/hero';
import Skills from '@/components/skills';

export default function Home() {
  return (
    <div className="">
      <Hero />
      <Spacer y={24} />
      <Marquee speed={75}>
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="flex justify-center items-center gap-2 mr-8"
          >
            <div className="bg-zinc-900 border border-zinc-700 rounded-2xl w-12 h-12 flex items-center justify-center">
              <Image
                src={skill.img}
                alt={skill.name}
                width={28}
                height={28}
                radius="none"
              />
            </div>
            <h1 className="text-lg font-semibold">{skill.name}</h1>
          </div>
        ))}
      </Marquee>
      <Spacer y={24} />
      <Experience />
      <Spacer y={24} />
      <ProjectsSection />
      <Spacer y={24} />
      <Skills />
      <Spacer y={24} />
      <Education />
      <Spacer y={10} />
    </div>
  );
}
