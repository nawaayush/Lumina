import React from 'react';
    import { motion } from 'framer-motion';
    import { 
      LayoutDashboard, 
      BookOpen, 
      Clock, 
      TrendingUp, 
      Plus, 
      MoreVertical,
      FileText,
      Calendar,
      Search
    } from 'lucide-react';
    import { 
      AreaChart, 
      Area, 
      XAxis, 
      YAxis, 
      CartesianGrid, 
      Tooltip, 
      ResponsiveContainer 
    } from 'recharts';
    import Header from '../components/Header';
    import StatsCard from '../components/StatsCard';

    const data = [
      { name: 'Mon', notes: 4 },
      { name: 'Tue', notes: 7 },
      { name: 'Wed', notes: 5 },
      { name: 'Thu', notes: 12 },
      { name: 'Fri', notes: 9 },
      { name: 'Sat', notes: 15 },
      { name: 'Sun', notes: 10 },
    ];

    const recentNotes = [
      { id: 1, title: "Cellular Biology: ATP Synthesis", topic: "Biology", date: "2 hours ago", status: "Completed" },
      { id: 2, title: "Macroeconomics: Fiscal Policy", topic: "Economics", date: "5 hours ago", status: "Draft" },
      { id: 3, title: "Quantum Mechanics Intro", topic: "Physics", date: "Yesterday", status: "Completed" },
      { id: 4, title: "Renaissance Art History", topic: "History", date: "2 days ago", status: "Completed" },
    ];

    export default function Dashboard() {
      return (
        <div className="min-h-screen bg-slate-50">
          <Header />
          
          <main className="pt-28 pb-12 px-6 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
              <div>
                <h1 className="text-3xl font-serif font-bold text-slate-900">Welcome back, Alex!</h1>
                <p className="text-slate-500">You've generated 12 new notes this week. Keep it up!</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Search notes..." 
                    className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none w-64"
                  />
                </div>
                <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-indigo-700 transition-all">
                  <Plus className="w-4 h-4" /> New Note
                </button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              <StatsCard title="Total Notes" value="148" icon={FileText} trend="+12%" color="bg-indigo-600" />
              <StatsCard title="Study Hours" value="42.5" icon={Clock} trend="+5%" color="bg-emerald-600" />
              <StatsCard title="Collections" value="14" icon={BookOpen} color="bg-amber-600" />
              <StatsCard title="Mastery Score" value="88%" icon={TrendingUp} trend="+2%" color="bg-rose-600" />
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Activity Chart */}
              <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-lg font-bold text-slate-900">Study Activity</h3>
                  <select className="bg-slate-50 border-none text-sm font-medium text-slate-600 rounded-lg px-3 py-1 outline-none">
                    <option>Last 7 Days</option>
                    <option>Last 30 Days</option>
                  </select>
                </div>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorNotes" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      />
                      <Area type="monotone" dataKey="notes" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorNotes)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Recent Notes */}
              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-lg font-bold text-slate-900">Recent Notes</h3>
                  <button className="text-indigo-600 text-sm font-bold hover:underline">View All</button>
                </div>
                <div className="space-y-6">
                  {recentNotes.map((note) => (
                    <div key={note.id} className="flex items-center justify-between group cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-indigo-50 transition-colors">
                          <FileText className="w-5 h-5 text-slate-400 group-hover:text-indigo-600" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{note.title}</h4>
                          <p className="text-xs text-slate-500">{note.topic} • {note.date}</p>
                        </div>
                      </div>
                      <button className="p-1 text-slate-400 hover:text-slate-600">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-8 py-3 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 text-sm font-bold hover:border-indigo-300 hover:text-indigo-500 transition-all flex items-center justify-center gap-2">
                  <Plus className="w-4 h-4" /> Create New Collection
                </button>
              </div>
            </div>
          </main>
        </div>
      );
    }