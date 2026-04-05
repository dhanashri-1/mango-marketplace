import { useState } from "react";
import { Layout } from "@/components/layout";
import { useListReviews, useCreateReview } from "@workspace/api-client-react";
import { format } from "date-fns";
import { Star, MessageSquareQuote, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const reviewSchema = z.object({
  customerName: z.string().min(2, "Name is required"),
  rating: z.coerce.number().min(1).max(5),
  comment: z.string().min(10, "Please write at least 10 characters"),
});

type ReviewFormValues = z.infer<typeof reviewSchema>;

export function Reviews() {
  const { data: reviewsData = [], isLoading, refetch } = useListReviews();
  const reviews = Array.isArray(reviewsData) ? reviewsData : [];

  const createReview = useCreateReview();
  const [isSuccess, setIsSuccess] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);

  const { register, handleSubmit, watch, setValue, formState: { errors }, reset } = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { rating: 5 }
  });

  const ratingValue = watch("rating");

  const onSubmit = (data: ReviewFormValues) => {
    createReview.mutate({ data }, {
      onSuccess: () => {
        setIsSuccess(true);
        reset();
        refetch();
        setTimeout(() => setIsSuccess(false), 5000);
      }
    });
  };

  return (
    <Layout>
      <div className="bg-foreground py-16 text-background mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-5xl font-bold mb-4">Customer Reviews</h1>
          <p className="text-background/70 text-lg max-w-2xl mx-auto">
            See what our customers have to say about our premium mangoes. We value your feedback!
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-8">
            <h2 className="text-3xl font-display font-bold mb-8 flex items-center gap-3">
              <MessageSquareQuote className="text-primary w-8 h-8" /> What People Say
            </h2>

            {isLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : reviews.length === 0 ? (
              <div className="text-center py-16 bg-secondary/20 rounded-2xl border border-border">
                <p className="text-muted-foreground text-lg">No reviews yet. Be the first to leave one!</p>
              </div>
            ) : (
              <div className="space-y-6">
                {reviews.filter(r => r.approved).map((review) => (
                  <div key={review.id} className="bg-card p-6 md:p-8 rounded-2xl border border-border shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                      <div>
                        <h4 className="font-display font-bold text-lg">{review.customerName}</h4>
                        <p className="text-sm text-muted-foreground">{format(new Date(review.createdAt), 'MMM d, yyyy')}</p>
                      </div>
                      <div className="flex gap-1 text-primary">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-5 h-5 ${i < review.rating ? 'fill-current' : 'text-muted-foreground/30'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-foreground/80 leading-relaxed">"{review.comment}"</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-4">
            <div className="bg-secondary/30 p-6 md:p-8 rounded-2xl border border-border sticky top-28">
              <h3 className="text-2xl font-display font-bold mb-6">Write a Review</h3>
              
              {isSuccess ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h4 className="text-lg font-bold mb-2">Thank You!</h4>
                  <p className="text-muted-foreground">Your review has been submitted and is waiting for approval.</p>
                  <Button variant="outline" className="mt-6" onClick={() => setIsSuccess(false)}>
                    Write another
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="customerName">Your Name</Label>
                    <Input id="customerName" {...register("customerName")} placeholder="John Doe" />
                    {errors.customerName && <p className="text-sm text-destructive">{errors.customerName.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label>Rating</Label>
                    <div className="flex gap-2 text-primary">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <button
                          type="button"
                          key={i}
                          className="focus:outline-none transition-transform hover:scale-110"
                          onMouseEnter={() => setHoverRating(i + 1)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setValue("rating", i + 1)}
                        >
                          <Star className={`w-8 h-8 ${(hoverRating || ratingValue) > i ? 'fill-current' : 'text-muted-foreground/30'}`} />
                        </button>
                      ))}
                    </div>
                    {errors.rating && <p className="text-sm text-destructive">{errors.rating.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="comment">Your Experience</Label>
                    <Textarea 
                      id="comment" 
                      rows={4} 
                      {...register("comment")} 
                      placeholder="Tell us how you liked the mangoes..." 
                    />
                    {errors.comment && <p className="text-sm text-destructive">{errors.comment.message}</p>}
                  </div>

                  <Button type="submit" className="w-full" disabled={createReview.isPending}>
                    {createReview.isPending ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                    Submit Review
                  </Button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
