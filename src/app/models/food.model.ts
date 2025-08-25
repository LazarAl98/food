export interface Food {
  id: number;
  title: string;
  price: number;
  image?: string;
  description?: string;
  category: string;
  discount?: number;
  offer?: string;
}
