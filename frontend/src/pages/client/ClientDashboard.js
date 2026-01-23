import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { projectAPI, taskAPI, statsAPI } from '../../services/api';
import ClientLayout from '../../layouts/ClientLayout';
import Loader from '../../components/Loader';

const ClientDashboard = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
const hasLoggedRef = useRef(false);

 



const loadData = useCallback(async () => {
  if (!user) return;

  try {
    const [projectsRes, tasksRes, statsRes] = await Promise.all([
      projectAPI.getAll(),
      taskAPI.getAll(),
      statsAPI.getDashboard()
    ]);

    setProjects(projectsRes.data || []);
    setTasks((tasksRes.data || []).slice(0, 3));
    setStats(statsRes.data || {});
  } catch (error) {
    console.error('Dashboard load failed:', error);
  } finally {
    setLoading(false);
  }
}, [user]);

useEffect(() => {
  loadData();
}, [loadData]);


    useEffect(() => {
    if (!hasLoggedRef.current) {
      console.log('Dashboard user:', user);
      hasLoggedRef.current = true;
    }
  }, [user]);

 if (!user) {
  return (
    <ClientLayout>
      <Loader fullScreen />
    </ClientLayout>
  );
}


  const activeProjects = projects.filter(p => p.status !== 'completed');

  return (
    <ClientLayout>
      <div className="mb-12 pt-4">
        <h2 className="text-4xl font-black text-white mb-2 tracking-tight" data-testid="dashboard-welcome">Welcome back, {user?.full_name?.split(' ')[0]} 👋</h2>
        <p className="text-lg text-white/40 font-medium">
          You have <span className="text-[#FF6A2B] font-bold">{activeProjects.length} active projects</span> in development.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column - Projects and Chart */}
        <div className="lg:col-span-8 space-y-10">
          {/* Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.slice(0, 2).map((project) => (
              <div
                key={project.id}
                className="p-8 rounded-[2.5rem] hover:border-white/20 transition-all duration-500 group cursor-pointer"
                style={{
                  background: 'rgba(0, 0, 0, 0.4)',
                  backdropFilter: 'blur(24px)',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}
                data-testid="project-card"
              >
                <div className="flex justify-between items-start mb-10">
                  <div className={`p-4 rounded-2xl border ${project.status === 'in_progress' ? 'bg-[#FF6A2B]/10 border-[#FF6A2B]/20' : 'bg-white/5 border-white/5'}`}>
                    <span className={`material-symbols-outlined ${project.status === 'in_progress' ? 'text-[#FF6A2B]' : 'text-white'}`}>
                      {project.category.toLowerCase().includes('design') ? 'palette' : 'terminal'}
                    </span>
                  </div>
                  <span className="px-3 py-1 bg-white/5 text-white/40 text-[10px] font-black rounded-full uppercase tracking-widest border border-white/5">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-sm text-white/40 mb-10 font-medium">{project.description}</p>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="font-bold text-white/40 uppercase text-[10px] tracking-widest">Progress</span>
                    <span className="font-bold text-white">{project.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${project.status === 'in_progress' ? 'bg-[#FF6A2B] shadow-[0_0_15px_rgba(255,106,43,0.5)]' : 'bg-[#FF6A2B]/40'}`}
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Project Activity Chart */}
          <div className="p-10 rounded-[2.5rem]" style={{
            background: 'rgba(0, 0, 0, 0.4)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <div className="flex justify-between items-center mb-12">
              <div>
                <h3 className="text-xl font-bold text-white">Project Activity</h3>
                <p className="text-sm text-white/40 font-medium">Resource allocation intensity</p>
              </div>
              <select className="bg-black/20 border border-white/10 rounded-xl text-[11px] font-black uppercase tracking-wider px-4 py-2 text-white/60 outline-none hover:bg-white/5 transition-colors cursor-pointer">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
            </div>
            <div className="flex items-end justify-between h-52 gap-4">
              {[25, 45, 85, 65, 35, 75, 20].map((height, index) => (
                <div
                  key={index}
                  className={`w-full rounded-2xl transition-all cursor-pointer border border-transparent hover:border-white/5 ${
                    index === 2 ? 'bg-[#FF6A2B] shadow-[0_0_30px_rgba(255,106,43,0.3)] hover:brightness-110' : 'bg-white/5 hover:bg-white/10'
                  }`}
                  style={{ height: `${height}%` }}
                ></div>
              ))}
            </div>
            <div className="flex justify-between mt-8 text-[10px] font-black text-white/30 uppercase tracking-[0.25em]">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </div>
        </div>

        {/* Right Column - Tasks */}
        <div className="lg:col-span-4 space-y-10">
          <div className="p-8 rounded-[2.5rem] h-full flex flex-col" style={{
            background: 'rgba(0, 0, 0, 0.4)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold text-white">Recent Tasks</h3>
              <button className="text-[#FF6A2B] text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors" data-testid="view-all-tasks-button">View All</button>
            </div>
            <div className="space-y-4 flex-1" data-testid="tasks-list">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`flex items-center gap-5 p-5 rounded-3xl border transition-all group cursor-pointer ${
                    task.status === 'completed'
                      ? 'bg-black/20 border-white/5 opacity-40'
                      : task.priority === 'high'
                      ? 'bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/10'
                      : 'bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/10'
                  }`}
                  data-testid="task-item"
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${
                    task.priority === 'high'
                      ? 'bg-[#FF6A2B]/10 border-[#FF6A2B]/20'
                      : 'bg-white/5 border-white/5'
                  }`}>
                    <span className={`material-symbols-outlined ${task.priority === 'high' ? 'text-[#FF6A2B]' : 'text-white'}`}>
                      {task.status === 'completed' ? 'check_circle' : 'description'}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm font-bold text-white ${task.status === 'completed' ? 'line-through' : ''}`}>
                      {task.title}
                    </h4>
                    <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider mt-1">
                      {task.status === 'completed' ? 'Completed' : task.due_date ? new Date(task.due_date).toLocaleDateString() : 'No due date'}
                    </p>
                  </div>
                  {task.status === 'completed' ? (
                    <span className="material-symbols-outlined text-[#FF6A2B]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  ) : (
                    <div className="w-5 h-5 border-2 border-white/20 rounded-md group-hover:border-[#FF6A2B] transition-colors"></div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-12 pt-8 border-t border-white/5">
              <h4 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-6">Creative Team</h4>
              <div className="flex -space-x-4 mb-10">
                {['https://lh3.googleusercontent.com/aida-public/AB6AXuD4kIbaTba5fj3jaMLi9RhoQxf9pokHkblA3p2fdgQo-I_jib7HhKCKCId2PEDpPxXCaKYjZualq39Ts_pX7oWLOPFHGv9VsCnbIjmjG6Xsr3bzSVPZhFKc512WfT0-lo7lYbhKUllbFu5bDJEkJvvGnaQgxTNq__oZ8RffyPhzSCfwkd3maPJlz0alubKeNOI2Z1TvBJTmxqTODwNhpg59wCOrJhnXz19Hh7x1njOSK_c6rd_kJRYODvb6isV4IrUo1OgjyezPHiI',
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuCbiSoIDjex8I6yNko4HNeoOwO1cCNAH7mq83sKDWNk_H6He2hyljEPJyfFqbliRA-b2QFy8PLnz3C7OnOsLb2fr3gMJLrJ-AUyDawyyQalp7zRunAIPamFD3ngl55Ivrls5Eh-1kwGXYA6myxTBrkBPsRnGQKcYhezQ26Hj_f1yrRKfwKBtnW9DMxEcABDxnUkW2qCuOODUZRu2BFu7WwI_whfgKLA4MTc7_GBjFfLL0JK8foMn7RIpasW32IGrQLf21r59RMP4qQ',
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuCnqRf9LB6rdEU33VhW_n3-xpaax_S7Slns8SjpEBUyQZTUZcAyhnh2z5Hkg8UBiliKz1MJ1DQf2jBY1ArgNuottIV-21eE6EUuXxvPjAWGA6mkd4xjbYrckq_WkzyGSx6hcfRd2-m7x4gU4ZXwzLNn70bgk7CJMZC1VztxaxfBkZQT25BPuhDflssvKQqGQRApmz-yaxSx0b8SY0Bqjp5_c9dbWQyH0wJ5rnWAd2tI8_LqlasEb2Q5dV3h0326e8XCPes01LzoOGo'
                ].map((src, i) => (
                  <img key={i} alt="Team" className="w-12 h-12 rounded-2xl border-4 border-black object-cover" src={src} />
                ))}
                <div className="w-12 h-12 rounded-2xl border-4 border-black bg-white/10 flex items-center justify-center text-[11px] font-black text-white">+2</div>
              </div>
              <button className="w-full py-5 bg-[#FF6A2B] text-white rounded-3xl text-sm font-black uppercase tracking-widest hover:brightness-110 shadow-2xl shadow-[#FF6A2B]/30 flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-[0.98]" data-testid="new-project-button">
                <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
                Start New Project
              </button>
            </div>
          </div>
        </div>
      </div>
    </ClientLayout>
  );
};

export default ClientDashboard;
