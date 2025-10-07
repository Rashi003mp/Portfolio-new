import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
// import exampleImage from 'figma:asset/b82b65e817501e5ba8a7f446abe88943a08ac5a1.png';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Desktop & Mobile Navbar */}
      <nav className="fixed top-4 md:top-8 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] md:w-auto">
        <div className="flex items-center justify-between gap-4 md:gap-12 px-4 md:px-8 py-3 md:py-4 bg-black/80 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl shadow-black/50">
          {/* Logo */}
          

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8 lg:gap-16">
            <Link
              to="/about"
              className={`relative transition-colors duration-300 group ${
                isActive('/about') || isActive('/') ? 'bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent' : 'text-white/70 hover:text-white'
              }`}
            >
              <span className="tracking-wider uppercase text-sm">About</span>
              <span className={`absolute -bottom-1 left-0 h-[1px] bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-300 ${
                isActive('/about') || isActive('/') ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>

            <Link
              to="/portfolio"
              className={`relative transition-colors duration-300 group ${
                isActive('/portfolio') ? 'bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent' : 'text-white/70 hover:text-white'
              }`}
            >
              <span className="tracking-wider uppercase text-sm">Portfolio</span>
              <span className={`absolute -bottom-1 left-0 h-[1px] bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-300 ${
                isActive('/portfolio') ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>

            <Link
              to="/contact"
              className={`relative transition-colors duration-300 group ${
                isActive('/contact') ? 'bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent' : 'text-white/70 hover:text-white'
              }`}
            >
              <span className="tracking-wider uppercase text-sm">Contact</span>
              <span className={`absolute -bottom-1 left-0 h-[1px] bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-300 ${
                isActive('/contact') ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white/70 hover:text-white transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        >
          <div
            className="fixed top-20 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1 p-4 bg-black/90 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl shadow-black/50">
              <Link
                to="/about"
                onClick={handleLinkClick}
                className={`relative transition-colors duration-300 group px-6 py-4 rounded-2xl hover:bg-white/5 ${
                  isActive('/about') || isActive('/') ? 'bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent bg-white/5' : 'text-white/70 hover:text-white'
                }`}
              >
                <span className="tracking-wider uppercase text-sm">About</span>
              </Link>

              <Link
                to="/portfolio"
                onClick={handleLinkClick}
                className={`relative transition-colors duration-300 group px-6 py-4 rounded-2xl hover:bg-white/5 ${
                  isActive('/portfolio') ? 'bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent bg-white/5' : 'text-white/70 hover:text-white'
                }`}
              >
                <span className="tracking-wider uppercase text-sm">Portfolio</span>
              </Link>

              <Link
                to="/contact"
                onClick={handleLinkClick}
                className={`relative transition-colors duration-300 group px-6 py-4 rounded-2xl hover:bg-white/5 ${
                  isActive('/contact') ? 'bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent bg-white/5' : 'text-white/70 hover:text-white'
                }`}
              >
                <span className="tracking-wider uppercase text-sm">Contact</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
