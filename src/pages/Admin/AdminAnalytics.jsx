import { TrendingUp, IndianRupee } from 'lucide-react';
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

export default function AdminAnalytics() {
  const financeData = [
    { month: 'जनवरी', income: 400000, expense: 240000 },
    { month: 'फरवरी', income: 300000, expense: 139000 },
    { month: 'मार्च', income: 200000, expense: 980000 },
    { month: 'अप्रैल', income: 278000, expense: 390000 },
    { month: 'मई', income: 189000, expense: 480000 },
    { month: 'जून', income: 239000, expense: 380000 },
  ];

  const complaintData = [
    { name: 'जल आपूर्ति', value: 400 },
    { name: 'सड़क एवं नाली', value: 300 },
    { name: 'बिजली/स्ट्रीट लाइट', value: 300 },
    { name: 'स्वच्छता', value: 200 },
  ];
  const COLORS = ['#059669', '#d97706', '#dc2626', '#2563eb'];

  return (
    <div className="space-y-6 animate-fadeIn w-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-black text-[#012b07] tracking-tight"><TrendingUp size={18} className="inline-block mr-1" /> डेटा एनालिटिक्स एवं वित्तीय चार्ट्स</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart - Income vs Expense */}
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-150">
          <h3 className="text-sm font-black text-slate-700 mb-4 uppercase tracking-wide">आय बनाम व्यय (2026)</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={financeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" tick={{fontSize: 10}} />
                <YAxis tick={{fontSize: 10}} />
                <Tooltip cursor={{fill: '#f1f5f9'}} />
                <Legend wrapperStyle={{fontSize: '11px', fontWeight: 'bold'}}/>
                <Bar dataKey="income" name="कुल आय (₹)" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" name="कुल व्यय (₹)" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart - Complaints Distribution */}
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-150">
          <h3 className="text-sm font-black text-slate-700 mb-4 uppercase tracking-wide">शिकायत वर्गीकरण (Category-wise)</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={complaintData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                  {complaintData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{fontSize: '11px', fontWeight: 'bold'}} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}