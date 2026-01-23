import React from 'react';
import ClientLayout from '../../layouts/ClientLayout';
import { useAuth } from '../../context/AuthContext';

const ClientSettings = () => {
  const { user } = useAuth();

  return (
    <ClientLayout>
      <div className="pt-4">
        <h2 className="text-4xl font-black text-white mb-8" data-testid="settings-title">Settings</h2>
        
        <div className="p-8 rounded-[2.5rem]" style={{
          background: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          <h3 className="text-xl font-bold text-white mb-6">Profile Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-white/50 mb-2">Full Name</label>
              <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white" defaultValue={user?.full_name} data-testid="settings-fullname" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-white/50 mb-2">Email</label>
              <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white" defaultValue={user?.email} disabled data-testid="settings-email" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-white/50 mb-2">Company</label>
              <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white" defaultValue={user?.company} data-testid="settings-company" />
            </div>
            <button className="mt-6 px-6 py-3 bg-[#FF6A2B] hover:bg-orange-600 text-white font-bold rounded-xl transition-all" data-testid="save-settings-button">Save Changes</button>
          </div>
        </div>
      </div>
    </ClientLayout>
  );
};

export default ClientSettings;