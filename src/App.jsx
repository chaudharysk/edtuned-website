import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

export default function EdtunedComingSoon() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  useEffect(() => {
    // Mouse parallax effect
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2
      });
    };

    // Scroll effect
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    // Countdown timer to January 1, 2026
    const countdownInterval = setInterval(() => {
      const target = new Date('2026-01-01T00:00:00').getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        setCountdown({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      clearInterval(countdownInterval);
    };
  }, []);

  const handleEmailSubmit = (e) => {
    // Show success message after form submission
    setTimeout(() => {
      setEmailSubmitted(true);
      setTimeout(() => setEmailSubmitted(false), 3000);
    }, 100);
  };

  const handleContactSubmit = (e) => {
    // Show success message after form submission
    setTimeout(() => {
      setContactSubmitted(true);
      setTimeout(() => setContactSubmitted(false), 3000);
    }, 100);
  };

  return (
    <div className="bg-black text-white min-h-screen overflow-hidden relative">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700&family=Rajdhani:wght@700&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .hero-font {
          font-family: 'Rajdhani', sans-serif;
          font-weight: 700;
          letter-spacing: 0.4em;
          text-transform: uppercase;
        }

        /* Starfield Background */
        @keyframes twinkle {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }

        .star {
          position: absolute;
          background: white;
          border-radius: 50%;
          animation: twinkle 3s infinite;
        }

        /* Gradient line animation */
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .gradient-line {
          background: linear-gradient(90deg, transparent, #4A5FFF, #00D4FF, transparent);
          background-size: 200% 100%;
          animation: gradient-shift 3s ease infinite;
        }

        /* Glow effect */
        .glow {
          filter: drop-shadow(0 0 20px rgba(74, 95, 255, 0.5));
        }

        /* Smooth fade in */
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fade-in {
          animation: fadeIn 1s ease-out;
        }

        .fade-in-delay-1 {
          animation: fadeIn 1s ease-out 0.2s both;
        }

        .fade-in-delay-2 {
          animation: fadeIn 1s ease-out 0.4s both;
        }

        .fade-in-delay-3 {
          animation: fadeIn 1s ease-out 0.6s both;
        }

        /* Orbit animation */
        @keyframes orbit {
          from { transform: rotate(0deg) translateX(150px) rotate(0deg); }
          to { transform: rotate(360deg) translateX(150px) rotate(-360deg); }
        }

        .orbit {
          animation: orbit 20s linear infinite;
        }

        /* Pulse animation */
        @keyframes pulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }

        .pulse {
          animation: pulse 4s ease-in-out infinite;
        }

        /* Text glow */
        .text-glow {
          text-shadow: 0 0 40px rgba(255, 255, 255, 0.5);
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 4px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }

        ::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 2px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        /* Input styling */
        input::placeholder {
          color: rgba(255, 255, 255, 0.3);
        }

        input:focus {
          outline: none;
        }

        /* Button hover effect */
        .button-hover {
          position: relative;
          overflow: hidden;
        }

        .button-hover::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: left 0.5s;
        }

        .button-hover:hover::before {
          left: 100%;
        }
      `}</style>

      {/* Dynamic background with stars */}
      <div className="fixed inset-0 z-0">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a1f] to-black"></div>

        {/* Animated stars */}
        {Array.from({ length: 100 }, (_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${Math.random() * 3 + 2}s`
            }}
          />
        ))}

        {/* Nebula effects */}
        <div
          className="absolute top-0 right-0 w-[800px] h-[800px] opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(74, 95, 255, 0.3) 0%, transparent 70%)',
            transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`,
            transition: 'transform 0.5s ease-out'
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[600px] h-[600px] opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(0, 212, 255, 0.3) 0%, transparent 70%)',
            transform: `translate(${-mousePosition.x * 15}px, ${-mousePosition.y * 15}px)`,
            transition: 'transform 0.5s ease-out'
          }}
        />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px',
            transform: `translate(${mousePosition.x * 10}px, ${mousePosition.y * 10}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 flex justify-between items-center">
          <div className="fade-in">
            <img src="/logo.png" alt="EdTuned" className="h-6 sm:h-8" />
          </div>
          <div className="flex items-center gap-4 sm:gap-8 fade-in">
            <button className="text-xs sm:text-sm text-white/60 hover:text-white transition-colors">About</button>
            <button className="text-xs sm:text-sm text-white/60 hover:text-white transition-colors">Mission</button>
            <button className="text-xs sm:text-sm text-white/60 hover:text-white transition-colors">Contact</button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 min-h-screen flex flex-col justify-center items-center px-4 sm:px-6">
        {/* Hero Section */}
        <div className="max-w-5xl mx-auto text-center">
          {/* Status Badge */}
          <div className="fade-in mb-6 sm:mb-8">
            <div className="inline-flex items-center px-3 sm:px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 sm:mr-3 pulse"></div>
              <span className="text-xs uppercase tracking-wider text-white/60">In Development</span>
            </div>
          </div>

          {/* Main Title */}
          <div className="fade-in-delay-1 mb-4 sm:mb-6">
            <h2 className="hero-font text-4xl sm:text-6xl md:text-8xl font-normal leading-none mb-4">
              <span className="text-glow">Redefining</span>
              <br />
              <span>Education</span>
            </h2>
          </div>

          {/* Animated Line */}
          <div className="fade-in-delay-2 w-32 h-[1px] gradient-line mx-auto mb-8"></div>

          {/* Description */}
          <p className="fade-in-delay-3 text-base sm:text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-8 sm:mb-12 font-light leading-relaxed px-4">
            Neural-powered learning systems that adapt to human potential.
            Launching soon.
          </p>

          {/* Countdown Timer */}
          <div className="fade-in-delay-3 grid grid-cols-4 gap-2 sm:gap-4 max-w-md mx-auto mb-8 sm:mb-12">
            {[
              { value: countdown.days, label: 'Days' },
              { value: countdown.hours, label: 'Hours' },
              { value: countdown.minutes, label: 'Minutes' },
              { value: countdown.seconds, label: 'Seconds' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-light mb-1 tabular-nums">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/40">{item.label}</div>
              </div>
            ))}
          </div>

          {/* Email Signup */}
          <div className="fade-in-delay-3 max-w-md mx-auto px-4">
            <form 
              action="https://send.pageclip.co/NYHSxkEJmNrnd6KzPPLdM4w4twqxPLZ9/contact-form" 
              className="pageclip-form relative" 
              method="post"
              onSubmit={handleEmailSubmit}
            >
              {/* Hidden field to identify this as email signup */}
              <input type="hidden" name="form_type" value="email_signup" />
              <input type="hidden" name="subject" value="Early Access Signup" />
              
              <div className="flex border border-white/10 rounded-lg overflow-hidden bg-white/5 backdrop-blur-sm">
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email for early access"
                  className="flex-1 px-4 sm:px-6 py-3 sm:py-4 bg-transparent text-white placeholder-white/30 text-xs sm:text-sm"
                  required
                />
                <button
                  type="submit"
                  className="pageclip-form__submit px-4 sm:px-6 py-3 sm:py-4 bg-white/10 hover:bg-white/20 transition-colors button-hover"
                >
                  <span>
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </span>
                </button>
              </div>
              {emailSubmitted && (
                <div className="absolute -bottom-8 left-0 right-0 text-center text-xs sm:text-sm text-green-400">
                  ✅ Successfully Submitted!
                </div>
              )}
            </form>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <ChevronDown className="w-6 h-6 text-white/20 animate-bounce" />
          </div>
        </div>

        {/* Orbital Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="orbit">
              <div className="w-2 h-2 bg-blue-400 rounded-full glow"></div>
            </div>
          </div>
        </div>
      </main>

      {/* Mission Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 py-12 sm:py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-xs sm:text-sm uppercase tracking-[0.3em] text-white/40 mb-6 sm:mb-8">Our Mission</h3>
          <p className="text-xl sm:text-2xl md:text-4xl font-light leading-relaxed text-white/80">
            To democratize access to exceptional education through
            <span className="text-white"> artificial intelligence</span> that understands and adapts to
            <span className="text-white"> individual learning patterns</span>.
          </p>
        </div>
      </section>

      {/* Features Preview */}
      <section className="relative z-10 min-h-screen px-4 sm:px-6 py-12 sm:py-20">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-xs sm:text-sm uppercase tracking-[0.3em] text-white/40 mb-8 sm:mb-12 text-center">What's Coming</h3>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: 'Adaptive AI',
                description: 'Learning algorithms that evolve with your progress'
              },
              {
                title: 'Neural Mapping',
                description: 'Understanding patterns in how you absorb information'
              },
              {
                title: 'Real-time Optimization',
                description: 'Content that transforms based on your comprehension'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="group p-6 sm:p-8 border border-white/10 rounded-lg backdrop-blur-sm hover:bg-white/5 transition-all"
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div className="text-2xl sm:text-3xl font-light mb-3 sm:mb-4 text-white/20 group-hover:text-white/40 transition-colors">
                  0{index + 1}
                </div>
                <h4 className="text-base sm:text-lg font-light mb-2 sm:mb-3">{feature.title}</h4>
                <p className="text-xs sm:text-sm text-white/50 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="relative z-10 px-4 sm:px-6 py-12 sm:py-20">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h3 className="text-xs sm:text-sm uppercase tracking-[0.3em] text-white/40 mb-4">Get In Touch</h3>
            <p className="text-xl sm:text-2xl md:text-3xl font-light text-white/80">Let's discuss your learning journey</p>
          </div>

          <form 
            action="https://send.pageclip.co/NYHSxkEJmNrnd6KzPPLdM4w4twqxPLZ9/contact-form" 
            className="pageclip-form space-y-4 sm:space-y-6 border border-white/10 rounded-lg p-6 sm:p-8 bg-white/5 backdrop-blur-sm" 
            method="post"
            onSubmit={handleContactSubmit}
          >
            {/* Hidden field to identify this as contact form */}
            <input type="hidden" name="form_type" value="contact_form" />
            <div>
              <label className="block text-xs sm:text-sm text-white/60 mb-2">Name</label>
              <input
                type="text"
                name="name"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 text-sm focus:outline-none focus:border-white/30 transition-colors"
                placeholder="Your name"
                required
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm text-white/60 mb-2">Email</label>
              <input
                type="email"
                name="email"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 text-sm focus:outline-none focus:border-white/30 transition-colors"
                placeholder="your@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm text-white/60 mb-2">Message</label>
              <textarea
                rows="5"
                name="message"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 text-sm focus:outline-none focus:border-white/30 transition-colors resize-none"
                placeholder="Tell us about your needs..."
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="pageclip-form__submit w-full px-6 py-4 bg-white/10 hover:bg-white/20 transition-colors rounded-lg text-sm uppercase tracking-wider button-hover"
            >
              <span>Send Message</span>
            </button>
            
            {contactSubmitted && (
              <div className="text-center text-sm text-green-400">
                ✅ Successfully Submitted!
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-white/40">
              © 2025 EdTuned. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm text-white/40">
              <button className="hover:text-white transition-colors">Privacy</button>
              <button className="hover:text-white transition-colors">Terms</button>
              <button className="hover:text-white transition-colors">Contact</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
