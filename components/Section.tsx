
import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  level?: 2 | 3;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, title, level = 2, children }) => {
  // Fix: Cast HeaderTag to any to resolve the "does not have any construct or call signatures" error.
  // Although level is restricted to 2 | 3, some TypeScript environments require 'any' or a more 
  // complex ElementType cast to allow dynamic strings as capitalized JSX components.
  const HeaderTag = `h${level}` as any;
  
  return (
    <section id={id} className="mb-6 relative">
      <div className="flex items-baseline justify-between wiki-section-border mb-2">
        {/* Render the dynamic header tag; HeaderTag must be capitalized to be recognized as a component or tag variable */}
        <HeaderTag className="wiki-serif font-bold pt-4">{title}</HeaderTag>
        <span className="text-xs font-normal">
          <span className="text-[#a2a9b1]">[</span>
          <a href="#" className="wiki-link text-[11px]">edit</a>
          <span className="text-[#a2a9b1]">]</span>
        </span>
      </div>
      <div className="text-[14px] leading-relaxed">
        {children}
      </div>
    </section>
  );
};

export default Section;
