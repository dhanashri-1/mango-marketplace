import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { useListProducts, useListReviews } from "@workspace/api-client-react";
import { ArrowRight, Star, Leaf, Heart, ShieldCheck, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export function Home() {
  const { data: productsData = [], isLoading: loadingProducts } = useListProducts();
  const { data: reviewsData = [] } = useListReviews();

  const products = Array.isArray(productsData) ? productsData : [];
  const reviews = Array.isArray(reviewsData) ? reviewsData : [];
  const featuredProducts = products.filter(p => p.featured).slice(0, 3);

  // Fallback to latest 3 if no featured
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 3);

  const topReviews = reviews.filter(r => r.approved && r.rating >= 4).slice(0, 3);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-secondary/30 pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-left z-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              <Leaf className="w-4 h-4" /> Fresh from Ratnagiri
            </div>
            <h1 className="font-display text-5xl lg:text-7xl font-bold text-foreground leading-[1.1] mb-6">
              Experience the True <br className="hidden lg:block"/>
              Taste of <span className="text-primary">Alphonso</span>
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0">
              Premium, naturally ripened mangoes and authentic traditional aamba poli delivered directly from our farms to your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="h-14 px-8 text-lg rounded-full shadow-xl shadow-primary/20">
                <Link href="/products">Shop Now <ArrowRight className="ml-2 w-5 h-5" /></Link>
              </Button>
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-2" onClick={() => window.open('https://wa.me/917208665867', '_blank')}>
                <MessageCircle className="w-5 h-5 mr-2 text-[#25D366]" /> Order via WhatsApp
              </Button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative w-full max-w-lg mx-auto lg:max-w-none"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-[3rem] -rotate-6 scale-105" />
            <img 
              src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
              alt="Fresh Alphonso Mangoes in a basket" 
              className="relative z-10 w-full h-auto object-cover rounded-[3rem] shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center text-primary mb-6 rotate-3">
                <Leaf className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">Farm Fresh</h3>
              <p className="text-muted-foreground">Handpicked directly from our orchards at the perfect time for maximum sweetness.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center text-primary mb-6 -rotate-3">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">Naturally Ripened</h3>
              <p className="text-muted-foreground">No artificial chemicals or carbide. Ripened the traditional way in grass hay.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center text-primary mb-6 rotate-3">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">Premium Quality</h3>
              <p className="text-muted-foreground">Every single piece is quality checked to ensure you get only the finest fruit.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-display text-4xl font-bold text-foreground mb-4">Featured Products</h2>
              <p className="text-muted-foreground text-lg">Our most loved and demanded seasonal specials.</p>
            </div>
            <Button variant="ghost" asChild className="hidden md:flex">
              <Link href="/products">View All <ArrowRight className="w-4 h-4 ml-2" /></Link>
            </Button>
          </div>

          {loadingProducts ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1,2,3].map(i => (
                <div key={i} className="h-96 bg-card animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {displayProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          
          <div className="mt-8 text-center md:hidden">
            <Button variant="outline" asChild className="w-full">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Aamba Poli Highlight */}
      <section className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="bg-foreground text-background rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary opacity-20 blur-[100px] rounded-full" />
            
            <div className="flex-1 z-10 space-y-6 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary font-medium text-sm">
                Traditional Recipe
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
                Authentic Aamba Poli <br/> <span className="text-primary">(Mango Leather)</span>
              </h2>
              <p className="text-background/80 text-lg max-w-md mx-auto md:mx-0">
                Preserving the taste of summer all year round. Made from pure mango pulp with no added preservatives, sundried on traditional mats.
              </p>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 mt-4" asChild>
                <Link href="/products?category=aamba-poli">Shop Aamba Poli</Link>
              </Button>
            </div>
            
            <div className="flex-1 relative z-10 w-full">
              <img 
                src={`${import.meta.env.BASE_URL}images/aamba-poli.png`}
                alt="Traditional Aamba Poli" 
                className="w-full max-w-md mx-auto rounded-3xl shadow-2xl rotate-3"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Snapshot */}
      {topReviews.length > 0 && (
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-display text-4xl font-bold text-foreground mb-12">Loved by Customers</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {topReviews.map(review => (
                <div key={review.id} className="bg-card p-8 rounded-2xl shadow-sm text-left relative">
                  <div className="absolute top-6 right-6 text-primary/20">
                    <Star className="w-12 h-12 fill-current" />
                  </div>
                  <div className="flex gap-1 mb-4 text-primary relative z-10">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-5 h-5 ${i < review.rating ? 'fill-current' : 'text-muted-foreground/30'}`} />
                    ))}
                  </div>
                  <p className="text-foreground text-lg mb-6 relative z-10 line-clamp-4">" {review.comment}"</p>
                  <p className="font-display font-bold text-foreground">{review.customerName}</p>
                </div>
              ))}
            </div>
            
            <Button variant="outline" asChild>
              <Link href="/reviews">Read All Reviews</Link>
            </Button>
          </div>
        </section>
      )}
    </Layout>
  );
}

