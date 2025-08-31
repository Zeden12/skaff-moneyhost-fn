export interface TableColumn<T = unknown> {
  key: keyof T & string;
  label: string;
  align?: "left" | "center" | "right";
  width?: string;
  render?: (value: React.ReactNode, row: T) => React.ReactNode;
}

export interface TableAction<T = unknown> {
  label: string | ((row: T) => string);
  onClick: (row: T) => void;
  color?: string | ((row: T) => string);
  backgroundColor?: string | ((row: T) => string);
  icon?: React.ReactNode;
  conditional?: boolean;
}
