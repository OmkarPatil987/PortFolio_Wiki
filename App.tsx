
import React, { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import InfoBox from './components/InfoBox';
import Section from './components/Section';
import TableOfContents from './components/TableOfContents';
import Navbar from './components/Navbar';
import { QuickFact, Experience, Project, Reference, BlogPost } from './types';

const App: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const blogPosts: BlogPost[] = [
    {
      id: 'blog-react',
      title: 'React Best Practices in 2025',
      published: 'January 2026',
      readingTime: '5 min',
      category: 'React',
      intro: 'React has evolved significantly, and staying updated with best practices is crucial for building maintainable applications. This article covers essential patterns and techniques every React developer should know in 2025.',
      sections: [
        { title: 'Component Composition over Inheritance', content: 'In 2025, React patterns favor composition. Instead of complex prop drilling or inheritance, developers should use slots and the `children` prop to create highly reusable components.' },
        { title: 'Custom Hooks for Logic Reusability', content: 'Hooks remain the primary way to share logic. Use custom hooks like `useAuth` or `useForm` to separate concern from your UI components.' },
        { title: 'Proper State Management Strategies', content: 'Avoid global state for local problems. Use `URL state` for search filters and `React Query` for server data.' },
        { title: 'Performance Optimization Techniques', content: 'Leverage `memo` sparingly. Focus on "preventing renders" through structural changes first.' }
      ]
    },
    {
      id: 'blog-redux',
      title: 'Mastering State Management with Redux Toolkit',
      published: 'December 2025',
      readingTime: '7 min',
      category: 'State Management',
      intro: 'Redux Toolkit (RTK) has transformed how we handle state in React applications. Learn how to implement clean, efficient state management without boilerplate code.',
      sections: [
        { title: 'Why Redux Toolkit over Classic Redux', content: 'RTK provides a standard way to write Redux logic, solving three common concerns: complexity, boilerplate, and package clutter.' },
        { title: 'Setting up Store Configuration', content: 'Using `configureStore` simplifies middleware setup and automatically enables Redux DevTools.' },
        { title: 'Creating Slices and Reducers', content: 'Slices bundle your actions and reducers together, reducing file switching and improving maintainability.' },
        { title: 'Async Operations with createAsyncThunk', content: 'Handle API states (pending, fulfilled, rejected) natively within your extraReducers.' }
      ]
    },
    {
      id: 'blog-ts',
      title: 'TypeScript Tips for React Developers',
      published: 'November 2025',
      readingTime: '6 min',
      category: 'TypeScript',
      intro: 'TypeScript adds type safety to React applications, catching errors before runtime. Here are practical tips for leveraging TypeScript effectively in your React projects.',
      sections: [
        { title: 'Typing React Components and Props', content: 'Use `React.FC` or just plain interface props. Interface props are generally preferred for better error messages.' },
        { title: 'Generic Components for Reusability', content: 'Build components that can work with any data type using `<T>` generics for tables and lists.' },
        { title: 'Type Guards and Utility Types', content: 'Master `ReturnType`, `Parameters`, and `Pick` to avoid repeating type definitions.' },
        { title: 'Event Handling with TypeScript', content: 'Always type your events (e.g., `React.ChangeEvent<HTMLInputElement>`) to get full autocompletion.' }
      ]
    }
  ];

  const sections = [
    { id: 'about', label: 'About' },
    { id: 'summary', label: 'Summary' },
    { id: 'skills', label: 'Technical Skills' },
    { id: 'experience', label: 'Work Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'blog', label: 'Technical Blog' },
    { id: 'contact', label: 'External links' },
    { id: 'references', label: 'References' },
  ];

  const profileFacts: QuickFact[] = [
    { label: 'Born', value: '1998 (age 27) Pune, India' },
    { label: 'Nationality', value: 'Indian' },
    { label: 'Occupation', value: 'Full-Stack Developer' },
    { label: 'Years active', value: '2024–present' },
    { label: 'Employer', value: <a href="#experience" className="wiki-link">Choice Techlab</a> },
    { label: 'Resume', value: <a href="#" className="wiki-link font-bold">📄 Download CV (PDF)</a> },
    { label: 'Email', value: <a href="mailto:omkarpatil9753@gmail.com" className="wiki-link">omkarpatil9753@gmail.com</a> },
    { label: 'LinkedIn', value: <a href="https://linkedin.com/in/omkarpatil987" target="_blank" className="wiki-link">omkarpatil987</a> },
  ];

  const experiences: Experience[] = [
    {
      id: 'exp1',
      company: 'Choice Techlab',
      location: 'Pune, India',
      role: 'Associate Software Engineer',
      period: 'October 2024 – Present',
      type: 'Full-time',
      description: [
        'Developed dynamic forms for CSR Bihar Government project using React, TypeScript, Formik, and Yup.',
        'Built administrative dashboard and modern frontend components following SDLC best practices.',
        'Ensured responsive design, cross-browser compatibility, accessibility (WCAG).',
        'Implemented secure Aadhaar/PAN linking feature with multi-factor validation.',
      ],
    },
    {
      id: 'exp2',
      company: 'Choice Techlab',
      location: 'Pune, India',
      role: 'Intern',
      period: 'June 2024 – September 2024',
      type: 'Internship',
      description: [
        'Designed stall-booking UI with SVG floor plans and dynamic validation.',
        'Developed safety-award evaluation dashboard with live tracking.',
        'Leveraged Redux Toolkit for state management, improving responsiveness.',
      ],
    },
  ];

  const projects: Project[] = [
    {
      id: 'p1',
      title: 'CSR Bihar Portal',
      type: 'Government Project',
      description: 'Comprehensive multi-step form and admin dashboard for a major government CSR initiative enabling management of applications with robust validation.',
      techStack: ['React', 'TypeScript', 'Formik', 'Yup', 'Material UI'],
      githubUrl: '#',
      date: '2024',
      features: ['Dynamic multi-step validation', 'Secure Aadhaar/PAN MFA linking', 'Role-based access control'],
      implementation: 'Built with React and TypeScript. Deployed on AWS EC2 with Docker.'
    },
    {
      id: 'p2',
      title: 'FroSolar CRM',
      type: 'Enterprise CRM',
      description: 'Scalable CRM system for the solar energy domain, streamlining sales workflows.',
      techStack: ['React', 'Node.js', 'Redux', 'MongoDB', 'Docker', 'AWS'],
      githubUrl: '#',
      date: '2024',
      features: ['Automated follow-up lead system', 'Telecalling dashboard', 'JWT Authentication'],
      implementation: 'Frontend with React/Redux. Backend with Node.js/Express.'
    }
  ];

  const references: Reference[] = [
    { id: 1, text: "Omkar Patil LinkedIn Profile", url: "https://linkedin.com/in/omkarpatil987" },
    { id: 2, text: "Omkar Patil GitHub Portfolio", url: "#" },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <div className="flex flex-col min-h-screen">
      {showBackToTop && (
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="back-to-top hidden md:block"
        >
          ↑ Back to top
        </button>
      )}

      <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

      <div className="flex flex-1 max-w-[1200px] mx-auto w-full px-4 md:px-0">
        <Sidebar 
          sections={sections} 
          isOpen={isSidebarOpen} 
          onClose={() => setIsSidebarOpen(false)} 
        />

        <main className="flex-1 wiki-content p-4 md:p-8 pt-4 wiki-border border-t-0 border-b-0 min-w-0">
          <div id="breadcrumb" className="text-[11px] mb-2 hidden md:flex gap-1 opacity-70">
             <a href="#" className="wiki-link">Home</a> &gt; <span>Omkar Patil</span> &gt; <span className="text-gray-500">Full-Stack Developer</span>
          </div>

          <h1 className="wiki-serif wiki-section-border mb-1 pb-1 text-2xl md:text-3xl">Omkar Patil</h1>
          
          <div className="mb-4 italic text-[13px] opacity-80">
            From Portfolio, the free developer profile
          </div>

          <InfoBox 
            title="Omkar Patil" 
            subtitle="Full-Stack Developer"
            imageUrl="https://picsum.photos/seed/omkar/250/300" 
            facts={profileFacts} 
          />

          <Section id="about" title="About">
            <p className="mb-4 text-[15px]">
              <b>Omkar Patil</b> (born 1998) is an Indian <b>Full-Stack Developer</b> based in Pune, specializing in building responsive and scalable web applications. He currently focuses on component-based architecture using modern technologies like <b>React.js</b>.
            </p>
          </Section>

          <Section id="summary" title="Summary">
            <p className="mb-4 text-[15px]">
              Patil has over a year of professional experience in building enterprise-grade applications. His expertise includes <b>Node.js</b>, <b>Golang</b>, and state management using <b>Redux Toolkit</b>. He is committed to writing clean, optimized code that follows performance standards.
            </p>
          </Section>

          <TableOfContents sections={sections} />

          <Section id="skills" title="Technical Skills">
            <div className="overflow-x-auto">
              <table className="wiki-border border-collapse w-full text-sm mb-4">
                <thead>
                  <tr className="bg-[#eaecf0]">
                    <th className="wiki-border p-2 text-left">Category</th>
                    <th className="wiki-border p-2 text-left">Technologies</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="wiki-border p-2 font-bold bg-[#f8f9fa] w-1/4">Frontend</td><td className="wiki-border p-2">React, TypeScript, JS (ES6+), HTML5, CSS3</td></tr>
                  <tr><td className="wiki-border p-2 font-bold bg-[#f8f9fa]">Backend</td><td className="wiki-border p-2">Node.js, Express, Golang, REST APIs</td></tr>
                  <tr><td className="wiki-border p-2 font-bold bg-[#f8f9fa]">Databases</td><td className="wiki-border p-2">MongoDB, PostgreSQL</td></tr>
                  <tr><td className="wiki-border p-2 font-bold bg-[#f8f9fa]">DevOps</td><td className="wiki-border p-2">Docker, AWS (EC2, S3), Git, CI/CD</td></tr>
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="experience" title="Work Experience">
            {experiences.map((exp) => (
              <div key={exp.id} className="mb-8">
                <h3 className="mb-1 text-lg font-bold">{exp.role} <span className="font-normal text-sm italic ml-2">({exp.period})</span></h3>
                <div className="text-sm font-bold opacity-80">{exp.company}, {exp.location}</div>
                <ul className="list-disc ml-6 mt-2 space-y-1">
                  {exp.description.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              </div>
            ))}
          </Section>

          <Section id="projects" title="Projects">
            {projects.map((project) => (
              <div key={project.id} id={project.id} className="mb-10 pb-6 border-b border-gray-100 last:border-0">
                <h3 className="font-bold text-xl mb-2 text-[#202122]">{project.title}</h3>
                <p className="mb-3 text-[15px]">{project.description}</p>
                <div className="text-sm">
                  <b>Stack:</b> {project.techStack.join(', ')}
                </div>
                <ul className="list-disc ml-6 mt-2 text-sm">
                  {project.features.map((f, idx) => <li key={idx}>{f}</li>)}
                </ul>
                <div className="mt-2"><a href={project.githubUrl} className="wiki-link text-xs font-bold underline">Source Code</a></div>
              </div>
            ))}
          </Section>

          <Section id="blog" title="Technical Blog">
            <div className="bg-[#f8f9fa] border border-[#a2a9b1] p-4 mb-4 text-sm leading-relaxed">
              Archived technical articles written by Omkar Patil regarding modern web architecture. Click on a title to read the article.
            </div>
            <ul className="list-disc ml-8 space-y-2 mb-8 text-[15px]">
              {blogPosts.map(post => (
                <li key={`list-${post.id}`}>
                  <a href={`#${post.id}`} className="wiki-link font-bold">{post.title}</a>
                </li>
              ))}
            </ul>
          </Section>

          {blogPosts.map((post) => (
            <Section key={post.id} id={post.id} title={post.title} level={3}>
              <div className="mb-10 pb-6 border-b border-gray-100 last:border-0">
                <div className="text-[11px] text-gray-500 mb-3 bg-gray-50 p-1 px-2 inline-block border border-gray-200 rounded">
                  {post.published} | Category: <b>{post.category}</b> | {post.readingTime} read
                </div>
                <p className="mb-4 text-[16px] leading-relaxed font-serif italic text-gray-700">{post.intro}</p>
                <div className="space-y-6 ml-2 border-l-4 border-[#eaecf0] pl-4">
                  {post.sections.map((s, idx) => (
                    <div key={idx} className="mb-4">
                      <div className="font-bold text-md mb-1 wiki-serif text-[#202122]">{s.title}</div>
                      <p className="text-[15px] text-[#202122] leading-relaxed">{s.content}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6"><a href="#blog" className="wiki-link text-xs font-bold">↑ Back to Article List</a></div>
              </div>
            </Section>
          ))}

          <Section id="contact" title="External links">
            <ul className="list-disc ml-6 space-y-2 text-sm">
              <li><b>Curriculum Vitae</b>: <a href="#" className="wiki-link font-bold underline">Download PDF Resume</a></li>
              <li><b>Email</b>: <a href="mailto:omkarpatil9753@gmail.com" className="wiki-link">omkarpatil9753@gmail.com</a></li>
              <li><a href="https://linkedin.com/in/omkarpatil987" target="_blank" className="wiki-link">LinkedIn profile</a> – Career history and professional network</li>
              <li><a href="#" className="wiki-link">GitHub Profile</a> – Public code repositories</li>
            </ul>
          </Section>

          <Section id="references" title="References">
            <ol className="list-decimal ml-8 text-xs space-y-1 text-gray-600">
              {references.map((ref) => (
                <li key={ref.id} id={`ref${ref.id}`}>
                  ^ <a href={ref.url} className="wiki-link">{ref.text}</a>. Retrieved Oct 2024.
                </li>
              ))}
            </ol>
          </Section>

          <footer className="mt-16 pt-6 border-t border-[#a2a9b1] text-[12px] text-[#54595d]">
            <div className="mb-2">This page was last edited on 23 October {currentYear}, at 11:30 (UTC).</div>
            <div className="mb-6 italic">Wikipedia® is a registered trademark of the <a href="#" className="wiki-link">Wikimedia Foundation, Inc.</a>, a non-profit organization.</div>
            <div className="flex flex-wrap gap-4 opacity-80 mb-6">
              <a href="#" className="wiki-link">Privacy policy</a>
              <a href="#" className="wiki-link">About Portfolio</a>
              <a href="#" className="wiki-link">Developers</a>
              <a href="#" className="wiki-link">Cookie statement</a>
            </div>
            <div className="flex justify-end gap-3 mt-4 opacity-50">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Wikimedia-logo.svg/100px-Wikimedia-logo.svg.png" className="h-8" alt="Wikimedia" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Powered_by_MediaWiki_with_wordmark.svg/120px-Powered_by_MediaWiki_with_wordmark.svg.png" className="h-8" alt="MediaWiki" />
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default App;
