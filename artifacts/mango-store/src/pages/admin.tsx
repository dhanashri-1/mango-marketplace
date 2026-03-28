import { useState } from "react";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { Link } from "wouter";
import { 
  useListProducts, useCreateProduct, useUpdateProduct, useDeleteProduct,
  useListOrders, useUpdateOrderStatus,
  useListAllReviews, useApproveReview, useDeleteReview
} from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Loader2, ArrowLeft, Plus, Edit, Trash2, CheckCircle2, XCircle } from "lucide-react";
import { format } from "date-fns";

export function Admin() {
  const { isAuthenticated, login, logout } = useAdminAuth();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!login(password)) {
      setError("Invalid password");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary/20 p-4">
        <div className="bg-card p-8 rounded-3xl border border-border shadow-xl max-w-md w-full">
          <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center font-display font-bold text-2xl mx-auto mb-6">
            M
          </div>
          <h1 className="font-display text-2xl font-bold text-center mb-2">Admin Panel</h1>
          <p className="text-muted-foreground text-center mb-8">Enter password to access store management</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                className={error ? "border-destructive" : ""}
              />
              {error && <p className="text-sm text-destructive">{error}</p>}
            </div>
            <Button type="submit" className="w-full" size="lg">Login</Button>
          </form>
          <div className="mt-6 text-center">
            <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center justify-center gap-1">
              <ArrowLeft className="w-4 h-4" /> Back to Store
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-foreground text-background py-4 sticky top-0 z-40">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-background/50 hover:text-background transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="font-display text-xl font-bold">Store Administration</h1>
          </div>
          <Button variant="ghost" onClick={logout} className="text-background hover:bg-background/20 hover:text-background">
            Logout
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="products" className="w-full">
          <TabsList className="grid grid-cols-3 mb-8 bg-secondary/50 rounded-xl p-1 h-auto w-full max-w-md">
            <TabsTrigger value="products" className="rounded-lg py-2.5">Products</TabsTrigger>
            <TabsTrigger value="orders" className="rounded-lg py-2.5">Orders</TabsTrigger>
            <TabsTrigger value="reviews" className="rounded-lg py-2.5">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="products">
            <AdminProducts />
          </TabsContent>
          <TabsContent value="orders">
            <AdminOrders />
          </TabsContent>
          <TabsContent value="reviews">
            <AdminReviews />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

function AdminProducts() {
  const { data: products = [], isLoading, refetch } = useListProducts();
  const deleteProduct = useDeleteProduct();
  const [isAddOpen, setIsAddOpen] = useState(false);

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct.mutate({ id }, { onSuccess: () => refetch() });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Manage Products</h2>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-2"/> Add Product</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Product</DialogTitle>
            </DialogHeader>
            <ProductForm onSuccess={() => { setIsAddOpen(false); refetch(); }} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-12 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-secondary/30 hover:bg-secondary/30">
                <TableHead>Image</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="w-12 h-12 bg-secondary rounded overflow-hidden">
                      {product.imageUrl && <img src={product.imageUrl} alt="" className="w-full h-full object-cover"/>}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell className="capitalize">{product.category.replace("-", " ")}</TableCell>
                  <TableCell>₹{product.price} / {product.unit}</TableCell>
                  <TableCell>
                    {product.inStock ? <Badge className="bg-green-500">In Stock</Badge> : <Badge variant="destructive">Out of Stock</Badge>}
                    {product.featured && <Badge variant="outline" className="ml-2 border-primary text-primary">Featured</Badge>}
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={() => handleDelete(product.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {products.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No products found. Add your first product.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}

function ProductForm({ onSuccess }: { onSuccess: () => void }) {
  const createProduct = useCreateProduct();
  
  const [formData, setFormData] = useState({
    name: "", description: "", price: "", unit: "per dozen", category: "mango", imageUrl: "", inStock: true, featured: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createProduct.mutate({
      data: {
        ...formData,
        price: Number(formData.price)
      }
    }, { onSuccess });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 py-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Product Name</Label>
          <Input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>
        <div className="space-y-2">
          <Label>Category</Label>
          <Select value={formData.category} onValueChange={v => setFormData({...formData, category: v})}>
            <SelectTrigger><SelectValue/></SelectTrigger>
            <SelectContent>
              <SelectItem value="mango">Mango</SelectItem>
              <SelectItem value="aamba-poli">Aamba Poli</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-2">
        <Label>Description</Label>
        <Input required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Price (₹)</Label>
          <Input type="number" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
        </div>
        <div className="space-y-2">
          <Label>Unit (e.g., per dozen, per kg)</Label>
          <Input required value={formData.unit} onChange={e => setFormData({...formData, unit: e.target.value})} />
        </div>
      </div>
      <div className="space-y-2">
        <Label>Image URL (Optional)</Label>
        <Input placeholder="https://..." value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
      </div>
      <div className="flex gap-6 pt-2">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={formData.inStock} onChange={e => setFormData({...formData, inStock: e.target.checked})} className="w-4 h-4 accent-primary" />
          <span className="text-sm font-medium">In Stock</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={formData.featured} onChange={e => setFormData({...formData, featured: e.target.checked})} className="w-4 h-4 accent-primary" />
          <span className="text-sm font-medium">Featured Product</span>
        </label>
      </div>
      <Button type="submit" className="w-full mt-6" disabled={createProduct.isPending}>
        {createProduct.isPending ? "Saving..." : "Save Product"}
      </Button>
    </form>
  );
}

function AdminOrders() {
  const { data: orders = [], isLoading, refetch } = useListOrders();
  const updateStatus = useUpdateOrderStatus();

  const handleStatusChange = (id: number, status: string) => {
    updateStatus.mutate({ id, data: { status } }, { onSuccess: () => refetch() });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Manage Orders</h2>
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-12 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-secondary/30 hover:bg-secondary/30">
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">#{order.id}</TableCell>
                  <TableCell>
                    <div>{order.customerName}</div>
                    <div className="text-xs text-muted-foreground">{order.phone}</div>
                  </TableCell>
                  <TableCell>{format(new Date(order.createdAt), 'MMM d, yyyy')}</TableCell>
                  <TableCell>₹{order.totalAmount}</TableCell>
                  <TableCell>
                    <Select value={order.status} onValueChange={(v) => handleStatusChange(order.id, v)}>
                      <SelectTrigger className="w-36 h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="delivered">Delivered</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
              ))}
              {orders.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">No orders yet.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}

function AdminReviews() {
  const { data: reviews = [], isLoading, refetch } = useListAllReviews();
  const approve = useApproveReview();
  const deleteReview = useDeleteReview();

  const handleApprove = (id: number) => approve.mutate({ id }, { onSuccess: () => refetch() });
  const handleDelete = (id: number) => {
    if(confirm("Delete this review?")) deleteReview.mutate({ id }, { onSuccess: () => refetch() });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Manage Reviews</h2>
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-12 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-secondary/30 hover:bg-secondary/30">
                <TableHead>Customer</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Comment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reviews.map((review) => (
                <TableRow key={review.id}>
                  <TableCell className="font-medium whitespace-nowrap">{review.customerName}</TableCell>
                  <TableCell>{review.rating}/5</TableCell>
                  <TableCell className="max-w-xs truncate" title={review.comment}>{review.comment}</TableCell>
                  <TableCell>
                    {review.approved ? 
                      <Badge className="bg-green-500">Approved</Badge> : 
                      <Badge variant="secondary">Pending</Badge>
                    }
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    {!review.approved && (
                      <Button variant="outline" size="icon" className="text-green-600 border-green-200 hover:bg-green-50 hover:text-green-700" onClick={() => handleApprove(review.id)}>
                        <CheckCircle2 className="w-4 h-4" />
                      </Button>
                    )}
                    <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={() => handleDelete(review.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {reviews.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">No reviews found.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
