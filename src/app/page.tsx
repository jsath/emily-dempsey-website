'use client';

import React, { useEffect, useState } from 'react';
import { ChevronDownIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import { ArrowTrendingUpIcon, UsersIcon, BookOpenIcon, RocketLaunchIcon, SparklesIcon } from '@heroicons/react/24/solid';
import CopyrightYear from './copyright-year';

const HomePage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold gradient-text font-poppins">
            Emily Dempsey
          </div>
          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('about')} className="hover:text-orange-400 transition-colors">About</button>
            <button onClick={() => scrollToSection('services')} className="hover:text-orange-400 transition-colors">Services</button>
            <button onClick={() => scrollToSection('community')} className="hover:text-orange-400 transition-colors">Community</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-orange-400 transition-colors">Contact</button>
          </div>
          <button 
            onClick={() => scrollToSection('contact')}
            className="bitcoin-gradient text-slate-900 px-6 py-2 rounded-full font-semibold hover:scale-105 transition-transform"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen gradient-bg flex items-center justify-center relative">
        <div className={`container mx-auto px-4 py-20 text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bitcoin-gradient p-1">
              <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center">
                <span className="text-4xl font-bold gradient-text">ED</span>
              </div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-poppins">
            Building the Future of
            <span className="block gradient-text">Bitcoin & Business</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Entrepreneur, investor, and founder empowering women in Web3. 
            Creator of The Brickell Babes and BONDE — your gateway to Bitcoin education and community leadership.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <button 
              onClick={() => scrollToSection('services')}
              className="bitcoin-gradient text-slate-900 px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-all duration-300 glow-orange flex items-center gap-2"
            >
              Explore My Work <ArrowRightIcon className="w-5 h-5" />
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="border-2 border-orange-400 text-orange-400 px-8 py-4 rounded-full font-semibold text-lg hover:bg-orange-400 hover:text-slate-900 transition-all duration-300"
            >
              Learn My Story
            </button>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDownIcon className="w-8 h-8 text-orange-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center font-poppins">
              <span className="gradient-text">About Emily</span>
            </h2>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-6 text-orange-400">
                  Pioneering Women's Leadership in Bitcoin
                </h3>
                <p className="text-slate-300 text-lg leading-relaxed mb-6">
                  As an entrepreneur and Bitcoin education activist, I'm passionate about creating 
                  opportunities for women in the rapidly evolving world of cryptocurrency and blockchain technology.
                </p>
                <p className="text-slate-300 text-lg leading-relaxed mb-6">
                  Through The Brickell Babes and BONDE, I've built thriving communities that bridge the gap 
                  between traditional business and the decentralized future, empowering women to take control 
                  of their financial destiny.
                </p>
                
                <div className="grid grid-cols-3 gap-4 mt-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold gradient-text">500+</div>
                    <div className="text-sm text-slate-400">Women Educated</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold gradient-text">10+</div>
                    <div className="text-sm text-slate-400">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold gradient-text">2</div>
                    <div className="text-sm text-slate-400">Companies Founded</div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="card-shadow bg-slate-800 p-6 rounded-xl border border-slate-700">
                  <div className="flex items-center gap-4 mb-4">
                    <RocketLaunchIcon className="w-8 h-8 text-orange-400" />
                    <h4 className="text-xl font-bold">Entrepreneur</h4>
                  </div>
                  <p className="text-slate-300">
                    Building innovative businesses at the intersection of finance and technology.
                  </p>
                </div>
                
                <div className="card-shadow bg-slate-800 p-6 rounded-xl border border-slate-700">
                  <div className="flex items-center gap-4 mb-4">
                    <BookOpenIcon className="w-8 h-8 text-orange-400" />
                    <h4 className="text-xl font-bold">Bitcoin Educator</h4>
                  </div>
                  <p className="text-slate-300">
                    Making Bitcoin accessible and understandable for women entering Web3.
                  </p>
                </div>
                
                <div className="card-shadow bg-slate-800 p-6 rounded-xl border border-slate-700">
                  <div className="flex items-center gap-4 mb-4">
                    <UsersIcon className="w-8 h-8 text-orange-400" />
                    <h4 className="text-xl font-bold">Community Builder</h4>
                  </div>
                  <p className="text-slate-300">
                    Creating supportive networks where women can learn, grow, and thrive.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center font-poppins">
            <span className="gradient-text">What I Offer</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="card-shadow bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-orange-400 transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 bitcoin-gradient rounded-full flex items-center justify-center mb-6">
                <BookOpenIcon className="w-8 h-8 text-slate-900" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-orange-400">Bitcoin Education</h3>
              <p className="text-slate-300 leading-relaxed mb-6">
                Comprehensive Bitcoin education programs designed specifically for women, 
                covering everything from basics to advanced investment strategies.
              </p>
              <ul className="text-slate-400 space-y-2">
                <li>• Beginner-friendly workshops</li>
                <li>• Investment strategy sessions</li>
                <li>• Technical analysis training</li>
                <li>• Security best practices</li>
              </ul>
            </div>
            
            <div className="card-shadow bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-orange-400 transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 bitcoin-gradient rounded-full flex items-center justify-center mb-6">
                <UsersIcon className="w-8 h-8 text-slate-900" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-orange-400">Community Building</h3>
              <p className="text-slate-300 leading-relaxed mb-6">
                Join The Brickell Babes - an exclusive community of ambitious women 
                navigating the intersection of business and Bitcoin.
              </p>
              <ul className="text-slate-400 space-y-2">
                <li>• Exclusive networking events</li>
                <li>• Mentorship programs</li>
                <li>• Collaborative opportunities</li>
                <li>• Expert speaker series</li>
              </ul>
            </div>
            
            <div className="card-shadow bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-orange-400 transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 bitcoin-gradient rounded-full flex items-center justify-center mb-6">
                <ArrowTrendingUpIcon className="w-8 h-8 text-slate-900" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-orange-400">Business Consulting</h3>
              <p className="text-slate-300 leading-relaxed mb-6">
                Strategic guidance for entrepreneurs looking to integrate Bitcoin 
                and blockchain technology into their business models.
              </p>
              <ul className="text-slate-400 space-y-2">
                <li>• Business strategy development</li>
                <li>• Web3 integration consulting</li>
                <li>• Investment advisory</li>
                <li>• Leadership coaching</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center font-poppins">
            <span className="gradient-text">Join The Movement</span>
          </h2>
          
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-xl text-slate-300 mb-12 leading-relaxed">
              Be part of a revolutionary community where women are leading the charge in Bitcoin education, 
              business innovation, and financial empowerment. The future is female, and it's built on Bitcoin.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="card-shadow bg-gradient-to-br from-orange-500 to-amber-600 p-8 rounded-2xl text-slate-900">
                <h3 className="text-2xl font-bold mb-4">The Brickell Babes</h3>
                <p className="mb-6">
                  An elite community of women entrepreneurs, investors, and Bitcoin enthusiasts 
                  based in Miami's financial district.
                </p>
                <button className="bg-slate-900 text-white px-6 py-3 rounded-full font-semibold hover:bg-slate-800 transition-colors">
                  Join Community
                </button>
              </div>
              
              <div className="card-shadow bg-slate-800 p-8 rounded-2xl border border-slate-700">
                <h3 className="text-2xl font-bold mb-4 text-orange-400">BONDE</h3>
                <p className="text-slate-300 mb-6">
                  My latest venture focused on creating innovative solutions 
                  for the next generation of female leaders in Web3.
                </p>
                <button className="bitcoin-gradient text-slate-900 px-6 py-3 rounded-full font-semibold hover:scale-105 transition-transform">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center font-poppins">
            <span className="gradient-text">Let's Connect</span>
          </h2>
          
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-xl text-slate-300 mb-12">
              Ready to take control of your financial future? Let's start a conversation about 
              how you can join the Bitcoin revolution and build the business of your dreams.
            </p>
            
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-12">
              <button className="bitcoin-gradient text-slate-900 px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-all duration-300 glow-orange">
                Schedule a Call
              </button>
              <a 
                href="mailto:e@emilydempsey.com" 
                className="border-2 border-orange-400 text-orange-400 px-8 py-4 rounded-full font-semibold text-lg hover:bg-orange-400 hover:text-slate-900 transition-all duration-300"
              >
                Send Email
              </a>
            </div>
            
            <div className="flex justify-center space-x-8">
              <a 
                href="https://www.linkedin.com/in/emily-j-dempsey/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-orange-400 transition-colors"
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a 
                href="https://instagram.com/emilydempsey" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-orange-400 transition-colors"
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a 
                href="https://www.youtube.com/@thebrickellbabes" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-orange-400 transition-colors"
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-800 bg-slate-950">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-400">
            © <CopyrightYear /> Emily Dempsey. All rights reserved. Building the future, one Bitcoin at a time.
          </p>
        </div>
      </footer>
    </main>
  );
};

export default HomePage;