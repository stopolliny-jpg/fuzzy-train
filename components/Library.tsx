import React, { useMemo, useState } from 'react';
import { LESSON_CATALOG, type LessonItem } from '../constants';
import { Clock, Play, Search, BookOpen, Star } from 'lucide-react';
import { User } from '../types';

type Props = { user: User };

const trackAliases: Record<string, LessonItem['track']> = {
  microsaas: 'MicroSaaS',
  micro_saas: 'MicroSaaS',
  saas: 'MicroSaaS',
  marketplace: 'Marketplace',
  marketplaces: 'Marketplace',
  afiliado: 'Afiliado',
  afiliados: 'Afiliado',
  affiliate: 'Afiliado',
  servico: 'Serviço',
  serviço: 'Serviço',
  servicos: 'Serviço',
  serviços: 'Serviço',
  freelance: 'Serviço',
  trafego: 'Tráfego',
  tráfego: 'Tráfego',
  social: 'Tráfego',
  conteudo: 'Tráfego',
  conteúdo: 'Tráfego',
};

function resolveUserTrack(user: any): LessonItem['track'] {
  const candidates = [
    user?.onboarding?.primary_track,
    user?.plan?.track,
    user?.track,
    user?.primary_track,
    user?.goalProfile?.track,
  ]
    .filter(Boolean)
    .map((v: any) => String(v));

  for (const c of candidates) {
    const key = c.toLowerCase().trim();
    if (trackAliases[key]) return trackAliases[key];
    if (c === 'MicroSaaS' || c === 'Marketplace' || c === 'Afiliado' || c === 'Serviço' || c === 'Tráfego') {
      return c as LessonItem['track'];
    }
  }
  return 'MicroSaaS';
}

const channelMeta: Record<LessonItem['track'], { name: string; avatar: string }> = {
  MicroSaaS: { name: 'Longevità • MicroSaaS', avatar: 'https://i.pravatar.cc/40?img=12' },
  Marketplace: { name: 'Longevità • Marketplaces', avatar: 'https://i.pravatar.cc/40?img=15' },
  Afiliado: { name: 'Longevità • Afiliados', avatar: 'https://i.pravatar.cc/40?img=22' },
  Serviço: { name: 'Longevità • Freelance & Serviços', avatar: 'https://i.pravatar.cc/40?img=26' },
  Tráfego: { name: 'Longevità • Tráfego', avatar: 'https://i.pravatar.cc/40?img=32' },
};

export default function Library({ user }: Props) {
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<'all' | 'Iniciante' | 'Intermediário' | 'Avançado'>('all');
  const [favorites, setFavorites] = useState<string[]>([]);

  const activeTrack = useMemo(() => resolveUserTrack(user), [user]);
  const allTrackVideos = LESSON_CATALOG[activeTrack] || [];

  const lessons = useMemo(() => {
    return allTrackVideos.filter((lesson) => {
      const q = query.trim().toLowerCase();
      const matchesText = !q || lesson.title.toLowerCase().includes(q) || lesson.description.toLowerCase().includes(q);
      const matchesLevel = levelFilter === 'all' || lesson.level === levelFilter;
      return matchesText && matchesLevel;
    });
  }, [allTrackVideos, query, levelFilter]);

  const openLesson = (youtubeId: string) => {
    const url = `https://www.youtube.com/watch?v=${youtubeId}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const toggleFav = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-purple-300/80 font-bold mb-2 flex items-center gap-2">
            <BookOpen size={14} /> Biblioteca de Execução
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Aulas da sua trilha: {activeTrack}</h2>
          <p className="text-sm text-gray-400 mt-2 max-w-2xl">
            Visual estilo YouTube, mas filtrado pelo seu plano. Você vê apenas a trilha escolhida no onboarding.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button onClick={() => setLevelFilter('all')} className={`px-4 py-2 rounded-full text-xs font-bold border ${levelFilter === 'all' ? 'bg-purple-600 border-purple-500 text-white' : 'bg-white/5 border-white/10 text-gray-300'}`}>Todos</button>
          <button onClick={() => setLevelFilter('Iniciante')} className={`px-4 py-2 rounded-full text-xs font-bold border ${levelFilter === 'Iniciante' ? 'bg-purple-600 border-purple-500 text-white' : 'bg-white/5 border-white/10 text-gray-300'}`}>Iniciante</button>
          <button onClick={() => setLevelFilter('Intermediário')} className={`px-4 py-2 rounded-full text-xs font-bold border ${levelFilter === 'Intermediário' ? 'bg-purple-600 border-purple-500 text-white' : 'bg-white/5 border-white/10 text-gray-300'}`}>Intermediário</button>
        </div>
      </div>

      <div className="glass-card p-4 md:p-5 border border-white/10">
        <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar aulas, temas, estratégias..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/40"
            />
          </div>
          <div className="text-xs text-gray-400">
            <span className="font-bold text-white">{lessons.length}</span> vídeo(s) disponíveis na sua trilha
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {lessons.map((lesson) => {
          const thumb = `https://i.ytimg.com/vi/${lesson.youtubeId}/hqdefault.jpg`;
          const fav = favorites.includes(lesson.id);
          return (
            <div key={lesson.id} className="group rounded-2xl overflow-hidden border border-white/10 bg-[#09051a] shadow-[0_20px_60px_rgba(0,0,0,0.35)] hover:border-purple-500/40 transition-all">
              <div className="relative aspect-video bg-[#120a2a] overflow-hidden">
                <img
                  src={thumb}
                  alt={lesson.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute top-3 left-3 text-[10px] px-2 py-1 rounded-full bg-purple-600 text-white font-bold uppercase tracking-wider">
                  {activeTrack}
                </div>
                <div className="absolute bottom-3 right-3 text-[11px] px-2 py-1 rounded bg-black/70 border border-white/10 font-semibold">
                  {lesson.minutes} min
                </div>
              </div>

              <div className="p-4">
                <div className="flex gap-3">
                  <img src={channelMeta[activeTrack].avatar} alt="canal" className="w-9 h-9 rounded-full border border-white/10 object-cover" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-[15px] leading-5 text-white line-clamp-2">{lesson.title}</h3>
                    <p className="text-xs text-gray-400 mt-1">{channelMeta[activeTrack].name}</p>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">{lesson.description}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[10px]">
                    <span className={`px-2 py-1 rounded-full font-bold ${lesson.level === 'Iniciante' ? 'bg-emerald-500/15 text-emerald-400' : lesson.level === 'Intermediário' ? 'bg-blue-500/15 text-blue-400' : 'bg-amber-500/15 text-amber-400'}`}>
                      {lesson.level}
                    </span>
                    <button onClick={() => toggleFav(lesson.id)} className={`p-1 rounded ${fav ? 'text-yellow-400' : 'text-gray-400 hover:text-yellow-300'}`} title="Favoritar">
                      <Star size={14} fill={fav ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <button
                    onClick={() => openLesson(lesson.youtubeId)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-lg shadow-red-950/30"
                  >
                    <Play size={14} fill="currentColor" /> ASSISTIR
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {lessons.length === 0 && (
        <div className="glass-card p-10 text-center border border-white/10">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
            <Clock size={20} className="text-gray-400" />
          </div>
          <h3 className="font-bold text-lg">Nenhuma aula encontrada</h3>
          <p className="text-sm text-gray-400 mt-2">Tente outro termo de busca ou remova os filtros.</p>
        </div>
      )}
    </div>
  );
}
