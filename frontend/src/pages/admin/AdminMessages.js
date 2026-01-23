import React, { useState, useEffect } from 'react';
import AdminLayout from '../../layouts/ClientLayout';
import { messageAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/Loader';

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    messageAPI.getAll()
      .then(res => {
        setMessages(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading messages:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <AdminLayout><Loader fullScreen /></AdminLayout>;

  return (
    <AdminLayout>
      <div className="pt-4">
        <h2 className="text-4xl font-black text-white mb-8" data-testid="admin-messages-title">Messages</h2>
        
        <div className="p-8 rounded-[2.5rem]" style={{
          background: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          <div className="space-y-6" data-testid="admin-messages-list">
            {messages.map(message => {
              const isFromMe = message.sender_id === user?.id;
              return (
                <div key={message.id} className={`flex ${isFromMe ? 'justify-end' : 'justify-start'}`} data-testid="admin-message-item">
                  <div className={`max-w-[70%] p-5 rounded-2xl ${isFromMe ? 'bg-[#f2670d] text-white' : 'bg-white/10 text-white'}`}>
                    <p className="text-sm mb-2">{message.content}</p>
                    <span className="text-xs opacity-60">{new Date(message.created_at).toLocaleString()}</span>
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="mt-8 pt-6 border-t border-white/5">
            <div className="flex gap-4">
              <input className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-[#f2670d]" placeholder="Type your message..." type="text" data-testid="admin-message-input" />
              <button className="px-6 py-3 bg-[#f2670d] hover:bg-orange-600 text-white font-bold rounded-xl transition-all" data-testid="admin-send-message-button">Send</button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminMessages;