import { useEffect, useState } from 'react';
import { sectionIds } from '../utils/siteData';

type SectionId = (typeof sectionIds)[number];

const useScrollSpy = () => {
  const [active, setActive] = useState<SectionId>('home');

  useEffect(() => {
    const sections = sectionIds.map((id) => document.getElementById(id));

    const onScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.2;
        const current = sections.reduce<SectionId>(
        (closest: SectionId, section: HTMLElement | null) => {
          if (!section) return closest;
          if (section.offsetTop <= scrollPos) {
            return section.id as SectionId;
          }
          return closest;
        },
        'home'
      );
      setActive(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return active;
};

export default useScrollSpy;
