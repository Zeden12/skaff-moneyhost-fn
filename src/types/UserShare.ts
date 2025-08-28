export type Plan = { duration: string; rate: number };
export type Share = {
  id: string;
  company: string;
  available: number;
  price: number;
  plans: Plan[];
};
