import React, { useState, useEffect } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import { taskAPI } from '../../services/api';
import Loader from '../../components/Loader';

const AdminTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    taskAPI.getAll()
      .then(res => {
        setTasks(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading tasks:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <AdminLayout><Loader fullScreen /></AdminLayout>;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-black" data-testid="admin-tasks-title">Tasks</h1>
          <button className="bg-[#f2670d] hover:bg-orange-600 text-white font-bold py-2.5 px-6 rounded-xl transition-all flex items-center gap-2" data-testid="add-task-button">
            <span className="material-symbols-outlined">add</span>
            New Task
          </button>
        </div>

        <div className="space-y-4" data-testid="admin-tasks-list">
          {tasks.map(task => (
            <div key={task.id} className={`flex items-center gap-5 p-6 rounded-3xl border transition-all ${task.status === 'completed' ? 'bg-black/20 border-white/5 opacity-60' : 'bg-white/5 border-white/5 hover:border-white/10'}`} data-testid="admin-task-item">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${task.priority === 'high' ? 'bg-red-500/10 border-red-500/20' : task.priority === 'medium' ? 'bg-yellow-500/10 border-yellow-500/20' : 'bg-blue-500/10 border-blue-500/20'}`}>
                <span className={`material-symbols-outlined ${task.priority === 'high' ? 'text-red-400' : task.priority === 'medium' ? 'text-yellow-400' : 'text-blue-400'}`}>
                  {task.status === 'completed' ? 'check_circle' : 'task_alt'}
                </span>
              </div>
              <div className="flex-1">
                <h3 className={`text-lg font-bold text-white ${task.status === 'completed' ? 'line-through' : ''}`}>
                  {task.title}
                </h3>
                <p className="text-sm text-slate-400 mt-1">{task.description || 'No description'}</p>
                <div className="flex gap-4 mt-2">
                  <span className={`text-xs font-bold uppercase px-2 py-1 rounded ${task.priority === 'high' ? 'bg-red-500/10 text-red-400' : task.priority === 'medium' ? 'bg-yellow-500/10 text-yellow-400' : 'bg-blue-500/10 text-blue-400'}`}>
                    {task.priority}
                  </span>
                  <span className="text-xs text-slate-400">
                    {task.due_date ? new Date(task.due_date).toLocaleDateString() : 'No due date'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminTasks;