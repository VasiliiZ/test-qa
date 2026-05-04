import type { RequestCategory } from "./constants";

export interface Request {
  id: string;
  title: string;
  description: string;
  category: RequestCategory;
  createdAt: Date;
  status: "open" | "in-progress" | "closed";
}
