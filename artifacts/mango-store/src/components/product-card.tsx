import { ShoppingBag, Plus } from "lucide-react";
import { Product } from "@workspace/api-client-react";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="group flex flex-col bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="relative aspect-square bg-secondary/30 overflow-hidden">
        {product.imageUrl ? (
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground/50">
            <ShoppingBag className="w-12 h-12 mb-2" />
            <span className="text-sm">No Image</span>
          </div>
        )}
        
        {product.featured && (
          <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground border-none">
            Featured
          </Badge>
        )}
        {!product.inStock && (
          <Badge variant="destructive" className="absolute top-3 right-3">
            Out of Stock
          </Badge>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="font-display font-bold text-lg text-foreground line-clamp-1">
            {product.name}
          </h3>
          <span className="text-primary font-bold text-lg whitespace-nowrap">
            ₹{product.price}
          </span>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto">
          <span className="text-sm font-medium text-foreground/70 bg-secondary px-2 py-1 rounded-md">
            {product.unit}
          </span>
          
          <Button 
            onClick={() => addToCart(product)}
            disabled={!product.inStock}
            className="rounded-full px-4 font-semibold shadow-md shadow-primary/20"
          >
            <Plus className="w-4 h-4 mr-1" /> Add
          </Button>
        </div>
      </div>
    </div>
  );
}
