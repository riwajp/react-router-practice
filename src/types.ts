export type Role = "farmer" | "agronomist" | "admin";

export interface User {
  name: string;
  role: Role;
}
