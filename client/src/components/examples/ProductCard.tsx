import ProductCard from '../ProductCard';

export default function ProductCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ProductCard
        id={1}
        title="Wireless Bluetooth Headphones"
        price={79.99}
        image="https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg"
        category="electronics"
        rating={{ rate: 4.5, count: 120 }}
        onAddToCart={() => console.log('Added to cart')}
        onViewDetails={() => console.log('View details')}
      />
    </div>
  );
}
