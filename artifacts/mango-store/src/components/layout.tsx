import { ReactNode } from "react";
import { Link } from "wouter";
import { ShoppingBag, Menu, MapPin, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { CartDrawer } from "./cart-drawer";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Layout({ children }: { children: ReactNode }) {
  const { totalItems, setIsCartOpen } = useCart();

  const NavLinks = () => (
    <>
      <Link href="/" className="text-foreground/80 hover:text-primary font-medium transition-colors">Home</Link>
      <Link href="/products" className="text-foreground/80 hover:text-primary font-medium transition-colors">Shop</Link>
      <Link href="/reviews" className="text-foreground/80 hover:text-primary font-medium transition-colors">Reviews</Link>
      <Link href="/contact" className="text-foreground/80 hover:text-primary font-medium transition-colors">Contact</Link>
    </>
  );

  return (
    <div className="min-h-screen flex flex-col relative">
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-lg">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px]">
                <div className="flex flex-col gap-6 mt-8">
                  <NavLinks />
                </div>
              </SheetContent>
            </Sheet>
            
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-md shadow-primary/20 text-white font-bold text-xl">
                M
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-foreground hidden sm:block">
                MangoStore
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <NavLinks />
          </nav>

          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              className="hidden sm:flex border-primary text-primary hover:bg-primary hover:text-white rounded-full transition-all"
              onClick={() => window.open('https://wa.me/919876543210', '_blank')}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat
            </Button>
            
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute 0 top-0 right-0 -translate-y-1/4 translate-x-1/4 w-5 h-5 bg-destructive text-white text-xs font-bold rounded-full flex items-center justify-center border-2 border-background">
                  {totalItems}
                </span>
              )}
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        {children}
      </main>

      <footer className="bg-foreground text-background py-12 mt-auto">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-lg">
                M
              </div>
              <span className="font-display font-bold text-xl">MangoStore</span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Premium quality alphonso mangoes and traditional aamba poli delivered straight from our orchards to your door.
            </p>
          </div>
          
          <div>
            <h4 className="font-display font-bold mb-4 text-lg">Quick Links</h4>
            <div className="flex flex-col gap-2 text-background/70">
              <Link href="/products" className="hover:text-primary transition-colors">Shop All</Link>
              <Link href="/reviews" className="hover:text-primary transition-colors">Customer Reviews</Link>
              <Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-display font-bold mb-4 text-lg">Contact</h4>
            <div className="flex flex-col gap-3 text-background/70 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-primary" />
                <p>123 Mango Orchard Road,<br/>Ratnagiri, Maharashtra 415612</p>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                <p>+91 98765 43210</p>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-display font-bold mb-4 text-lg">Follow Us</h4>
            <Button 
              className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white"
              onClick={() => window.open('https://wa.me/919876543210', '_blank')}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp Us
            </Button>
          </div>
        </div>
        
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/50">
          <p>© {new Date().getFullYear()} MangoStore. All rights reserved.</p>
          <Link href="/admin" className="hover:text-background transition-colors">Admin Panel</Link>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <button 
        onClick={() => window.open('https://wa.me/919876543210', '_blank')}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] text-white rounded-full shadow-xl shadow-black/10 flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </button>

      <CartDrawer />
    </div>
  );
}
