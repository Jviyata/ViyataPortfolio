import { Project } from '@/lib/types';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export default function ProjectCard({ project, featured }: ProjectCardProps) {
  if (featured) {
    return (
      <motion.div 
        className="project-card group cursor-pointer fade-in relative overflow-hidden bg-white/30 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.06)]"
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3 }}
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.2) 100%)',
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-l-2xl">
            <img 
              className={`w-full h-72 md:h-[28rem] transition-all duration-500 ease-in-out group-hover:scale-105 ${
                project.id === 'skyalign-app' ? 'object-contain p-4' : 'object-cover'
              }`}
              src={project.imageUrl} 
              alt={project.imageAlt} 
            />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12 bg-white/20 backdrop-blur-sm">
            <h3 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              {project.title}
            </h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.slice(0, 4).map((tag, index) => (
                <span 
                  key={index} 
                  className="text-xs px-3 py-1.5 rounded-full bg-white/40 backdrop-blur-md border border-white/50 text-gray-600 font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-gray-500 leading-relaxed mb-6 line-clamp-3">
              {project.description}
            </p>
            <div>
              <Link href={`/project/${project.id}`}>
                <span className="inline-flex items-center gap-2 text-gray-900 font-bold hover:text-primary transition-colors duration-300 cursor-pointer group/btn">
                  View Project
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="project-card group cursor-pointer fade-in relative overflow-hidden shadow-sm border border-gray-100"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative overflow-hidden bg-white">
        <img 
          className={`w-full h-80 md:h-96 transition-all duration-500 ease-in-out group-hover:scale-105 ${
            project.id === 'skyalign-app' ? 'object-contain p-4' : 'object-cover'
          }`}
          src={project.imageUrl} 
          alt={project.imageAlt} 
        />
        
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-6">
          <h3 className="text-white text-xl md:text-2xl font-bold tracking-wide mb-3">
            {project.title}
          </h3>
          
          <div className="flex flex-wrap gap-2">
            {project.tags.slice(0, 3).map((tag, index) => (
              <span 
                key={index} 
                className="text-xs px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 font-medium shadow-lg"
                style={{
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center p-6 text-center">
          <Link href={`/project/${project.id}`}>
            <Button 
              size="lg" 
              className="group/btn bg-primary/20 hover:bg-primary/30 backdrop-blur-md border border-primary/30 text-white font-medium shadow-[0_4px_12px_rgba(34,197,94,0.15),inset_0_1px_0_rgba(255,255,255,0.3)]"
            >
              View Project
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
