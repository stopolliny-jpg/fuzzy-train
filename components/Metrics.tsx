import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area 
} from 'recharts';
import { BarChart3, TrendingUp, DollarSign, MousePointer2, Folder, Calendar } from 'lucide-react';
import { cn } from '../lib/utils';

interface MetricsProps {
  userId: number;
}

const Metrics: React.FC<MetricsProps> = ({ userId }) => {
  const [days, setDays] = useState(7);
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/metrics?userId=${userId}&days=${days}`);
      const json = await res.json();
      // Sort by date and format for Recharts
      const sorted = json.sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime());
      setData(sorted);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [userId, days]);

  const totals = data.reduce((acc, curr) => ({
    visits: acc.visits + curr.visits,
    clicks: acc.clicks + curr.clicks,
    leads: acc.leads + curr.leads,
    sales: acc.sales + curr.sales,
  }), { visits: 0, clicks: 0, leads: 0, sales: 0 });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Métricas e Relatórios</h2>
          <p className="text-gray-400 text-sm">Acompanhe seu desempenho detalhado</p>
        </div>
        <div className="flex gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
          {[7, 30, 90].map(d => (
            <button
              key={d}
              onClick={() => setDays(d)}
              className={cn(
                "px-4 py-2 rounded-lg text-xs font-bold transition-all",
                days === d ? "bg-purple-600 text-white shadow-lg" : "text-gray-500 hover:text-gray-300"
              )}
            >
              {d} Dias
            </button>
          ))}
        </div>
      </div>

      {/* Totals Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Visitas Totais', value: totals.visits, icon: <MousePointer2 size={18} />, color: 'text-blue-400' },
          { label: 'Cliques Totais', value: totals.clicks, icon: <TrendingUp size={18} />, color: 'text-purple-400' },
          { label: 'Leads Gerados', value: totals.leads, icon: <Folder size={18} />, color: 'text-indigo-400' },
          { label: 'Vendas Realizadas', value: totals.sales, icon: <DollarSign size={18} />, color: 'text-emerald-400' },
        ].map((stat) => (
          <div key={stat.label} className="glass-card p-6">
            <div className={cn("p-2 rounded-lg bg-white/5 w-fit mb-4", stat.color)}>{stat.icon}</div>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-xs font-bold uppercase text-gray-500 tracking-wider">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Conversion Chart */}
        <div className="glass-card p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-6">Funil de Conversão (Histórico)</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  stroke="#6b7280" 
                  fontSize={10} 
                  tickFormatter={(str) => new Date(str).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}
                />
                <YAxis stroke="#6b7280" fontSize={10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f0c29', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="visits" stroke="#3b82f6" fillOpacity={1} fill="url(#colorVisits)" name="Visitas" />
                <Area type="monotone" dataKey="leads" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorLeads)" name="Leads" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sales Chart */}
        <div className="glass-card p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-6">Vendas Diárias</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  stroke="#6b7280" 
                  fontSize={10} 
                  tickFormatter={(str) => new Date(str).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}
                />
                <YAxis stroke="#6b7280" fontSize={10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f0c29', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Bar dataKey="sales" fill="#10b981" radius={[4, 4, 0, 0]} name="Vendas" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {data.length === 0 && !loading && (
        <div className="py-20 flex flex-col items-center justify-center text-center space-y-4 border-2 border-dashed border-white/5 rounded-3xl">
          <div className="p-4 rounded-full bg-white/5 text-gray-500">
            <BarChart3 size={40} />
          </div>
          <div>
            <h3 className="text-lg font-bold">Nenhum dado encontrado</h3>
            <p className="text-sm text-gray-500 max-w-xs">Comece a registrar suas métricas diárias para visualizar seu progresso aqui.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Metrics;
