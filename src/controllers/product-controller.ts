import { Request, Response } from "express";
import { products } from "../models/Product";

export const getProducts = (req: Request, res: Response) => {
  res.json(products);
};
