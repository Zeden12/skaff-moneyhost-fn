export interface TableColumn<T = unknown> {
  key: string;
  label: string;
  align?: "left" | "right" | "center";
  render?: (value: T[keyof T], row?: T) => React.ReactNode;
}
