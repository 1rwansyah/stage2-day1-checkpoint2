export interface Order {
  id: number;
  productIds: number[];
  total: number;
}

export const orders: Order[] = [];
