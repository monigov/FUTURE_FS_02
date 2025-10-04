import { useState } from 'react';
import CartDrawer from '../CartDrawer';
import { CartProvider } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';

export default function CartDrawerExample() {
  const [isOpen, setIsOpen] = useState(true);
  
  return (
    <CartProvider>
      <div className="p-4">
        <Button onClick={() => setIsOpen(true)}>Open Cart</Button>
        <CartDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
      </div>
    </CartProvider>
  );
}
