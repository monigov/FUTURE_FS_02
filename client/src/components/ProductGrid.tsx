import ProductCard from './ProductCard';
import { Loader2 } from 'lucide-react';

interface Product {
  id: number;
  title: string;
  price: number;
  description?: string;
  image: string;
  category: string;
  rating: { rate: number; count: number };
}

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  onAddToCart: (product: Product) => void;
  onViewDetails: (id: number) => void;
}

export default function ProductGrid({ 
  products, 
  loading, 
  onAddToCart, 
  onViewDetails 
}: ProductGridProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-xl text-muted-foreground">No products found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          {...product}
          onAddToCart={() => onAddToCart(product)}
          onViewDetails={() => onViewDetails(product.id)}
        />
      ))}
    </div>
  );
}
