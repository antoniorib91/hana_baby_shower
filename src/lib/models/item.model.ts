
export type ItemStatus = 'available' | 'unavailable' | 'reserved';

export interface Item {
  title: string;
  description: string;
  imageUrl: string;
  href: string;
  status: ItemStatus;
}