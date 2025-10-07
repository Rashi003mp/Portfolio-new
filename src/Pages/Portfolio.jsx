export function Portfolio() {
  const projects = [
    {
      id: 1,
      title: "Project One",
      description: "A modern web application built with React and TypeScript",
      category: "Web Development"
    },
    {
      id: 2,
      title: "Project Two",
      description: "E-commerce platform with real-time inventory management",
      category: "Full Stack"
    },
    {
      id: 3,
      title: "Project Three",
      description: "Mobile-first responsive design system",
      category: "UI/UX Design"
    },
    {
      id: 4,
      title: "Project Four",
      description: "AI-powered analytics dashboard",
      category: "Data Visualization"
    },
    {
      id: 5,
      title: "Project Five",
      description: "Social media management tool",
      category: "Web Development"
    },
    {
      id: 6,
      title: "Project Six",
      description: "Blockchain-based marketplace",
      category: "Web3"
    }
  ];

  return (
    <div className="min-h-screen px-4 pt-24 pb-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-white text-5xl md:text-6xl mb-4">Portfolio</h1>
        <p className="text-white/60 text-lg mb-12">
          A showcase of my recent projects and work
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer"
            >
              <div className="aspect-video bg-gradient-to-br from-white/10 to-white/5 rounded-xl mb-4 flex items-center justify-center group-hover:from-white/20 group-hover:to-white/10 transition-all duration-300">
                <span className="text-white/40 text-sm">{project.category}</span>
              </div>
              <h3 className="text-white text-xl mb-2">{project.title}</h3>
              <p className="text-white/60">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
