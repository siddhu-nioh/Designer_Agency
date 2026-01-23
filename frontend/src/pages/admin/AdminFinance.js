import React, { useState, useEffect } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import { paymentAPI } from '../../services/api';
import Loader from '../../components/Loader';

const AdminFinance = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    paymentAPI.getAll()
      .then(res => {
        setPayments(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading payments:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <AdminLayout><Loader fullScreen /></AdminLayout>;

  const totalRevenue = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
  const pendingRevenue = payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-black" data-testid="finance-title">Finance Portal</h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/5 border border-white/5 p-6 rounded-2xl">
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">Total Revenue</p>
            <p className="text-3xl font-black text-green-400">${totalRevenue.toLocaleString()}</p>
          </div>
          <div className="bg-white/5 border border-white/5 p-6 rounded-2xl">
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">Pending</p>
            <p className="text-3xl font-black text-yellow-400">${pendingRevenue.toLocaleString()}</p>
          </div>
          <div className="bg-white/5 border border-white/5 p-6 rounded-2xl">
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">Total Invoices</p>
            <p className="text-3xl font-black text-white">{payments.length}</p>
          </div>
        </div>

        {/* Payments Table */}
        <div className="bg-white/5 border border-white/5 rounded-3xl overflow-hidden">
          <div className="px-8 py-6 border-b border-white/5">
            <h3 className="font-bold text-lg">Recent Payments</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left" data-testid="payments-table">
              <thead className="bg-white/2 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                <tr>
                  <th className="px-8 py-4">Invoice</th>
                  <th className="px-8 py-4">Description</th>
                  <th className="px-8 py-4">Amount</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4">Due Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {payments.map(payment => (
                  <tr key={payment.id} className="hover:bg-white/[0.02] transition-colors" data-testid="payment-row">
                    <td className="px-8 py-5">
                      <span className="font-bold">{payment.invoice_number}</span>
                    </td>
                    <td className="px-8 py-5">
                      <span className="text-slate-400 text-sm">{payment.description}</span>
                    </td>
                    <td className="px-8 py-5">
                      <span className="font-bold">${payment.amount.toLocaleString()}</span>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${payment.status === 'paid' ? 'bg-green-500/10 text-green-400' : payment.status === 'pending' ? 'bg-yellow-500/10 text-yellow-400' : 'bg-red-500/10 text-red-400'}`}>
                        {payment.status}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <span className="text-slate-400 text-sm">{new Date(payment.due_date).toLocaleDateString()}</span>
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

export default AdminFinance;