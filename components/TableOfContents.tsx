
import React, { useState } from 'react';

interface TOCProps {
  sections: { id: string; label: string }[];
}

const TableOfContents: React.FC<TOCProps> = ({ sections }) => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="wiki-border wiki-bg-gray p-2 mb-6 inline-block min-w-[200px] text-sm">
      <div className="flex items-center justify-center gap-4 mb-2">
        <span className="font-bold">Contents</span>
        <button 
          onClick={() => setIsVisible(!isVisible)}
          className="wiki-link text-xs font-normal"
        >
          [{isVisible ? 'hide' : 'show'}]
        </button>
      </div>
      {isVisible && (
        <ul className="list-none p-0 ml-2">
          {sections.map((section, index) => (
            <li key={section.id} className="mb-1">
              <span className="mr-1">{index + 1}</span>
              <a href={`#${section.id}`} className="wiki-link">{section.label}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TableOfContents;
