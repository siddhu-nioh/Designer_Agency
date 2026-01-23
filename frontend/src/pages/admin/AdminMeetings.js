import React, { useState, useEffect } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import { meetingAPI, leadAPI } from '../../services/api';
import Loader from '../../components/Loader';

const AdminMeetings = () => {
  const [meetings, setMeetings] = useState([]);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([meetingAPI.getAll(), leadAPI.getAll()])
      .then(([meetingsRes, leadsRes]) => {
        setMeetings(meetingsRes.data);
        setLeads(leadsRes.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading data:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <AdminLayout><Loader fullScreen /></AdminLayout>;

  return (
    <AdminLayout>
      <div className="space-y-8">
        <h1 className="text-3xl font-black" data-testid="meetings-title">Meetings & Leads</h1>

        {/* Meetings Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Upcoming Meetings</h2>
            <button className="bg-[#f2670d] hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-xl transition-all text-sm" data-testid="add-meeting-button">
              Schedule Meeting
            </button>
          </div>
          <div className="space-y-4" data-testid="meetings-list">
            {meetings.map(meeting => (
              <div key={meeting.id} className="bg-white/5 border border-white/5 p-6 rounded-2xl hover:border-white/10 transition-all" data-testid="meeting-card">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">{meeting.title}</h3>
                    <p className="text-sm text-slate-400 mb-3">{meeting.description}</p>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                        {new Date(meeting.meeting_date).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">schedule</span>
                        {meeting.duration_minutes} min
                      </span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${meeting.status === 'scheduled' ? 'bg-blue-500/10 text-blue-400' : 'bg-green-500/10 text-green-400'}`}>
                    {meeting.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leads Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Leads Pipeline</h2>
            <button className="bg-[#f2670d] hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-xl transition-all text-sm" data-testid="add-lead-button">
              Add Lead
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="leads-grid">
            {leads.map(lead => (
              <div key={lead.id} className="bg-white/5 border border-white/5 p-6 rounded-2xl hover:border-white/10 transition-all" data-testid="lead-card">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-bold text-white">{lead.company_name}</h3>
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                    lead.status === 'new' ? 'bg-blue-500/10 text-blue-400' :
                    lead.status === 'qualified' ? 'bg-green-500/10 text-green-400' :
                    lead.status === 'proposal' ? 'bg-purple-500/10 text-purple-400' :
                    'bg-slate-500/10 text-slate-400'
                  }`}>{lead.status}</span>
                </div>
                <p className="text-sm text-slate-400 mb-3">{lead.contact_name}</p>
                <p className="text-xs text-slate-500 mb-3">{lead.project_description}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Budget:</span>
                  <span className="text-[#f2670d] font-bold">${lead.estimated_budget?.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminMeetings;