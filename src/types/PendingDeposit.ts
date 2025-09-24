export interface PendingDeposit {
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
  onConfirm: () => void;
  details: PendingDeposit;
}
