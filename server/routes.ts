import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.get('/api/products', async (_req, res) => {
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      const products = await response.json() as Product[];
      res.json(products);
    } catch (error) {
      console.error('Error fetching products:', error);
      res.status(500).json({ error: 'Failed to fetch products' });
    }
  });

  app.get('/api/products/:id', async (req, res) => {
    try {
      const response = await fetch(`https://fakestoreapi.com/products/${req.params.id}`);
      if (!response.ok) {
        return res.status(404).json({ error: 'Product not found' });
      }
      const product = await response.json() as Product;
      res.json(product);
    } catch (error) {
      console.error('Error fetching product:', error);
      res.status(500).json({ error: 'Failed to fetch product' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
