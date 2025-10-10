export interface PendingDeposit {
  id?: string;
  name: string;
  amount: string;
  userId: string;
  time: string;
  agentBalance: number;
  afterBalance: number;
}

export interface OtpModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (otp: string) => void;
  details: PendingDeposit;
}
