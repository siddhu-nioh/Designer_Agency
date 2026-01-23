import React, { useState, useEffect } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import { projectAPI } from '../../services/api';
import Loader from '../../components/Loader';

const AdminProjects = () => {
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

  if (loading) return <AdminLayout><Loader fullScreen /></AdminLayout>;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-black" data-testid="admin-projects-title">Projects</h1>
          <button className="bg-[#f2670d] hover:bg-orange-600 text-white font-bold py-2.5 px-6 rounded-xl transition-all flex items-center gap-2" data-testid="add-project-button">
            <span className="material-symbols-outlined">add</span>
            New Project
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" data-testid="projects-grid">
          {projects.map(project => (
            <div key={project.id} className="bg-white/5 border border-white/5 p-6 rounded-2xl hover:border-white/10 transition-all" data-testid="admin-project-card">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${project.status === 'completed' ? 'bg-green-500/10 text-green-400' : project.status === 'in_progress' ? 'bg-blue-500/10 text-blue-400' : 'bg-purple-500/10 text-purple-400'}`}>
                  {project.status.replace('_', ' ')}
                </span>
              </div>
              <p className="text-sm text-slate-400 mb-4">{project.description}</p>
              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Category:</span>
                  <span className="text-white font-bold">{project.category}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Progress:</span>
                  <span className="text-[#f2670d] font-bold">{project.progress}%</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-[#330df2]" style={{ width: `${project.progress}%` }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminProjects;