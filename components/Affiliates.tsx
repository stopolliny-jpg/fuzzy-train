
import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Link as LinkIcon, 
  ExternalLink, 
  Copy, 
  Plus, 
  TrendingUp, 
  MousePointer2, 
  Globe,
  CheckCircle2,
  DollarSign,
  Filter,
  Check
} from 'lucide-react';

interface AffiliateLink {
  id: number;
  platform: string;
  title: string;
  destination_url: string;
  short_code: string;
  created_at: string;
  clicks7d: number;
  clicksTotal: number;
}

const Affiliates: React.FC = () => {
  const [links, setLinks] = useState<AffiliateLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newLink, setNewLink] = useState({ platform: 'Shopee', title: '', destinationUrl: '' });
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const fetchLinks = async () => {
    try {
      const res = await fetch('/api/affiliates');
      const data = await res.json();
      setLinks(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  const handleCreateLink = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/affiliates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLink)
      });
      if (res.ok) {
        setShowModal(false);
        setNewLink({ platform: 'Shopee', title: '', destinationUrl: '' });
        fetchLinks();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const copyToClipboard = (code: string) => {
    const url = `${window.location.origin}/r/go?c=${code}`;
    navigator.clipboard.writeText(url);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Gestão de Afiliados</h2>
          <p className="text-gray-400 text-sm">Crie links rastreáveis e acompanhe seu desempenho.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-purple-900/20"
        >
          <Plus size={20} /> Criar Novo Link
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
              <MousePointer2 size={20} />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-gray-500">Cliques (7 dias)</div>
              <div className="text-2xl font-bold">{links.reduce((acc, l) => acc + l.clicks7d, 0)}</div>
            </div>
          </div>
          <div className="text-[10px] text-green-400 font-bold flex items-center gap-1">
            <TrendingUp size={12} /> +12% em relação à semana anterior
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
              <Globe size={20} />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-gray-500">Links Ativos</div>
              <div className="text-2xl font-bold">{links.length}</div>
            </div>
          </div>
          <div className="text-[10px] text-gray-500 font-bold">Links rastreáveis gerados</div>
        </div>

        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400">
              <DollarSign size={20} />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-gray-500">Conversão Est.</div>
              <div className="text-2xl font-bold">2.4%</div>
            </div>
          </div>
          <div className="text-[10px] text-gray-500 font-bold">Média baseada em cliques/vendas</div>
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h3 className="font-bold">Seus Links</h3>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Filter size={14} /> Filtrar por Plataforma
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase font-bold text-gray-500 border-b border-white/5">
                <th className="px-6 py-4">Plataforma</th>
                <th className="px-6 py-4">Título / Produto</th>
                <th className="px-6 py-4">Cliques (Total)</th>
                <th className="px-6 py-4">Link Curto</th>
                <th className="px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {links.map(link => (
                <tr key={link.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-4">
                    <span className="bg-white/5 border border-white/10 px-3 py-1 rounded-lg text-xs font-bold">{link.platform}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-sm">{link.title}</div>
                    <div className="text-[10px] text-gray-500 truncate max-w-[200px]">{link.destination_url}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{link.clicksTotal}</span>
                      <span className="text-[10px] text-gray-500">({link.clicks7d} novos)</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 font-mono text-xs text-purple-400">
                      /r/go?c={link.short_code}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => copyToClipboard(link.short_code)}
                        className={`p-2 rounded-lg transition-all ${copiedCode === link.short_code ? 'bg-green-500/20 text-green-400' : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white'}`}
                      >
                        {copiedCode === link.short_code ? <CheckCircle2 size={16} /> : <Copy size={16} />}
                      </button>
                      <a 
                        href={link.destination_url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="p-2 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded-lg transition-all"
                      >
                        <ExternalLink size={16} />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
              {links.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                    <LinkIcon size={32} className="mx-auto mb-4 opacity-20" />
                    <p className="text-sm">Nenhum link criado ainda.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-[2rem] p-8 shadow-2xl"
          >
            <h3 className="text-xl font-bold mb-6">Criar Link Rastreável</h3>
            <form onSubmit={handleCreateLink} className="space-y-4">
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-500 mb-1 block">Plataforma</label>
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 appearance-none"
                  value={newLink.platform}
                  onChange={e => setNewLink({...newLink, platform: e.target.value})}
                >
                  <option value="Shopee">Shopee</option>
                  <option value="Mercado Livre">Mercado Livre</option>
                  <option value="Hotmart">Hotmart</option>
                  <option value="Kiwify">Kiwify</option>
                  <option value="Amazon">Amazon</option>
                  <option value="Outra">Outra</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-500 mb-1 block">Título do Produto / Campanha</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  placeholder="Ex: Fone Bluetooth XYZ"
                  value={newLink.title}
                  onChange={e => setNewLink({...newLink, title: e.target.value})}
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-500 mb-1 block">URL de Destino (Seu Link de Afiliado)</label>
                <input 
                  type="url" 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  placeholder="https://shopee.com.br/..."
                  value={newLink.destinationUrl}
                  onChange={e => setNewLink({...newLink, destinationUrl: e.target.value})}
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
                  Gerar Link
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Affiliates;
