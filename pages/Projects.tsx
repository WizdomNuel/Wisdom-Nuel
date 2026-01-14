import React, { useState, useEffect, useMemo } from 'react';
import ProjectCard from '../components/ProjectCard';
import { PROJECTS } from '../constants';
import { Layers, X, Github, ExternalLink, Calendar, Filter, Loader2 } from 'lucide-react';
import { Project } from '../types';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate data fetching
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // Extract unique tags from all projects
  const allTags = useMemo(() => {
    const tags = new Set(PROJECTS.flatMap(p => p.tags));
    return ['All', ...Array.from(tags)];
  }, []);

  // Filter projects based on active tag
  const filteredProjects = activeFilter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(project => project.tags.includes(activeFilter));

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setImageLoaded(false); // Reset image loading state
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  // Handle Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };

    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <div className="min-h-screen pt-12 pb-24 bg-dark-900 relative">
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-neon-purple/10 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center mb-12 text-center">
          <div className="p-3 bg-neon-purple/10 rounded-full mb-4 animate-float">
            <Layers className="w-8 h-8 text-neon-purple" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">All Projects</h1>
          <p className="text-gray-400 max-w-xl mb-8">
            A comprehensive list of my personal and professional work, ranging from experimental 3D scenes to full-scale web applications.
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setActiveFilter(tag)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                  activeFilter === tag
                    ? 'bg-neon-cyan text-black border-neon-cyan shadow-[0_0_15px_rgba(0,243,255,0.4)] transform scale-105'
                    : 'bg-white/5 text-gray-400 border-white/10 hover:bg-white/10 hover:text-white hover:border-white/30'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid with Loading State */}
        <div className="min-h-[400px]">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-full py-20">
              <Loader2 className="w-12 h-12 text-neon-cyan animate-spin mb-4" />
              <p className="text-gray-500 font-mono text-sm animate-pulse">RETRIEVING ARCHIVES...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.length > 0 ? (
                filteredProjects.map(project => (
                  <ProjectCard key={project.id} project={project} onViewDetails={openModal} />
                ))
              ) : (
                <div className="col-span-full text-center py-20 text-gray-500">
                  <Filter className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No projects found with tag "{activeFilter}"</p>
                </div>
              )}
            </div>
          )}
        </div>
        
        <div className="mt-20 text-center">
          <p className="text-gray-500 mb-6">Want to see more code?</p>
          <a 
            href="https://github.com/WizdomNuel" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 rounded-lg border border-white/10 hover:bg-white/5 transition-colors text-white font-medium hover:border-neon-cyan/50 hover:text-neon-cyan"
          >
            Visit GitHub Profile
          </a>
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={closeModal} />
          
          <div className="relative w-full max-w-4xl bg-dark-800 rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] animate-float">
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white hover:text-neon-cyan transition-colors z-30 backdrop-blur-sm"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:w-1/2 h-64 md:h-auto relative bg-black/50 flex items-center justify-center overflow-hidden">
               {/* Loader */}
               {!imageLoaded && (
                 <div className="absolute inset-0 flex items-center justify-center z-10">
                   <div className="w-8 h-8 border-2 border-neon-cyan border-t-transparent rounded-full animate-spin" />
                 </div>
               )}
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title} 
                className={`w-full h-full object-cover transition-opacity duration-700 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                onLoad={() => setImageLoaded(true)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-800 to-transparent md:bg-gradient-to-r pointer-events-none" />
            </div>

            <div className="md:w-1/2 p-8 overflow-y-auto custom-scrollbar">
              <h2 className="text-3xl font-bold text-white mb-2">{selectedProject.title}</h2>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-xs font-bold rounded">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Updated: Use whitespace-pre-line to preserve newlines from the constant */}
              <div className="text-gray-300 leading-relaxed mb-8 whitespace-pre-line">
                {selectedProject.description}
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                   <Calendar className="w-5 h-5 text-gray-500" />
                   <span className="text-gray-400 text-sm">Created in 2024</span>
                </div>
              </div>

              <div className="flex gap-4 mt-8 pt-8 border-t border-white/10">
                <a 
                  href={selectedProject.demoUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 px-6 py-3 bg-neon-cyan text-black font-bold rounded-lg hover:bg-white transition-colors text-center flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,243,255,0.2)]"
                >
                  Live Demo <ExternalLink className="w-4 h-4" />
                </a>
                <a 
                  href={selectedProject.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 px-6 py-3 border border-white/20 text-white font-bold rounded-lg hover:bg-white/10 transition-colors text-center flex items-center justify-center gap-2"
                >
                  GitHub <Github className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;