
import React from 'react';

interface SidebarProps {
  sections: { id: string; label: string; subItems?: { id: string; label: string }[] }[];
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ sections, isOpen, onClose }) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-[60] md:hidden" 
          onClick={onClose}
        />
      )}
      
      <aside className={`
        fixed md:sticky top-0 left-0 h-screen overflow-y-auto z-[70]
        w-44 shrink-0 bg-[#f6f6f6] border-r border-[#a2a9b1] md:border-none
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-4 pt-4">
          <div className="flex flex-col items-center mb-6">
            <a href="/" onClick={onClose}>
              <img 
                src="https://upload.wikimedia.org/wikipedia/en/thumb/8/80/Wikipedia-logo-v2.svg/1200px-Wikipedia-logo-v2.svg.png" 
                alt="Wiki Logo" 
                className="w-24 h-24 md:w-32 md:h-32 mb-2"
              />
            </a>
          </div>
          
          <div className="text-[12px]">
            <h3 className="text-[#54595d] font-normal border-b border-[#a2a9b1] mb-1 pb-1">Navigation</h3>
            <ul className="list-none p-0 mb-4">
              {sections.map(section => (
                <li key={section.id} className="mb-1">
                  <a href={`#${section.id}`} onClick={onClose} className="wiki-link block py-1">{section.label}</a>
                  {section.subItems && (
                    <ul className="list-none pl-3 mt-1 opacity-80">
                      {section.subItems.map(sub => (
                        <li key={sub.id} className="mb-1">
                          <a href={`#${sub.id}`} onClick={onClose} className="wiki-link italic text-[11px] block py-0.5">{sub.label}</a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>

            <h3 className="text-[#54595d] font-normal border-b border-[#a2a9b1] mb-1 pb-1">External Links</h3>
            <ul className="list-none p-0 mb-4">
              <li className="mb-1"><a href="https://linkedin.com/in/omkarpatil987" target="_blank" className="wiki-link block py-1">LinkedIn</a></li>
              <li className="mb-1"><a href="#" target="_blank" className="wiki-link block py-1">GitHub</a></li>
              <li className="mb-1"><a href="#" className="wiki-link block py-1">Contact</a></li>
            </ul>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
