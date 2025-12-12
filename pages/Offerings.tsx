import React from 'react';
import { Section } from '../components/Section';
import { IMAGES } from '../constants';

const OfferingCard = ({ title, desc, img, align = 'left', number }: { title: string, desc: string, img: string, align?: 'left' | 'right', number: string }) => {
    return (
        <div className={`flex flex-col md:flex-row ${align === 'right' ? 'md:flex-row-reverse' : ''} gap-8 items-center mb-20 last:mb-0`}>
            <div className="w-full md:w-1/2">
                <div className="relative group overflow-hidden rounded-2xl shadow-xl">
                    <img src={img} alt={title} className="w-full h-80 object-cover transform transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60" />
                </div>
            </div>
            <div className="w-full md:w-1/2 space-y-4">
                <span className="text-bia-green/40 font-serif text-6xl font-bold block -mb-4">{number}</span>
                <h3 className="text-3xl font-serif font-bold text-bia-green">{title}</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                    {desc}
                </p>
            </div>
        </div>
    )
}

export const Offerings: React.FC = () => {
  return (
    <>
      <div className="bg-bia-green text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold">Our Educational Programs</h1>
      </div>

      <Section>
        <div className="max-w-4xl mx-auto mb-16 text-center">
            <p className="text-xl text-gray-700 leading-relaxed">
                We teach Deen subjects such as: Aqiidah, Fiqh, Seerah, Islamic Poems. We teach Qaa'idah (Arabic phonics), Quraan and Arabic according to a strict programme.
                <br /><br />
                In addition to that we teach the regular mainstream secular subjects such as: Maths, English, Science etc.
            </p>
            <p className="mt-6 text-red-600 font-bold text-lg">
                We prepare the student to sit for his/her iGCSE Exams at the end of year 11.
            </p>
        </div>

        <div className="space-y-12">
            <OfferingCard 
                number="01"
                title="Islamic Studies"
                desc="Islamic Studies courses cover Quranic recitation, Islamic history, and ethics. We build a solid foundation where students learn to live by their faith in the modern world."
                img={IMAGES.offeringsPage.islamic}
                align="left"
            />
             <OfferingCard 
                number="02"
                title="Arabic Language"
                desc="Learn classical Arabic language skills to read and comprehend religious texts effectively. Our curriculum ensures fluency and deep understanding."
                img={IMAGES.offeringsPage.arabic}
                align="right"
            />
             <OfferingCard 
                number="03"
                title="Extra-curricular Activities"
                desc="Sports, arts, science projects and community service projects help develop a well-rounded personality. We believe learning happens both inside and outside the classroom."
                img={IMAGES.offeringsPage.activities}
                align="left"
            />
             <OfferingCard 
                number="04"
                title="Parental Involvement"
                desc="It is a condition for your child to be accepted in the school, parents (or one of the parents at least) to be permanently resident in Hargeisa. Parent's regular communication with the school is a must as this will ensure mutual support and active involvement in student's education. CLASSDOJO app is the MAIN communication platform."
                img={IMAGES.offeringsPage.parental}
                align="right"
            />
        </div>
      </Section>
    </>
  );
};