import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: async (email: string) => {
      return await apiRequest("POST", "/api/newsletter", { email });
    },
    onSuccess: () => {
      setEmail("");
      toast({
        title: "Success!",
        description: "Thank you for subscribing to our newsletter.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to subscribe. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    mutation.mutate(email);
  };

  return (
    <div className="max-w-2xl mx-auto text-center">
      <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-2">
        Stay Updated
      </h3>
      <p className="text-muted-foreground mb-6">
        Subscribe to our newsletter for market updates, pricing alerts, and industry news.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="flex-1"
          data-testid="input-newsletter-email"
          disabled={mutation.isPending}
        />
        <Button
          type="submit"
          size="default"
          disabled={mutation.isPending}
          data-testid="button-newsletter-subscribe"
        >
          {mutation.isPending ? "Subscribing..." : "Subscribe"}
        </Button>
      </form>
    </div>
  );
}
