
import type React from 'react';

export enum TaskStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  REVIEW = 'REVIEW',
  APPROVED = 'APPROVED'
}

export interface Agent {
  id: string;
  role: string;
  goal: string;
  backstory: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface Task {
  id: number;
  title: string;
  agentId: string;
  status: TaskStatus;
}

export interface ContentPiece {
  id: number;
  title: string;
  platform: 'Veb-sajt/Blog' | 'Instagram' | 'TikTok' | 'YouTube' | 'LinkedIn';
  content: string;
  status: TaskStatus.REVIEW | TaskStatus.APPROVED;
}

export interface PlatformCompliance {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  safeAutomation: string;
  riskyAutomation: string;
  recommendedWorkflow: string;
}
