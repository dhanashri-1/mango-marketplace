import { useState } from "react";
import { Layout } from "@/components/layout";
import { ProductCard } from "@/components/product-card";
import { useListProducts } from "@workspace/api-client-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";

export function Products() {
  const [category, setCategory] = useState<string>("all");
  const [search, setSearch] = useState("");
  
  const { data: productsData = [], isLoading } = useListProducts();
  const products = Array.isArray(productsData) ? productsData : [];


  const filteredProducts = products.filter(p => {
    const matchCat = category === "all" || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                        p.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <Layout>
      <div className="bg-foreground py-16 text-background mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-background/70 text-lg max-w-2xl mx-auto">
            Browse our selection of premium handpicked mangoes and traditional aamba poli. Quality guaranteed.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-24">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <Tabs defaultValue="all" value={category} onValueChange={setCategory} className="w-full md:w-auto">
            <TabsList className="bg-secondary/50 p-1 rounded-xl h-auto">
              <TabsTrigger value="all" className="rounded-lg px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                All Products
              </TabsTrigger>
              <TabsTrigger value="Fresh Mangoes" className="rounded-lg px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Fresh Mangoes
              </TabsTrigger>
              <TabsTrigger value="Aamba Poli" className="rounded-lg px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Aamba Poli
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="Search products..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 h-12 rounded-xl bg-card border-border shadow-sm"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-secondary/20 rounded-3xl">
            <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-display font-bold mb-2">No products found</h3>
            <p className="text-muted-foreground">Try changing your filters or search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
