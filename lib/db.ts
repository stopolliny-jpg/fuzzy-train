import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || process.env.MONGODB_URL || '';

let lastDbError: string | null = null;

export const connectDB = async () => {
  const uri = MONGODB_URI;
  if (!uri) {
    lastDbError = 'MONGODB_URI não definido.';
    console.error('[DB] MONGODB_URI não definido no ambiente.');
    return;
  }
  
  if (mongoose.connection.readyState >= 1) return;
  
  console.log(`[DB] Iniciando conexão com MongoDB Atlas...`);
  
  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 20000,
      socketTimeoutMS: 45000,
    });
    console.log('>>> MongoDB conectado com sucesso! <<<');
    lastDbError = null;
  } catch (error: any) {
    lastDbError = error.message;
    console.error('--- ERRO DE CONEXÃO MONGODB ---');
    console.error('Mensagem:', error.message);
    console.error('DICA: Verifique se o usuário "longevita" tem permissões e se o IP 0.0.0.0/0 está liberado.');
    console.error('--------------------------------');
  }
};

export const getDbError = () => lastDbError;

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String },
  provider: { type: String, enum: ['local', 'google'], default: 'local' },
  googleId: { type: String },
  role: { type: String, default: 'user' },
  isSubscribed: { type: Boolean, default: true },
  learningTrack: { type: String }, // e.g., 'microsaas', 'shopee-vendedor'
  subTrack: { type: String }, // Optional, for finer filtering
  avatar: { type: String },
  isEmailVerified: { type: Boolean, default: false },
  verificationCode: { type: String },
}, { timestamps: true });

const SessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  token: { type: String, required: true, unique: true },
  expiresAt: { type: Date, required: true },
}, { timestamps: true });

const UserProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  goalBrl: { type: Number },
  timeMinDay: { type: Number },
  experience: { type: String },
  primaryTrack: { type: String },
  constraints: [String],
  planTemplateId: { type: String },
}, { timestamps: true });

const PlanTemplateSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  title: { type: String, required: true },
  goalBrl: { type: Number, required: true },
  timeMinDay: { type: Number, required: true },
  experience: { type: String, required: true },
  primaryTrack: { type: String, required: true },
  description: { type: String },
}, { timestamps: true });

const PlanDaySchema = new mongoose.Schema({
  planTemplateId: { type: String, required: true },
  dayNumber: { type: Number, required: true },
  title: { type: String, required: true },
  goal: { type: String },
  tasks: [{ title: String, details: String }],
}, { timestamps: true });

const UserPlanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  planTemplateId: { type: String, required: true },
  startDate: { type: Date, default: Date.now },
  status: { type: String, default: 'active' },
}, { timestamps: true });

const UserTaskSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userPlanId: { type: mongoose.Schema.Types.ObjectId, ref: 'UserPlan', required: true },
  dayNumber: { type: Number, required: true },
  taskTitle: { type: String, required: true },
  taskDetails: { type: String },
  status: { type: String, default: 'todo' },
  completedAt: { type: Date },
}, { timestamps: true });

const CRMLeadSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  channel: { type: String },
  status: { type: String, default: 'lead' },
  notes: { type: String },
}, { timestamps: true });

const AlertSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, required: true },
  message: { type: String, required: true },
  resolvedAt: { type: Date },
}, { timestamps: true });

const AffiliateLinkSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  platform: { type: String, required: true },
  title: { type: String, required: true },
  destinationUrl: { type: String, required: true },
  shortCode: { type: String, required: true, unique: true },
}, { timestamps: true });

const AffiliateClickSchema = new mongoose.Schema({
  affiliateLinkId: { type: mongoose.Schema.Types.ObjectId, ref: 'AffiliateLink', required: true },
  referrer: { type: String },
  userAgent: { type: String },
}, { timestamps: true });

const AffiliateEarningSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  platform: { type: String, required: true },
  amountBrl: { type: Number, required: true },
}, { timestamps: true });

const UserMetricSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  visits: { type: Number, default: 0 },
  clicks: { type: Number, default: 0 },
  leads: { type: Number, default: 0 },
  sales: { type: Number, default: 0 },
}, { timestamps: true });
UserMetricSchema.index({ userId: 1, date: 1 }, { unique: true });

const UserActionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  actionType: { type: String, required: true },
}, { timestamps: true });

const SubscriptionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  planType: { type: String, required: true }, // e.g., 'Trimestral', 'Vitalicio'
  status: { type: String, enum: ['active', 'inactive', 'pending', 'cancelled'], default: 'pending' },
  startDate: { type: Date },
  endDate: { type: Date },
  externalPaymentId: { type: String, unique: true, sparse: true }, // Cakto subscription ID
  provider: { type: String, default: 'cakto' },
  caktoPaymentLink: { type: String }, // Direct link to Cakto payment page
}, { timestamps: true });

const UserEntitlementSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  hasAccess: { type: Boolean, default: false },
  reason: { type: String, default: 'No active subscription' },
}, { timestamps: true });

const LearningTrackSchema = new mongoose.Schema({
  _id: { type: String, required: true }, // e.g., 'microsaas'
  title: { type: String, required: true },
  description: { type: String },
  category: { type: String },
  subCategory: { type: String },
  level: { type: String },
  iconSlug: { type: String },
  tags: [String],
}, { timestamps: true });

const LessonSchema = new mongoose.Schema({
  trackId: { type: String, ref: 'LearningTrack', required: true },
  title: { type: String, required: true },
  youtubeUrl: { type: String },
  youtubeId: { type: String },
  thumbnail: { type: String },
  durationLabel: { type: String },
  level: { type: String },
  tags: [String],
}, { timestamps: true });

const ActionPlanSchema = new mongoose.Schema({
  trackId: { type: String, ref: 'LearningTrack', required: true },
  subTrack: { type: String }, // e.g., 'ideacao', 'validacao'
  dayNumber: { type: Number, required: true },
  title: { type: String, required: true },
  goal: { type: String },
  tasks: [{
    title: String,
    description: String,
    estimatedTime: String,
    relatedLessonId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' },
    expectedOutcome: String,
  }],
}, { timestamps: true });

export const User = mongoose.models.User || mongoose.model('User', UserSchema);
export const Session = mongoose.models.Session || mongoose.model('Session', SessionSchema);
export const UserProfile = mongoose.models.UserProfile || mongoose.model('UserProfile', UserProfileSchema);
export const PlanTemplate = mongoose.models.PlanTemplate || mongoose.model('PlanTemplate', PlanTemplateSchema);
export const PlanDay = mongoose.models.PlanDay || mongoose.model('PlanDay', PlanDaySchema);
export const UserPlan = mongoose.models.UserPlan || mongoose.model('UserPlan', UserPlanSchema);
export const UserTask = mongoose.models.UserTask || mongoose.model('UserTask', UserTaskSchema);
export const CRMLead = mongoose.models.CRMLead || mongoose.model('CRMLead', CRMLeadSchema);
export const Alert = mongoose.models.Alert || mongoose.model('Alert', AlertSchema);
export const AffiliateLink = mongoose.models.AffiliateLink || mongoose.model('AffiliateLink', AffiliateLinkSchema);
export const AffiliateClick = mongoose.models.AffiliateClick || mongoose.model('AffiliateClick', AffiliateClickSchema);
export const AffiliateEarning = mongoose.models.AffiliateEarning || mongoose.model('AffiliateEarning', AffiliateEarningSchema);
export const UserMetric = mongoose.models.UserMetric || mongoose.model('UserMetric', UserMetricSchema);
export const UserAction = mongoose.models.UserAction || mongoose.model('UserAction', UserActionSchema);
export const Subscription = mongoose.models.Subscription || mongoose.model('Subscription', SubscriptionSchema);
export const UserEntitlement = mongoose.models.UserEntitlement || mongoose.model('UserEntitlement', UserEntitlementSchema);
export const LearningTrack = mongoose.models.LearningTrack || mongoose.model('LearningTrack', LearningTrackSchema);
export const Lesson = mongoose.models.Lesson || mongoose.model('Lesson', LessonSchema);
export const ActionPlan = mongoose.models.ActionPlan || mongoose.model('ActionPlan', ActionPlanSchema);