export function About() {
    return (
        <div className="min-h-screen px-6 pt-32 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900">
            <div className="max-w-6xl mx-auto w-full space-y-8">
                {/* Main Profile Section */}
                <div className="bg-black/40 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10">
                    <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 md:gap-12">
                        {/* Photo Section - Moved to top for mobile */}
                        <div className="flex-shrink-0 order-1 lg:order-2">
                            <div className="w-48 h-48 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-4 border-white/20 overflow-hidden shadow-2xl">
                                {/* Replace with your actual image */}
                                <div className="w-full h-full bg-gray-600/30 flex items-center justify-center">
                                    <span className="text-white/50 text-sm md:text-base">Your Photo</span>
                                </div>
                            </div>
                        </div>

                        {/* Text Content */}
                        <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
                            {/* Title - Smaller than name */}
                            <div className="mb-4">
                                <h2 className="text-white/80 text-lg md:text-xl font-medium tracking-wide">
                                    FULLSTACK DEV
                                </h2>
                            </div>

                            {/* Name */}
                            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                                Rashid
                            </h1>

                            {/* Quote Line */}
                            <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl">
                                a Full Stack Developer passionate about building
                                performant, user-friendly, and scalable applications.
                            </p>

                            {/* Buttons Container - Inline on mobile */}
                            <div className="flex flex-row gap-4 justify-center lg:justify-start">
                                {/* Hire Me Button */}
                                <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-xl font-semibold text-base hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                                    Hire me
                                </button>

                                {/* Copy Email Button */}
                                <button className="bg-transparent text-white border border-white/30 px-8 py-3 rounded-xl font-semibold text-base hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
                                    Copy Email
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Grid Layout for Sections */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column */}
                    <div className="space-y-8">
                        {/* Record Work Section */}
                        <div className="bg-black/40 backdrop-blur-lg rounded-3xl p-8 border border-white/10">
                            <h3 className="text-white text-xl font-semibold mb-8">Record Work</h3>

                            <div className="space-y-6">
                                {/* E-commerce Website */}
                                <div className="group">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-white/60 text-sm">2025</span>
                                    </div>
                                    <div className="border-l-2 border-orange-500/50 pl-4 group-hover:border-orange-500 transition-all duration-300">
                                        <h4 className="text-white font-medium text-lg mb-1">E-commerce Website</h4>
                                        <p className="text-white/60 text-sm">Learning pospus • React</p>
                                    </div>
                                </div>

                                {/* Portfolio */}
                                <div className="group">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-white/60 text-sm">2025</span>
                                    </div>
                                    <div className="border-l-2 border-orange-500/50 pl-4 group-hover:border-orange-500 transition-all duration-300">
                                        <h4 className="text-white font-medium text-lg mb-1">Portfolio</h4>
                                        <p className="text-white/60 text-sm">React</p>
                                    </div>
                                </div>

                                {/* Empty Space for New Work */}
                                <div className="group">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-white/60 text-sm">Coming Soon</span>
                                    </div>
                                    <div className="border-l-2 border-white/20 pl-4 group-hover:border-white/40 transition-all duration-300">
                                        <h4 className="text-white/50 font-medium text-lg mb-1">Add New Project</h4>
                                        <p className="text-white/40 text-sm">Your next amazing work</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* iOS App Section */}
                        <div className="bg-black/40 backdrop-blur-lg rounded-3xl p-8 border border-white/10">
                            <h3 className="text-white text-xl font-semibold mb-4">iOS Mobile App</h3>
                            {/* Add your iOS app content here */}
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-8">
                        {/* Product Design Section */}
                        <div className="bg-black/40 backdrop-blur-lg rounded-3xl p-8 border border-white/10">
                            <h3 className="text-white text-xl font-semibold mb-8">Skills & Technologies</h3>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {/* HTML */}
                                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 group">
                                    <div className="text-2xl mb-2"><i className="devicon-html5-plain colored"></i></div>
                                    <span className="text-white text-sm font-medium">HTML</span>
                                </div>

                                {/* CSS */}
                                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 group">
                                    <div className="text-2xl mb-2"><i className="devicon-css3-plain colored"></i></div>
                                    <span className="text-white text-sm font-medium">CSS</span>
                                </div>

                                {/* Bootstrap */}
                                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 group">
                                    <div className="text-2xl mb-2"><i className="devicon-bootstrap-plain colored"></i></div>
                                    <span className="text-white text-sm font-medium">Bootstrap</span>
                                </div>

                                {/* Tailwind */}
                                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 group">
                                    <div className="text-2xl mb-2"><i className="devicon-tailwindcss-plain colored"></i></div>
                                    <span className="text-white text-sm font-medium">Tailwind</span>
                                </div>

                                {/* JavaScript */}
                                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 group">
                                    <div className="text-2xl mb-2"><i className="devicon-javascript-plain colored"></i></div>
                                    <span className="text-white text-sm font-medium">JavaScript</span>
                                </div>

                                {/* C# */}
                                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 group">
                                    <div className="text-2xl mb-2"><i className="devicon-csharp-plain colored"></i></div>
                                    <span className="text-white text-sm font-medium">C#</span>
                                </div>

                                {/* React */}
                                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 group">
                                    <div className="text-2xl mb-2"><i className="devicon-react-original colored"></i></div>
                                    <span className="text-white text-sm font-medium">React</span>
                                </div>

                                {/* Redux */}
                                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 group">
                                    <div className="text-2xl mb-2"><i className="devicon-redux-original colored"></i></div>
                                    <span className="text-white text-sm font-medium">Redux</span>
                                </div>

                                {/* .NET Core */}
                                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 group">
                                    <div className="text-2xl mb-2"><i className="devicon-dotnetcore-plain colored"></i></div>
                                    <span className="text-white text-sm font-medium">.NET Core</span>
                                </div>

                                {/* ASP.NET Core */}
                                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 group">
                                    <div className="text-2xl mb-2"><i className="devicon-dot-net-plain colored"></i></div>
                                    <span className="text-white text-sm font-medium">ASP.NET Core</span>
                                </div>

                                {/* Figma */}
                                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 group">
                                    <div className="text-2xl mb-2"><i className="devicon-figma-plain colored"></i></div>
                                    <span className="text-white text-sm font-medium">Figma</span>
                                </div>

                                {/* Git */}
                                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 group">
                                    <div className="text-2xl mb-2"><i className="devicon-git-plain colored"></i></div>
                                    <span className="text-white text-sm font-medium">Git</span>
                                </div>

                                {/* GitHub */}
                                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 group">
                                    <div className="text-2xl mb-2"><i className="devicon-github-original colored"></i></div>
                                    <span className="text-white text-sm font-medium">GitHub</span>
                                </div>
                            </div>
                        </div>

                        {/* Footer Section */}
                        <div className="relative w-full overflow-hidden rounded-2xl bg-[#1A1A1A] border border-neutral-800">
                            {/* Decorative gradient glow effect - adjusted for a softer, wider shade */}
                            <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-red-600/20 via-red-600/5 to-transparent blur-3xl pointer-events-none -translate-x-1/3"></div>

                            {/* Content wrapper with flexbox for layout */}
                            <div className="relative z-10 flex items-center justify-between w-full px-8 py-3 text-sm font-light text-neutral-400">
                                {/* Left Section: Portfolio Title */}
                                <div className="font-medium text-white">
                                    <p>Portfolio 2024</p>
                                </div>

                                {/* Middle Section: Social Media Links */}
                                <div className="flex items-center gap-x-6">
                                    <a href="#" className="font-medium text-red-500 transition-colors duration-300 hover:text-red-400">Twitter</a>
                                    <a href="#" className="transition-colors duration-300 hover:text-white">Instagram</a>
                                    <a href="#" className="transition-colors duration-300 hover:text-white">Linkedin</a>
                                </div>

                                {/* Right Section: Availability Status */}
                                <div className="flex items-center gap-2 px-3 py-1.5 bg-neutral-800/70 border border-neutral-700 rounded-full">
                                    {/* Pulsing red dot indicator */}
                                    <span className="relative flex w-2.5 h-2.5">
                                        <span className="absolute inline-flex w-full h-full bg-red-500 rounded-full opacity-75 animate-ping"></span>
                                        <span className="relative inline-flex w-2.5 h-2.5 bg-red-500 rounded-full"></span>
                                    </span>
                                    <span className="text-xs font-semibold text-neutral-200 uppercase tracking-wider">
                                        Available for Job
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}