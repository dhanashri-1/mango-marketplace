import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Layout } from "@/components/layout";
import { useCart } from "@/hooks/use-cart";
import { useCreateOrder } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ShoppingBag, ArrowLeft, CheckCircle2, Loader2, MapPin } from "lucide-react";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Name is too short"),
  phone: z.string().min(10, "Please enter a valid 10-digit number"),
  address: z.string().min(10, "Please enter complete address"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  pincode: z.string().min(6, "Valid 6-digit pincode required"),
  notes: z.string().optional(),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export function Checkout() {
  const { items, totalAmount, clearCart } = useCart();
  const [, setLocation] = useLocation();
  const [isSuccess, setIsSuccess] = useState(false);
  
  const createOrder = useCreateOrder();
  
  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = (data: CheckoutFormValues) => {
    if (items.length === 0) return;

    createOrder.mutate({
      data: {
        ...data,
        totalAmount,
        items: items.map(item => ({
          productId: item.product.id,
          productName: item.product.name,
          quantity: item.quantity,
          price: item.product.price,
          unit: item.product.unit,
        }))
      }
    }, {
      onSuccess: () => {
        setIsSuccess(true);
        clearCart();
        window.scrollTo(0, 0);
      }
    });
  };

  if (isSuccess) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-24 max-w-2xl text-center">
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h1 className="font-display text-4xl font-bold mb-4">Order Received!</h1>
          <p className="text-muted-foreground text-lg mb-8">
            Thank you for your order. We'll verify the availability and contact you shortly on WhatsApp or phone to confirm delivery details.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="rounded-full h-12 px-8" asChild>
              <Link href="/products">Continue Shopping</Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full h-12 px-8 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white" onClick={() => window.open('https://wa.me/917208665867', '_blank')}>
              Message us on WhatsApp
            </Button>

          </div>
        </div>
      </Layout>
    );
  }

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-24 text-center">
          <ShoppingBag className="w-20 h-20 text-muted-foreground/30 mx-auto mb-6" />
          <h1 className="font-display text-3xl font-bold mb-4">Your cart is empty</h1>
          <p className="text-muted-foreground mb-8">Looks like you haven't added anything to your cart yet.</p>
          <Button size="lg" asChild>
            <Link href="/products">Go to Shop</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-secondary/30 py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <Link href="/products" className="inline-flex items-center text-primary hover:underline font-medium">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop
          </Link>
          <h1 className="font-display text-3xl font-bold mt-4">Checkout</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-7">
            <div className="bg-card p-6 md:p-8 rounded-2xl border border-border shadow-sm">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" /> Delivery Details
              </h2>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="customerName">Full Name *</Label>
                    <Input id="customerName" {...register("customerName")} className={errors.customerName ? "border-destructive" : ""} />
                    {errors.customerName && <p className="text-sm text-destructive">{errors.customerName.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input id="phone" type="tel" {...register("phone")} className={errors.phone ? "border-destructive" : ""} />
                    {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Full Delivery Address *</Label>
                  <Textarea id="address" rows={3} {...register("address")} className={errors.address ? "border-destructive" : ""} />
                  {errors.address && <p className="text-sm text-destructive">{errors.address.message}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="city">City *</Label>
                    <Input id="city" {...register("city")} className={errors.city ? "border-destructive" : ""} />
                    {errors.city && <p className="text-sm text-destructive">{errors.city.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State *</Label>
                    <Input id="state" {...register("state")} className={errors.state ? "border-destructive" : ""} />
                    {errors.state && <p className="text-sm text-destructive">{errors.state.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pincode">Pincode *</Label>
                    <Input id="pincode" {...register("pincode")} className={errors.pincode ? "border-destructive" : ""} />
                    {errors.pincode && <p className="text-sm text-destructive">{errors.pincode.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Order Notes (Optional)</Label>
                  <Textarea id="notes" rows={2} placeholder="Any specific instructions for delivery?" {...register("notes")} />
                </div>

                <Button type="submit" size="lg" className="w-full text-lg h-14 mt-4" disabled={createOrder.isPending}>
                  {createOrder.isPending ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                  {createOrder.isPending ? "Placing Order..." : `Place Order (₹${totalAmount})`}
                </Button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-secondary/10 p-6 md:p-8 rounded-2xl border border-border sticky top-28">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" /> Order Summary
              </h2>
              
              <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
                {items.map(item => (
                  <div key={item.product.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-secondary/50 rounded-lg overflow-hidden shrink-0">
                      {item.product.imageUrl && (
                        <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm line-clamp-1">{item.product.name}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{item.quantity} x ₹{item.product.price}</p>
                    </div>
                    <div className="font-bold">
                      ₹{item.quantity * item.product.price}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="border-t border-border pt-4 space-y-3">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₹{totalAmount}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery</span>
                  <span>Calculated later</span>
                </div>
                <div className="flex justify-between font-bold text-xl pt-2 border-t border-border">
                  <span>Total</span>
                  <span className="text-primary">₹{totalAmount}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
