import React from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ArrowRight,
  Globe,
  Search,
  GraduationCap,
  Briefcase,
  MapPin,
  Calendar
} from 'lucide-react';
import { motion } from 'motion/react';

const NavPill = ({ children, href = "#" }: { children: React.ReactNode; href?: string }) => (
  <a 
    href={href}
    className="px-6 py-2 bg-[#F5EFE6] hover:bg-[#E8DFD0] text-[#0A0A0B] text-sm font-bold rounded-full transition-all duration-300"
  >
    {children}
  </a>
);

const FlowerShape = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={className} fill="currentColor">
    <path d="M100,20 C120,20 135,35 135,55 C135,75 120,90 100,90 C80,90 65,75 65,55 C65,35 80,20 100,20 Z M145,65 C165,65 180,80 180,100 C180,120 165,135 145,135 C125,135 110,120 110,100 C110,80 125,65 145,65 Z M100,110 C120,110 135,125 135,145 C135,165 120,180 100,180 C80,180 65,165 65,145 C65,125 80,110 100,110 Z M55,65 C75,65 90,80 90,100 C90,120 75,135 55,135 C35,135 20,120 20,100 C20,80 35,65 55,65 Z" />
  </svg>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#0A0A0B] font-sans selection:bg-[#FF69B4] selection:text-white">
      {/* Navigation */}
      <nav className="pt-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-3">
          <NavPill href="#work">Work</NavPill>
          <NavPill href="#about">About Lino</NavPill>
          <NavPill href="#expertise">Expertise</NavPill>
          <NavPill href="#contact">Get in Touch</NavPill>
        </div>
      </nav>

      <main className="px-6 pt-12 pb-24">
        <div className="max-w-7xl mx-auto">
          {/* Hero Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[12vw] md:text-[10vw] font-black leading-[0.9] tracking-tighter mb-12 text-center md:text-left"
          >
            Lino's Portfolio
          </motion.h1>

          {/* Hero Card */}
          <motion.section 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative bg-[#FF85E1] rounded-[3rem] p-10 md:p-20 overflow-hidden mb-24"
          >
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight mb-8">
                Here to build your digital presence and win business.
              </h2>
              <p className="text-xl md:text-2xl font-medium opacity-80 mb-10 leading-relaxed">
                WordPress websites that convert and SEO strategies that feel effortless. 
                Clean, clear, and thoughtfully engineered.
              </p>
              <a 
                href="#contact" 
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#0A0A0B] text-white font-bold rounded-full hover:scale-105 transition-transform"
              >
                Get in Touch <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            {/* Organic Shape */}
            <div className="absolute bottom-[-10%] right-[-5%] w-[40%] text-[#FF4D4D] opacity-90 hidden md:block">
              <FlowerShape className="w-full h-full" />
            </div>
          </motion.section>

          {/* Details Grid */}
          <section id="about" className="grid md:grid-cols-2 gap-12 mb-32">
            <div className="space-y-8">
              <div className="inline-block px-6 py-2 bg-[#F5EFE6] rounded-full text-sm font-bold uppercase tracking-widest">
                The Profile
              </div>
              <h3 className="text-5xl font-black tracking-tight leading-none">
                18-Year Old <br />
                Computer Engineer.
              </h3>
              <p className="text-xl text-slate-600 leading-relaxed">
                Currently pursuing a Bachelors in Computer Engineering through a prestigious partnership between <strong>Guglielmo Marconi University</strong>, <strong>Airtics</strong>, and <strong>Westford University</strong>.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-2xl shadow-sm">
                  <MapPin className="w-4 h-4 text-[#FF85E1]" /> <span className="text-sm font-bold">Indian National</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-2xl shadow-sm">
                  <Calendar className="w-4 h-4 text-[#FF85E1]" /> <span className="text-sm font-bold">1st Year Student</span>
                </div>
              </div>
            </div>
            <div className="rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/id/0/1200/800" 
                alt="Laptop computer on a desk" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </section>

          {/* Expertise Section */}
          <section id="expertise" className="mb-32">
            <div className="text-center mb-16">
              <div className="inline-block px-6 py-2 bg-[#F5EFE6] rounded-full text-sm font-bold uppercase tracking-widest mb-6">
                Expertise
              </div>
              <h3 className="text-6xl font-black tracking-tighter">Core Skills.</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: 'WordPress', desc: 'Developing high-performance, custom web solutions with a focus on scalability and UX.', icon: Globe },
                { title: 'SEO Strategy', desc: 'Driving organic growth through technical audits and data-driven optimization.', icon: Search },
                { title: 'Engineering', desc: 'Applying rigorous engineering principles to digital architecture.', icon: Code2 }
              ].map((skill, i) => (
                <div key={i} className="p-12 bg-white border border-slate-100 rounded-[3rem] shadow-sm hover:shadow-xl transition-shadow group">
                  <div className="w-16 h-16 bg-[#FDFBF7] rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#FF85E1] transition-colors">
                    <skill.icon className="w-8 h-8" />
                  </div>
                  <h4 className="text-3xl font-black mb-4">{skill.title}</h4>
                  <p className="text-lg text-slate-500 leading-relaxed">{skill.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Internship Section */}
          <section className="bg-[#0A0A0B] text-white rounded-[4rem] p-12 md:p-24 text-center mb-32 relative overflow-hidden">
            <div className="relative z-10">
              <div className="text-[#FF85E1] font-black uppercase tracking-widest mb-6">Current Experience</div>
              <h3 className="text-5xl md:text-7xl font-black tracking-tighter mb-8">Intern @ Terrawave</h3>
              <p className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto leading-relaxed mb-12">
                Mastering real-world WordPress development and SEO strategies while completing my engineering degree.
              </p>
              <div className="flex justify-center gap-6">
                <a href="#" className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center hover:bg-[#FF85E1] transition-all">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="#" className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center hover:bg-[#FF85E1] transition-all">
                  <Github className="w-6 h-6" />
                </a>
              </div>
            </div>
            {/* Abstract Shape */}
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#FF85E1]/10 rounded-full blur-[120px]"></div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="text-center">
            <h2 className="text-7xl md:text-9xl font-black tracking-tighter mb-12 leading-none">
              Let's <br />
              <span className="text-[#FF85E1]">Connect.</span>
            </h2>
            <a 
              href="mailto:linobiju395@gmail.com" 
              className="text-3xl md:text-5xl font-black underline decoration-[#FF85E1] decoration-8 underline-offset-[16px] hover:text-[#FF85E1] transition-colors"
            >
              linobiju395@gmail.com
            </a>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-xs font-black uppercase tracking-widest text-slate-400">
          <div>© 2026 LINO BIJU • INDIAN NATIONAL</div>
          <div className="flex gap-12">
            <a href="#" className="hover:text-[#FF85E1] transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-[#FF85E1] transition-colors">GitHub</a>
            <a href="#" className="hover:text-[#FF85E1] transition-colors">Twitter</a>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
            Computer Engineering Student
          </div>
        </div>
      </footer>
    </div>
  );
}

const Code2 = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="m18 16 4-4-4-4" />
    <path d="m6 8-4 4 4 4" />
    <path d="m14.5 4-5 16" />
  </svg>
);
