export type BudgetType = "fixed" | "hourly" | "negotiable";
export type JobStatus = "open" | "assigned" | "completed" | "cancelled";
export type ApplicationStatus =
  | "pending"
  | "accepted"
  | "rejected"
  | "withdrawn";

export interface Profile {
  id: string;
  displayName: string;
  bio: string | null;
  avatarHue: number;
  neighborhood: string;
  city: string;
  isAvailableWorker: boolean;
  services: string[];
  createdAt: string;
}

export interface Job {
  id: string;
  posterId: string;
  title: string;
  description: string;
  categoryId: string;
  budgetCents: number | null;
  budgetType: BudgetType;
  status: JobStatus;
  neighborhood: string;
  city: string;
  scheduledFor: string | null;
  assignedWorkerId: string | null;
  createdAt: string;
  photoLabels?: string[];
}

export interface JobApplication {
  id: string;
  jobId: string;
  applicantId: string;
  message: string;
  status: ApplicationStatus;
  createdAt: string;
}

export interface Review {
  id: string;
  jobId: string;
  reviewerId: string;
  revieweeId: string;
  rating: number;
  body: string;
  createdAt: string;
}

export interface Post {
  id: string;
  authorId: string;
  body: string;
  imageLabel: string | null;
  createdAt: string;
}

export interface PostComment {
  id: string;
  postId: string;
  authorId: string;
  body: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  jobId: string | null;
  memberIds: string[];
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  body: string;
  createdAt: string;
  readAt: string | null;
}
