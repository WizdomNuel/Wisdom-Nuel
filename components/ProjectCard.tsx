import React from 'react';
import { Github, ExternalLink, Info } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onViewDetails?: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onViewDetails }) => {
  return (
    <div 
      className="group glass-panel rounded-xl overflow-hidden hover:border-neon-cyan/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,243,255,0.2)] flex flex-col h-full transform hover:-translate-y-3 hover:scale-[1.02] cursor-pointer bg-white/40 dark:bg-white/5"
      onClick={() => onViewDetails && onViewDetails(project)}
    >
      <div className="relative h-56 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 dark:from-dark-900 to-transparent opacity-60 z-10 transition-opacity group-hover:opacity-40" />
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
        />
        
        {/* Overlay Action Button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 bg-black/40 backdrop-blur-sm">
          <button className="px-6 py-2 bg-neon-cyan/90 text-black font-bold rounded-full flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg">
            <Info className="w-4 h-4" /> View Details
          </button>
        </div>

        <div className="absolute top-4 right-4 z-20 flex gap-2">
          {project.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="text-xs font-bold px-2 py-1 bg-black/50 backdrop-blur-md rounded border border-white/10 text-neon-cyan">
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white group-hover:text-neon-cyan transition-colors">{project.title}</h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3 flex-grow leading-relaxed">
          {project.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-black/5 dark:border-white/5" onClick={(e) => e.stopPropagation()}>
          <a 
            href={project.githubUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors z-10"
          >
            <Github className="w-4 h-4" />
            <span>Code</span>
          </a>
          <a 
            href={project.demoUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-neon-cyan font-medium hover:text-neon-cyan/80 transition-colors z-10"
          >
            <span>Live Demo</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;