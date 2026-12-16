'use client';

import { useEffect, useState } from 'react';
import Marquee from 'react-fast-marquee';
import { Image } from '@nextui-org/image';
import { skills } from '@/constants/data';

// Pauses the logo strip for visitors who ask their device for reduced motion.
const SkillsMarquee = () => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <div aria-label="Tools I work with" role="region">
      <Marquee speed={60} play={!reduced} pauseOnHover>
        {skills.map((skill) => (
          <div key={skill.id} className="flex justify-center items-center gap-2 mr-8">
            <div className="bg-zinc-900 border border-zinc-700 rounded-2xl w-10 h-10 flex items-center justify-center">
              <Image src={skill.img} alt="" width={22} height={22} radius="none" />
            </div>
            <span className="text-base font-semibold">{skill.name}</span>
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default SkillsMarquee;
