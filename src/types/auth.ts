export type Role = "customer" | "vendor" | "admin";

/** جواب GET /me */
export interface Me {
  id: number;
  name: string | null;
  email: string | null;
  phone: string | null; // null لحد هلأ
  role: Role;
}