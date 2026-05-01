export type ItemStatus = "available" | "unavailable";

export interface Item {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  href: string;
  status: ItemStatus;
}
