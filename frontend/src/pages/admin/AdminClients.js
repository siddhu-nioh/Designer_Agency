import React, { useState, useEffect } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import { clientAPI } from '../../services/api';
import Loader from '../../components/Loader';
import { useNavigate } from 'react-router-dom';

const AdminClients = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    clientAPI.getAll()
      .then(res => {
        setClients(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading clients:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <AdminLayout><Loader fullScreen /></AdminLayout>;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-black" data-testid="clients-title">Clients Directory</h1>
          <button className="bg-[#f2670d] hover:bg-orange-600 text-white font-bold py-2.5 px-6 rounded-xl transition-all flex items-center gap-2" data-testid="add-client-button">
            <span className="material-symbols-outlined">add</span>
            Add Client
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="clients-grid">
          {clients.map(client => (
            <div
              key={client.id}
              onClick={() => navigate(`/admin/clients/${client.id}`)}
              className="bg-white/5 border border-white/5 p-6 rounded-2xl hover:border-white/20 transition-all cursor-pointer"
              data-testid="client-card"
            >
              <h3 className="text-xl font-bold text-white mb-2">{client.full_name}</h3>
              <p className="text-sm text-slate-400 mb-4">{client.company}</p>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Projects:</span>
                  <span className="text-white font-bold">{client.total_projects}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Active Projects:</span>
                  <span className="text-[#f2670d] font-bold">{client.active_projects}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Spent:</span>
                  <span className="text-green-400 font-bold">${client.total_spent.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminClients;