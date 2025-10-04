import ProductGrid from '../ProductGrid';

export default function ProductGridExample() {
  const mockProducts = [
    { id: 1, title: 'Product 1', price: 29.99, image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg', category: 'electronics', rating: { rate: 4.5, count: 100 } },
    { id: 2, title: 'Product 2', price: 39.99, image: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg', category: 'jewelry', rating: { rate: 4.2, count: 80 } },
    { id: 3, title: 'Product 3', price: 49.99, image: 'https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg', category: "men's clothing", rating: { rate: 4.8, count: 150 } },
    { id: 4, title: 'Product 4', price: 59.99, image: 'https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg', category: "women's clothing", rating: { rate: 4.6, count: 120 } },
  ];

  return (
    <div className="p-8">
      <ProductGrid
        products={mockProducts}
        onAddToCart={(p) => console.log('Add to cart:', p)}
        onViewDetails={(id) => console.log('View details:', id)}
      />
    </div>
  );
}
