import Header from '../Header';
import { CartProvider } from '@/contexts/CartContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function HeaderExample() {
  return (
    <ThemeProvider>
      <CartProvider>
        <Header 
          onCartClick={() => console.log('Cart clicked')} 
          onSearch={(q) => console.log('Search:', q)}
          searchQuery=""
        />
      </CartProvider>
    </ThemeProvider>
  );
}
