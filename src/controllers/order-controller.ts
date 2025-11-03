import { Request, Response } from "express";
import { products } from "../models/Product";
import { orders, Order } from "../models/Order";

export const getOrders = (req: Request, res: Response) => {
  res.json(orders);
};

export const addOrder = (req: Request, res: Response) => {
  const { productIds }: { productIds: number[] } = req.body;

  const total = productIds.reduce((sum, pid) => {
    const product = products.find(p => p.id === pid);
    return product ? sum + product.price : sum;
  }, 0);

  const newOrder: Order = { id: orders.length + 1, productIds, total };
  orders.push(newOrder);
  res.status(201).json(newOrder);
};
