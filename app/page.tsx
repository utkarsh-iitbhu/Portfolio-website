import Experience from '@/components/experience/experience';
import { Spacer } from '@nextui-org/spacer';
import Education from '@/components/education';
import ProjectsSection from '@/components/projects/project';
import Hero from '@/components/hero';
import Skills from '@/components/skills';
import SkillsMarquee from '@/components/skillsMarquee';
import Contact from '@/components/contact';

export default function Home() {
  return (
    <div className="">
      <Hero />
      <Spacer y={24} />
      <SkillsMarquee />
      <Spacer y={24} />
      <Experience />
      <Spacer y={24} />
      <ProjectsSection />
      <Spacer y={24} />
      <Skills />
      <Spacer y={24} />
      <Education />
      <Spacer y={24} />
      <Contact />
      <Spacer y={10} />
    </div>
  );
}
