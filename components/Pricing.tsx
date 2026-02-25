
import React from 'react';
import { Link } from 'react-router-dom';
import { PLANS } from '../constants';

const Pricing: React.FC = () => {
  return (
    <div className="min-h-screen py-24 px-6 flex flex-col items-center">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold mb-4">Invista em sua Execução</h2>
        <p className="text-gray-400 text-lg">Sem pegadinhas, sem promessas falsas. Acesso total a todas as ferramentas.</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl w-full">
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
                <li className="flex items-center gap-3 text-sm text-gray-300">✓ Suporte Prioritário</li>
              </ul>
              <Link 
                to="/login" 
                className="
                  mt-6 w-full rounded-2xl px-5 py-4 font-semibold
                  bg-purple-600 text-white text-center
                  transition-all duration-300 ease-out
                  hover:bg-purple-500 hover:shadow-[0_16px_40px_-18px_rgba(168,85,247,0.9)]
                  active:scale-[0.98]
                  focus:outline-none focus:ring-4 focus:ring-purple-500/30
                "
              >
                Assinar Agora
              </Link>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 text-center text-gray-500 text-sm">
        Pagamento processado de forma segura via criptografia ponta a ponta.
        <br />
        Garantia de satisfação de 7 dias.
      </div>
    </div>
  );
};

export default Pricing;
