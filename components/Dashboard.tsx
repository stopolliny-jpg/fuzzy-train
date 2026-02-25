import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Route as RouteIcon, 
  Wrench, 
  Folder, 
  BarChart3, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Link as LinkIcon,
  Plus,
  Zap,
  CheckCircle2,
  AlertCircle,
  Copy,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Calendar,
  MousePointer2,
  DollarSign,
  Share2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { User, RouteChannel, AffiliateLink, UserMetric, UserAction, AffiliateEarning } from '../types';
import { ROUTES_DATA } from '../constants';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import CRM from './CRM';
import Affiliates from './Affiliates';
import Scripts from './Scripts';
import Metrics from './Metrics';
import Library from './Library';
import { geminiService } from '../services/geminiService';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { label: 'Visão Geral', path: '/app', icon: <LayoutDashboard size={18} /> },
    { label: 'Plano de Ação', path: '/app/plan', icon: <CheckCircle2 size={18} /> },
    { label: 'Pipeline CRM', path: '/app/crm', icon: <Folder size={18} /> },
    { label: 'Afiliados & Links', path: '/app/affiliates', icon: <LinkIcon size={18} /> },
    { label: 'Scripts de Venda', path: '/app/scripts', icon: <Copy size={18} /> },
    { label: 'Toolkit IA', path: '/app/toolkit', icon: <Wrench size={18} /> },
    { label: 'Relatórios', path: '/app/reports', icon: <BarChart3 size={18} /> },
    { label: 'Configurações', path: '/app/settings', icon: <Settings size={18} /> },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-[#030014] text-white font-sans">
      {/* Sidebar */}
      <AnimatePresence>
        {(sidebarOpen || window.innerWidth >= 1024) && (
          <motion.aside 
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={cn(
              "w-72 glass border-r border-white/5 flex flex-col p-6 z-50 fixed lg:relative h-full",
              !sidebarOpen && "hidden lg:flex"
            )}
          >
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-purple-900/40">L</div>
                <span className="text-2xl font-bold tracking-tight">Longevità</span>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-2 text-gray-400">
                <X size={20} />
              </button>
            </div>

            <nav className="flex-1 space-y-1.5">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => window.innerWidth < 1024 && setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                    location.pathname === item.path 
                      ? "bg-purple-600/20 text-purple-400 border border-purple-500/20 shadow-[0_0_20px_rgba(168,85,247,0.15)]" 
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {location.pathname === item.path && (
                    <motion.div 
                      layoutId="active-nav"
                      className="absolute left-0 w-1 h-6 bg-purple-500 rounded-r-full"
                    />
                  )}
                  <span className={cn(
                    "transition-transform duration-200 group-hover:scale-110",
                    location.pathname === item.path ? "text-purple-400" : "text-gray-500 group-hover:text-white"
                  )}>
                    {item.icon}
                  </span>
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              ))}
            </nav>

            <div className="mt-auto pt-6 border-t border-white/5">
              <button 
                onClick={onLogout} 
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all duration-200 group"
              >
                <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
                <span className="text-sm font-medium">Sair da Conta</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative custom-scrollbar">
        {/* Top Header */}
        <header className="sticky top-0 z-30 glass-blur border-b border-white/5 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)} 
              className="lg:hidden p-2 glass rounded-xl text-gray-400 hover:text-white"
            >
              <Menu size={20} />
            </button>
            <div className="hidden md:block">
              <h1 className="text-lg font-bold tracking-tight">Centro de Controle</h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-bold text-white">{user.name}</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">Plano Vitalício</span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-900/50 to-indigo-900/50 border border-purple-500/30 flex items-center justify-center text-lg shadow-inner overflow-hidden">
              {user.avatar ? <img src={user.avatar} alt={user.name} /> : "👤"}
            </div>
          </div>
        </header>

        <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-10">
          <Routes>
            <Route path="/" element={<HomeOverview user={user} />} />
            <Route path="/plan" element={<PlanView user={user} />} />
            <Route path="/crm" element={<CRM user={user} />} />
            <Route path="/affiliates" element={<Affiliates user={user} />} />
            <Route path="/scripts" element={<Scripts user={user} />} />
            <Route path="/toolkit" element={<ToolkitIA />} />
            <Route path="/reports" element={<Metrics user={user} />} />
            <Route path="/settings" element={<SettingsPlaceholder user={user} />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

// --- SUB-COMPONENTS ---

const PlanView: React.FC<{ user: User }> = ({ user }) => {
  const [plan, setPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchPlan = async () => {
    try {
      const params = new URLSearchParams({
        userId: String(user.id),
        goalMonthly: String(user.goalMonthly || 2000),
        dailyHours: String(user.dailyHours || 1),
        learningTrack: String(user.learningTrack || 'marketplace'),
        occupation: String(user.occupation || ''),
      });
      const res = await fetch(`/api/user/plan?${params.toString()}`);
      const data = await res.json();
      setPlan(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlan();
  }, [user.id, user.goalMonthly, user.dailyHours, user.learningTrack, user.occupation]);

  const toggleTask = async (taskId: number, currentStatus: string) => {
    const newStatus = currentStatus === 'done' ? 'todo' : 'done';
    try {
      await fetch(`/api/user/tasks/${taskId}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      fetchPlan();
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) return <div className="py-20 text-center"><div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto" /></div>;

  if (!plan) return (
    <div className="py-20 text-center glass-card p-10">
      <h3 className="text-xl font-bold mb-4">Você ainda não tem um plano ativo</h3>
      <Link to="/onboarding" className="px-6 py-3 bg-purple-600 rounded-xl font-bold">Criar Meu Plano</Link>
    </div>
  );

  const tasksByDay = plan.tasks.reduce((acc: any, task: any) => {
    if (!acc[task.day_number]) acc[task.day_number] = [];
    acc[task.day_number].push(task);
    return acc;
  }, {});

  const currentDay = Math.ceil((Date.now() - new Date(plan.start_date).getTime()) / (1000 * 60 * 60 * 24)) || 1;
  const safeDay = Math.min(Math.max(currentDay, 1), 30);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header>
        <div className="flex items-center gap-3 text-purple-400 text-[10px] font-bold uppercase tracking-widest mb-2">
          <Zap size={14} /> Seu Plano Personalizado
        </div>
        <h2 className="text-3xl font-bold tracking-tight mb-2">{plan.title}</h2>
        <p className="text-gray-400 text-sm max-w-2xl">{plan.description}</p>
      </header>

      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold flex items-center gap-2">
              Tarefas do Dia {safeDay}
              <span className="text-[10px] bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded-full border border-purple-500/20">Hoje</span>
            </h3>
          </div>

          <div className="space-y-3">
            {tasksByDay[safeDay]?.map((task: any) => (
              <div 
                key={task.id} 
                onClick={() => toggleTask(task.id, task.status)}
                className={cn(
                  "p-5 rounded-2xl border transition-all cursor-pointer flex items-center gap-4 group",
                  task.status === 'done' ? "bg-emerald-500/5 border-emerald-500/20 opacity-60" : "glass border-white/5 hover:border-purple-500/30"
                )}
              >
                <div className={cn(
                  "w-6 h-6 rounded-lg border flex items-center justify-center transition-all",
                  task.status === 'done' ? "bg-emerald-500 border-emerald-500 text-white" : "border-white/20 group-hover:border-purple-500"
                )}>
                  {task.status === 'done' && <CheckCircle2 size={14} />}
                </div>
                <div className="flex-1">
                  <h4 className={cn("text-sm font-bold", task.status === 'done' && "line-through")}>{task.task_title}</h4>
                  <p className="text-xs text-gray-500">{task.task_details}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-10">
            <h3 className="font-bold mb-6">Próximos Dias</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[safeDay + 1, safeDay + 2, safeDay + 3, safeDay + 4].filter(d => d <= 30).map(d => (
                <div key={d} className="glass-card p-4 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all cursor-help">
                  <div className="text-[10px] font-bold text-gray-500 uppercase mb-1">Dia {d}</div>
                  <div className="text-xs font-bold truncate">{tasksByDay[d]?.[0]?.task_title || 'Novas tarefas...'}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-6">Progresso do Plano</h3>
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-400 mb-1">
                  {Math.round((plan.tasks.filter((t: any) => t.status === 'done').length / plan.tasks.length) * 100)}%
                </div>
                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Concluído</div>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(plan.tasks.filter((t: any) => t.status === 'done').length / plan.tasks.length) * 100}%` }}
                  className="h-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                <div className="text-center">
                  <div className="text-lg font-bold">{plan.tasks.filter((t: any) => t.status === 'done').length}</div>
                  <div className="text-[10px] text-gray-500 uppercase">Feitas</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold">{plan.tasks.length}</div>
                  <div className="text-[10px] text-gray-500 uppercase">Total</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const HomeOverview: React.FC<{ user: User }> = ({ user }) => {
  const [metrics, setMetrics] = useState<UserMetric[]>([]);
  const [plan, setPlan] = useState<any>(null);
  const [heatmap, setHeatmap] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMetricModal, setShowMetricModal] = useState(false);
  const [newMetric, setNewMetric] = useState({ visits: 0, clicks: 0, leads: 0, sales: 0 });
  const [alerts, setAlerts] = useState<any[]>([]);
  const [leads, setLeads] = useState<any[]>([]);
  const [affiliates, setAffiliates] = useState<any[]>([]);

  const fetchData = async () => {
    try {
      const [mRes, pRes, hRes, aRes, lRes, afRes] = await Promise.all([
        fetch(`/api/metrics?userId=${user.id}&days=7`),
        fetch(`/api/user/plan?userId=${user.id}&learningTrack=${user.learningTrack}&subTrack=${user.subTrack}`),
        fetch(`/api/heatmap?userId=${user.id}`),
        fetch(`/api/alerts?userId=${user.id}&learningTrack=${user.learningTrack}`),
        fetch(`/api/crm/leads?learningTrack=${user.learningTrack}`),
        fetch(`/api/affiliates?learningTrack=${user.learningTrack}`)
      ]);
      const [mData, pData, hData, aData, lData, afData] = await Promise.all([
        mRes.json(), pRes.json(), hRes.json(), aRes.json(), lRes.json(), afRes.json()
      ]);
      setMetrics(mData);
      setPlan(pData);
      setHeatmap(hData);
      setAlerts(aData);
      setLeads(lData);
      setAffiliates(afData);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user.id, user.goalMonthly, user.dailyHours, user.learningTrack, user.occupation]);

  const handleMetricSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/metrics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newMetric, userId: user.id })
      });
      setShowMetricModal(false);
      fetchData();
    } catch (e) {
      console.error(e);
    }
  };

  // Logic for NBA (Next Best Action)
  const getNBA = () => {
    if (!plan) {
      return {
        title: "Defina seu Plano de Ação",
        desc: "Você ainda não tem um plano ativo. Complete o onboarding para gerar sua rota de 30 dias.",
        action: "Ir para Onboarding",
        link: "/onboarding"
      };
    }

    const today = new Date().toISOString().split('T')[0];
    const hasMetricsToday = metrics.some(m => m.date === today);
    if (!hasMetricsToday) {
      return {
        title: "Registre suas métricas",
        desc: "Você ainda não registrou os resultados de hoje. Isso é fundamental para acompanhar seu progresso.",
        action: "Registrar Agora",
        onClick: () => setShowMetricModal(true)
      };
    }

    const currentDay = Math.ceil((Date.now() - new Date(plan.start_date).getTime()) / (1000 * 60 * 60 * 24)) || 1;
    const todayTasks = plan.tasks.filter((t: any) => t.day_number === currentDay);
    const pendingTasks = todayTasks.filter((t: any) => t.status !== 'done');

    if (pendingTasks.length > 0) {
      return {
        title: `Completar Tarefas do Dia ${currentDay}`,
        desc: `Você tem ${pendingTasks.length} tarefas pendentes para hoje. Vamos finalizar?`,
        action: "Ver Tarefas",
        link: "/app/plan"
      };
    }

    if (affiliates.length === 0) {
      return {
        title: "Crie seu primeiro link",
        desc: "Para começar a vender, você precisa de links rastreáveis. Crie um agora!",
        action: "Criar Link",
        link: "/app/affiliates"
      };
    }

    return {
      title: "Tudo em dia! 🚀",
      desc: "Você completou as ações principais de hoje. Que tal prospectar novos leads?",
      action: "Abrir CRM",
      link: "/app/crm"
    };
  };

  const nba = getNBA();

  // Stats for KPI cards
  const planProgress = plan ? Math.round((plan.tasks.filter((t: any) => t.status === 'done').length / plan.tasks.length) * 100) : 0;
  const currentDay = plan ? Math.ceil((Date.now() - new Date(plan.start_date).getTime()) / (1000 * 60 * 60 * 24)) || 1 : 0;
  const tasksToday = plan ? plan.tasks.filter((t: any) => t.day_number === currentDay).length : 0;
  const tasksDoneToday = plan ? plan.tasks.filter((t: any) => t.day_number === currentDay && t.status === 'done').length : 0;
  const totalClicks = affiliates.reduce((acc, l) => acc + (l.clicksTotal || 0), 0);
  const openLeads = leads.filter(l => l.status !== 'fechado').length;
  const streak = heatmap.length; // Simplified streak

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* KPI Cards */}
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: 'Progresso', value: `${planProgress}%`, icon: <TrendingUp size={16} />, color: 'text-purple-400' },
          { label: 'Tarefas Hoje', value: `${tasksDoneToday}/${tasksToday}`, icon: <CheckCircle2 size={16} />, color: 'text-blue-400' },
          { label: 'Streak', value: `${streak} dias`, icon: <Zap size={16} />, color: 'text-yellow-400' },
          { label: 'Métricas', value: metrics.length > 0 ? 'OK' : 'Pendente', icon: <BarChart3 size={16} />, color: 'text-indigo-400' },
          { label: 'Cliques', value: totalClicks, icon: <MousePointer2 size={16} />, color: 'text-emerald-400' },
          { label: 'Leads Abertos', value: openLeads, icon: <Folder size={16} />, color: 'text-orange-400' },
        ].map((kpi) => (
          <div key={kpi.label} className="glass-card p-4 flex flex-col items-center text-center gap-2">
            <div className={cn("p-2 rounded-lg bg-white/5", kpi.color)}>{kpi.icon}</div>
            <div className="text-lg font-bold">{kpi.value}</div>
            <div className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">{kpi.label}</div>
          </div>
        ))}
      </section>

      {/* Welcome & Quick Actions */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">Olá, {user.name.split(' ')[0]} 👋</h2>
          <p className="text-gray-400 text-sm">Bem-vindo de volta ao seu centro de comando.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => setShowMetricModal(true)} className="flex items-center gap-2 px-4 py-2.5 glass rounded-xl text-xs font-bold hover:bg-white/10 transition-all border border-white/5">
            <BarChart3 size={14} /> Registrar Métricas
          </button>
          <Link to="/app/plan" className="flex items-center gap-2 px-4 py-2.5 glass rounded-xl text-xs font-bold hover:bg-white/10 transition-all border border-white/5">
            <CheckCircle2 size={14} /> Ver Tarefas
          </Link>
          <Link to="/app/toolkit" className="flex items-center gap-2 px-4 py-2.5 glass rounded-xl text-xs font-bold hover:bg-white/10 transition-all border border-white/5">
            <Zap size={14} /> Gerar Anúncio
          </Link>
          <Link to="/app/affiliates" className="flex items-center gap-2 px-4 py-2.5 glass rounded-xl text-xs font-bold hover:bg-white/10 transition-all border border-white/5">
            <LinkIcon size={14} /> Criar Link
          </Link>
          <Link to="/app/crm" className="flex items-center gap-2 px-4 py-2.5 bg-purple-600 hover:bg-purple-700 rounded-xl text-xs font-bold transition-all shadow-lg shadow-purple-900/30">
            <Folder size={14} /> Abrir Pipeline
          </Link>
        </div>
      </section>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Next Best Action Card */}
        <div className="lg:col-span-8 space-y-6">
          <div className="glass-card p-8 border-purple-500/20 bg-gradient-to-br from-purple-900/10 to-transparent relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Zap size={120} />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-purple-400 text-[10px] font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                Próxima Melhor Ação
              </div>
              <h3 className="text-2xl font-bold mb-2">{nba.title}</h3>
              <p className="text-sm text-gray-400 mb-8 max-w-xl leading-relaxed">
                {nba.desc}
              </p>
              {nba.link ? (
                <Link to={nba.link} className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl text-sm font-bold hover:bg-gray-200 transition-all">
                  {nba.action} <ChevronRight size={18} />
                </Link>
              ) : (
                <button onClick={nba.onClick} className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl text-sm font-bold hover:bg-gray-200 transition-all">
                  {nba.action} <ChevronRight size={18} />
                </button>
              )}
            </div>
          </div>

          {/* Funil de Conversão */}
          <div className="glass-card p-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-lg font-bold">Funil de Conversão</h3>
                <p className="text-xs text-gray-500">Dados reais dos últimos 7 dias</p>
              </div>
            </div>

            {loading ? (
              <div className="h-48 flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : metrics.length === 0 ? (
              <div className="h-48 flex flex-col items-center justify-center text-center space-y-4 border-2 border-dashed border-white/5 rounded-2xl">
                <p className="text-sm text-gray-500">Sem métricas registradas ainda.</p>
                <button 
                  onClick={() => setShowMetricModal(true)}
                  className="text-xs font-bold text-purple-400 hover:underline"
                >
                  Registrar métricas manualmente
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: 'Visitas', value: metrics.reduce((acc, m) => acc + m.visits, 0), icon: <MousePointer2 size={16} />, color: 'text-blue-400' },
                  { label: 'Cliques', value: metrics.reduce((acc, m) => acc + m.clicks, 0), icon: <Zap size={16} />, color: 'text-purple-400' },
                  { label: 'Leads', value: metrics.reduce((acc, m) => acc + m.leads, 0), icon: <Folder size={16} />, color: 'text-indigo-400' },
                  { label: 'Vendas', value: metrics.reduce((acc, m) => acc + m.sales, 0), icon: <DollarSign size={16} />, color: 'text-emerald-400' },
                ].map((stat, i) => (
                  <div key={stat.label} className="relative group">
                    <div className="text-center space-y-2">
                      <div className={cn("inline-flex p-3 rounded-2xl bg-white/5 mb-2", stat.color)}>
                        {stat.icon}
                      </div>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">{stat.label}</div>
                    </div>
                    {i < 3 && (
                      <div className="absolute top-1/2 -right-2 -translate-y-1/2 text-white/10">
                        <ChevronRight size={20} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="lg:col-span-4 space-y-6">
          {/* Alertas Inteligentes */}
          <div className="glass-card p-6 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">Alertas e Notificações</h3>
            <div className="space-y-3">
              {alerts.length === 0 ? (
                <div className="flex gap-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <CheckCircle2 size={18} className="shrink-0" />
                  <div className="text-xs">
                    <p className="font-bold mb-1">Tudo em dia</p>
                    <p className="opacity-80">Nenhum alerta pendente no momento.</p>
                  </div>
                </div>
              ) : (
                alerts.map((alert, i) => (
                  <div key={i} className={cn(
                    "flex gap-3 p-3 rounded-xl border",
                    alert.type === 'warning' ? "bg-yellow-500/10 border-yellow-500/20 text-yellow-500" : "bg-purple-500/10 border-purple-500/20 text-purple-400"
                  )}>
                    {alert.type === 'warning' ? <AlertCircle size={18} className="shrink-0" /> : <Zap size={18} className="shrink-0" />}
                    <div className="text-xs">
                      <p className="font-bold mb-1">{alert.type === 'warning' ? 'Atenção' : 'Sugestão'}</p>
                      <p className="opacity-80">{alert.message}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Heatmap da Execução */}
          <div className="glass-card p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">Consistência</h3>
              <div className="flex items-center gap-1 text-[8px] text-gray-500">
                <div className="w-2 h-2 rounded-sm bg-white/5" />
                <div className="w-2 h-2 rounded-sm bg-purple-500" />
              </div>
            </div>
            <div className="flex flex-wrap gap-1">
              {Array.from({ length: 98 }).map((_, i) => {
                const hasAction = heatmap.some(h => {
                  const actionDate = new Date(h.date);
                  const diffDays = Math.floor((new Date().getTime() - actionDate.getTime()) / (1000 * 3600 * 24));
                  return diffDays === (97 - i);
                });
                return <div key={i} className={cn("w-2 h-2 rounded-sm transition-all", hasAction ? 'bg-purple-500' : 'bg-white/5')} />;
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Metric Modal */}
      <AnimatePresence>
        {showMetricModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMetricModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md glass-card p-8 border-purple-500/30"
            >
              <h3 className="text-xl font-bold mb-6">Registrar Métricas de Hoje</h3>
              <form onSubmit={handleMetricSubmit} className="grid grid-cols-2 gap-4">
                <div className="col-span-1">
                  <label className="text-xs text-gray-500 font-bold uppercase mb-1 block">Visitas</label>
                  <input 
                    type="number"
                    value={newMetric.visits}
                    onChange={(e) => setNewMetric({ ...newMetric, visits: parseInt(e.target.value) || 0 })}
                    className="w-full glass rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  />
                </div>
                <div className="col-span-1">
                  <label className="text-xs text-gray-500 font-bold uppercase mb-1 block">Cliques</label>
                  <input 
                    type="number"
                    value={newMetric.clicks}
                    onChange={(e) => setNewMetric({ ...newMetric, clicks: parseInt(e.target.value) || 0 })}
                    className="w-full glass rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  />
                </div>
                <div className="col-span-1">
                  <label className="text-xs text-gray-500 font-bold uppercase mb-1 block">Leads</label>
                  <input 
                    type="number"
                    value={newMetric.leads}
                    onChange={(e) => setNewMetric({ ...newMetric, leads: parseInt(e.target.value) || 0 })}
                    className="w-full glass rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  />
                </div>
                <div className="col-span-1">
                  <label className="text-xs text-gray-500 font-bold uppercase mb-1 block">Vendas</label>
                  <input 
                    type="number"
                    value={newMetric.sales}
                    onChange={(e) => setNewMetric({ ...newMetric, sales: parseInt(e.target.value) || 0 })}
                    className="w-full glass rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  />
                </div>
                <div className="col-span-2 pt-4 flex gap-3">
                  <button 
                    type="button"
                    onClick={() => setShowMetricModal(false)}
                    className="flex-1 py-3 glass rounded-xl font-bold text-sm"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-bold text-sm shadow-lg shadow-purple-900/30"
                  >
                    Salvar Dados
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- PLACEHOLDERS ---

const ToolkitIA: React.FC = () => {
  const [text, setText] = useState('');
  const [type, setType] = useState<'anuncio' | 'proposta' | 'bio' | 'dm'>('anuncio');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRewrite = async () => {
    if (!text) return;
    setLoading(true);
    const rewritten = await geminiService.rewriteText(text, type);
    setResult(rewritten);
    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="glass-card p-8">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">✨ Otimizador de Texto IA</h2>
        <div className="space-y-4">
          <div className="flex gap-2">
            {(['anuncio', 'proposta', 'bio', 'dm'] as const).map(t => (
              <button 
                key={t}
                onClick={() => setType(t)}
                className={cn(
                  "flex-1 py-2 rounded-xl text-xs font-bold uppercase border transition-all",
                  type === t ? 'bg-purple-600 border-purple-500 text-white' : 'glass border-white/5 text-gray-500'
                )}
              >
                {t}
              </button>
            ))}
          </div>
          <textarea 
            className="w-full h-40 glass rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 border-white/10"
            placeholder="Cole seu rascunho aqui..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button 
            onClick={handleRewrite}
            disabled={loading}
            className="w-full py-4 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-900/30"
          >
            {loading ? 'Processando...' : 'Reescrever com Longevità IA'}
          </button>
        </div>
      </div>

      {result && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-sm uppercase text-gray-500">Resultado Otimizado</h3>
            <button onClick={() => navigator.clipboard.writeText(result)} className="text-xs text-purple-400 font-bold hover:underline">Copiar</button>
          </div>
          <div className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
            {result}
          </div>
        </motion.div>
      )}
    </div>
  );
};

const SettingsPlaceholder = ({ user }: { user: User }) => (
  <div className="max-w-2xl glass-card p-8 space-y-6">
    <h2 className="text-xl font-bold">Configurações de Conta</h2>
    <div className="space-y-4">
      <div>
        <label className="text-xs text-gray-500 uppercase font-bold mb-1 block">Nome</label>
        <div className="p-3 glass rounded-xl text-gray-300">{user.name}</div>
      </div>
      <div>
        <label className="text-xs text-gray-500 uppercase font-bold mb-1 block">E-mail</label>
        <div className="p-3 glass rounded-xl text-gray-300">{user.email}</div>
      </div>
      <div>
        <label className="text-xs text-gray-500 uppercase font-bold mb-1 block">Status Assinatura</label>
        <div className="p-3 glass rounded-xl text-green-500 font-bold">Ativo (Vitalício)</div>
      </div>
    </div>
  </div>
);

export default Dashboard;
