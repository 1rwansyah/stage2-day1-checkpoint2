export interface Product {
  id: number;
  name: string;
  price: number;
}

export const products: Product[] = [
  { id: 1, name: "Baju", price: 35.0000 },
  { id: 2, name: "Celana", price: 30.0000 },
  { id: 3, name: "Sepatu", price: 32.0000 },
  { id: 4, name: "Topi", price: 12.500}
];
