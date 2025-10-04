import { Button } from '@/components/ui/button';
import heroImage from '@assets/generated_images/E-commerce_hero_lifestyle_image_18f147c8.png';

interface HeroProps {
  onShopNow: () => void;
}

export default function Hero({ onShopNow }: HeroProps) {
  return (
    <div className="relative h-[400px] md:h-[500px] w-full overflow-hidden">
      <img
        src={heroImage}
        alt="Shopping lifestyle"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-2xl text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Discover Amazing Products
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Shop the latest trends with free shipping on orders over $50
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              className="text-lg px-8"
              onClick={onShopNow}
              data-testid="button-shop-now"
            >
              Shop Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 backdrop-blur-sm bg-white/10 border-white/30 text-white hover:bg-white/20"
              data-testid="button-view-deals"
            >
              View Deals
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
