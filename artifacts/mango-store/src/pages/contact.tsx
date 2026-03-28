import { Layout } from "@/components/layout";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <Layout>
      <div className="bg-foreground py-16 text-background mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-background/70 text-lg max-w-2xl mx-auto">
            We'd love to hear from you. Get in touch with us for bulk orders, support, or just to say hi!
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          
          <div className="space-y-10">
            <div>
              <h2 className="text-3xl font-display font-bold mb-6">Get in Touch</h2>
              <p className="text-muted-foreground text-lg mb-8">
                Our farm is located in the heart of Ratnagiri, producing the world's finest Alphonso mangoes. Reach out to us via phone or WhatsApp for the fastest response.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Farm Address</h4>
                  <p className="text-muted-foreground">123 Mango Orchard Road,<br/>Ratnagiri, Maharashtra 415612, India</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Phone Number</h4>
                  <p className="text-muted-foreground">+91 98765 43210</p>
                  <p className="text-muted-foreground">+91 87654 32109</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Business Hours</h4>
                  <p className="text-muted-foreground">Monday - Saturday: 9:00 AM - 7:00 PM<br/>Sunday: Closed</p>
                </div>
              </div>
            </div>

            <div className="bg-secondary/30 p-8 rounded-2xl border border-border">
              <h4 className="font-bold text-xl mb-4">Instant Support</h4>
              <p className="text-muted-foreground mb-6">Need help with an order? Message us on WhatsApp and our team will assist you immediately.</p>
              <Button size="lg" className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full" onClick={() => window.open('https://wa.me/919876543210', '_blank')}>
                <MessageCircle className="w-5 h-5 mr-2" /> Chat on WhatsApp
              </Button>
            </div>
          </div>

          <div className="bg-card p-2 rounded-3xl border border-border shadow-xl shadow-black/5 h-[500px] md:h-full min-h-[500px] overflow-hidden">
            <div className="w-full h-full bg-muted rounded-2xl flex flex-col items-center justify-center text-muted-foreground relative">
              {/* Replace this with an actual iframe map in production if needed */}
              <MapPin className="w-16 h-16 text-primary/50 mb-4" />
              <p className="font-medium text-lg">Ratnagiri, Maharashtra</p>
              <p className="text-sm">Map View Placeholder</p>
              
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3')] opacity-10 bg-cover bg-center" />
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
