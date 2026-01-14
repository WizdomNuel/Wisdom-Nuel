import React, { useState } from 'react';
import { Mail, Send, Phone, Github, Linkedin, Instagram, Facebook, MessageCircle, CheckCircle2, Loader2, Terminal } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-12 pb-24 bg-dark-900 flex flex-col items-center relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-cyan/5 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-neon-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* --- Header Section --- */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">Status: Open for Work</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight">
            Let's <span className="text-neon-cyan">Talk</span>
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed font-light">
            If you are working on a product, startup, or technical project and need solid engineering execution, you can reach me here.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-7xl mx-auto">
          
          {/* --- Left Column: Context & Details --- */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Open To Section */}
            <div className="glass-panel p-8 rounded-2xl border-l-4 border-l-neon-cyan relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-neon-cyan/10 rounded-full blur-[40px] group-hover:bg-neon-cyan/20 transition-all duration-500" />
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Terminal className="w-6 h-6 text-neon-cyan" />
                I am open to:
              </h2>
              <ul className="space-y-4">
                {[
                  "Product and startup collaborations",
                  "Backend and full-stack development work",
                  "Long-term technical partnerships"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-neon-cyan flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-white font-medium italic">
                  "If the work is serious and quality matters, I am interested."
                </p>
              </div>
            </div>

            {/* Contact Details Card */}
            <div className="glass-panel p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-white mb-6">Get in Touch</h2>
              
              <div className="space-y-6">
                {/* Emails */}
                <div className="group">
                  <div className="flex items-center gap-3 mb-2 text-gray-400 group-hover:text-neon-cyan transition-colors">
                    <Mail className="w-5 h-5" />
                    <span className="text-sm font-mono uppercase tracking-wider">Email</span>
                  </div>
                  <div className="pl-8 flex flex-col gap-1">
                    <a href="mailto:info@wisdomnuel.com" className="text-white hover:text-neon-cyan transition-colors text-lg">info@wisdomnuel.com</a>
                    <a href="mailto:wisdomnuelmmesoma@gmail.com" className="text-gray-400 hover:text-white transition-colors text-sm">wisdomnuelmmesoma@gmail.com</a>
                  </div>
                </div>

                {/* Call & WhatsApp */}
                <div className="group">
                  <div className="flex items-center gap-3 mb-2 text-gray-400 group-hover:text-green-400 transition-colors">
                    <Phone className="w-5 h-5" />
                    <span className="text-sm font-mono uppercase tracking-wider">Phone / WhatsApp</span>
                  </div>
                  <div className="pl-8 flex flex-col gap-2">
                    <a href="tel:+2348108619595" className="text-white hover:text-green-400 transition-colors text-lg font-mono">
                      +234 810 861 9595
                    </a>
                    <a 
                      href="https://wa.me/2348108619595" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-green-400 hover:text-green-300"
                    >
                      <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
                    </a>
                  </div>
                </div>

                {/* Socials */}
                <div className="pt-6 border-t border-white/10">
                  <span className="text-sm font-mono uppercase tracking-wider text-gray-500 mb-4 block">Connect</span>
                  <div className="flex flex-wrap gap-3">
                    <a href="https://github.com/WizdomNuel" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-lg text-white hover:bg-white/10 hover:text-neon-cyan transition-all border border-white/5 hover:border-neon-cyan/30" title="GitHub">
                      <Github className="w-5 h-5" />
                    </a>
                    <a href="https://www.instagram.com/_wisdomnoel_?igsh=MWtxcHptNmpkNW1rcg==" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-lg text-white hover:bg-white/10 hover:text-pink-500 transition-all border border-white/5 hover:border-pink-500/30" title="Instagram">
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a href="https://www.facebook.com/share/1DRB8MdWDH/" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-lg text-white hover:bg-white/10 hover:text-blue-500 transition-all border border-white/5 hover:border-blue-500/30" title="Facebook">
                      <Facebook className="w-5 h-5" />
                    </a>
                    <div className="p-3 bg-white/5 rounded-lg text-gray-600 cursor-not-allowed border border-white/5" title="LinkedIn Not Available">
                      <Linkedin className="w-5 h-5" />
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mt-2 ml-1">* LinkedIn not available at the moment</p>
                </div>
              </div>
            </div>
          </div>

          {/* --- Right Column: Form & Guidelines --- */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="glass-panel p-8 md:p-10 rounded-2xl border-t border-neon-cyan/20 shadow-2xl relative">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-neon-purple/20 to-transparent rounded-tr-2xl pointer-events-none" />
              
              <h2 className="text-2xl font-bold text-white mb-8">Send a Message</h2>
              
              {submitted ? (
                <div className="h-64 flex flex-col items-center justify-center text-center animate-fade-in">
                  <div className="w-20 h-20 bg-green-500/10 text-green-400 rounded-full flex items-center justify-center mb-6 border border-green-500/20 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
                    <Send className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Message Received</h3>
                  <p className="text-gray-400 max-w-sm">
                    Thank you for reaching out. I will review your message and get back to you shortly.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-8 text-neon-cyan hover:text-white transition-colors text-sm font-bold uppercase tracking-wider"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="relative">
                      <label htmlFor="name" className={`absolute left-4 transition-all duration-300 pointer-events-none ${activeField === 'name' || formState.name ? '-top-2.5 text-xs bg-dark-900 px-1 text-neon-cyan' : 'top-3.5 text-gray-500'}`}>Name</label>
                      <input
                        type="text"
                        id="name"
                        required
                        className="w-full bg-dark-800/50 border border-white/10 rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all duration-300"
                        value={formState.name}
                        onChange={e => setFormState({...formState, name: e.target.value})}
                        onFocus={() => setActiveField('name')}
                        onBlur={() => setActiveField(null)}
                      />
                    </div>
                    <div className="relative">
                      <label htmlFor="email" className={`absolute left-4 transition-all duration-300 pointer-events-none ${activeField === 'email' || formState.email ? '-top-2.5 text-xs bg-dark-900 px-1 text-neon-cyan' : 'top-3.5 text-gray-500'}`}>Email</label>
                      <input
                        type="email"
                        id="email"
                        required
                        className="w-full bg-dark-800/50 border border-white/10 rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all duration-300"
                        value={formState.email}
                        onChange={e => setFormState({...formState, email: e.target.value})}
                        onFocus={() => setActiveField('email')}
                        onBlur={() => setActiveField(null)}
                      />
                    </div>
                  </div>
                  
                  <div className="mb-8 relative">
                    <label htmlFor="message" className={`absolute left-4 transition-all duration-300 pointer-events-none ${activeField === 'message' || formState.message ? '-top-2.5 text-xs bg-dark-900 px-1 text-neon-cyan' : 'top-3.5 text-gray-500'}`}>Message</label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      className="w-full bg-dark-800/50 border border-white/10 rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all duration-300 resize-none"
                      value={formState.message}
                      onChange={e => setFormState({...formState, message: e.target.value})}
                      onFocus={() => setActiveField('message')}
                      onBlur={() => setActiveField(null)}
                    />
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-neon-cyan text-black font-bold py-4 rounded-lg hover:bg-neon-cyan/90 hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
                  >
                    {isSubmitting ? (
                      <>
                        Transmitting <Loader2 className="w-5 h-5 animate-spin" />
                      </>
                    ) : (
                      <>
                        Send Message <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </>
              )}
            </form>

            {/* What to Include */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-4">What to Include When You Reach Out</h3>
              <p className="text-gray-400 mb-4">To keep things efficient, please include:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-300 mb-6 marker:text-neon-purple">
                <li>A brief description of what you are building</li>
                <li>The current stage (idea, MVP, production)</li>
                <li>What you are looking for (collaboration, contract, long-term)</li>
              </ul>
              <p className="text-neon-cyan font-mono text-sm">
                &gt;&gt; Clear messages get faster responses.
              </p>
            </div>

          </div>
        </div>

        {/* --- Closing Line --- */}
        <div className="mt-24 text-center border-t border-white/10 pt-12">
          <p className="text-xl md:text-2xl text-gray-400 font-light max-w-3xl mx-auto leading-relaxed">
            "I value clear communication, realistic timelines, and work that is built to last."
          </p>
        </div>

      </div>
    </div>
  );
};

export default Contact;