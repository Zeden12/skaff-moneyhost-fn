export type NotificationType =
  | "withdrawal_request"
  | "appeal"
  | "info"
  | "other";
export type NotificationTarget = "admin" | "agent" | "user" | "all";

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  createdAt: string; // ISO string
  read: boolean;
  actor?: string; // e.g., "John Doe"
  meta?: Record<string, any>; // for extra info (e.g., withdrawal amount)
  target: NotificationTarget;
  title?: string;
  timestamp?: Date;
  data?: Record<string, any>;
}

export const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "withdrawal_request",
    message: "Agent John made a withdrawal request.",
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    read: false,
    actor: "John",
    meta: { amount: 50000 },
    target: "admin",
  },
  {
    id: "2",
    type: "appeal",
    message: "User John Doe made an appeal.",
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    read: false,
    actor: "John Doe",
    meta: { appealId: "ap-123" },
    target: "agent",
  },
  {
    id: "3",
    type: "info",
    message: "System maintenance scheduled for tonight.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    read: true,
    target: "all",
  },
  {
    id: "4",
    type: "withdrawal_request",
    message: "Agent Alice made a withdrawal request.",
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    read: true,
    actor: "Alice",
    meta: { amount: 20000 },
    target: "admin",
  },
  {
    id: "5",
    type: "appeal",
    message: "User Jane Smith made an appeal.",
    createdAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    read: false,
    actor: "Jane Smith",
    meta: { appealId: "ap-456" },
    target: "agent",
  },
  // More for admin
  {
    id: "6",
    type: "info",
    message: "New company registered: Company Z.",
    createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    read: false,
    actor: "System",
    target: "admin",
  },
  {
    id: "7",
    type: "withdrawal_request",
    message: "Agent Mike requested a withdrawal.",
    createdAt: new Date(Date.now() - 1000 * 60 * 50).toISOString(),
    read: false,
    actor: "Mike",
    meta: { amount: 150000 },
    target: "admin",
  },
  // More for agent
  {
    id: "8",
    type: "info",
    message: "Your withdrawal request was approved.",
    createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    read: false,
    actor: "System",
    target: "agent",
  },
  {
    id: "9",
    type: "appeal",
    message: "User Alex Kim made an appeal.",
    createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    read: false,
    actor: "Alex Kim",
    meta: { appealId: "ap-789" },
    target: "agent",
  },
  // More for all
  {
    id: "10",
    type: "info",
    message: "Welcome to the new notification system!",
    createdAt: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    read: false,
    target: "all",
  },
];
