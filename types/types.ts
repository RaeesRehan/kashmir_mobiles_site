export interface Product {
  id: number;
  title: string;
  price: string;
  image: string;
  images: string[];
  badge?: string;
  category?: string; 
  description?: string;
}