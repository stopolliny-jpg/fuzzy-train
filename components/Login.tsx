
import React, {useState, useEffect, useRef} from 'react';
import { User } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, User as UserIcon, ArrowRight, Chrome, Zap, CheckCircle2, ShieldCheck } from 'lucide-react';

interface LoginProps {
  onLogin: (u: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpDigits, setOtpDigits] = useState<string[]>(Array(6).fill(''));
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [showVerification, setShowVerification] = useState(false);
  const [tempUser, setTempUser] = useState<User | null>(null);

  useEffect(() => {
    // Load Google Identity Services script
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    const body = isLogin ? { email, password } : { name, email, password };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      let data;
      const contentType = res.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await res.json();
      } else {
        const text = await res.text();
        console.log("Response status:", res.status);
        
        let healthInfo = "";
        try {
          const hRes = await fetch('/api/health');
          const hData = await hRes.json();
          if (hData.db.error) {
            healthInfo = ` (Erro DB: ${hData.db.error})`;
          }
        } catch (e) {}

        if (text.includes("Please wait while your application starts") || text.includes("<!doctype html>")) {
          throw new Error(`O servidor está reiniciando ou a conexão com o banco falhou${healthInfo}. Verifique sua MONGODB_URI e tente novamente em 15 segundos.`);
        }
        console.error("Non-JSON response:", text);
        throw new Error(`Erro do servidor (${res.status})${healthInfo}.`);
      }

      if (!res.ok) throw new Error(data.error || 'Erro na autenticação');

      if (!data.user.isEmailVerified) {
        setTempUser(data.user);
        setShowVerification(true);
      } else {
        onLogin(data.user);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/verify-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: otpDigits.join('') }),
      });

      let data;
      const contentType = res.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await res.json();
      } else {
        throw new Error(`Erro do servidor (${res.status})`);
      }

      if (!res.ok) throw new Error(data.error || 'Código inválido');

      if (tempUser) {
        onLogin({ ...tempUser, isEmailVerified: true });
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    setError('');
    setLoading(true);
    
    const googleClientId = (import.meta as any).env.VITE_GOOGLE_CLIENT_ID;
    
    if (!googleClientId) {
      setError('Login com Google não configurado (VITE_GOOGLE_CLIENT_ID ausente)');
      setLoading(false);
      return;
    }

    // @ts-ignore
    if (typeof google === 'undefined') {
      setError('Serviço do Google indisponível. Tente novamente.');
      setLoading(false);
      return;
    }

    // @ts-ignore
    const client = google.accounts.oauth2.initTokenClient({
      client_id: googleClientId,
      scope: 'https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email',
      callback: async (tokenResponse: any) => {
        if (tokenResponse && tokenResponse.access_token) {
          try {
            const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
              headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
            });
            const googleUser = await res.json();

            const authRes = await fetch('/api/auth/google', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                name: googleUser.name,
                email: googleUser.email,
                avatar: googleUser.picture,
                googleId: googleUser.sub
              }),
            });
            
            let authData;
            const authContentType = authRes.headers.get('content-type');
            if (authContentType && authContentType.includes('application/json')) {
              authData = await authRes.json();
            } else {
              throw new Error(`Erro do servidor (${authRes.status})`);
            }
            
            if (!authRes.ok) {
              throw new Error(authData.error || 'Erro na autenticação com o servidor');
            }

            onLogin(authData.user);
          } catch (err: any) {
            console.error("Login Error:", err);
            setError(err.message || 'Ocorreu um erro inesperado');
            setLoading(false);
          }
        } else {
          setLoading(false);
        }
      },
      error_callback: () => {
        setLoading(false);
        setError('Erro ao abrir o popup do Google');
      }
    });
    client.requestAccessToken();
  };

  if (showVerification) {
    return (
      <div className="flex items-center justify-center w-full">
        <div className="w-full max-w-[400px] bg-[#030014]/80 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/10 shadow-2xl text-white">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-purple-600/20 rounded-3xl flex items-center justify-center text-purple-400 mx-auto mb-4 border border-purple-500/30">
              <ShieldCheck size={32} />
            </div>
            <h2 className="text-2xl font-bold mb-2">Verifique seu E-mail</h2>
            <p className="text-gray-400 text-xs">Enviamos um código de 6 dígitos para o seu e-mail.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] rounded-xl text-center font-bold uppercase">
              {error}
            </div>
          )}

          <form onSubmit={handleVerify} className="space-y-4">
            <div className="flex justify-center gap-2 my-2">
              {otpDigits.map((d, idx) => (
                <input
                  key={idx}
                  ref={(el) => (otpRefs.current[idx] = el)}
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={1}
                  className="w-12 h-14 text-center text-xl bg-white/5 rounded-2xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  value={d}
                  onChange={(e) => {
                    const v = e.target.value.replace(/\D/g, '').slice(-1);
                    const next = [...otpDigits];
                    next[idx] = v;
                    setOtpDigits(next);
                    if (v && idx < 5) otpRefs.current[idx + 1]?.focus();
                    const code = next.join('');
                    if (code.length === 6 && next.every(x => x)) {
                      (document.getElementById('otp-submit-btn') as HTMLButtonElement | null)?.click();
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Backspace' && !otpDigits[idx] && idx > 0) {
                      otpRefs.current[idx - 1]?.focus();
                    }
                  }}
                />
              ))}
            </div>
            <button type="submit" disabled={loading} className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-purple-900/20">
              {loading ? 'Verificando...' : 'Confirmar E-mail'}
            </button>
          </form>

          <button 
            onClick={() => setShowVerification(false)}
            className="w-full mt-6 text-xs text-gray-500 hover:text-white transition-colors"
          >
            Voltar para o login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center w-full">
      <div className="w-full max-w-[400px] bg-[#030014]/80 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/10 shadow-2xl text-white">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-purple-600 rounded-2xl flex items-center justify-center font-bold text-white text-xl mx-auto mb-4 shadow-[0_0_20px_rgba(147,51,234,0.4)]">L</div>
          <h2 className="text-2xl font-bold mb-1">Longevità</h2>
          <p className="text-gray-400 text-xs">Sua central de execução guiada.</p>
        </div>

        <div className="flex p-1 bg-white/5 rounded-2xl mb-8">
          <button 
            onClick={() => setIsLogin(true)} 
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${isLogin ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/20' : 'text-gray-500 hover:text-gray-300'}`}
          >
            Entrar
          </button>
          <button 
            onClick={() => setIsLogin(false)} 
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${!isLogin ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/20' : 'text-gray-500 hover:text-gray-300'}`}
          >
            Cadastrar
          </button>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] rounded-xl text-center font-bold uppercase"
          >
            {error}
            <button 
              onClick={async () => {
                try {
                  const res = await fetch('/api/health');
                  const data = await res.json();
                  alert(`Status DB: ${data.db.state}\nErro: ${data.db.error || 'Nenhum'}`);
                } catch (e) {
                  alert('Servidor inacessível.');
                }
              }}
              className="block mt-2 mx-auto underline opacity-70 hover:opacity-100 lowercase font-medium"
            >
              Ver detalhes técnicos
            </button>
          </motion.div>
        )}

        <div className="space-y-4">
          <form onSubmit={handleAuth} className="space-y-3">
            {!isLogin && (
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input 
                  type="text" 
                  placeholder="Seu nome completo" 
                  required 
                  className="w-full pl-12 pr-4 py-3.5 bg-white/5 rounded-2xl border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input 
                type="email" 
                placeholder="E-mail" 
                required 
                className="w-full pl-12 pr-4 py-3.5 bg-white/5 rounded-2xl border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input 
                type="password" 
                placeholder="Senha" 
                required 
                className="w-full pl-12 pr-4 py-3.5 bg-white/5 rounded-2xl border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button type="submit" disabled={loading} className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-2xl transition-all text-sm shadow-lg shadow-purple-900/20 mt-2">
              {loading ? 'Processando...' : (isLogin ? 'Entrar Agora' : 'Criar minha conta')}
            </button>
          </form>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
            <div className="relative flex justify-center text-[10px] uppercase font-bold text-gray-500"><span className="bg-[#030014] px-2">ou continue com</span></div>
          </div>

          <button 
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-all text-sm group relative overflow-hidden"
          >
            <img src="https://cdn.simpleicons.org/google/white" className="w-5 h-5 group-hover:scale-110 transition-transform" alt="Google" />
            Google
          </button>
        </div>

        <p className="mt-8 text-center text-[10px] text-gray-500 font-medium leading-relaxed">
          Ao continuar, você concorda com nossos <br />
          <span className="text-purple-400 cursor-pointer hover:underline">Termos</span> e <span className="text-purple-400 cursor-pointer hover:underline">Privacidade</span>.
        </p>
      </div>
    </div>
  );
};

export default Login;
