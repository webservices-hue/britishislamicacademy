import React from 'react';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <>
      {/* Hero Header */}
      <div className="relative bg-bia-green text-white pt-32 pb-48 overflow-hidden">
         {/* Background Pattern */}
         <div className="absolute inset-0 opacity-5 pointer-events-none" 
              style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}>
         </div>
         <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-bia-gold/20 rounded-full blur-3xl"></div>
         <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>

         <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 tracking-tight">Contact Us</h1>
            <p className="text-xl md:text-2xl text-bia-cream/90 max-w-2xl mx-auto font-light leading-relaxed">
                We are here to help you navigate your child's educational journey. Reach out to us with any questions.
            </p>
         </div>
      </div>

      <Section className="relative -mt-32 z-20 pb-20">
        <div className="bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden max-w-6xl mx-auto border border-gray-100/50">
            <div className="grid lg:grid-cols-5 min-h-[600px]">
                
                {/* Contact Info Side (2/5 width) */}
                <div className="lg:col-span-2 p-10 md:p-12 bg-gray-50/80 backdrop-blur-sm relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-2xl font-serif font-bold text-bia-green mb-8">Contact Information</h2>
                        
                        <div className="space-y-8">
                            {/* Call Us */}
                            <div>
                                <h3 className="text-xs font-bold text-bia-gold tracking-widest uppercase mb-4 border-b border-gray-200 pb-2">Phone</h3>
                                <div className="space-y-5">
                                    <div className="group">
                                        <p className="text-sm text-gray-500 font-medium mb-1">Admin (6am - 5pm)</p>
                                        <a href="tel:+252636961785" className="flex items-center gap-3 text-lg font-bold text-gray-800 hover:text-bia-green transition-colors">
                                            <Phone className="w-5 h-5 text-bia-green" />
                                            +252-63-6961785
                                        </a>
                                    </div>
                                    <div className="group">
                                        <p className="text-sm text-gray-500 font-medium mb-1">Management</p>
                                        <a href="tel:+252633010715" className="flex items-center gap-3 text-lg font-bold text-gray-800 hover:text-bia-green transition-colors">
                                            <Phone className="w-5 h-5 text-bia-green" />
                                            +252-63-3010715
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <h3 className="text-xs font-bold text-bia-gold tracking-widest uppercase mb-4 border-b border-gray-200 pb-2">Email</h3>
                                 <div className="space-y-5">
                                    <div className="group">
                                        <p className="text-sm text-gray-500 font-medium mb-1">General Inquiries</p>
                                        <a href="mailto:info@britishislamicacademy.com" className="flex items-center gap-3 text-base font-bold text-gray-800 hover:text-bia-green transition-colors">
                                            <Mail className="w-5 h-5 text-bia-green" />
                                            <span className="truncate">info@britishislamicacademy.com</span>
                                        </a>
                                    </div>
                                    <div className="group">
                                        <p className="text-sm text-gray-500 font-medium mb-1">Board of Directors</p>
                                        <a href="mailto:bod@britishislamicacademy.com" className="flex items-center gap-3 text-base font-bold text-gray-800 hover:text-bia-green transition-colors">
                                            <Mail className="w-5 h-5 text-bia-green" />
                                            <span className="truncate">bod@britishislamicacademy.com</span>
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Address */}
                            <div>
                                <h3 className="text-xs font-bold text-bia-gold tracking-widest uppercase mb-4 border-b border-gray-200 pb-2">Location</h3>
                                <div className="group">
                                    <div className="flex items-start gap-3">
                                        <MapPin className="w-5 h-5 text-bia-green shrink-0 mt-1" />
                                        <div>
                                            <p className="text-base font-bold text-gray-800">Jigjiga Yar</p>
                                            <p className="text-gray-600">Hargeisa, Somaliland</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Decorative */}
                    <div className="absolute top-1/2 right-0 -mr-24 w-64 h-64 bg-bia-green/5 rounded-full blur-3xl"></div>
                </div>

                {/* Form Side (3/5 width) */}
                <div className="lg:col-span-3 p-10 md:p-14 bg-white">
                    <div className="max-w-xl">
                        <h2 className="text-3xl font-serif font-bold text-bia-green mb-2">Send us a Message</h2>
                        <p className="text-gray-500 mb-8">Fill out the form below and we'll get back to you shortly.</p>
                        
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700">Your Name <span className="text-red-500">*</span></label>
                                    <input 
                                        type="text" 
                                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-bia-green/20 focus:border-bia-green transition-all shadow-sm placeholder:text-gray-300" 
                                        placeholder="Parent or Student Name" 
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                                    <input 
                                        type="tel" 
                                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-bia-green/20 focus:border-bia-green transition-all shadow-sm placeholder:text-gray-300" 
                                        placeholder="+252..." 
                                    />
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700">Your Email <span className="text-red-500">*</span></label>
                                <input 
                                    type="email" 
                                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-bia-green/20 focus:border-bia-green transition-all shadow-sm placeholder:text-gray-300" 
                                    placeholder="john@example.com" 
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700">Message <span className="text-red-500">*</span></label>
                                <textarea 
                                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-bia-green/20 focus:border-bia-green transition-all shadow-sm placeholder:text-gray-300 min-h-[160px] resize-y" 
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>

                            <div className="pt-2">
                                <Button type="submit" className="w-full md:w-auto min-w-[200px] py-4 text-lg flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all">
                                    Send Message 
                                    <Send size={18} />
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
      </Section>
    </>
  );
};