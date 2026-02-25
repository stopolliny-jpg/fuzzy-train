import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { Resend } from 'resend';
import bcrypt from 'bcryptjs';
import cookieParser from 'cookie-parser';
import crypto from 'crypto';
import mongoose from 'mongoose';
import { connectDB, getDbError, User, Session, UserProfile, PlanTemplate, PlanDay, UserPlan, UserTask, CRMLead, Alert, AffiliateLink, AffiliateClick, AffiliateEarning, UserMetric, UserAction, Subscription, UserEntitlement, LearningTrack, Lesson, ActionPlan } from './lib/db';

const resendApiKey = process.env.RESEND_API_KEY || '';
const resend = resendApiKey ? new Resend(resendApiKey) : null;

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// --- SEEDING LOGIC ---
const seedData = async () => {
  if (mongoose.connection.readyState !== 1) {
    console.log("Skipping seed: DB not connected");
    return;
  }

  // Seed Learning Tracks
  const trackCount = await LearningTrack.countDocuments();
  if (trackCount === 0) {
    console.log("Seeding learning tracks...");
    await LearningTrack.insertMany([
      { _id: 'microsaas', title: 'Micro SaaS do Zero', description: 'Crie e monetize seu próprio SaaS.', category: 'SaaS/IA', level: 'Avançado', iconSlug: 'rocket', tags: ['saas', 'ia', 'negócios'] },
      { _id: 'shopee-vendedor', title: 'Shopee Vendedor Pro', description: 'Domine a Shopee e venda muito mais.', category: 'Marketplace', subCategory: 'Shopee', level: 'Intermediário', iconSlug: 'shopping-bag', tags: ['shopee', 'marketplace', 'ecommerce'] },
      { _id: 'afiliado-ninja', title: 'Afiliado Ninja', description: 'Estratégias para afiliados de alta performance.', category: 'Afiliado', level: 'Iniciante', iconSlug: 'dollar-sign', tags: ['afiliado', 'marketing digital'] },
      { _id: 'servico-digital', title: 'Serviço Digital Lucrativo', description: 'Transforme suas habilidades em serviços digitais de alto valor.', category: 'Serviço', level: 'Intermediário', iconSlug: 'briefcase', tags: ['serviços', 'freelance'] },
    ]);
    console.log("Learning tracks seeded.");
  }

  // Seed Lessons
  const lessonCount = await Lesson.countDocuments();
  if (lessonCount === 0) {
    console.log("Seeding lessons...");
    await Lesson.insertMany([
      { trackId: 'microsaas', title: 'Introdução ao Micro SaaS', youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', youtubeId: 'dQw4w9WgXcQ', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg', durationLabel: '15 min', level: 'Iniciante', tags: ['saas', 'introdução'] },
      { trackId: 'microsaas', title: 'Ideação e Validação de Nicho', youtubeUrl: 'https://www.youtube.com/watch?v=yK1yY_bL0bI', youtubeId: 'yK1yY_bL0bI', thumbnail: 'https://img.youtube.com/vi/yK1yY_bL0bI/hqdefault.jpg', durationLabel: '20 min', level: 'Intermediário', tags: ['ideia', 'validação'] },
      { trackId: 'shopee-vendedor', title: 'Configurando sua Loja Shopee', youtubeUrl: 'https://www.youtube.com/watch?v=s_Jd_pL-8mE', youtubeId: 's_Jd_pL-8mE', thumbnail: 'https://img.youtube.com/vi/s_Jd_pL-8mE/hqdefault.jpg', durationLabel: '10 min', level: 'Iniciante', tags: ['shopee', 'loja'] },
      { trackId: 'shopee-vendedor', title: 'Otimizando Anúncios na Shopee', youtubeUrl: 'https://www.youtube.com/watch?v=tgbNymZ7vqY', youtubeId: 'tgbNymZ7vqY', thumbnail: 'https://img.youtube.com/vi/tgbNymZ7vqY/hqdefault.jpg', durationLabel: '18 min', level: 'Intermediário', tags: ['shopee', 'anúncios', 'seo'] },
      { trackId: 'afiliado-ninja', title: 'Primeiros Passos como Afiliado', youtubeUrl: 'https://www.youtube.com/watch?v=qSDr_w0l67E', youtubeId: 'qSDr_w0l67E', thumbnail: 'https://img.youtube.com/vi/qSDr_w0l67E/hqdefault.jpg', durationLabel: '12 min', level: 'Iniciante', tags: ['afiliado', 'início'] },
      { trackId: 'afiliado-ninja', title: 'Criando Conteúdo que Vende', youtubeUrl: 'https://www.youtube.com/watch?v=z_E5_E05Z0o', youtubeId: 'z_E5_E05Z0o', thumbnail: 'https://img.youtube.com/vi/z_E5_E05Z0o/hqdefault.jpg', durationLabel: '25 min', level: 'Intermediário', tags: ['conteúdo', 'vendas'] },
      { trackId: 'servico-digital', title: 'Identificando seu Serviço Ideal', youtubeUrl: 'https://www.youtube.com/watch?v=g_h42Y0nL6c', youtubeId: 'g_h42Y0nL6c', thumbnail: 'https://img.youtube.com/vi/g_h42Y0nL6c/hqdefault.jpg', durationLabel: '17 min', level: 'Iniciante', tags: ['serviço', 'ideia'] },
      { trackId: 'servico-digital', title: 'Prospecção de Clientes para Serviços', youtubeUrl: 'https://www.youtube.com/watch?v=a_E5_E05Z0o', youtubeId: 'a_E5_E05Z0o', thumbnail: 'https://img.youtube.com/vi/a_E5_E05Z0o/hqdefault.jpg', durationLabel: '22 min', level: 'Intermediário', tags: ['prospecção', 'clientes'] },
    ]);
    console.log("Lessons seeded.");
  }

  // Seed Action Plans (simplified for initial setup)
  const actionPlanCount = await ActionPlan.countDocuments();
  if (actionPlanCount === 0) {
    console.log("Seeding action plans...");
    await ActionPlan.insertMany([
      {
        trackId: 'microsaas',
        dayNumber: 1,
        title: 'Dia 1: Descoberta de Nicho',
        goal: 'Validar 3 ideias de Micro SaaS',
        tasks: [
          { title: 'Brainstorm de ideias', description: 'Liste 10 problemas que você ou outros enfrentam.', estimatedTime: '60 min' },
          { title: 'Pesquisa de mercado', description: 'Use Google Trends e Reddit para validar a demanda.', estimatedTime: '90 min' },
          { title: 'Análise de concorrência', description: 'Identifique 3 concorrentes e seus pontos fortes/fracos.', estimatedTime: '60 min', relatedLessonId: (await Lesson.findOne({ trackId: 'microsaas', title: 'Ideação e Validação de Nicho' }))?._id.toString() },
        ],
      },
      {
        trackId: 'shopee-vendedor',
        dayNumber: 1,
        title: 'Dia 1: Configuração Essencial da Loja',
        goal: 'Ter sua loja Shopee pronta para o primeiro anúncio.',
        tasks: [
          { title: 'Criar e verificar conta Shopee', description: 'Siga o guia oficial da Shopee.', estimatedTime: '30 min' },
          { title: 'Configurar métodos de envio', description: 'Escolha as transportadoras e endereços.', estimatedTime: '45 min' },
          { title: 'Personalizar perfil da loja', description: 'Adicione logo, banner e descrição atraente.', estimatedTime: '60 min', relatedLessonId: (await Lesson.findOne({ trackId: 'shopee-vendedor', title: 'Configurando sua Loja Shopee' }))?._id.toString() },
        ],
      },
    ]);
    console.log("Action plans seeded.");
  }

  // Seed Subscriptions (for Cakto payment links)
  const subscriptionCount = await Subscription.countDocuments();
  if (subscriptionCount === 0) {
    console.log("Seeding subscriptions with Cakto payment links...");
    await Subscription.insertMany([
      { planType: 'Trimestral', caktoPaymentLink: 'https://pay.cakto.com.br/r83s3ar' },
      { planType: 'Vitalicio', caktoPaymentLink: 'https://pay.cakto.com.br/36ht6aj' },
    ]);
    console.log("Subscriptions seeded.");
  }

  // Seed UserEntitlements (default for all existing users)
  const userCount = await User.countDocuments();
  const entitlementCount = await UserEntitlement.countDocuments();
  if (userCount > 0 && entitlementCount === 0) {
    console.log("Seeding default user entitlements...");
    const users = await User.find({});
    const entitlements = users.map(user => ({
      userId: user._id,
      hasAccess: true,
      reason: 'Default access for existing users',
    }));
    await UserEntitlement.insertMany(entitlements);
    console.log("Default user entitlements seeded.");
  }

  // Original PlanTemplate seeding (keep if still needed for legacy/other flows)
  const planTemplateCount = await PlanTemplate.countDocuments();
  if (planTemplateCount === 0) { // Only seed if empty
    console.log("Seeding plan templates (legacy)...");

    const goals = [500, 1000, 2000, 3000, 5000];
    const times = [30, 60, 120];
    const tracks = ['Marketplace', 'Afiliado', 'Serviço', 'MicroSaaS'];

    for (const goal of goals) {
      for (const time of times) {
        for (const track of tracks) {
          const id = `plan_${goal}_${time}_${track.toLowerCase()}`;
          const title = `Rota ${track}: Meta R$ ${goal}`;
          const description = `Plano de 30 dias focado em ${track} para atingir R$ ${goal}/mês com ${time} min/dia.`;

          await PlanTemplate.create({
            _id: id,
            title,
            goalBrl: goal,
            timeMinDay: time,
            experience: 'iniciante',
            primaryTrack: track,
            description
          });

          // Generate 30 days
          for (let day = 1; day <= 30; day++) {
            let dayTitle = `Dia ${day}: `;
            let dayGoal = "";
            let tasks = [];

            if (track === 'Marketplace') {
              if (day <= 3) {
                dayTitle += "Configuração de Conta";
                dayGoal = "Ter conta ativa na Shopee/ML";
                tasks = [
                  { title: "Criar conta vendedor", details: "Preencher dados e validar e-mail" },
                  { title: "Configurar frete", details: "Definir endereço de coleta" }
                ];
              } else if (day <= 10) {
                dayTitle += "Garimpo de Produtos";
                dayGoal = "Encontrar 5 produtos vencedores";
                tasks = [
                  { title: "Analisar tendências", details: "Usar ferramentas de busca do marketplace" },
                  { title: "Contatar fornecedores", details: "Verificar estoque e prazos" }
                ];
              } else {
                dayTitle += "Otimização e Escala";
                dayGoal = `Vender R$ ${Math.round(goal/20)} hoje`;
                tasks = [
                  { title: "Ajustar anúncios", details: "Melhorar títulos e fotos com base em cliques" },
                  { title: "Responder clientes", details: "Agilidade no chat aumenta conversão" }
                ];
              }
            } else if (track === 'MicroSaaS') {
              if (day <= 3) {
                dayTitle += "Ideia, Nicho e Problema";
                dayGoal = "Escolher 1 problema pagável e ICP";
                tasks = [
                  { title: "Listar 10 problemas que você viveu", details: "Escolha dores frequentes, urgentes e caras" },
                  { title: "Definir ICP (cliente ideal)", details: "Cargo, segmento, tamanho, onde encontra" },
                  { title: "Validar com 10 conversas", details: "Mensagem curta + perguntas objetivas" }
                ];
              } else if (day <= 7) {
                dayTitle += "Oferta e Landing";
                dayGoal = "Criar landing com proposta clara + lista de espera";
                tasks = [
                  { title: "Escrever promessa e benefícios", details: "Uma frase: 'Ajudo X a conseguir Y sem Z'" },
                  { title: "Criar landing no Carrd/Framer", details: "Headline, prova, CTA, preço âncora" },
                  { title: "Configurar captura de e-mail", details: "Lista de espera + tag da trilha" }
                ];
              } else if (day <= 15) {
                dayTitle += "MVP na Prática";
                dayGoal = "Entregar uma primeira versão utilizável";
                tasks = [
                  { title: "Definir 3 features essenciais", details: "Sem extras: só o que entrega valor" },
                  { title: "Construir MVP (no-code/código)", details: "Use IA para acelerar: prompts e checklist" },
                  { title: "Colocar 3 usuários para testar", details: "Acompanhe e anote travas e bugs" }
                ];
              } else if (day <= 20) {
                dayTitle += "Preço, Pagamento e Onboarding";
                dayGoal = "Ter checkout e onboarding simples rodando";
                tasks = [
                  { title: "Definir preço e plano", details: "Mensal + anual; comece simples" },
                  { title: "Configurar pagamento (Stripe/Cakto)", details: "Link de pagamento + confirmação" },
                  { title: "Criar onboarding de 3 perguntas", details: "Para personalizar experiência sem IA" }
                ];
              } else {
                dayTitle += "Aquisição e Primeiras Vendas";
                dayGoal = "Conseguir os primeiros 3 clientes";
                tasks = [
                  { title: "Fazer lista de 30 leads", details: "LinkedIn, grupos, comunidades" },
                  { title: "Enviar 10 mensagens/dia", details: "Oferta curta + CTA para demo" },
                  { title: "Criar 1 conteúdo por dia", details: "Dor -> solução -> prova -> CTA" }
                ];
              }
            } else if (track === 'Afiliado') {
              if (day <= 3) {
                dayTitle += "Escolha de Nicho";
                dayGoal = "Definir 1 nicho lucrativo";
                tasks = [
                  { title: "Pesquisar na Hotmart/Kiwify", details: "Olhar temperatura e comissão" },
                  { title: "Analisar concorrência", details: "Ver o que outros afiliados estão fazendo" }
                ];
              } else if (day <= 10) {
                dayTitle += "Criação de Audiência";
                dayGoal = "Atrair 50 seguidores qualificados";
                tasks = [
                  { title: "Postar 2 Reels/TikToks", details: "Conteúdo focado na dor do cliente" },
                  { title: "Criar link na bio", details: "Usar Linktree ou similar" }
                ];
              } else {
                dayTitle += "Conversão e Remarketing";
                dayGoal = "Gerar 1 venda";
                tasks = [
                  { title: "Fazer oferta direta", details: "Story com CTA forte e prova social" },
                  { title: "Chamar leads no direct", details: "Tirar dúvidas de quem interagiu" }
                ];
              }
            } else {
              if (day <= 3) {
                dayTitle += "Definição de Oferta";
                dayGoal = "Ter 1 serviço claro para vender";
                tasks = [
                  { title: "Listar habilidades", details: "O que você sabe fazer que resolve um problema?" },
                  { title: "Criar portfólio simples", details: "Pode ser um PDF ou link no Notion" }
                ];
              } else if (day <= 10) {
                dayTitle += "Prospecção Ativa";
                dayGoal = "Enviar 20 propostas";
                tasks = [
                  { title: "Mapear leads no LinkedIn/IG", details: "Buscar tomadores de decisão" },
                  { title: "Personalizar scripts", details: "Não envie a mesma mensagem para todos" }
                ];
              } else {
                dayTitle += "Fechamento e Entrega";
                dayGoal = "Fechar 1 contrato";
                tasks = [
                  { title: "Fazer reunião de vendas", details: "Focar nos benefícios, não só no preço" },
                  { title: "Iniciar onboarding", details: "Coletar dados para começar o serviço" }
                ];
              }
            }

            await PlanDay.create({
              planTemplateId: id,
              dayNumber: day,
              title: dayTitle,
              goal: dayGoal,
              tasks
            });
          }
        }
      }
    }
    console.log("Seeding complete.");
  }
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  console.log("Starting server...");
  connectDB().then(() => seedData()).catch(err => console.error("Startup DB Error:", err));

  app.use(express.json());
  app.use(cookieParser(process.env.SESSION_SECRET || 'fallback_secret_for_dev_only_replace_in_production'));

  // Request logger
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
  });

  // API Routes
  app.get("/api/health", (req, res) => {
    const states = ["disconnected", "connected", "connecting", "disconnecting"];
    const dbState = mongoose.connection.readyState;
    
    res.json({ 
      status: "ok", 
      db: {
        state: states[dbState] || "unknown",
        readyState: dbState,
        error: getDbError(),
        hint: dbState !== 1 ? "O banco de dados ainda está conectando..." : "Conectado!"
      },
      timestamp: new Date().toISOString()
    });
  });

  app.get("/api/debug", (req, res) => {
    res.send("API is reachable");
  });

  // Helper to create session
  const createSession = async (userId: string) => {
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days
    await Session.create({ userId, token, expiresAt });
    return token;
  };

  // Middleware to check session
  const authMiddleware = async (req: any, res: any, next: any) => {
    const token = req.signedCookies.longevita_session || req.cookies.longevita_session;
    if (!token) return res.status(401).json({ error: "Não autorizado" });

    const session = await Session.findOne({ token, expiresAt: { $gt: new Date() } });
    if (!session) {
      res.clearCookie('longevita_session');
      return res.status(401).json({ error: "Sessão expirada ou inválida" });
    }

    const user = await User.findById(session.userId);
    if (!user) return res.status(401).json({ error: "Usuário não encontrado" });

    req.user = user;
    next();
  };

  // --- AUTH ROUTES ---

  app.post("/api/auth/register", async (req, res) => {
    const { name, email, password } = req.body;
    console.log(`[Auth] Tentativa de registro para: ${email}`);
    if (!name || !email || !password) return res.status(400).json({ error: "Campos obrigatórios" });

    try {
      console.log(`[Auth] Verificando se usuário já existe...`);
      const existingUser = await User.findOne({ email });
      if (existingUser) return res.status(400).json({ error: "Email já cadastrado" });

      console.log(`[Auth] Criando hash da senha...`);
      const passwordHash = await bcrypt.hash(password, 10);
      const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();

      console.log(`[Auth] Salvando usuário no banco...`);
      const user = await User.create({
        name,
        email,
        passwordHash,
        verificationCode,
        isEmailVerified: false
      });
      console.log(`[Auth] Usuário criado com ID: ${user._id}`);

      // Send verification email
      try {
        if (!resend) { throw new Error('RESEND_API_KEY não configurado'); }
    await resend.emails.send({
          from: 'Longevità <onboarding@resend.dev>',
          to: email,
          subject: 'Confirme seu e-mail - Longevità',
          html: `
          <div style="margin:0;padding:24px;background:#070014;font-family:Inter,Arial,sans-serif;color:#FFFFFF;">
            <div style="max-width:620px;margin:0 auto;background:linear-gradient(180deg,#13052A 0%,#0B001A 100%);border:1px solid rgba(157,78,221,0.25);border-radius:20px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.35);">
              <div style="padding:28px 28px 10px 28px;text-align:center;">
                <div style="display:inline-block;background:linear-gradient(135deg,#7C3AED,#A855F7);width:44px;height:44px;border-radius:14px;line-height:44px;font-weight:700;font-size:22px;box-shadow:0 8px 22px rgba(124,58,237,.45);">L</div>
                <h1 style="margin:14px 0 4px 0;font-size:28px;line-height:1.1;color:#fff;">Longevità</h1>
                <p style="margin:0;color:#C7B9E8;font-size:14px;">Verificação de acesso</p>
              </div>
              <div style="padding:8px 28px 28px 28px;">
                <div style="background:#100522;border:1px solid rgba(167,139,250,0.18);border-radius:16px;padding:18px 16px;text-align:center;">
                  <p style="margin:0 0 8px 0;color:#D7CCF3;font-size:13px;">Seu código de 6 dígitos</p>
                  <div style="font-size:34px;font-weight:800;letter-spacing:8px;color:#C084FC;line-height:1.2;">${verificationCode}</div>
                </div>
                <div style="margin-top:18px;background:#0C1A13;border:1px solid rgba(16,185,129,.2);color:#A7F3D0;border-radius:12px;padding:12px 14px;font-size:13px;">
                  Este código expira em <strong>10 minutos</strong>. Digite-o no pop-up de login para concluir seu acesso.
                </div>
                <p style="margin:18px 0 0 0;color:#A093C5;font-size:12px;line-height:1.5;text-align:center;">Se você não solicitou este e-mail, pode ignorar esta mensagem com segurança.</p>
              </div>
            </div>
            <p style="max-width:620px;margin:12px auto 0 auto;text-align:center;color:#7C6FA7;font-size:11px;">Enviado automaticamente pela plataforma Longevità</p>
          </div>
        `
        });
      } catch (emailError) {
        console.error("Failed to send verification email:", emailError);
      }

      const token = await createSession(user._id);
      res.cookie('longevita_session', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        signed: true,
        maxAge: 30 * 24 * 60 * 60 * 1000
      });

      res.json({ 
        user: { id: user._id, name, email, role: user.role, isSubscribed: user.isSubscribed, isEmailVerified: user.isEmailVerified, learningTrack: user.learningTrack, subTrack: user.subTrack }
      });
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !user.passwordHash) return res.status(400).json({ error: "Credenciais inválidas" });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(400).json({ error: "Credenciais inválidas" });

    const token = await createSession(user._id);
    res.cookie('longevita_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      signed: true,
      maxAge: 30 * 24 * 60 * 60 * 1000
    });

    res.json({ 
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email, 
        role: user.role, 
        isSubscribed: user.isSubscribed,
        isEmailVerified: user.isEmailVerified,
        learningTrack: user.learningTrack,
        subTrack: user.subTrack
      }
    });
  });

  app.post("/api/auth/google", async (req, res) => {
    try {
      const { name, email, avatar, googleId } = req.body;
      let user = await User.findOne({ email });

      if (!user) {
        user = await User.create({
          name,
          email,
          avatar,
          googleId,
          provider: 'google',
          isSubscribed: true,
          isEmailVerified: true // Google accounts are usually verified
        });
      } else {
        user.googleId = googleId;
        user.provider = 'google';
        user.isEmailVerified = true;
        await user.save();
      }

      const token = await createSession(user._id);
      res.cookie('longevita_session', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        signed: true,
        maxAge: 30 * 24 * 60 * 60 * 1000
      });

      res.json({ 
        user: { 
          id: user._id, 
          name: user.name, 
          email: user.email, 
          role: user.role, 
          isSubscribed: user.isSubscribed,
          avatar: user.avatar,
          isEmailVerified: user.isEmailVerified,
          learningTrack: user.learningTrack,
          subTrack: user.subTrack
        }
      });
    } catch (e: any) {
      console.error("Google Auth Error:", e);
      res.status(500).json({ error: e.message });
    }
  });

  app.post("/api/auth/verify-email", authMiddleware, async (req: any, res) => {
    const { code } = req.body;
    if (req.user.verificationCode === code) {
      req.user.isEmailVerified = true;
      await req.user.save();
      res.json({ success: true });
    } else {
      res.status(400).json({ error: "Código inválido" });
    }
  });

  app.get("/api/auth/me", async (req, res) => {
    const token = req.signedCookies.longevita_session || req.cookies.longevita_session;
    if (!token) return res.status(401).json({ error: "Não autorizado" });

    const session = await Session.findOne({ token, expiresAt: { $gt: new Date() } });
    if (!session) return res.status(401).json({ error: "Sessão inválida" });

    const user = await User.findById(session.userId);
    if (!user) return res.status(401).json({ error: "Usuário não encontrado" });

    res.json({ 
      id: user._id, 
      name: user.name, 
      email: user.email, 
      role: user.role, 
      isSubscribed: user.isSubscribed,
      avatar: user.avatar,
      isEmailVerified: user.isEmailVerified,
      learningTrack: user.learningTrack,
      subTrack: user.subTrack
    });
  });

  app.post("/api/auth/logout", async (req, res) => {
    const token = req.signedCookies.longevita_session || req.cookies.longevita_session;
    if (token) {
      await Session.deleteOne({ token });
    }
    res.clearCookie('longevita_session');
    res.json({ success: true });
  });

  // --- ONBOARDING & PLAN ROUTES ---

  app.get("/api/user/plan", authMiddleware, async (req: any, res) => {
    const uid = req.user._id;
    const { learningTrack, subTrack } = req.query;

    let plan = null;
    let template = null;
    let tasks: any[] = [];

    if (learningTrack) {
      // Find action plan tasks for the specific learning track
      const actionPlans = await ActionPlan.find({ trackId: learningTrack, subTrack: subTrack }).sort({ dayNumber: 1 });
      const relatedLessonIds = actionPlans.flatMap(ap => ap.tasks.map(t => t.relatedLessonId)).filter(Boolean);
      const userActionPlanTasks = await UserTask.find({ userId: uid, relatedLessonId: { $in: relatedLessonIds } }).sort({ dayNumber: 1, _id: 1 });

      if (actionPlans.length > 0) {
        plan = { // Construct a virtual plan object from action plans
          _id: `${uid}-${learningTrack}-${subTrack}`,
          userId: uid,
          title: `Plano de Ação: ${learningTrack}${subTrack ? ` (${subTrack})` : ''}`,
          description: `Seu plano personalizado para ${learningTrack}${subTrack ? ` (${subTrack})` : ''}.`,
          start_date: req.user.createdAt, // Or actual plan start date
          tasks: userActionPlanTasks,
        };
      }
    } else {
      // Fallback to legacy plan if no learningTrack is specified
      const legacyPlan = await UserPlan.findOne({ userId: uid, status: 'active' }).sort({ createdAt: -1 });
      if (legacyPlan) {
        template = await PlanTemplate.findById(legacyPlan.planTemplateId);
        tasks = await UserTask.find({ userPlanId: legacyPlan._id }).sort({ dayNumber: 1, _id: 1 });
        plan = { ...legacyPlan.toObject(), title: template?.title, description: template?.description, tasks };
      }
    }

    if (!plan) return res.json(null);

    res.json(plan);
  });

  app.post("/api/onboarding", authMiddleware, async (req: any, res) => {
    const { goal_brl, time_min_day, experience, primary_track, sub_track, constraints, learningTrackId } = req.body;
    const uid = req.user._id;

    try {
      // Update UserProfile with onboarding data
      await UserProfile.findOneAndUpdate(
        { userId: uid },
        { goalBrl: goal_brl, timeMinDay: time_min_day, experience, primaryTrack: primary_track, constraints },
        { upsert: true, new: true }
      );

      // Update User with chosen learning track
      await User.findByIdAndUpdate(uid, { learningTrack: learningTrackId, subTrack: sub_track });

      // Create a UserPlan (if still using legacy plan templates)
      let userPlan = null;
      const templates = await PlanTemplate.find({ primaryTrack: primary_track });
      let bestTemplate = templates[0];
      if (bestTemplate) {
        let minDiff = Infinity;
        for (const t of templates) {
          const diff = Math.abs(t.goalBrl - goal_brl) + Math.abs(t.timeMinDay - time_min_day);
          if (diff < minDiff) {
            minDiff = diff;
            bestTemplate = t;
          }
        }
        userPlan = await UserPlan.create({ userId: uid, planTemplateId: bestTemplate._id });

        // Generate UserTasks from PlanDay (legacy)
        const days = await PlanDay.find({ planTemplateId: bestTemplate._id });
        const tasks = [];
        for (const day of days) {
          for (const task of day.tasks) {
            tasks.push({
              userId: uid,
              userPlanId: userPlan._id,
              dayNumber: day.dayNumber,
              taskTitle: task.title,
              taskDetails: task.details
            });
          }
        }
        if (tasks.length > 0) {
          await UserTask.insertMany(tasks);
        }
      }

      // Generate ActionPlan based on learningTrackId
      const actionPlans = await ActionPlan.find({ trackId: learningTrackId, subTrack: sub_track }).sort({ dayNumber: 1 });
      const userActionPlanTasks = [];

      for (const plan of actionPlans) {
        for (const task of plan.tasks) {
          userActionPlanTasks.push({
            userId: uid,
            // userPlanId: userPlan?._id, // Link to UserPlan if desired, or keep separate
            dayNumber: plan.dayNumber,
            taskTitle: task.title,
            taskDetails: task.description,
            estimatedTime: task.estimatedTime,
            relatedLessonId: task.relatedLessonId,
            expectedOutcome: task.expectedOutcome,
            status: 'pending' // Default status
          });
        }
      }

      if (userActionPlanTasks.length > 0) {
        await UserTask.insertMany(userActionPlanTasks);
      }

      res.json({ success: true, planId: userPlan?._id, learningTrackId });
    } catch (e: any) {
      console.error("Onboarding error:", e);
      res.status(500).json({ error: e.message });
    }
  });

  app.get("/api/user/plan", authMiddleware, async (req: any, res) => {
    const uid = req.user._id;
    const plan = await UserPlan.findOne({ userId: uid, status: 'active' }).sort({ createdAt: -1 });

    if (!plan) return res.json(null);

    const template = await PlanTemplate.findById(plan.planTemplateId);
    const tasks = await UserTask.find({ userPlanId: plan._id }).sort({ dayNumber: 1, _id: 1 });
    
    res.json({ 
      ...plan.toObject(), 
      title: template?.title, 
      description: template?.description,
      tasks 
    });
  });

  app.post("/api/user/tasks/:taskId/status", authMiddleware, async (req: any, res) => {
    const { taskId } = req.params;
    const { status } = req.body;
    await UserTask.findOneAndUpdate(
      { _id: taskId, userId: req.user._id },
      { status, completedAt: status === 'done' ? new Date() : null }
    );
    res.json({ success: true });
  });

  // --- CRM ROUTES ---

  app.get("/api/crm/leads", authMiddleware, async (req: any, res) => {
    const leads = await CRMLead.find({ userId: req.user._id }).sort({ updatedAt: -1 });
    res.json(leads);
  });

  app.post("/api/crm/leads", authMiddleware, async (req: any, res) => {
    const { title, channel, status, notes, id } = req.body;
    const uid = req.user._id;

    if (id) {
      await CRMLead.findOneAndUpdate(
        { _id: id, userId: uid },
        { title, channel, status, notes }
      );
      res.json({ success: true, id });
    } else {
      const lead = await CRMLead.create({ userId: uid, title, channel, status, notes });
      res.json({ success: true, id: lead._id });
    }
  });

  app.delete("/api/crm/leads/:id", authMiddleware, async (req: any, res) => {
    await CRMLead.deleteOne({ _id: req.params.id, userId: req.user._id });
    res.json({ success: true });
  });

  // --- AFFILIATES ---

  app.get("/api/affiliates", authMiddleware, async (req: any, res) => {
    const links = await AffiliateLink.find({ userId: req.user._id }).sort({ createdAt: -1 });
    const linksWithStats = await Promise.all(links.map(async (link: any) => {
      const clicks7d = await AffiliateClick.countDocuments({ 
        affiliateLinkId: link._id, 
        createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } 
      });
      const clicksTotal = await AffiliateClick.countDocuments({ affiliateLinkId: link._id });
      return { ...link.toObject(), clicks7d, clicksTotal };
    }));
    res.json(linksWithStats);
  });

  app.post("/api/affiliates", authMiddleware, async (req: any, res) => {
    const { platform, title, destinationUrl } = req.body;
    const shortCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    try {
      const link = await AffiliateLink.create({ userId: req.user._id, platform, title, destinationUrl, shortCode });
      res.json({ id: link._id, shortCode });
    } catch (e) {
      res.status(500).json({ error: "Falha ao criar link" });
    }
  });

  // --- ALERTS ---

  app.get("/api/alerts", authMiddleware, async (req: any, res) => {
    const uid = req.user._id;
    const alerts = [];
    
    // 1. Inactivity alert
    const lastTask = await UserTask.findOne({ userId: uid, status: 'done' }).sort({ completedAt: -1 });
    if (lastTask && lastTask.completedAt) {
      const diff = (Date.now() - new Date(lastTask.completedAt).getTime()) / (1000 * 60 * 60 * 24);
      if (diff > 2) {
        alerts.push({ type: 'warning', message: "Você está há mais de 2 dias sem completar tarefas. Não perca o ritmo!" });
      }
    }

    // 2. Metrics alert
    const lastMetric = await UserMetric.findOne({ userId: uid }).sort({ date: -1 });
    if (!lastMetric || (Date.now() - new Date(lastMetric.date).getTime()) / (1000 * 60 * 60 * 24) > 1) {
      alerts.push({ type: 'info', message: "Lembre-se de registrar suas métricas de hoje para acompanhar sua evolução." });
    }

    // 3. CRM alert
    const stuckLeadsCount = await CRMLead.countDocuments({ 
      userId: uid, 
      status: { $ne: 'fechado' }, 
      updatedAt: { $lt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) } 
    });
    if (stuckLeadsCount > 0) {
      alerts.push({ type: 'warning', message: `Você tem ${stuckLeadsCount} leads parados há mais de 3 dias no pipeline.` });
    }

    res.json(alerts);
  });

  // --- SCRIPTS ---
  app.get("/api/scripts", (req, res) => {
    const { learningTrack } = req.query;
    const allScripts = [
      { id: 1, category: 'Marketplace', title: 'Abordagem Fornecedor', content: 'Olá, vi seu produto X e gostaria de saber se trabalha com dropshipping nacional? Tenho interesse em revender seus produtos.', tags: ['prospecção', 'fornecedor'] },
      { id: 2, category: 'Afiliado', title: 'Script de Venda Direta (WhatsApp)', content: 'Oi! Vi que você tem interesse em [Produto]. Eu uso esse produto e ele me ajudou muito com [Benefício]. Se quiser, te mando o link com desconto!', tags: ['venda', 'whatsapp'] },
      { id: 3, category: 'Serviço', title: 'Cold Mail Prospecção', content: 'Olá [Nome], notei que sua empresa [Empresa] ainda não utiliza [Serviço]. Eu ajudo empresas a [Resultado] e adoraria conversar sobre como podemos colaborar.', tags: ['prospecção', 'email'] },
      { id: 4, category: 'Marketplace', title: 'Resposta a Reclamação', content: 'Olá, sentimos muito pelo ocorrido. Vamos resolver seu problema agora mesmo. Poderia nos informar o número do pedido?', tags: ['suporte', 'pós-venda'] },
      { id: 5, category: 'Afiliado', title: 'Quebra de Objeção: Preço', content: 'Entendo que o valor pareça alto, mas pense no custo de não resolver o problema [Problema]. Além disso, você pode parcelar em até 12x.', tags: ['venda', 'objeção'] },
      { id: 6, category: 'Conteúdo', title: 'Roteiro de Vídeo Curto (Hook)', content: 'Você sabia que [Fato Curioso]? Muita gente comete o erro de [Erro Comum], mas a verdade é que [Solução]. Se você quer saber mais, clica no link da bio!', tags: ['tiktok', 'reels', 'hook'] },
      { id: 7, category: 'MicroSaaS', title: 'Pitch de Venda Beta', content: 'Estamos lançando uma ferramenta que resolve [Problema] de forma automática. Gostaria de ser um dos nossos usuários beta e ter acesso vitalício com 70% de desconto?', tags: ['pitch', 'vendas'] },
      { id: 8, category: 'Serviço', title: 'Fechamento de Contrato', content: 'Fico feliz que tenha gostado da proposta! Para darmos o próximo passo, só preciso que confirme os dados abaixo para eu gerar o contrato e começarmos o setup.', tags: ['fechamento', 'contrato'] },
      { id: 9, category: 'Micro SaaS', title: 'Email de Boas-Vindas', content: 'Olá [Nome], seja bem-vindo(a) ao nosso Micro SaaS! Estamos empolgados para te ajudar a [Benefício]. Aqui estão seus primeiros passos...', tags: ['microsaas', 'onboarding'] },
      { id: 10, category: 'Shopee Vendedor', title: 'Mensagem Pós-Venda Shopee', content: 'Olá [Nome do Cliente], seu pedido [Número do Pedido] foi enviado! Esperamos que goste dos produtos. Se tiver qualquer dúvida, estamos à disposição!', tags: ['shopee', 'pós-venda'] },
      { id: 11, category: 'Afiliado Ninja', title: 'Story de Engajamento', content: 'Qual o seu maior desafio hoje para [Meta]? Responda aqui e te ajudo!', tags: ['afiliado', 'engajamento'] },
      { id: 12, category: 'Serviço Digital', title: 'Follow-up de Proposta', content: 'Olá [Nome], gostaria de saber se teve a oportunidade de revisar nossa proposta para [Serviço]? Fico à disposição para qualquer dúvida.', tags: ['serviço', 'follow-up'] }
    ];

    let filteredScripts = allScripts;
    if (learningTrack) {
      filteredScripts = allScripts.filter(script => script.category.toLowerCase().includes(learningTrack.toString().toLowerCase()));
    }
    res.json(filteredScripts);
  });

  app.get("/r/go", async (req, res) => {
    const { c } = req.query;
    if (!c) return res.status(400).send("Código necessário");

    const link = await AffiliateLink.findOne({ shortCode: c });
    if (!link) return res.status(404).send("Link não encontrado");

    await AffiliateClick.create({
      affiliateLinkId: link._id,
      referrer: req.get("referrer") || null,
      userAgent: req.get("user-agent") || null
    });

    res.redirect(link.destinationUrl);
  });

  app.get("/api/metrics", authMiddleware, async (req: any, res) => {
    const days = parseInt(req.query.days as string) || 7;
    const metrics = await UserMetric.find({ 
      userId: req.user._id, 
      date: { $gte: new Date(Date.now() - days * 24 * 60 * 60 * 1000) } 
    }).sort({ date: 1 });
    res.json(metrics);
  });

  app.post("/api/metrics", authMiddleware, async (req: any, res) => {
    const { date, visits, clicks, leads, sales } = req.body;
    const uid = req.user._id;
    const d = date ? new Date(date) : new Date();
    d.setHours(0, 0, 0, 0);

    await UserMetric.findOneAndUpdate(
      { userId: uid, date: d },
      { visits: visits || 0, clicks: clicks || 0, leads: leads || 0, sales: sales || 0 },
      { upsert: true }
    );

    await UserAction.create({ userId: uid, actionType: "metrics_update" });
    res.json({ success: true });
  });

  // --- CAKTO PLANS ---
  app.get("/api/plans/cakto", authMiddleware, async (req: any, res) => {
    try {
      const trimestral = await Subscription.findOne({ planType: 'Trimestral' });
      const vitalicio = await Subscription.findOne({ planType: 'Vitalicio' });

      res.json({
        trimestral: trimestral?.caktoPaymentLink,
        vitalicio: vitalicio?.caktoPaymentLink,
      });
    } catch (error) {
      console.error("Error fetching Cakto plan links:", error);
      res.status(500).json({ error: "Failed to fetch Cakto plan links" });
    }
  });

  app.get("/api/heatmap", authMiddleware, async (req: any, res) => {
    const data = await UserAction.aggregate([
      { $match: { userId: req.user._id } },
      { $group: { 
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 }
      } },
      { $project: { date: "$_id", count: 1, _id: 0 } }
    ]);
    res.json(data);
  });

  app.get("/api/earnings", authMiddleware, async (req: any, res) => {
    const earnings = await AffiliateEarning.find({ userId: req.user._id }).sort({ date: -1 });
    res.json(earnings);
  });

  app.post("/api/earnings", authMiddleware, async (req: any, res) => {
    const { date, platform, amount } = req.body;
    await AffiliateEarning.create({ userId: req.user._id, date, platform, amountBrl: amount });
    res.json({ success: true });
  });

  // --- BILLING WEBHOOKS ---
  app.post("/api/billing/webhook/cakto", async (req, res) => {
    const payload = req.body; // CaktoWebhookPayload
    console.log("[Cakto Webhook] Received event:", payload.event, "for ID:", payload.data?.id);

    try {
      switch (payload.event) {
        case 'payment.created':
        case 'payment.updated':
          // Handle payment status updates
          await handleCaktoPaymentUpdate(payload.data);
          break;
        case 'subscription.created':
        case 'subscription.updated':
          // Handle subscription status updates
          await handleCaktoSubscriptionUpdate(payload.data);
          break;
        case 'customer.created':
        case 'customer.updated':
          // Optionally update user info if needed
          break;
        default:
          console.warn("[Cakto Webhook] Unhandled event type:", payload.event);
      }
      res.status(200).json({ received: true });
    } catch (error) {
      console.error("[Cakto Webhook] Error processing event:", payload.event, error);
      res.status(500).json({ error: "Failed to process webhook" });
    }
  });

  // Helper functions for Cakto webhook processing
  async function handleCaktoPaymentUpdate(data: any) {
    const { id, status, customer_id, subscription_id, amount, currency, metadata, created_at } = data;
    const userId = metadata?.userId; // Assuming userId is passed in metadata

    if (!userId) {
      console.error("[Cakto Payment] Missing userId in metadata for payment:", id);
      return;
    }

    let subscriptionRecord = await Subscription.findOne({ externalPaymentId: id, provider: 'cakto' });

    if (!subscriptionRecord) {
      // This might be a new payment for an existing subscription or a one-time purchase
      // For now, we'll focus on subscriptions. If it's a new subscription, it should be handled by subscription.created
      console.log("[Cakto Payment] Creating new subscription record for payment:", id);
      subscriptionRecord = await Subscription.create({
        userId: new mongoose.Types.ObjectId(userId),
        provider: 'cakto',
        externalPaymentId: id,
        planId: metadata?.planId || 'unknown_plan', // Ensure planId is passed or derived
        status: mapCaktoStatusToSubscriptionStatus(status),
        amount: amount / 100, // Cakto sends cents
        currency: currency || 'BRL',
        startedAt: new Date(created_at),
        rawWebhookPayload: data,
      });
    } else {
      console.log("[Cakto Payment] Updating existing subscription record for payment:", id);
      subscriptionRecord.status = mapCaktoStatusToSubscriptionStatus(status);
      subscriptionRecord.rawWebhookPayload = data;
      await subscriptionRecord.save();
    }

    await updateUserEntitlement(subscriptionRecord);
  }

  async function handleCaktoSubscriptionUpdate(data: any) {
    const { id, status, customer_id, plan_id, product_id, amount, currency, metadata, created_at, expires_at, canceled_at } = data;
    const userId = metadata?.userId; // Assuming userId is passed in metadata

    if (!userId) {
      console.error("[Cakto Subscription] Missing userId in metadata for subscription:", id);
      return;
    }

    let subscriptionRecord = await Subscription.findOne({ externalPaymentId: id, provider: 'cakto' });

    if (!subscriptionRecord) {
      console.log("[Cakto Subscription] Creating new subscription record:", id);
      subscriptionRecord = await Subscription.create({
        userId: new mongoose.Types.ObjectId(userId),
        provider: 'cakto',
        externalPaymentId: id,
        planId: plan_id,
        status: mapCaktoStatusToSubscriptionStatus(status),
        amount: amount / 100,
        currency: currency || 'BRL',
        startedAt: new Date(created_at),
        expiresAt: expires_at ? new Date(expires_at) : null,
        cancelledAt: canceled_at ? new Date(canceled_at) : null,
        rawWebhookPayload: data,
      });
    } else {
      console.log("[Cakto Subscription] Updating existing subscription record:", id);
      subscriptionRecord.status = mapCaktoStatusToSubscriptionStatus(status);
      subscriptionRecord.planId = plan_id;
      subscriptionRecord.amount = amount / 100;
      subscriptionRecord.currency = currency || 'BRL';
      subscriptionRecord.expiresAt = expires_at ? new Date(expires_at) : null;
      subscriptionRecord.cancelledAt = canceled_at ? new Date(canceled_at) : null;
      subscriptionRecord.rawWebhookPayload = data;
      await subscriptionRecord.save();
    }

    await updateUserEntitlement(subscriptionRecord);
  }

  async function updateUserEntitlement(subscription: any) {
    const userId = subscription.userId;
    const productKey = 'longevita'; // The core product key

    let entitlement = await UserEntitlement.findOne({ userId, productKey });

    const newAccessStatus = mapSubscriptionStatusToAccessStatus(subscription.status);

    if (!entitlement) {
      console.log("[Entitlement] Creating new entitlement for user:", userId);
      entitlement = await UserEntitlement.create({
        userId,
        productKey,
        subscriptionId: subscription._id,
        accessStatus: newAccessStatus,
        grantedAt: newAccessStatus === 'active' ? new Date() : undefined,
      });
    } else {
      console.log("[Entitlement] Updating existing entitlement for user:", userId);
      entitlement.subscriptionId = subscription._id;
      entitlement.accessStatus = newAccessStatus;
      if (newAccessStatus === 'active' && !entitlement.grantedAt) {
        entitlement.grantedAt = new Date();
        entitlement.revokedAt = undefined;
        entitlement.reason = undefined;
      } else if (newAccessStatus !== 'active' && !entitlement.revokedAt) {
        entitlement.revokedAt = new Date();
        entitlement.reason = `Subscription ${subscription.status}`;
      }
      await entitlement.save();
    }

    // Update User model's isSubscribed status
    await User.findByIdAndUpdate(userId, { isSubscribed: newAccessStatus === 'active' });
    console.log(`[User] User ${userId} isSubscribed set to: ${newAccessStatus === 'active'}`);
  }

  function mapCaktoStatusToSubscriptionStatus(caktoStatus: string): string {
    switch (caktoStatus) {
      case 'approved':
      case 'active':
        return 'active';
      case 'pending':
        return 'pending';
      case 'canceled':
      case 'expired':
        return 'cancelled'; // Map expired Cakto to cancelled for our system
      case 'refunded':
        return 'refunded';
      default:
        return 'pending'; // Default to pending for unknown statuses
    }
  }

  function mapSubscriptionStatusToAccessStatus(subscriptionStatus: string): string {
    switch (subscriptionStatus) {
      case 'active':
        return 'active';
      case 'cancelled':
      case 'expired':
      case 'refunded':
        return 'inactive';
      case 'pending':
      default:
        return 'inactive'; // Pending subscriptions do not grant active access yet
    }
  }


  // --- AFFILIATES ---

  // Global Error Handler
  app.use((err: any, req: any, res: any, next: any) => {
    console.error("Global Error:", err);
    res.status(500).json({ error: "Erro interno do servidor", details: err.message });
  });

  // --- VITE MIDDLEWARE ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  console.log("Attempting to listen on port 3000...");
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`\n==================================================`);
    console.log(`SERVER IS LIVE AT http://0.0.0.0:${PORT}`);
    console.log(`Database State: ${mongoose.connection.readyState === 1 ? 'Connected' : 'Connecting...'}`);
    console.log(`==================================================\n`);
  });
}

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

startServer().catch(err => {
  console.error("FATAL SERVER ERROR:", err);
});
