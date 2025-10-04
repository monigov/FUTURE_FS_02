import { useState } from 'react';
import CategoryFilter from '../CategoryFilter';

export default function CategoryFilterExample() {
  const [selected, setSelected] = useState<string | null>(null);
  const categories = ['electronics', 'jewelry', "men's clothing", "women's clothing"];
  
  return (
    <CategoryFilter
      categories={categories}
      selectedCategory={selected}
      onSelectCategory={setSelected}
    />
  );
}
