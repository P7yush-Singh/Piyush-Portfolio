import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Terminal, 
  FolderOpen, 
  Shield, 
  Radio, 
  ArrowRight, 
  Bolt, 
  Send,
  Github,
  Linkedin,
  Instagram,
  Mail,
  ExternalLink
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    title: "PrepProAI",
    category: "Product Case Study",
    description: "An AI-powered interview platform designed to simulate realistic corporate scenarios. Built for scale using a modern microservices architecture.",
    tags: ["Next.js", "Node.js", "OpenAI API"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5AhxTXX1UgSjA_eKJNn8xSSMgovP-qwsUdXmzmDwFrCrGOxNt9MXI9fTL9vE-unLWwejX71Dp-zLHYP_BGQgSVYHG22GlYTS3ueLhg0tw5QOBXOGI5YE63aOrvvSfB5E2HgfrOcRN5CVREKmaKvCRfPzzHJSDNUIHcy8VHal6U-hOlfeSnGpnpIuhS7jhhoIKEaUw8TS9ffRlAFfEAoLq4-POsPUhKsznLXp06Qn5ClACBzXWJ-N_n8B8v0yzUaBzXg6CtHpgkOM",
    color: "primary"
  },
  {
    title: "StartupSnap",
    category: "Idea Validator",
    description: "A high-precision validator for startup concepts, providing instant market analysis and competitor mapping through proprietary datasets.",
    tags: ["React", "Firebase", "Python"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEgBc_cV2osMRGSipeHSov4YvwtRyqCsOsv1LaGdbIefm3TbXUR5tYrfMb5-5chDAX6rh6n2TarKDlGat18a_GjXWOeFbOcwXyT5CoFGvxrJEn47JS-9aCRRwbPCkRbroHGFB05Z8gwAOeGg5IzejkmlhwmkXqsabNCWwZsY1_qUQrPky0OBAzAbfm7zJfIzIlDmOLZP42S48cy6qEFVkeD9BclB8Yg4OrMBFpWX72XwKeQ-OjrW2ajksY8JsYqAeNBkFCs_XmuNE",
    color: "secondary"
  },
  {
    title: "FinTrack",
    category: "Fintech Solution",
    description: "Real-time financial tracking and forecasting for small businesses, integrating multiple banking APIs for seamless data flow.",
    tags: ["TypeScript", "PostgreSQL", "D3.js"],
    image: "https://picsum.photos/seed/fintrack/1200/800",
    color: "primary"
  }
];

export default function App() {
  const horizontalSectionRef = useRef<HTMLDivElement>(null);
  const horizontalTriggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const pin = gsap.fromTo(
        horizontalSectionRef.current,
        { x: 0 },
        {
          x: "-200vw",
          ease: "none",
          scrollTrigger: {
            trigger: horizontalTriggerRef.current,
            pin: true,
            scrub: 1,
            end: () => `+=${horizontalSectionRef.current?.offsetWidth}`,
          },
        }
      );
      return () => pin.kill();
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 grain-overlay z-[100]" />
      
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-20 border-r-0 bg-[#131a33] hidden xl:flex flex-col items-center py-8 space-y-12 z-[60] shadow-2xl shadow-[#050d25]/50">
        <div className="mb-4">
          <div className="w-10 h-10 bg-primary-container flex items-center justify-center font-black text-on-primary-container">P</div>
        </div>
        <nav className="flex flex-col items-center gap-10">
          <SidebarLink icon={<Terminal size={24} />} label="Home" active />
          <SidebarLink icon={<FolderOpen size={24} />} label="Archive" />
          <SidebarLink icon={<Shield size={24} />} label="Vault" />
          <SidebarLink icon={<Radio size={24} />} label="Transmission" />
        </nav>
        <div className="mt-auto flex flex-col items-center gap-6">
          <div className="w-[1px] h-20 bg-outline-variant/30" />
          <div className="w-8 h-8 rounded-full overflow-hidden border border-primary/20">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCI2tI6I2EjmvncDyDfHgq7VXes7SWD3Z8j1bj0PSyjm5q4xczWcLdDFlCcuBvBKCDo24AAMaKXBnRRRA7h5adUEE0ncMOsf1UQb-DrBFy2OBDme3lrl4m2ej19Fw3VcOfycgpyQvO6COfSZrdQG80gQb3N3eDeQNoEdLNJeELzFu5AqQhgrytYNJtBWdHUIz8_p5-eGcHzJh9sgeXR2bGpquytq3CWUUblXhUXqm60k39OENlP3M3Y9FyP2N4lKZa2hIRCYcC41JQ" 
              alt="Profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </aside>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a122a]/60 backdrop-blur-xl">
        <div className="flex justify-between items-center px-6 md:px-10 py-6 max-w-[1440px] mx-auto">
          <span className="text-2xl font-bold tracking-tighter text-primary-container uppercase font-headline">PIYUSH</span>
          <div className="hidden md:flex items-center space-x-12">
            <NavLink href="#work" active>Work</NavLink>
            <NavLink href="#expertise">Expertise</NavLink>
            <NavLink href="#history">History</NavLink>
            <NavLink href="#connect">Connect</NavLink>
          </div>
          <button className="bg-gradient-to-br from-primary to-primary-container text-[#006223] px-8 py-3 font-bold uppercase tracking-widest text-xs hover:shadow-[0_0_20px_rgba(133,255,147,0.4)] transition-all">
            Hire Me
          </button>
        </div>
      </nav>

      <main className="xl:pl-20">
        {/* Hero Section */}
        <section className="max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-12 gap-8 items-center min-h-screen pt-20">
          <div className="col-span-12 lg:col-span-7">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="uppercase tracking-[0.4em] text-secondary text-xs mb-6 font-bold"
            >
              Full Stack Developer & Co-founder
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[60px] md:text-[100px] lg:text-[120px] font-bold font-headline leading-[0.9] tracking-tighter mb-8"
            >
              I BUILD<br />SCALABLE<br />
              <span className="lucida-accent text-primary text-glow-primary">SYSTEMS</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-on-surface-variant text-xl md:text-2xl max-w-xl font-light mb-12 leading-relaxed"
            >
              Full Stack Developer crafting AI-powered platforms and startup products that redefine efficiency.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="bg-primary text-[#006223] px-10 py-5 font-bold uppercase tracking-widest text-sm hover:shadow-[0_0_25px_rgba(133,255,147,0.5)] transition-all">
                View Projects
              </button>
              <button className="border border-outline-variant text-secondary px-10 py-5 font-bold uppercase tracking-widest text-sm hover:bg-surface-container-highest transition-all">
                Let’s Work Together
              </button>
            </motion.div>
          </div>
          <div className="col-span-12 lg:col-span-5 relative mt-20 lg:mt-0">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/10 rounded-full blur-[120px]" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="glass-panel p-2 shadow-2xl relative z-10 border border-white/5"
            >
              <div className="bg-surface-container-lowest p-6 aspect-video flex flex-col gap-4 overflow-hidden relative">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 bg-red-500/50" />
                    <div className="w-3 h-3 bg-yellow-500/50" />
                    <div className="w-3 h-3 bg-green-500/50" />
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">PrepProAI Dashboard v1.0</span>
                </div>
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUrRJJSetA7QxVEuahjbtnMLryheirLpactW8d-Lco2R2rMTcKBBVB3yrKuuUG2VaGQcduKGd62Hc9fQkFEOVwlOIqc3Gg4AlXP-krjjWW_YQwsWGIEiNlUoyGVt5aQyjzaS_HKH_x53f-T6mF091asNAVtR1L45AMHHpX50o2aadOnbJo60Xb8EPxDrKScDbMsOwM6ZvVgTNDlNH_gm8tF1PTzPkwo41Vadw_ojE4zTlplOCAiLS81IDQFOz-ylCp16nF87WWuCQ" 
                  alt="Dashboard Preview" 
                  className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent" />
              </div>
            </motion.div>
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-10 -left-10 glass-panel p-6 border border-white/10 z-20 hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary flex items-center justify-center">
                  <Bolt className="text-[#006223]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-400">Status</p>
                  <p className="text-sm font-bold text-primary">AI OPTIMIZED</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="expertise" className="py-32 bg-surface-container-low mt-32 overflow-hidden">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-12 gap-8 items-start">
            <div className="col-span-12 lg:col-span-8">
              <h2 className="text-4xl md:text-7xl font-bold font-headline leading-tight mb-12">
                I DON’T BUILD PROJECTS.<br />I BUILD 
                <span className="lucida-accent text-secondary ml-4">PRODUCTS.</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <p className="text-on-surface-variant text-lg leading-relaxed">
                  As the Co-founder and CTO of IT Hub Service, I bridge the gap between complex engineering and market-ready products. My philosophy revolves around architectural integrity and user-centric logic.
                </p>
                <p className="text-on-surface-variant text-lg leading-relaxed">
                  I specialize in building scalable systems that integrate advanced AI solutions into seamless workflows. From idea validation to full-scale deployment, I ensure every line of code serves a business purpose.
                </p>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
              <div className="p-8 bg-surface-container-high relative group overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                <span className="text-5xl font-black text-primary/20 absolute top-4 right-4">01</span>
                <h3 className="text-xl font-bold mb-4 uppercase tracking-tighter relative z-10">Scalability</h3>
                <p className="text-sm text-slate-400 font-light relative z-10">Architecting systems that handle growth without friction, using modern cloud-native principles.</p>
              </div>
              <div className="p-8 bg-surface-container-highest relative group overflow-hidden">
                <div className="absolute inset-0 bg-secondary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                <span className="text-5xl font-black text-secondary/20 absolute top-4 right-4">02</span>
                <h3 className="text-xl font-bold mb-4 uppercase tracking-tighter relative z-10">AI Integration</h3>
                <p className="text-sm text-slate-400 font-light relative z-10">Leveraging LLMs and generative models to create predictive and automated user experiences.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Horizontal Scroll Projects Section */}
        <section ref={horizontalTriggerRef} className="relative overflow-hidden bg-surface">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 pt-32">
            <div className="flex justify-between items-end mb-12">
              <div>
                <span className="uppercase tracking-[0.4em] text-primary text-xs font-bold block mb-4">Portfolio</span>
                <h2 className="text-5xl md:text-8xl font-bold font-headline tracking-tighter">SELECTED WORKS</h2>
              </div>
              <div className="hidden md:block h-[2px] w-1/3 bg-outline-variant mb-4 opacity-30" />
            </div>
          </div>
          
          <div ref={horizontalSectionRef} className="flex h-screen w-[300vw]">
            {PROJECTS.map((project, index) => (
              <div key={index} className="w-screen h-full flex items-center justify-center px-6 md:px-20">
                <div className="grid grid-cols-12 gap-8 items-center w-full max-w-7xl">
                  <div className="col-span-12 lg:col-span-7 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full aspect-[16/10] object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="col-span-12 lg:col-span-5 lg:-ml-20 relative z-20">
                    <div className="bg-surface-container-highest p-8 md:p-12 shadow-2xl border border-white/5">
                      <span className={`text-xs uppercase tracking-widest ${project.color === 'primary' ? 'text-primary' : 'text-secondary'} font-bold`}>
                        {project.category}
                      </span>
                      <h3 className="text-4xl font-bold mt-4 mb-6">{project.title}</h3>
                      <p className="text-on-surface-variant mb-8 leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-10">
                        {project.tags.map((tag, i) => (
                          <span key={i} className="px-3 py-1 bg-surface-container-low text-[10px] font-bold uppercase tracking-wider border border-white/5">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <a href="#" className="inline-flex items-center gap-4 group/btn">
                        <span className={`font-bold uppercase tracking-widest text-sm ${project.color === 'primary' ? 'text-primary' : 'text-secondary'}`}>
                          View Project
                        </span>
                        <ArrowRight size={20} className="group-hover/btn:translate-x-2 transition-transform" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Marquee */}
        <div className="py-20 bg-surface-container-lowest border-y border-outline-variant/10 relative overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee">
            <MarqueeContent />
            <MarqueeContent />
          </div>
        </div>

        {/* Experience Section */}
        <section id="history" className="py-32 max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 lg:col-span-4">
              <h2 className="text-4xl font-bold font-headline uppercase tracking-tighter mb-8">Career Timeline</h2>
              <p className="text-slate-400 font-light max-w-xs">Pioneering digital solutions through leadership and technical excellence.</p>
            </div>
            <div className="col-span-12 lg:col-span-8">
              <motion.div 
                whileHover={{ x: 10 }}
                className="bg-surface-container-low p-10 border-l-4 border-primary transition-all"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-[#dbe1ff]">Co-founder & CTO</h3>
                    <p className="text-primary font-bold tracking-widest uppercase text-xs mt-1">IT Hub Service</p>
                  </div>
                  <span className="px-4 py-1 bg-surface-container-high text-[10px] font-bold tracking-widest">2021 — PRESENT</span>
                </div>
                <ul className="space-y-4 text-on-surface-variant font-light">
                  <TimelineItem text="Steering technological vision and product strategy for diverse client portfolios." />
                  <TimelineItem text="Managing cross-functional development teams to deliver high-impact SaaS products." />
                  <TimelineItem text="Spearheading AI implementation strategies to optimize internal and client workflows." />
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="connect" className="py-32 bg-surface-container-lowest border-t border-outline-variant/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-12 gap-16 items-start">
            <div className="col-span-12 lg:col-span-6">
              <h2 className="text-6xl md:text-8xl font-bold font-headline leading-[0.85] tracking-tighter mb-12">
                LET’S BUILD<br />
                <span className="lucida-accent text-primary text-glow-primary">TOGETHER</span>
              </h2>
              <div className="space-y-8">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-2">Direct Inquiry</p>
                  <a href="mailto:CreditSaathi.in@gmail.com" className="text-2xl font-bold hover:text-primary transition-colors">
                    CreditSaathi.in@gmail.com
                  </a>
                </div>
                <div className="flex gap-8">
                  <SocialLink icon={<Github size={18} />} label="GitHub" />
                  <SocialLink icon={<Linkedin size={18} />} label="LinkedIn" />
                  <SocialLink icon={<Instagram size={18} />} label="Instagram" />
                </div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-6">
              <form className="space-y-12 glass-panel p-10 border border-white/5">
                <FormInput label="Full Name" placeholder="John Doe" />
                <FormInput label="Email Address" placeholder="john@example.com" type="email" />
                <div className="relative">
                  <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-4 block">Message</label>
                  <textarea 
                    className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-all pb-4 text-xl outline-none resize-none" 
                    placeholder="What are we building?" 
                    rows={4}
                  />
                </div>
                <button className="w-full bg-primary text-[#006223] py-6 font-black uppercase tracking-[0.2em] hover:shadow-[0_10px_30px_rgba(133,255,147,0.3)] transition-all flex items-center justify-center gap-4 group">
                  Send Request
                  <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-surface w-full border-t border-outline-variant/10">
          <div className="flex flex-col md:flex-row justify-between items-center px-10 py-12 w-full max-w-[1440px] mx-auto">
            <p className="font-headline text-[10px] tracking-[0.2em] uppercase text-slate-500 mb-8 md:mb-0">
              © 2024 PIYUSH. MANUSCRIPT CODED.
            </p>
            <div className="flex gap-12">
              <FooterLink label="Github" />
              <FooterLink label="LinkedIn" />
              <FooterLink label="Read.cv" />
              <FooterLink label="Email" />
            </div>
            <div className="mt-8 md:mt-0">
              <div className="flex items-center gap-2 group cursor-pointer">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-[10px] uppercase tracking-widest text-primary font-bold">Available for Work</span>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

function SidebarLink({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <a href="#" className={`${active ? 'text-primary' : 'text-slate-500'} hover:text-primary flex flex-col items-center gap-1 group transition-all`}>
      {icon}
      <span className="text-[8px] uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">{label}</span>
    </a>
  );
}

function NavLink({ href, children, active = false }: { href: string, children: React.ReactNode, active?: boolean }) {
  return (
    <a 
      href={href} 
      className={`${active ? 'text-primary border-b-2 border-primary' : 'text-slate-400'} font-bold font-headline tracking-tight uppercase hover:text-primary transition-colors duration-300 pb-1`}
    >
      {children}
    </a>
  );
}

function MarqueeContent() {
  const skills = ["React", "Next.js", "Node.js", "MongoDB", "Firebase", "Tailwind", "AI", "APIs"];
  return (
    <div className="flex gap-20 items-center px-10">
      {skills.map((skill, i) => (
        <React.Fragment key={i}>
          <span className="text-4xl md:text-6xl font-black text-outline uppercase tracking-tighter opacity-30 hover:opacity-100 transition-opacity cursor-default">
            {skill}
          </span>
          <span className={`${i % 2 === 0 ? 'text-primary' : 'text-secondary'} text-4xl`}>—</span>
        </React.Fragment>
      ))}
    </div>
  );
}

function TimelineItem({ text }: { text: string }) {
  return (
    <li className="flex gap-4">
      <span className="text-primary font-bold">/</span>
      {text}
    </li>
  );
}

function SocialLink({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <a href="#" className="text-slate-400 hover:text-secondary transition-all uppercase font-bold tracking-widest text-xs flex items-center gap-2">
      {icon}
      {label}
    </a>
  );
}

function FormInput({ label, placeholder, type = "text" }: { label: string, placeholder: string, type?: string }) {
  return (
    <div className="relative">
      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-4 block">{label}</label>
      <input 
        type={type}
        className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-all pb-4 text-xl outline-none" 
        placeholder={placeholder}
      />
    </div>
  );
}

function FooterLink({ label }: { label: string }) {
  return (
    <a href="#" className="text-slate-500 font-headline text-[10px] tracking-[0.2em] uppercase hover:text-primary transition-all duration-500">
      {label}
    </a>
  );
}
