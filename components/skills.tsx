import { Chip } from '@nextui-org/chip';
import { title } from './common/primitives';
import { skillGroups } from '@/constants/data';

const Skills = () => {
  return (
    <section id="skills" className="flex flex-col gap-8 scroll-mt-24">
      <h2 className={title()}>Skills</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillGroups.map((g) => (
          <div
            key={g.name}
            className="rounded-2xl border border-neutral-300 dark:border-neutral-800 p-5 flex flex-col gap-3"
          >
            <h3 className="font-semibold">{g.name}</h3>
            <div className="flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <Chip key={s} size="sm" radius="sm" variant="flat">
                  {s}
                </Chip>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
