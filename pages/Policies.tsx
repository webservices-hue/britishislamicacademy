import React from 'react';
import { Section } from '../components/Section';
import { RESOURCES } from '../constants';
import { Download, FileText } from 'lucide-react';
import { Button } from '../components/Button';

export const Policies: React.FC = () => {
  return (
    <>
      <div className="bg-bia-green text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold">School Policies</h1>
      </div>

      <Section>
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-12 border-t-8 border-bia-gold">
            <h2 className="text-2xl font-bold text-bia-green mb-6">BIA Parents' Handbook</h2>
            <p className="text-gray-700 mb-8 text-lg">
                Please download, read and agree to the <span className="font-bold">BIA PARENTS' HANDBOOK</span>. 
                The Parents' handbook contains most of the information you need to know as a parent and student when you intend to join or have joined BIA.
            </p>

            <div className="bg-bia-cream p-6 rounded-lg border border-gray-200 mb-8">
                <h3 className="font-bold text-bia-green mb-4">Expectations:</h3>
                <ul className="space-y-3 text-sm text-gray-700">
                    <li>• We expect that students and parents show clear intention to respect and follow school policies.</li>
                    <li>• We expect that students have memorised the following by the end of each academic year:</li>
                    <li className="pl-4 font-medium text-bia-green">Year 4: 5 Juz</li>
                    <li className="pl-4 font-medium text-bia-green">Year 5: 7 Juz</li>
                    <li className="pl-4 font-medium text-bia-green">Year 6: 15 Juz</li>
                    <li className="pl-4 font-medium text-bia-green">Year 7: 20 Juz</li>
                    <li className="pl-4 font-medium text-bia-green">Year 8: 25 Juz</li>
                    <li className="pl-4 font-medium text-bia-green">Year 9+: 30 Juz</li>
                </ul>
            </div>
            
            <div className="mb-8 p-4 bg-red-50 text-red-800 rounded-lg text-sm">
                <strong>VERY IMPORTANT:</strong> Please read the school policy regarding SOCIAL MEDIA, Electronic GAMES and possessing a phone.
            </div>

            <div className="flex justify-center">
                <a href={RESOURCES.parentHandbook} target="_blank" rel="noopener noreferrer">
                    <Button className="flex items-center gap-3 h-14 text-lg shadow-xl hover:shadow-2xl">
                        <Download className="w-6 h-6" />
                        Download Handbook 2024-2025
                    </Button>
                </a>
            </div>
        </div>
      </Section>
    </>
  );
};