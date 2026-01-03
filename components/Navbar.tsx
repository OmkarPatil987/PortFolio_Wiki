
import React from 'react';

interface NavbarProps {
  onMenuClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onMenuClick }) => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="h-[40px] flex items-center justify-between px-2 md:px-4 text-[11px] md:text-xs wiki-bg-gray border-b border-[#a2a9b1] sticky top-0 z-[100] w-full shadow-sm">
      <div className="flex items-center gap-2 md:gap-4 h-full">
        <button 
          onClick={onMenuClick} 
          className="md:hidden p-1.5 hover:bg-gray-200 rounded flex items-center"
          aria-label="Toggle Menu"
        >
           <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
           </svg>
        </button>
        <div className="font-bold cursor-default px-2 border-b-2 border-[#0645ad] h-full flex items-center">Portfolio</div>
        <button onClick={() => scrollTo('projects')} className="wiki-link px-2 h-full flex items-center hidden sm:flex">Projects</button>
        <button onClick={() => scrollTo('blog')} className="wiki-link px-2 h-full flex items-center hidden sm:flex">Blog</button>
        <button onClick={() => scrollTo('contact')} className="wiki-link px-2 h-full flex items-center hidden sm:flex">Contact</button>
      </div>
      <div className="flex items-center gap-2 md:gap-4 h-full">
        <a href="#" className="wiki-link cursor-pointer h-full flex items-center hidden md:flex">View history</a>
        <div className="flex items-center border border-[#a2a9b1] bg-white h-7 px-2 ml-1">
          <input type="text" placeholder="Search" className="outline-none w-24 md:w-32 bg-transparent" />
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
