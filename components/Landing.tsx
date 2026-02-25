import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES_DATA, FAQ_ITEMS, PLANS, REVIEWS } from '../constants';
import Login from './Login';
import { motion, AnimatePresence } from 'motion/react';
import { X, LayoutDashboard } from 'lucide-react';
import { User } from '../types';

interface LandingProps {
  onLogin: (u: User) => void;
  user: User | null;
}

const Landing: React.FC<LandingProps> = ({ onLogin, user }) => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const navigate = useNavigate();

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLoginSuccess = (u: User) => {
    onLogin(u);
    setShowAuthModal(false);
    navigate('/app');
  };

  return (
    <div className="w-full">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(147,51,234,0.5)]">L</div>
            <span className="text-2xl font-bold tracking-tighter text-white">Longevità</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="transition-colors duration-200 hover:text-purple-300">Início</button>
            <button onClick={() => scrollTo('rotas')} className="transition-colors duration-200 hover:text-purple-300">Rotas</button>
            <button onClick={() => scrollTo('ferramentas')} className="transition-colors duration-200 hover:text-purple-300">Ferramentas</button>
            <button onClick={() => scrollTo('seguranca')} className="transition-colors duration-200 hover:text-purple-300">Segurança</button>
            <button onClick={() => scrollTo('pricing')} className="transition-colors duration-200 hover:text-purple-300">Planos</button>
            <button onClick={() => scrollTo('faq')} className="transition-colors duration-200 hover:text-purple-300">FAQ</button>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <Link 
                to="/app"
                className="px-4 py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 text-sm font-bold border border-purple-500/30 transition-all flex items-center gap-2 group"
              >
                <LayoutDashboard size={16} />
                Dashboard
              </Link>
            ) : (
              <button 
                onClick={() => setShowAuthModal(!showAuthModal)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-sm font-bold border border-white/10 transition-all flex items-center gap-2 group relative"
              >
                Entrar
                <span className={`text-gray-500 group-hover:text-white transition-transform ${showAuthModal ? 'rotate-180' : ''}`}>⌄</span>
              </button>
            )}
            <button 
              onClick={() => scrollTo('pricing')}
              className="hidden sm:block px-5 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-sm font-bold transition-all transform hover:scale-105"
            >
              Ver Planos
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-40 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block px-4 py-1.5 rounded-full glass-purple text-purple-300 text-xs font-bold uppercase tracking-widest mb-6 border border-purple-500/30">
            Sistema Operacional de Renda Extra
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8 bg-gradient-to-r from-white via-purple-200 to-purple-500 bg-clip-text text-transparent">
            A execução guiada para sua liberdade financeira.
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Escolha sua rota, siga o passo a passo, acompanhe seu progresso e organize sua execução sem promessas de dinheiro fácil.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => user ? navigate('/app') : setShowAuthModal(true)}
              className="w-full sm:w-auto px-8 py-4 bg-purple-600 rounded-2xl text-white font-bold text-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_55px_-35px_rgba(168,85,247,.8)] active:scale-[0.98]"
            >
              {user ? 'Ir para Dashboard' : 'Começar Agora →'}
            </button>
            <a href="#rotas" className="w-full sm:w-auto px-8 py-4 glass rounded-2xl text-white font-bold text-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_55px_-35px_rgba(168,85,247,.8)] active:scale-[0.98]">Explorar Rotas</a>
          </div>
          
          <div className="mt-20 flex flex-wrap justify-center gap-8 text-gray-500 text-sm font-medium">
            <div className="flex items-center gap-2">✓ Pagamento Seguro</div>
            <div className="flex items-center gap-2">✓ Privacidade Total</div>
            <div className="flex items-center gap-2">✓ Suporte Premium</div>
            <div className="flex items-center gap-2">✓ Sem Fake Numbers</div>
          </div>
        </div>
      </section>

      {/* Rotas Grid */}
      <section id="rotas" className="py-24 px-6 bg-[#05001a]/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Rotas em um só lugar</h2>
            <p className="text-gray-400">Clique em uma categoria para ver as possibilidades de execução real.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {ROUTES_DATA.map((route) => (
              <div key={route.id} className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white/7 hover:border-purple-400/30 hover:shadow-[0_18px_55px_-25px_rgba(168,85,247,.55)] text-center flex flex-col items-center">
                <img 
                  src={`/manual/${route.iconSlug}.svg`}
                  alt={route.title}
                  className="w-12 h-12 mb-4 object-contain"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = "/manual/vercel.svg";
                  }}
                />
                <h3 className="font-bold text-sm mb-1">{route.title}</h3>
                <span className="text-[10px] text-gray-500 uppercase tracking-tighter">{route.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-900/50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-purple-400 text-2xl font-bold border border-purple-500/20">1</div>
              <h3 className="text-xl font-bold mb-4">Escolha uma Rota</h3>
              <p className="text-gray-400 text-sm">Selecione entre dezenas de canais de renda extra validados pelo mercado.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-900/50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-purple-400 text-2xl font-bold border border-purple-500/20">2</div>
              <h3 className="text-xl font-bold mb-4">Complete Etapas</h3>
              <p className="text-gray-400 text-sm">Siga checklists práticos e entregáveis reais para cada estágio do seu negócio.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-900/50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-purple-400 text-2xl font-bold border border-purple-500/20">3</div>
              <h3 className="text-xl font-bold mb-4">Acompanhe Métricas</h3>
              <p className="text-gray-400 text-sm">Registre seu progresso manual e visualize sua evolução de forma clara.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Ferramentas */}
      <section id="ferramentas" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Toolkit de Execução</h2>
            <p className="text-gray-400">Tudo o que você precisa para acelerar seus resultados.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
             <div className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white/7 hover:border-purple-400/30 hover:shadow-[0_18px_55px_-25px_rgba(168,85,247,.55)]">
                <div className="text-3xl mb-4">✨</div>
                <h3 className="font-bold mb-2">Gerador de Texto IA</h3>
                <p className="text-sm text-gray-500">Reescreva anúncios, DMs e bios com o poder da inteligência artificial.</p>
             </div>
             <div className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white/7 hover:border-purple-400/30 hover:shadow-[0_18px_55px_-25px_rgba(168,85,247,.55)]">
                <div className="text-3xl mb-4">🧮</div>
                <h3 className="font-bold mb-2">Calculadora de Margem</h3>
                <p className="text-sm text-gray-500">Compare taxas de marketplaces e descubra seu lucro real em cada venda.</p>
             </div>
             <div className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white/7 hover:border-purple-400/30 hover:shadow-[0_18px_55px_-25px_rgba(168,85,247,.55)]">
                <div className="text-3xl mb-4">✅</div>
                <h3 className="font-bold mb-2">Checklists Dinâmicos</h3>
                <p className="text-sm text-gray-500">Etapas estruturadas para cada rota, garantindo que nada seja esquecido.</p>
             </div>
             <div className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white/7 hover:border-purple-400/30 hover:shadow-[0_18px_55px_-25px_rgba(168,85,247,.55)]">
                <div className="text-3xl mb-4">📈</div>
                <h3 className="font-bold mb-2">Dashboard de Evolução</h3>
                <p className="text-sm text-gray-500">Visualize seu crescimento e mantenha a consistência no longo prazo.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Provas Reais (No Fiction) */}
      <section className="py-24 px-6 bg-purple-900/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Provas que você mede no app</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white/7 hover:border-purple-400/30 hover:shadow-[0_18px_55px_-25px_rgba(168,85,247,.55)]">
              <div className="text-3xl font-bold text-purple-400 mb-2">0</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest">Rotas Concluídas</div>
            </div>
            <div className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white/7 hover:border-purple-400/30 hover:shadow-[0_18px_55px_-25px_rgba(168,85,247,.55)]">
              <div className="text-3xl font-bold text-purple-400 mb-2">0</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest">Etapas Vencidas</div>
            </div>
            <div className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white/7 hover:border-purple-400/30 hover:shadow-[0_18px_55px_-25px_rgba(168,85,247,.55)]">
              <div className="text-3xl font-bold text-purple-400 mb-2">0</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest">Anúncios Criados</div>
            </div>
            <div className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white/7 hover:border-purple-400/30 hover:shadow-[0_18px_55px_-25px_rgba(168,85,247,.55)]">
              <div className="text-3xl font-bold text-purple-400 mb-2">0</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest">Projetos Ativos</div>
            </div>
          </div>
          <p className="mt-8 text-sm text-gray-500">* Seus números aparecerão aqui assim que começar a executar.</p>
        </div>
      </section>

      {/* Segurança */}
      <section id="seguranca" className="py-24 px-6 bg-[#05001a]/30">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Sua execução é prioridade. Sua segurança também.</h2>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-xl">🔒</div>
                  <div>
                    <h4 className="font-bold">Privacidade Absoluta</h4>
                    <p className="text-sm text-gray-500">Seus dados e métricas são seus. Não vendemos informações para terceiros.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-xl">🛡️</div>
                  <div>
                    <h4 className="font-bold">Login Seguro</h4>
                    <p className="text-sm text-gray-500">Integração com Google OAuth2 e criptografia de ponta a ponta em todas as sessões.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-xl">💳</div>
                  <div>
                    <h4 className="font-bold">Checkout Transparente</h4>
                    <p className="text-sm text-gray-500">Processamento de pagamentos via Gateways certificados com 7 dias de garantia.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="glass p-1 rounded-[3rem] border-white/5">
              <div className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 p-12 rounded-[2.9rem] flex flex-col items-center text-center">
                 <div className="w-20 h-20 bg-purple-600 rounded-3xl flex items-center justify-center text-3xl mb-6 shadow-2xl shadow-purple-600/50">🛡️</div>
                 <h3 className="text-2xl font-bold mb-4">Ambiente Certificado</h3>
                 <p className="text-gray-400 text-sm mb-8 leading-relaxed">Operamos com os mais altos padrões de segurança em nuvem para garantir que sua jornada seja livre de preocupações técnicas.</p>
                 <div className="flex gap-4">
                    <div className="px-4 py-2 glass rounded-full text-[10px] font-bold tracking-widest uppercase border-white/10">SSL Encrypted</div>
                    <div className="px-4 py-2 glass rounded-full text-[10px] font-bold tracking-widest uppercase border-white/10">PCI Compliant</div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Planos Flexíveis</h2>
            <p className="text-gray-400">Escolha o tempo de acesso ideal para sua jornada.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {PLANS.map((plan) => (
              <div
                key={plan.id}
                className="
                  group relative rounded-[2.5rem] border border-white/10 bg-white/5
                  transition-all duration-300 ease-out
                  hover:-translate-y-2 hover:scale-[1.02]
                  hover:border-purple-400/40 hover:bg-white/7
                  hover:shadow-[0_0_0_1px_rgba(168,85,247,0.25),0_20px_60px_-20px_rgba(168,85,247,0.45)]
                  will-change-transform
                  flex flex-col
                "
              >
                {/* glow overlay */}
                <div
                  className="
                    pointer-events-none absolute inset-0 rounded-[2.5rem] opacity-0
                    transition-opacity duration-300
                    group-hover:opacity-100
                    bg-gradient-to-br from-purple-500/12 via-transparent to-fuchsia-400/10
                  "
                />
                
                {plan.popular && (
                  <div
                    className="
                      absolute -top-3 left-1/2 -translate-x-1/2
                      rounded-full bg-purple-600 px-3 py-1 text-[10px] font-bold tracking-wide text-white
                      shadow-[0_10px_30px_-18px_rgba(168,85,247,1)]
                      transition-transform duration-300
                      group-hover:-translate-y-0.5
                      z-20
                    "
                  >
                    MAIS POPULAR
                  </div>
                )}
                
                <div className="relative p-10 flex flex-col h-full">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-4xl font-bold">R$ {plan.price.toFixed(2).replace('.', ',')}</span>
                    <span className="text-gray-500 text-sm">/ {plan.period}</span>
                  </div>
                  <ul className="space-y-4 mb-10 flex-1">
                    <li className="flex items-center gap-3 text-sm text-gray-300">✓ Todas as 24+ Rotas</li>
                    <li className="flex items-center gap-3 text-sm text-gray-300">✓ Gerador de Textos com IA</li>
                    <li className="flex items-center gap-3 text-sm text-gray-300">✓ Calculadoras Financeiras</li>
                    <li className="flex items-center gap-3 text-sm text-gray-300">✓ Checklists de Operação</li>
                    <li className="flex items-center gap-3 text-sm text-gray-300">✓ Dashboard de Evolução</li>
                  </ul>
                  <button 
                    onClick={() => user ? navigate('/app') : setShowAuthModal(true)}
                    className="
                      mt-6 w-full rounded-2xl px-5 py-4 font-semibold
                      bg-purple-600 text-white text-center
                      transition-all duration-300 ease-out
                      hover:bg-purple-500 hover:shadow-[0_16px_40px_-18px_rgba(168,85,247,0.9)]
                      active:scale-[0.98]
                      focus:outline-none focus:ring-4 focus:ring-purple-500/30
                    "
                  >
                    {user ? 'Acessar Dashboard' : 'Assinar Agora'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Avaliações (Exemplos demarcados) */}
      <section className="py-24 px-6 bg-[#05001a]/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-4">O que clientes reais dizem</h2>
            <p className="text-gray-400">
              Publicamos avaliações vinculadas a contas ativas. Abaixo, exemplos da interface final:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map((r, i) => (
              <div key={i} className="glass p-8 rounded-[2.5rem] border-white/10 relative">
                <div className="absolute top-6 right-8 px-3 py-1 bg-purple-600/20 text-purple-400 text-[10px] font-bold rounded-full border border-purple-500/30">
                  {r.label}
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-purple-600/30 border border-purple-500/30 flex items-center justify-center font-bold">
                    {r.name?.[0]?.toUpperCase() || 'L'}
                  </div>
                  <div>
                    <div className="font-bold">{r.name}</div>
                    <div className="text-xs text-gray-500">{r.role}</div>
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <span key={idx} className={idx < (r.rating || 0) ? 'text-yellow-400' : 'text-white/10'}>★</span>
                  ))}
                </div>

                <p className="text-sm text-gray-300 leading-relaxed">“{r.text}”</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 px-6 bg-[#05001a]/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Dúvidas Frequentes</h2>
          <div className="grid gap-4">
            {FAQ_ITEMS.map((item, idx) => (
              <details key={idx} className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:bg-white/7 hover:border-purple-400/30 hover:shadow-[0_18px_55px_-25px_rgba(168,85,247,.55)]">
                <summary className="font-bold cursor-pointer list-none flex justify-between items-center text-gray-200">
                  {item.q}
                  <span className="text-purple-500 group-open:rotate-180 transition-transform">↓</span>
                </summary>
                <p className="mt-4 text-gray-400 text-sm leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-[#030014]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-purple-600 rounded flex items-center justify-center font-bold text-white shadow-lg">L</div>
              <span className="text-xl font-bold text-white">Longevità</span>
            </div>
            <p className="text-gray-500 text-sm max-w-sm">O sistema operacional completo para quem busca construir fontes de renda reais através da execução disciplinada.</p>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-gray-300">Links Legais</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/terms" className="hover:text-white">Termos de Uso</Link></li>
              <li><Link to="/privacy" className="hover:text-white">Privacidade</Link></li>
              <li><Link to="/refund" className="hover:text-white">Reembolso</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contato</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-gray-300">Fale Conosco</h4>
            <p className="text-sm text-gray-500 mb-2">arthur@longevita.help</p>
            <p className="text-xs text-gray-600 uppercase tracking-widest mt-10">© 2024 Longevità</p>
          </div>
        </div>
      </footer>

      {/* Auth Modal at Root Level */}
      <AnimatePresence>
        {showAuthModal && (
          <div className="fixed inset-0 z-[100] flex justify-end p-6 pointer-events-none">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAuthModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-md cursor-pointer pointer-events-auto"
            />
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="relative w-full max-w-[400px] z-[110] mt-20 mr-6 pointer-events-auto"
            >
              <div className="relative">
                <button 
                  onClick={() => setShowAuthModal(false)}
                  className="absolute top-6 right-6 z-[120] p-2 text-gray-400 hover:text-white transition-colors bg-white/5 rounded-full hover:bg-white/10"
                >
                  <X size={18} />
                </button>
                <Login onLogin={handleLoginSuccess} />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Landing;
