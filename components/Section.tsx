import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  bgColor?: string;
  id?: string;
}

export const Section: React.FC<SectionProps> = ({ children, className = '', bgColor = 'bg-transparent', id }) => {
  return (
    <section id={id} className={`py-16 md:py-24 px-4 md:px-8 ${bgColor} ${className}`}>
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </section>
  );
};