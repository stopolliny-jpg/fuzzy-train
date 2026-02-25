import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Target, 
  Clock, 
  User, 
  Zap, 
  ShieldAlert, 
  ChevronRight, 
  ChevronLeft,
  CheckCircle2
} from 'lucide-react';

interface OnboardingProps {
  user: any;
}

const Onboarding: React.FC<OnboardingProps> = ({ user }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    goal_brl: 1000,
    time_min_day: 60,
    experience: 'iniciante',
    primary_track: 'Marketplace',
    constraints: [] as string[]
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, userId: user.id })
      });
      if (res.ok) {
        navigate('/app');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const toggleConstraint = (c: string) => {
    setFormData(prev => ({
      ...prev,
      constraints: prev.constraints.includes(c) 
        ? prev.constraints.filter(x => x !== c)
        : [...prev.constraints, c]
    }));
  };

  return (
    <div className="min-h-screen bg-[#030014] flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="flex gap-2 mb-12">
          {[1, 2, 3, 4, 5].map((s) => (
            <div 
              key={s} 
              className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${s <= step ? 'bg-purple-600 shadow-[0_0_10px_rgba(168,85,247,0.5)]' : 'bg-white/5'}`} 
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-purple-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-purple-500/30">
                  <Target className="text-purple-400" size={32} />
                </div>
                <h2 className="text-3xl font-bold">Qual sua meta mensal?</h2>
                <p className="text-gray-400">Quanto você deseja gerar de renda extra por mês?</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[500, 1000, 2000, 3000, 5000, 10000].map((val) => (
                  <button
                    key={val}
                    onClick={() => { setFormData({ ...formData, goal_brl: val }); nextStep(); }}
                    className={`p-6 rounded-2xl border transition-all text-center group ${formData.goal_brl === val ? 'bg-purple-600 border-purple-500 shadow-lg' : 'bg-white/5 border-white/10 hover:border-purple-500/50'}`}
                  >
                    <div className="text-2xl font-bold mb-1">R$ {val}</div>
                    <div className="text-[10px] uppercase font-bold tracking-widest opacity-50">por mês</div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-purple-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-purple-500/30">
                  <Clock className="text-purple-400" size={32} />
                </div>
                <h2 className="text-3xl font-bold">Quanto tempo você tem?</h2>
                <p className="text-gray-400">Quanto tempo por dia você pode dedicar à execução?</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[30, 60, 90, 120, 180].map((val) => (
                  <button
                    key={val}
                    onClick={() => { setFormData({ ...formData, time_min_day: val }); nextStep(); }}
                    className={`p-6 rounded-2xl border transition-all text-center ${formData.time_min_day === val ? 'bg-purple-600 border-purple-500 shadow-lg' : 'bg-white/5 border-white/10 hover:border-purple-500/50'}`}
                  >
                    <div className="text-2xl font-bold mb-1">{val} min</div>
                    <div className="text-[10px] uppercase font-bold tracking-widest opacity-50">diários</div>
                  </button>
                ))}
              </div>
              <button onClick={prevStep} className="text-gray-500 flex items-center gap-2 mx-auto hover:text-white transition-colors">
                <ChevronLeft size={16} /> Voltar
              </button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-purple-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-purple-500/30">
                  <User className="text-purple-400" size={32} />
                </div>
                <h2 className="text-3xl font-bold">Qual seu nível?</h2>
                <p className="text-gray-400">Seja honesto para o plano ser realista.</p>
              </div>

              <div className="space-y-4">
                {['iniciante', 'intermediário', 'avançado'].map((val) => (
                  <button
                    key={val}
                    onClick={() => { setFormData({ ...formData, experience: val }); nextStep(); }}
                    className={`w-full p-6 rounded-2xl border transition-all flex items-center justify-between ${formData.experience === val ? 'bg-purple-600 border-purple-500 shadow-lg' : 'bg-white/5 border-white/10 hover:border-purple-500/50'}`}
                  >
                    <div className="text-left">
                      <div className="text-xl font-bold capitalize">{val}</div>
                      <div className="text-xs opacity-50">
                        {val === 'iniciante' ? 'Nunca fiz renda extra online' : val === 'intermediário' ? 'Já fiz algumas vendas ou serviços' : 'Já vivo de internet ou tenho experiência sólida'}
                      </div>
                    </div>
                    <ChevronRight size={20} />
                  </button>
                ))}
              </div>
              <button onClick={prevStep} className="text-gray-500 flex items-center gap-2 mx-auto hover:text-white transition-colors">
                <ChevronLeft size={16} /> Voltar
              </button>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div 
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-purple-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-purple-500/30">
                  <Zap className="text-purple-400" size={32} />
                </div>
                <h2 className="text-3xl font-bold">Qual rota prefere?</h2>
                <p className="text-gray-400">Escolha a trilha que mais combina com você.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {['Marketplace', 'Afiliado', 'Serviço', 'MicroSaaS', 'Conteúdo'].map((val) => (
                  <button
                    key={val}
                    onClick={() => { setFormData({ ...formData, primary_track: val }); nextStep(); }}
                    className={`p-6 rounded-2xl border transition-all text-left ${formData.primary_track === val ? 'bg-purple-600 border-purple-500 shadow-lg' : 'bg-white/5 border-white/10 hover:border-purple-500/50'}`}
                  >
                    <div className="text-lg font-bold">{val}</div>
                    <div className="text-[10px] opacity-50 uppercase tracking-widest mt-1">Trilha Principal</div>
                  </button>
                ))}
              </div>
              <button onClick={prevStep} className="text-gray-500 flex items-center gap-2 mx-auto hover:text-white transition-colors">
                <ChevronLeft size={16} /> Voltar
              </button>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div 
              key="step5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-purple-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-purple-500/30">
                  <ShieldAlert className="text-purple-400" size={32} />
                </div>
                <h2 className="text-3xl font-bold">Alguma restrição?</h2>
                <p className="text-gray-400">Selecione o que se aplica a você.</p>
              </div>

              <div className="space-y-3">
                {[
                  { id: 'no_invest', label: 'Sem investimento inicial' },
                  { id: 'no_face', label: 'Sem aparecer (anônimo)' },
                  { id: 'whatsapp', label: 'Prefiro usar WhatsApp' },
                  { id: 'mobile', label: 'Vou fazer tudo pelo celular' }
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => toggleConstraint(c.id)}
                    className={`w-full p-4 rounded-xl border transition-all flex items-center gap-4 ${formData.constraints.includes(c.id) ? 'bg-purple-600/20 border-purple-500' : 'bg-white/5 border-white/10 hover:border-white/20'}`}
                  >
                    <div className={`w-5 h-5 rounded border flex items-center justify-center ${formData.constraints.includes(c.id) ? 'bg-purple-500 border-purple-500' : 'border-white/20'}`}>
                      {formData.constraints.includes(c.id) && <CheckCircle2 size={14} />}
                    </div>
                    <span className="text-sm font-medium">{c.label}</span>
                  </button>
                ))}
              </div>

              <div className="pt-6">
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full py-4 bg-purple-600 hover:bg-purple-700 rounded-2xl font-bold text-lg shadow-lg shadow-purple-900/30 transition-all flex items-center justify-center gap-3"
                >
                  {loading ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>Gerar Meu Plano Personalizado <ChevronRight size={20} /></>
                  )}
                </button>
              </div>
              <button onClick={prevStep} className="text-gray-500 flex items-center gap-2 mx-auto hover:text-white transition-colors">
                <ChevronLeft size={16} /> Voltar
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Onboarding;
