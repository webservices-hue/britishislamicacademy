import React from 'react';
import { NavLink } from 'react-router-dom';
import { Mail, MapPin, Phone, Facebook, Youtube } from 'lucide-react';
import { SOCIALS, NAV_LINKS, IMAGES } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-bia-green text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 bg-white p-2 w-fit rounded-lg">
                <img src={IMAGES.logo} alt="BIA Logo" className="h-16 w-auto" />
            </div>
            <p className="text-bia-cream/80 text-sm leading-relaxed">
              British Islamic Academy is committed to providing quality education in a nurturing and inclusive environment, combining Islamic values with academic excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-bia-gold font-serif text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <NavLink to={link.path} className="text-bia-cream/80 hover:text-bia-gold transition-colors text-sm">
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-bia-gold font-serif text-lg font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-bia-cream/80 text-sm">
                <MapPin className="w-5 h-5 text-bia-gold shrink-0" />
                <span>Jigjiga Yar, Hargeisa, Somaliland</span>
              </li>
              <li className="flex items-center gap-3 text-bia-cream/80 text-sm">
                <Phone className="w-5 h-5 text-bia-gold shrink-0" />
                <span>+252 63 6961785</span>
              </li>
              <li className="flex items-center gap-3 text-bia-cream/80 text-sm">
                <Mail className="w-5 h-5 text-bia-gold shrink-0" />
                <span>info@britishislamicacademy.com</span>
              </li>
            </ul>
          </div>

           {/* Socials */}
           <div>
            <h3 className="text-bia-gold font-serif text-lg font-bold mb-6">Follow Us</h3>
            <div className="flex gap-4">
                <a 
                    href={SOCIALS.facebook} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-bia-gold transition-colors"
                >
                    <Facebook className="w-5 h-5" />
                </a>
                <a 
                    href={SOCIALS.youtube} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-bia-gold transition-colors"
                >
                    <Youtube className="w-5 h-5" />
                </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-bia-cream/60 text-sm">
            &copy; {new Date().getFullYear()} British Islamic Academy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};