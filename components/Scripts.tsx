import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Copy, Check, Star, Tag, Filter, ChevronRight } from 'lucide-react';
import { User } from '../types';
import { cn } from '../lib/utils';

interface Script {
  id: number;
  title: string;
  content: string;
  category: string;
  tags: string[];
  isFavorite?: boolean;
}

interface ScriptsProps {
  user: User;
}

const Scripts: React.FC<ScriptsProps> = ({ user }) => {
  const [scripts, setScripts] = useState<Script[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const fetchData = async () => {
    try {
      const res = await fetch(`/api/scripts?learningTrack=${user.learningTrack}`);
      const data = await res.json();
      setScripts(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const categories = ['Todos', ...new Set(scripts.map(s => s.category))];

  const filteredScripts = scripts.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(search.toLowerCase()) || 
                         s.content.toLowerCase().includes(search.toLowerCase()) ||
                         s.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = selectedCategory === 'Todos' || s.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCopy = (script: Script) => {
    navigator.clipboard.writeText(script.content);
    setCopiedId(script.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold">Biblioteca de Scripts</h2>
          <p className="text-gray-400 text-sm">Modelos prontos para alta conversão</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text"
            placeholder="Buscar por título, tag ou conteúdo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full glass rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 border-white/10"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold transition-all border",
              selectedCategory === cat 
                ? "bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-900/20" 
                : "glass border-white/5 text-gray-500 hover:text-gray-300"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="glass-card h-64 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredScripts.map((script) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={script.id}
                className="glass-card p-6 flex flex-col group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-400 text-[10px] font-bold uppercase tracking-wider border border-purple-500/20">
                        {script.category}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg">{script.title}</h3>
                  </div>
                  <button className="text-gray-600 hover:text-yellow-500 transition-colors">
                    <Star size={18} />
                  </button>
                </div>

                <div className="flex-1 bg-black/20 rounded-xl p-4 mb-4 border border-white/5 overflow-hidden relative">
                  <p className="text-sm text-gray-400 line-clamp-4 whitespace-pre-wrap italic">
                    {script.content}
                  </p>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {script.tags.map(tag => (
                    <span key={tag} className="flex items-center gap-1 text-[10px] text-gray-500 font-medium">
                      <Tag size={10} /> {tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => handleCopy(script)}
                  className={cn(
                    "w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2",
                    copiedId === script.id 
                      ? "bg-emerald-600 text-white" 
                      : "bg-white text-black hover:bg-gray-200"
                  )}
                >
                  {copiedId === script.id ? (
                    <>
                      <Check size={18} /> Copiado!
                    </>
                  ) : (
                    <>
                      <Copy size={18} /> Copiar Script
                    </>
                  )}
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {!loading && filteredScripts.length === 0 && (
        <div className="py-20 text-center border-2 border-dashed border-white/5 rounded-3xl">
          <p className="text-gray-500">Nenhum script encontrado para sua busca.</p>
        </div>
      )}
    </div>
  );
};

export default Scripts;
