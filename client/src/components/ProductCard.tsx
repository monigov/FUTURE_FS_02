import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  rating: { rate: number; count: number };
  onAddToCart: () => void;
  onViewDetails: () => void;
}

export default function ProductCard({
  title,
  price,
  image,
  category,
  rating,
  onAddToCart,
  onViewDetails,
}: ProductCardProps) {
  return (
    <Card className="group hover-elevate overflow-hidden cursor-pointer h-full flex flex-col" onClick={onViewDetails}>
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
      <CardContent className="p-4 flex-1 flex flex-col">
        <Badge variant="secondary" className="w-fit mb-2 text-xs capitalize">
          {category}
        </Badge>
        <h3 className="font-medium text-base mb-2 line-clamp-2 flex-1" data-testid="text-product-title">
          {title}
        </h3>
        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
          <span>⭐ {rating.rate.toFixed(1)}</span>
          <span>({rating.count})</span>
        </div>
        <p className="text-2xl font-semibold text-primary" data-testid="text-product-price">
          ${price.toFixed(2)}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full"
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart();
          }}
          data-testid="button-add-to-cart"
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
