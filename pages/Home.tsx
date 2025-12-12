import React from 'react';
import { NavLink } from 'react-router-dom';
import { Star, CheckCircle, ArrowRight } from 'lucide-react';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { IMAGES } from '../constants';

export const Home: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="relative h-[80vh] w-full overflow-hidden">
        <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105"
            style={{ backgroundImage: `url(${IMAGES.banner})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-bia-green/90 to-bia-green/40 mix-blend-multiply" />
        </div>
        
        <div className="relative h-full max-w-7xl mx-auto px-4 md:px-8 flex items-center">
          <div className="max-w-2xl text-white space-y-6 animate-fade-in-up">
            <span className="inline-block px-4 py-1 bg-bia-gold/90 text-bia-green font-bold text-sm tracking-widest uppercase rounded-full">
              Empowering Young Minds
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
              Unlocking Potential Through <span className="text-bia-gold">Education</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-100 max-w-lg leading-relaxed">
              Nurturing hearts and minds with a balanced approach to Islamic and academic excellence in Hargeisa.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <NavLink to="/offerings">
                <Button className="h-12 text-lg">Explore Programs</Button>
              </NavLink>
              <NavLink to="/contact">
                <Button variant="white" className="h-12 text-lg">Contact Us</Button>
              </NavLink>
            </div>
          </div>
        </div>
      </div>

      {/* Our Story / Journey Teaser */}
      <Section className="relative overflow-hidden">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-bia-gold/20 rounded-full z-0" />
            <img 
                src={IMAGES.home.story} 
                alt="Students learning" 
                className="relative z-10 rounded-2xl shadow-xl w-full h-[500px] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-bia-gold rounded-2xl z-0 hidden md:block" />
          </div>
          <div className="order-1 md:order-2 space-y-6">
            <h4 className="text-bia-gold font-bold tracking-wider uppercase text-sm">Our Story</h4>
            <h2 className="text-4xl font-serif font-bold text-bia-green">About Our Journey</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              British Islamic Academy is committed to providing quality education in a nurturing and inclusive environment. 
              We believe in fostering not just academic success, but strong moral character rooted in Islamic values.
            </p>
            <NavLink to="/about">
              <Button variant="outline" className="mt-4 group">
                Read Full Story 
                <ArrowRight className="inline ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </NavLink>
          </div>
        </div>
      </Section>

      {/* Offerings Section */}
      <Section bgColor="bg-bia-cream" id="programs">
        <div className="text-center max-w-3xl mx-auto mb-16">
           <h4 className="text-bia-gold font-bold tracking-wider uppercase text-sm mb-2">Our Programs</h4>
           <h2 className="text-4xl font-serif font-bold text-bia-green">Explore Our Offerings</h2>
           <p className="text-gray-600 mt-4">Comprehensive education designed to build a strong foundation for both deen and dunya.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            {[
                {
                    title: "Islamic Studies & Quraan",
                    img: IMAGES.home.offerings.islamic,
                    desc: "Faith-based education fostering spiritual growth and Islamic knowledge."
                },
                {
                    title: "Arabic Language",
                    img: IMAGES.home.offerings.arabic,
                    desc: "Language courses emphasizing Arabic proficiency for better understanding of Islamic texts."
                },
                {
                    title: "Extra-curricular Activities",
                    img: IMAGES.home.offerings.activities,
                    desc: "Engaging activities enriching student's creativity, leadership and teamwork."
                }
            ].map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
                    <div className="relative h-64 overflow-hidden">
                        <img 
                            src={item.img} 
                            alt={item.title} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                    </div>
                    <div className="p-8">
                        <h3 className="text-xl font-bold text-bia-green mb-3">{item.title}</h3>
                        <p className="text-gray-600 mb-6">{item.desc}</p>
                        <NavLink to="/offerings" className="text-bia-gold font-medium hover:text-bia-green transition-colors inline-flex items-center gap-2">
                            Learn More <ArrowRight className="w-4 h-4" />
                        </NavLink>
                    </div>
                </div>
            ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section>
        <div className="text-center mb-16">
             <h4 className="text-bia-gold font-bold tracking-wider uppercase text-sm mb-2">Parents' Stories</h4>
             <h2 className="text-4xl font-serif font-bold text-bia-green">What Others Say About BIA</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 relative">
                <div className="flex gap-1 mb-4 text-amber-400">
                    {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" size={16} />)}
                </div>
                <p className="text-gray-700 italic mb-6 text-lg">
                    "Exceptional educational experience that has transformed my child's perspective on learning. Clear focus on Quraan and Islamic Studies as well as the worldly faculties."
                </p>
                <div className="flex items-center gap-4">
                    <img src={IMAGES.testimonials.sAbdi} alt="S. Abdi" className="w-14 h-14 rounded-full object-cover border-2 border-bia-gold" />
                    <div>
                        <p className="font-bold text-bia-green">S. Abdi</p>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Director</p>
                    </div>
                </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 relative">
                <div className="flex gap-1 mb-4 text-amber-400">
                    {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" size={16} />)}
                </div>
                <p className="text-gray-700 italic mb-6 text-lg">
                    "Challenging at times but supportive and inspiring environment, helping my daughter excel both academically and personally."
                </p>
                <div className="flex items-center gap-4">
                    <img src={IMAGES.testimonials.fSaeed} alt="F. Saeed" className="w-14 h-14 rounded-full object-cover border-2 border-bia-gold" />
                    <div>
                        <p className="font-bold text-bia-green">F. Saeed</p>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Business Owner</p>
                    </div>
                </div>
            </div>
        </div>
      </Section>

      {/* Unique Value Proposition */}
      <Section bgColor="bg-bia-cream">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
                 <img 
                    src={IMAGES.home.valueProp} 
                    alt="Unique Value" 
                    className="rounded-xl shadow-2xl w-full object-cover h-[600px]"
                 />
                 <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-bia-gold/10 rounded-full -z-10" />
                 <div className="absolute -top-8 -right-8 w-32 h-32 bg-bia-green/5 rounded-full -z-10" />
            </div>

            <div className="space-y-8">
                <div>
                    <h4 className="text-bia-gold font-bold tracking-wider uppercase text-sm mb-2">Why Choose Us</h4>
                    <h2 className="text-4xl font-serif font-bold text-bia-green mb-6">Our Unique Value Proposition</h2>
                    <p className="text-gray-600 mb-4">
                        Discover what sets us apart and makes us the preferred choice for young Muslim <span className="font-bold">practising</span> learners.
                    </p>
                    <p className="text-gray-600">
                        <span className="font-bold text-bia-green">Out AIM:</span> Help produce a Faithful, strong, confident, intelligent and knowledgeable in Deen and Dunya Muslim.
                    </p>
                </div>

                <div className="space-y-4">
                    {[
                        "Inclusive Education Approach",
                        "Innovative Teaching Methods",
                        "Community Engagement Initiatives",
                        "Graduate from the mainstream school while having memorised the Holy Quraan and much of the Deen texts and Motoon."
                    ].map((item, idx) => (
                        <div key={idx} className="flex items-start gap-4">
                            <CheckCircle className="w-6 h-6 text-bia-green shrink-0 mt-0.5" />
                            <p className="text-gray-700 font-medium">{item}</p>
                        </div>
                    ))}
                </div>
                
                <div className="pt-4">
                    <NavLink to="/offerings">
                         <Button>Join Our Community</Button>
                    </NavLink>
                </div>
            </div>
        </div>
      </Section>

      {/* CTA Footer */}
      <Section bgColor="bg-bia-green" className="text-center text-white">
        <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Join Our Community</h2>
            <p className="text-bia-cream/90 text-lg">Enroll your child today and embark on a journey of educational excellence with British Islamic Academy.</p>
            <NavLink to="/contact">
                <Button variant="white" className="mt-4">Enroll Now</Button>
            </NavLink>
        </div>
      </Section>
    </>
  );
};