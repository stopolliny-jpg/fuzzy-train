// src/types.ts

import { Types } from 'mongoose';

export interface User {
  _id: string;
  name: string;
  email: string;
  passwordHash?: string;
  avatar?: string;
  googleId?: string;
  provider?: 'email' | 'google';
  role: 'user' | 'admin';
  isSubscribed: boolean;
  isEmailVerified: boolean;
  verificationCode?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile {
  userId: Types.ObjectId;
  goalBrl: number;
  timeMinDay: number;
  experience: string;
  primaryTrack: string;
  constraints?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface PlanTemplate {
  _id: string;
  title: string;
  description: string;
  goalBrl: number;
  timeMinDay: number;
  experience: string;
  primaryTrack: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PlanDay {
  planTemplateId: string;
  dayNumber: number;
  title: string;
  goal: string;
  tasks: { title: string; details: string; }[];
  createdAt: Date;
  updatedAt: Date;
}

export interface UserPlan {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  planTemplateId: string;
  status: 'active' | 'completed' | 'archived';
  createdAt: Date;
  updatedAt: Date;
}

export interface UserTask {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  userPlanId: Types.ObjectId;
  dayNumber: number;
  taskTitle: string;
  taskDetails: string;
  status: 'pending' | 'done' | 'skipped';
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CRMLead {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  title: string;
  channel: string;
  status: 'novo' | 'contato' | 'qualificado' | 'proposta' | 'fechado' | 'perdido';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Alert {
  type: 'info' | 'warning' | 'error' | 'success';
  message: string;
}

export interface AffiliateLink {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  platform: string;
  title: string;
  destinationUrl: string;
  shortCode: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AffiliateClick {
  _id: Types.ObjectId;
  affiliateLinkId: Types.ObjectId;
  referrer?: string;
  userAgent?: string;
  createdAt: Date;
}

export interface AffiliateEarning {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  date: Date;
  platform: string;
  amountBrl: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserMetric {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  date: Date;
  visits: number;
  clicks: number;
  leads: number;
  sales: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserAction {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  actionType: string;
  details?: any;
  createdAt: Date;
}

export interface RouteChannel {
  id: string;
  label: string;
  icon: string;
  color: string;
}

// --- NEW TYPES FOR SUBSCRIPTION & CONTENT MANAGEMENT ---

export enum SubscriptionStatus {
  PENDING = 'pending',
  ACTIVE = 'active',
  CANCELLED = 'cancelled',
  EXPIRED = 'expired',
  REFUNDED = 'refunded',
}

export enum AccessStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  GRACE = 'grace',
}

export interface Subscription {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  provider: 'cakto';
  externalPaymentId?: string;
  planId: string; // e.g., 'monthly', 'quarterly', 'lifetime'
  status: SubscriptionStatus;
  amount: number;
  currency: string;
  startedAt?: Date;
  expiresAt?: Date; // null for lifetime
  cancelledAt?: Date;
  accessEndsAt?: Date; // Important for grace period
  rawWebhookPayload?: any;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserEntitlement {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  productKey: string; // The core product, e.g., 'longevita'
  subscriptionId: Types.ObjectId;
  accessStatus: AccessStatus;
  grantedAt?: Date;
  revokedAt?: Date;
  reason?: string; // e.g., 'subscription_expired', 'admin_revoked'
  createdAt: Date;
  updatedAt: Date;
}

export interface LearningTrack {
  _id: string; // e.g., 'microsaas', 'shopee-vendedor'
  title: string;
  description?: string;
  category: string; // e.g., 'SaaS/IA', 'Marketplace'
  subCategory?: string; // e.g., 'MicroSaaS', 'Shopee'
  level: 'Iniciante' | 'Intermediário' | 'Avançado';
  iconSlug?: string;
  customIcon?: string;
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Lesson {
  _id: Types.ObjectId;
  trackId: string;
  subTrack?: string;
  title: string;
  youtubeUrl?: string;
  youtubeId?: string;
  thumbnail?: string;
    durationLabel?: string;
  level?: 'Iniciante' | 'Intermediário' | 'Avançado';
  source?: string;
  tags?: string[];
  isComplementary?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ActionPlanTask {
  title: string;
  description?: string;
  estimatedTime?: string;
  relatedLessonId?: string;
  expectedOutcome?: string;
}

export interface ActionPlan {
  _id: Types.ObjectId;
  trackId: string;
  subTrack?: string;
  dayNumber: number;
  title: string;
  goal?: string;
  tasks: ActionPlanTask[];
  createdAt: Date;
  updatedAt: Date;
}

// CAKTO Webhook Types
export interface CaktoWebhookPayload {
  event: string; // e.g., 'payment.created', 'subscription.updated'
  data: {
    id: string; // Cakto object ID
    status: string; // e.g., 'approved', 'pending', 'cancelled'
    customer_id?: string;
    product_id?: string;
    subscription_id?: string;
    plan_id?: string;
    amount?: number;
    currency?: string;
    metadata?: { [key: string]: string }; // Important for userId
    created_at?: string;
    expires_at?: string;
    next_billing_at?: string;
    canceled_at?: string;
    // Add other relevant fields based on Cakto's webhook documentation
  };
  // Add other top-level fields if Cakto sends them
}

export interface CaktoSubscriptionData {
  id: string;
  status: string;
  customer_id: string;
  plan_id: string;
  product_id: string;
  amount: number;
  currency: string;
  created_at: string;
  expires_at?: string;
  next_billing_at?: string;
  canceled_at?: string;
  metadata?: { [key: string]: string };
}

export interface CaktoPaymentData {
  id: string;
  status: string;
  customer_id: string;
  subscription_id?: string;
  amount: number;
  currency: string;
  created_at: string;
  metadata?: { [key: string]: string };
}

export interface CaktoCustomerData {
  id: string;
  email: string;
  name: string;
  metadata?: { [key: string]: string };
}
