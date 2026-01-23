import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { projectAPI, statsAPI } from '../../services/api';
import AdminLayout from '../../layouts/AdminLayout';
import Loader from '../../components/Loader';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([projectAPI.getAll(), statsAPI.getDashboard()])
      .then(([projectsRes, statsRes]) => {
        setProjects(projectsRes.data);
        setStats(statsRes.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading dashboard:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <AdminLayout><Loader fullScreen /></AdminLayout>;

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black" data-testid="admin-dashboard-title">Dashboard</h1>
            <p className="text-slate-400 font-medium">Welcome back, {user?.full_name?.split(' ')[0]}. Here's what's happening today.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 flex items-center gap-3 text-sm font-medium text-slate-300">
              <span className="material-symbols-outlined text-[20px]">calendar_today</span>
              {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
            <button className="bg-[#f2670d] hover:bg-orange-600 text-white font-bold py-2.5 px-6 rounded-xl transition-all shadow-lg shadow-orange-900/20 flex items-center gap-2" data-testid="new-project-button">
              <span className="material-symbols-outlined">add</span>
              New Project
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white/5 border border-white/5 p-6 rounded-2xl hover:border-white/20 transition-all" data-testid="stat-card">
            <div className="flex justify-between items-start mb-4">
              <span className="p-2 bg-blue-500/10 text-blue-400 rounded-lg material-symbols-outlined">group</span>
              <span className="text-emerald-400 text-xs font-bold">+12%</span>
            </div>
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Active Clients</p>
            <p className="text-3xl font-black mt-1">{stats?.active_clients || 24}</p>
          </div>

          <div className="bg-white/5 border border-white/5 p-6 rounded-2xl hover:border-white/20 transition-all" data-testid="stat-card">
            <div className="flex justify-between items-start mb-4">
              <span className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg material-symbols-outlined">payments</span>
              <span className="text-emerald-400 text-xs font-bold">+8%</span>
            </div>
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Total Revenue</p>
            <p className="text-3xl font-black mt-1">${((stats?.total_revenue || 142800) / 1000).toFixed(1)}k</p>
          </div>

          <div className="bg-white/5 border border-white/5 p-6 rounded-2xl hover:border-white/20 transition-all border-l-2 border-l-[#f2670d]" data-testid="stat-card">
            <div className="flex justify-between items-start mb-4">
              <span className="p-2 bg-orange-500/10 text-[#f2670d] rounded-lg material-symbols-outlined">fact_check</span>
              <span className="text-slate-500 text-xs font-bold">Today</span>
            </div>
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Tasks for Today</p>
            <p className="text-3xl font-black mt-1">{stats?.tasks_today || 12}</p>
          </div>

          <div className="bg-white/5 border border-white/5 p-6 rounded-2xl hover:border-white/20 transition-all" data-testid="stat-card">
            <div className="flex justify-between items-start mb-4">
              <span className="p-2 bg-purple-500/10 text-purple-400 rounded-lg material-symbols-outlined">pending_actions</span>
              <span className="text-amber-400 text-xs font-bold">Urgent</span>
            </div>
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Pending Projects</p>
            <p className="text-3xl font-black mt-1">{stats?.pending_projects || 7}</p>
          </div>
        </div>

        {/* Projects Table */}
        <div className="bg-white/5 border border-white/5 rounded-3xl overflow-hidden">
          <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
            <h3 className="font-bold text-lg">Recently Active Projects</h3>
            <button className="text-[#f2670d] text-sm font-bold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left" data-testid="projects-table">
              <thead className="bg-white/2 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                <tr>
                  <th className="px-8 py-4">Project</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4">Progress</th>
                  <th className="px-8 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {projects.slice(0, 5).map(project => (
                  <tr key={project.id} className="hover:bg-white/[0.02] transition-colors" data-testid="project-row">
                    <td className="px-8 py-5">
                      <span className="block font-bold">{project.title}</span>
                      <span className="text-xs text-slate-500 font-medium tracking-tight">{project.category}</span>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                        project.status === 'completed' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                        project.status === 'in_progress' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                        'bg-purple-500/10 text-purple-400 border-purple-500/20'
                      }`}>{project.status.replace('_', ' ')}</span>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-[#330df2]" style={{ width: `${project.progress}%` }}></div>
                        </div>
                        <span className="text-xs font-bold">{project.progress}%</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button className="p-2 hover:bg-white/10 rounded-lg transition-all">
                        <span className="material-symbols-outlined text-slate-400">chevron_right</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;