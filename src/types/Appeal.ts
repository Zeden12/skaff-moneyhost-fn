export interface Appeal {
  user: string;
  amount: string;
  date: string;
  issue: string;
  status: "Pending" | "Resolved" | "In Review";
}
