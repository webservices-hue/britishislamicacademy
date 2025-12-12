import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Facebook, Youtube } from 'lucide-react';
import { IMAGES, NAV_LINKS, SOCIALS } from '../constants';
import { Button } from './Button';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-bia-gold/20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <NavLink to="/" className="flex-shrink-0 flex items-center gap-3">
            <img className="h-20 w-auto" src={IMAGES.logo} alt="BIA Logo" />
            <div className="hidden md:block">
              <h1 className="text-xl font-serif font-bold text-bia-green">British Islamic Academy</h1>
              <p className="text-xs text-bia-gold tracking-widest uppercase">Empowering Young Minds</p>
            </div>
          </NavLink>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors hover:text-bia-gold ${
                    isActive ? 'text-bia-green font-bold' : 'text-gray-600'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
               <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600 transition-colors">
                  <Facebook size={20} />
               </a>
               <a href={SOCIALS.youtube} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-600 transition-colors">
                  <Youtube size={20} />
               </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-bia-green focus:outline-none p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-3 rounded-md text-base font-medium ${
                    isActive ? 'bg-bia-green text-white' : 'text-gray-700 hover:bg-gray-50'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
             <div className="flex items-center gap-4 px-3 pt-4 border-t border-gray-100 mt-2">
               <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600 transition-colors">
                  <Facebook size={24} />
               </a>
               <a href={SOCIALS.youtube} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-600 transition-colors">
                  <Youtube size={24} />
               </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};