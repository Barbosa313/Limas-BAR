import { Card } from "@/components/ui/card";
import { Beer, Wine, Martini, Coffee, Waves, WineIcon } from "lucide-react";
import { type Product } from "@shared/schema";

const getProductIcon = (iconName: string) => {
  const icons = {
    beer: Beer,
    "wine-glass": Wine,
    cocktail: Martini,
    coffee: Coffee,
    "glass-water": Waves,
    "wine-bottle": WineIcon,
  };
  return icons[iconName as keyof typeof icons] || Beer;
};

interface ProductCardProps {
  product: Product;
  onAddToOrder: (product: Product) => void;
}

export default function ProductCard({ product, onAddToOrder }: ProductCardProps) {
  const Icon = getProductIcon(product.icon || "beer");

  return (
    <Card
      data-testid={`product-card-${product.id}`}
      className="p-4 hover:shadow-md transition-shadow cursor-pointer"
      onClick={() => onAddToOrder(product)}
    >
      <div className="w-full h-24 bg-orange-100 rounded-lg mb-3 flex items-center justify-center">
        <Icon className="text-orange-500 h-8 w-8" />
      </div>
      <h3 className="font-semibold text-gray-800 mb-1">{product.name}</h3>
      <p className="text-sm text-gray-600 mb-2">{product.description}</p>
      <p className="text-lg font-bold text-orange-600">R$ {product.price}</p>
      {product.stock !== null && product.stock <= 10 && (
        <p className="text-xs text-red-500 mt-1">Estoque baixo: {product.stock}</p>
      )}
    </Card>
  );
}
