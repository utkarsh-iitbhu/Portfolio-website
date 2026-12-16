'use client';

import React, { useRef, useState, useEffect } from 'react';
import ExperienceCard from './experinceCard';
import { title } from '../common/primitives';
import { experience } from '@/constants/data';

const Experience = () => {
  const [stickyTitle, setStickyTitle] = useState(false);
  const titleRef = useRef<HTMLHeadingElement | null>(null); // Initialize with null

  useEffect(() => {
    const handleScroll = () => {
      if (titleRef.current) {
        const scrollPosition = window.scrollY;
        const titlePosition = titleRef.current.getBoundingClientRect().top;

        if (titlePosition <= window.innerHeight * 0.5) {
          setStickyTitle(true);
        } else {
          setStickyTitle(false);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section id="experience" className="relative h-full scroll-mt-24">
      <div className="grid grid-cols-1 sm:grid-cols-3 justify-between gap-5 relative">
        <div className="h-full relative">
          <h2
            ref={titleRef}
            className={`hidden sm:block ${
              stickyTitle ? 'sticky top-1/3' : ''
            } ${title()}`}
          >
            Work Experience
          </h2>

          {/* Mobile */}
          <p aria-hidden="true" className={`${title()} sm:hidden block`}>Work Experience</p>
        </div>
        <div className="flex flex-col col-span-2">
          {experience.map((item, i) => (
            <ExperienceCard
              experience={item}
              key={item.id}
              isLast={i === experience.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
