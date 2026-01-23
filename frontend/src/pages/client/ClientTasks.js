import React, { useState, useEffect } from 'react';
import ClientLayout from '../../layouts/ClientLayout';
import { taskAPI } from '../../services/api';
import Loader from '../../components/Loader';

const ClientTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = () => {
    taskAPI.getAll()
      .then(res => {
        setTasks(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading tasks:', err);
        setLoading(false);
      });
  };

  const toggleTaskStatus = async (taskId, currentStatus) => {
    const newStatus = currentStatus === 'completed' ? 'todo' : 'completed';
    try {
      await taskAPI.update(taskId, { status: newStatus });
      loadTasks();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  if (loading) return <ClientLayout><Loader fullScreen /></ClientLayout>;

  return (
    <ClientLayout>
      <div className="pt-4">
        <h2 className="text-4xl font-black text-white mb-8" data-testid="tasks-title">My Tasks</h2>
        
        <div className="space-y-4" data-testid="tasks-list">
          {tasks.map(task => (
            <div key={task.id} className={`flex items-center gap-5 p-6 rounded-3xl border transition-all group cursor-pointer ${task.status === 'completed' ? 'bg-black/20 border-white/5 opacity-60' : 'bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/10'}`} onClick={() => toggleTaskStatus(task.id, task.status)} data-testid="task-item">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${task.priority === 'high' ? 'bg-[#FF6A2B]/10 border-[#FF6A2B]/20' : 'bg-white/5 border-white/5'}`}>
                <span className={`material-symbols-outlined ${task.priority === 'high' ? 'text-[#FF6A2B]' : 'text-white'}`}>
                  {task.status === 'completed' ? 'check_circle' : 'assignment'}
                </span>
              </div>
              <div className="flex-1">
                <h3 className={`text-lg font-bold text-white ${task.status === 'completed' ? 'line-through' : ''}`}>
                  {task.title}
                </h3>
                <p className="text-sm text-white/40 mt-1">{task.description || 'No description'}</p>
                <div className="flex gap-4 mt-2">
                  <span className={`text-xs font-bold uppercase px-2 py-1 rounded ${task.priority === 'high' ? 'bg-red-500/10 text-red-400' : task.priority === 'medium' ? 'bg-yellow-500/10 text-yellow-400' : 'bg-blue-500/10 text-blue-400'}`}>
                    {task.priority}
                  </span>
                  <span className="text-xs text-white/40">
                    {task.due_date ? new Date(task.due_date).toLocaleDateString() : 'No due date'}
                  </span>
                </div>
              </div>
              {task.status === 'completed' ? (
                <span className="material-symbols-outlined text-green-400" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              ) : (
                <div className="w-6 h-6 border-2 border-white/20 rounded-md group-hover:border-[#FF6A2B] transition-colors"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </ClientLayout>
  );
};

export default ClientTasks;