import React from 'react';
import { SKILLS, USER_INFO } from '../constants';
import { Cpu, Database, Layout, PenTool, Zap, Shield, Rocket, Server, Brain, Blocks, CheckCircle2, Download } from 'lucide-react';
import cvFile from '../context/CV/Wisdom Nuel_2025_CV.pdf';
import { Link } from 'react-router-dom';
import TypewriterText from '../components/TypewriterText';

const TechSkillBar: React.FC<{ name: string; level: number; color: string; delay: number }> = ({ name, level, color, delay }) => {
  const segments = 20;
  const filledSegments = Math.floor((level / 100) * segments);

  return (
    <div className="mb-6 group">
      <div className="flex justify-between mb-2 items-end">
        <span className="text-gray-300 font-bold text-sm tracking-wider uppercase flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }}></span>
          {name}
        </span>
        <span className="text-neon-cyan font-mono text-xs">{level}%</span>
      </div>
      <div className="flex gap-1 h-3">
        {[...Array(segments)].map((_, i) => (
          <div
            key={i}
            className={`flex-1 rounded-sm transition-all duration-500`}
            style={{
              backgroundColor: i < filledSegments ? color : 'rgba(255,255,255,0.05)',
              opacity: i < filledSegments ? 1 : 0.3,
              boxShadow: i < filledSegments ? `0 0 5px ${color}` : 'none',
              transitionDelay: `${delay + (i * 20)}ms`
            }}
          />
        ))}
      </div>
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: string; icon: React.ReactNode }> = ({ label, value, icon }) => (
  <div className="glass-panel p-6 rounded-xl border-l-4 border-l-neon-cyan hover:bg-white/5 transition-all group">
    <div className="flex justify-between items-start mb-2">
      <h3 className="text-3xl font-bold text-white group-hover:text-neon-cyan transition-colors font-mono">{value}</h3>
      <div className="text-gray-500 group-hover:text-white transition-colors">
        {icon}
      </div>
    </div>
    <p className="text-gray-500 text-xs uppercase tracking-widest">{label}</p>
  </div>
);

const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-12 pb-24 bg-dark-900 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-neon-blue/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-purple/5 rounded-full blur-[120px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">
            About Me
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            I build <TypewriterText phrases={["software products", "resilient systems", "digital experiences"]} className="text-white font-bold" cursorColor="text-neon-purple" /> with a focus on execution, scale, and long-term value.
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto rounded-full mt-8" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Content (Left) */}
          <div className="lg:col-span-7 space-y-12">

            {/* Who I Am */}
            <div className="glass-panel p-8 rounded-2xl relative">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <Cpu className="w-6 h-6 text-neon-cyan" />
                Who I Am
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed text-lg font-light">
                <p>
                  I am a software developer with <span className="text-white font-bold">3+ years of experience</span> building reliable, scalable, and user-focused applications. I work across the full software development stack and focus on turning ideas into production-ready systems that solve real problems.
                </p>
                <p>
                  I care about clean architecture, system design, and long-term maintainability. I do not build demos for the sake of it — I build software meant to ship and scale.
                </p>
              </div>
            </div>

            {/* How I Work */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <Zap className="w-6 h-6 text-neon-purple" />
                How I Work
              </h2>
              <div className="glass-panel p-8 rounded-2xl border-l-4 border-l-neon-purple">
                <p className="text-gray-300 text-lg leading-relaxed">
                  I approach software as a long-term asset, not a short-term deliverable. That means making thoughtful technical decisions, writing maintainable code, and designing systems that can evolve as products and users grow.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed mt-4">
                  My work emphasizes <span className="text-white">reliability, clarity, and execution</span>.
                </p>
              </div>
            </div>

            {/* Principles */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <Shield className="w-6 h-6 text-neon-blue" />
                Principles I Work By
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Clarity over complexity",
                  "Production first",
                  "Maintainability over shortcuts",
                  "Business impact over vanity",
                  "Ownership from start to finish"
                ].map((item, i) => (
                  <div key={i} className="bg-white/5 border border-white/5 p-4 rounded-lg flex items-center gap-3 hover:bg-white/10 transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-neon-cyan" />
                    <span className="text-gray-200 text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Current Direction & Collab */}
            <div className="glass-panel p-8 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-neon-cyan/5 rounded-full blur-[40px]" />
              <h2 className="text-xl font-bold text-white mb-4">Current Direction</h2>
              <p className="text-gray-400 mb-6 leading-relaxed">
                I am actively deepening my work in <span className="text-neon-cyan">AI engineering</span> and <span className="text-neon-purple">blockchain technologies</span>, with a focus on building secure, intelligent, and scalable systems that support real-world products and businesses.
              </p>

              <div className="pt-6 border-t border-white/10">
                <h2 className="text-xl font-bold text-white mb-4">Collaboration</h2>
                <p className="text-gray-400 mb-6">
                  I am open to collaborating on serious projects, early-stage products, and long-term technical initiatives where engineering quality and execution matter.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-neon-cyan text-black font-bold rounded-lg hover:bg-white transition-colors">
                    Let's Work Together <Rocket className="w-4 h-4" />
                  </Link>
                  <a
                    href={cvFile}
                    download="Wisdom_Nuel_CV.pdf"
                    className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white font-bold rounded-lg hover:bg-white/10 transition-colors"
                  >
                    Download CV <Download className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Sidebar (Right) */}
          <div className="lg:col-span-5 space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <StatCard label="Years Experience" value="03+" icon={<Layout className="w-6 h-6" />} />
              <StatCard label="Projects Deployed" value="20+" icon={<Database className="w-6 h-6" />} />
            </div>

            {/* What I Focus On */}
            <div className="bg-dark-800/50 backdrop-blur-xl border border-white/5 rounded-2xl p-8 shadow-2xl">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <Layout className="w-5 h-5 text-neon-cyan" />
                What I Focus On
              </h2>
              <ul className="space-y-4">
                {[
                  { text: "Backend & API development", icon: Server },
                  { text: "System design & architecture", icon: Layout },
                  { text: "Blockchain development", icon: Blocks },
                  { text: "AI & Machine Learning", icon: Brain },
                  { text: "Data-driven engineering", icon: Database }
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-300 group">
                    <div className="p-2 bg-white/5 rounded-lg text-neon-cyan group-hover:text-black group-hover:bg-neon-cyan transition-all duration-300">
                      <item.icon className="w-4 h-4" />
                    </div>
                    <span className="font-light">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Proficiency (Bars) */}
            <div className="bg-dark-800/50 backdrop-blur-xl border border-white/5 rounded-2xl p-8 shadow-2xl">
              <h2 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                <PenTool className="w-5 h-5 text-neon-purple" />
                Technical Stack
              </h2>

              <div className="space-y-2">
                {SKILLS.map((skill, idx) => (
                  <TechSkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={idx % 2 === 0 ? '#00f3ff' : '#bc13fe'}
                    delay={idx * 100}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;