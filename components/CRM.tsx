
import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Plus, 
  Search, 
  MoreVertical, 
  MessageSquare, 
  Clock, 
  CheckCircle2, 
  Trash2,
  ChevronRight,
  Filter
} from 'lucide-react';

interface Lead {
  id: number;
  title: string;
  channel: string;
  status: string;
  notes: string;
  updated_at: string;
}

const CRM: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newLead, setNewLead] = useState({ title: '', channel: '', status: 'lead', notes: '' });

  const columns = [
    { id: 'lead', title: 'Ideias / Leads', icon: <Plus size={16} /> },
    { id: 'contato', title: 'Contato Feito', icon: <MessageSquare size={16} /> },
    { id: 'aguardando', title: 'Aguardando', icon: <Clock size={16} /> },
    { id: 'fechado', title: 'Fechado', icon: <CheckCircle2 size={16} /> }
  ];

  const fetchLeads = async () => {
    try {
      const res = await fetch('/api/crm/leads');
      const data = await res.json();
      setLeads(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleCreateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/crm/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLead)
      });
      if (res.ok) {
        setShowModal(false);
        setNewLead({ title: '', channel: '', status: 'lead', notes: '' });
        fetchLeads();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const updateLeadStatus = async (id: number, status: string) => {
    const lead = leads.find(l => l.id === id);
    if (!lead) return;
    try {
      await fetch('/api/crm/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...lead, status })
      });
      fetchLeads();
    } catch (e) {
      console.error(e);
    }
  };

  const deleteLead = async (id: number) => {
    if (!confirm('Tem certeza que deseja excluir este lead?')) return;
    try {
      await fetch(`/api/crm/leads/${id}`, { method: 'DELETE' });
      fetchLeads();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Pipeline CRM</h2>
          <p className="text-gray-400 text-sm">Gerencie seus leads e oportunidades de negócio.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-purple-900/20"
        >
          <Plus size={20} /> Novo Lead
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {columns.map(col => (
          <div key={col.id} className="flex flex-col gap-4">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-purple-400">
                  {col.icon}
                </div>
                <h3 className="font-bold text-sm uppercase tracking-wider">{col.title}</h3>
              </div>
              <span className="text-xs font-bold text-gray-500 bg-white/5 px-2 py-1 rounded-md">
                {leads.filter(l => l.status === col.id).length}
              </span>
            </div>

            <div className="flex flex-col gap-3 min-h-[200px] p-2 rounded-2xl bg-white/[0.02] border border-white/5">
              {leads.filter(l => l.status === col.id).map(lead => (
                <motion.div 
                  layoutId={lead.id.toString()}
                  key={lead.id}
                  className="bg-white/5 border border-white/10 p-4 rounded-xl hover:border-purple-500/50 transition-all group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-sm">{lead.title}</h4>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => deleteLead(lead.id)} className="p-1 hover:text-red-400"><Trash2 size={14} /></button>
                    </div>
                  </div>
                  <div className="text-[10px] text-gray-500 mb-3 flex items-center gap-2">
                    <span className="bg-purple-600/20 text-purple-400 px-2 py-0.5 rounded uppercase font-bold tracking-tighter">{lead.channel}</span>
                    <span>•</span>
                    <span>{new Date(lead.updated_at).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <div className="flex gap-2">
                    {col.id !== 'fechado' && (
                      <button 
                        onClick={() => updateLeadStatus(lead.id, columns[columns.findIndex(c => c.id === col.id) + 1].id)}
                        className="flex-1 py-2 bg-white/5 hover:bg-purple-600/20 text-[10px] font-bold uppercase rounded-lg border border-white/5 hover:border-purple-500/30 transition-all flex items-center justify-center gap-1"
                      >
                        Mover <ChevronRight size={12} />
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
              {leads.filter(l => l.status === col.id).length === 0 && (
                <div className="flex-1 flex flex-col items-center justify-center text-gray-600 border-2 border-dashed border-white/5 rounded-xl p-8">
                  <div className="text-[10px] uppercase font-bold">Vazio</div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-[2rem] p-8 shadow-2xl"
          >
            <h3 className="text-xl font-bold mb-6">Adicionar Novo Lead</h3>
            <form onSubmit={handleCreateLead} className="space-y-4">
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-500 mb-1 block">Título / Nome</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  placeholder="Ex: João da Silva ou Projeto X"
                  value={newLead.title}
                  onChange={e => setNewLead({...newLead, title: e.target.value})}
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-500 mb-1 block">Canal de Origem</label>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  placeholder="Ex: Instagram, WhatsApp, Indicação"
                  value={newLead.channel}
                  onChange={e => setNewLead({...newLead, channel: e.target.value})}
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-500 mb-1 block">Notas</label>
                <textarea 
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 h-24 resize-none"
                  placeholder="Detalhes sobre o lead..."
                  value={newLead.notes}
                  onChange={e => setNewLead({...newLead, notes: e.target.value})}
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl font-bold text-sm transition-all"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-bold text-sm transition-all shadow-lg shadow-purple-900/20"
                >
                  Salvar Lead
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default CRM;
