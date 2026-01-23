import React, { useState, useEffect } from 'react';
import ClientLayout from '../../layouts/ClientLayout';
import { projectAPI } from '../../services/api';
import Loader from '../../components/Loader';

const ClientProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    projectAPI.getAll()
      .then(res => {
        setProjects(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading projects:', err);
        setLoading(false);
      });
  }, []);

  const getStatusBadge = (status) => {
    const statusStyles = {
      planning: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      in_progress: 'bg-[#FF6A2B]/10 text-[#FF6A2B] border-[#FF6A2B]/20',
      review: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      completed: 'bg-green-500/10 text-green-400 border-green-500/20'
    };

    return statusStyles[status] || statusStyles.planning;
  };

  if (loading) return <ClientLayout><Loader fullScreen /></ClientLayout>;

  return (
    <ClientLayout>
      <div className="pt-4">
        <h2 className="text-4xl font-black text-white mb-8" data-testid="projects-title">My Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map(project => (
            <div key={project.id} className="p-8 rounded-[2.5rem] hover:border-white/20 transition-all duration-500 cursor-pointer" style={{
              background: 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255, 255, 255, 0.08)'
            }} data-testid="project-card">
              <div className="flex justify-between items-start mb-6">
                <span className={`px-3 py-1 text-[10px] font-black rounded-full uppercase tracking-widest border ${getStatusBadge(project.status)}`}>
                  {project.status.replace('_', ' ')}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
              <p className="text-sm text-white/40 mb-6">{project.description}</p>
              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-white/40 font-bold uppercase tracking-widest">Progress</span>
                  <span className="text-white font-bold">{project.progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-[#FF6A2B]" style={{ width: `${project.progress}%` }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ClientLayout>
  );
};

export default ClientProjects;