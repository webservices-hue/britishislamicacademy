import React from 'react';
import { Section } from '../components/Section';
import { IMAGES } from '../constants';
import { Quote } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <>
      {/* Header */}
      <div className="bg-bia-green text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold">Our Journey</h1>
        <p className="mt-4 text-bia-cream/80 max-w-2xl mx-auto px-4">
          Over a decade of dedication to raising the next generation of leaders.
        </p>
      </div>

      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
                <img 
                    src={IMAGES.about.journey} 
                    alt="Graduation Ceremony" 
                    className="rounded-xl shadow-lg w-full"
                />
                 <div className="absolute -bottom-6 -right-6 bg-bia-gold text-bia-green p-6 rounded-tl-3xl rounded-br-lg shadow-xl hidden md:block max-w-xs">
                    <p className="font-serif font-bold text-xl">"Nurturing Character, Inspiring Excellence"</p>
                </div>
            </div>

            <div className="space-y-6">
                <div className="flex items-start gap-4">
                    <Quote className="text-bia-gold w-12 h-12 rotate-180 shrink-0 opacity-50" />
                    <div>
                        <h2 className="text-3xl font-serif font-bold text-bia-green mb-4">About Our Journey</h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            With over a decade of experience in nurturing young minds, we are committed to providing a holistic education that focuses on character development and academic excellence.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Our dedicated staff members are highly qualified professionals who are passionate about guiding and inspiring students on their educational journey. We take pride in creating an environment where Islamic values are interwoven with modern curriculum standards.
                        </p>
                    </div>
                </div>
                
                <div className="grid grid-cols-2 gap-6 mt-8">
                    <div className="bg-bia-cream p-6 rounded-lg text-center border-b-4 border-bia-gold">
                        <span className="block text-4xl font-bold text-bia-green mb-2">10+</span>
                        <span className="text-sm text-gray-600 uppercase tracking-wide">Years Experience</span>
                    </div>
                    <div className="bg-bia-cream p-6 rounded-lg text-center border-b-4 border-bia-gold">
                        <span className="block text-4xl font-bold text-bia-green mb-2">100%</span>
                        <span className="text-sm text-gray-600 uppercase tracking-wide">Dedicated Staff</span>
                    </div>
                </div>
            </div>
        </div>
      </Section>
    </>
  );
};