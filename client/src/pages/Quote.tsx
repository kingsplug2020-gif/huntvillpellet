import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertQuoteRequestSchema, type InsertQuoteRequest } from "@shared/schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Package, Globe, FileText, CheckCircle2 } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import woodPelletsImg from "@assets/generated_images/Premium_wood_pellets_product_ae902b93.png";
import woodShavingsImg from "@assets/generated_images/Wood_shavings_for_bedding_00a21d54.png";
import charcoalImg from "@assets/generated_images/Premium_charcoal_briquettes_product_e1fb8157.png";
import woodBriquettesImg from "@assets/generated_images/Wood_briquettes_fuel_blocks_79d670e0.png";
import firewoodImg from "@assets/generated_images/Seasoned_hardwood_firewood_logs_762fa155.png";
import woodChipsImg from "@assets/generated_images/Natural_wood_chips_product_d117087e.png";
import sawdustImg from "@assets/generated_images/Fine_sawdust_powder_product_228292ec.png";

const products = [
  { id: "wood-pellets", name: "Wood Pellets", image: woodPelletsImg },
  { id: "wood-shavings", name: "Wood Shavings", image: woodShavingsImg },
  { id: "charcoal", name: "Charcoal", image: charcoalImg },
  { id: "wood-briquettes", name: "Wood Briquettes", image: woodBriquettesImg },
  { id: "firewood", name: "Firewood", image: firewoodImg },
  { id: "wood-chips", name: "Wood Chips", image: woodChipsImg },
  { id: "sawdust", name: "Sawdust", image: sawdustImg },
];

const countries = [
  "United States", "Canada", "Mexico", "United Kingdom", "Germany", "France",
  "Spain", "Italy", "Netherlands", "Belgium", "China", "Japan", "South Korea",
  "Singapore", "Australia", "Brazil", "Argentina", "Chile", "UAE", "Saudi Arabia",
  "South Africa", "Other",
];

export default function Quote() {
  const { toast } = useToast();
  const [selectedProducts, setSelectedProducts] = useState<Set<string>>(new Set());
  const [quantities, setQuantities] = useState<Record<string, string>>({});

  const form = useForm<InsertQuoteRequest>({
    resolver: zodResolver(insertQuoteRequestSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      shippingCountry: "",
      shippingAddress: "",
      products: [],
      quantities: [],
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertQuoteRequest) => {
      return await apiRequest("POST", "/api/quotes", data);
    },
    onSuccess: () => {
      toast({
        title: "Quote Request Submitted!",
        description: "Thank you! Our team will review your request and send you a detailed quote within 24 hours.",
      });
      form.reset();
      setSelectedProducts(new Set());
      setQuantities({});
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit quote request. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleProductToggle = (productId: string) => {
    const newSelected = new Set(selectedProducts);
    if (newSelected.has(productId)) {
      newSelected.delete(productId);
      const newQuantities = { ...quantities };
      delete newQuantities[productId];
      setQuantities(newQuantities);
    } else {
      newSelected.add(productId);
    }
    setSelectedProducts(newSelected);
  };

  const handleQuantityChange = (productId: string, value: string) => {
    setQuantities({ ...quantities, [productId]: value });
  };

  const onSubmit = async (data: InsertQuoteRequest) => {
    const selectedProductIds = Array.from(selectedProducts);
    const selectedQuantities = selectedProductIds.map(id => quantities[id] || "");

    if (selectedProductIds.length === 0) {
      toast({
        title: "Validation Error",
        description: "Please select at least one product.",
        variant: "destructive",
      });
      return;
    }

    if (selectedQuantities.some(q => !q)) {
      toast({
        title: "Validation Error",
        description: "Please enter quantities for all selected products.",
        variant: "destructive",
      });
      return;
    }

    mutation.mutate({
      ...data,
      products: selectedProductIds,
      quantities: selectedQuantities,
    });
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 md:py-20 bg-card border-b border-card-border">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Request a Quote
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            Get competitive wholesale pricing tailored to your business needs.
          </p>
        </div>
      </section>

      {/* Quote Form */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-6 md:px-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {/* Step 1: Product Selection */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                      1
                    </div>
                    <CardTitle className="text-2xl">Select Products</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">
                    Choose the products you're interested in and specify quantities.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {products.map((product) => (
                      <div
                        key={product.id}
                        className={`border rounded-lg p-4 cursor-pointer transition-all hover-elevate ${
                          selectedProducts.has(product.id)
                            ? "border-primary bg-primary/5"
                            : "border-card-border"
                        }`}
                        onClick={() => handleProductToggle(product.id)}
                        data-testid={`product-select-${product.id}`}
                      >
                        <div className="flex items-start gap-4">
                          <Checkbox
                            checked={selectedProducts.has(product.id)}
                            onCheckedChange={() => handleProductToggle(product.id)}
                            onClick={(e) => e.stopPropagation()}
                            data-testid={`checkbox-${product.id}`}
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="h-12 w-12 rounded object-cover"
                              />
                              <h3 className="font-semibold text-foreground">{product.name}</h3>
                            </div>
                            {selectedProducts.has(product.id) && (
                              <Input
                                placeholder="e.g., 20 tons, 1 container"
                                value={quantities[product.id] || ""}
                                onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                                onClick={(e) => e.stopPropagation()}
                                data-testid={`input-quantity-${product.id}`}
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Step 2: Shipping Information */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                      2
                    </div>
                    <CardTitle className="text-2xl">Shipping Details</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="shippingCountry"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Destination Country *</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          disabled={mutation.isPending}
                        >
                          <FormControl>
                            <SelectTrigger data-testid="select-shipping-country">
                              <SelectValue placeholder="Select country" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {countries.map((country) => (
                              <SelectItem key={country} value={country}>
                                {country}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="shippingAddress"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Delivery Address *</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Enter complete delivery address including city, state/province, and postal code"
                            rows={3}
                            {...field}
                            data-testid="input-shipping-address"
                            disabled={mutation.isPending}
                          />
                        </FormControl>
                        <FormDescription>
                          Provide the complete address where you want the products delivered
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Step 3: Contact Information */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                      3
                    </div>
                    <CardTitle className="text-2xl">Your Information</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="John Doe"
                              {...field}
                              data-testid="input-quote-name"
                              disabled={mutation.isPending}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company Name *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your Company LLC"
                              {...field}
                              data-testid="input-quote-company"
                              disabled={mutation.isPending}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address *</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="john@company.com"
                              {...field}
                              data-testid="input-quote-email"
                              disabled={mutation.isPending}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number *</FormLabel>
                          <FormControl>
                            <Input
                              type="tel"
                              placeholder="+1 (555) 000-0000"
                              {...field}
                              data-testid="input-quote-phone"
                              disabled={mutation.isPending}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Additional Notes (Optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Any specific requirements, delivery timeline, or questions..."
                            rows={4}
                            {...field}
                            data-testid="input-quote-message"
                            disabled={mutation.isPending}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Submit */}
              <div className="flex flex-col items-center gap-6">
                <Button
                  type="submit"
                  size="lg"
                  className="w-full md:w-auto px-12"
                  disabled={mutation.isPending || selectedProducts.size === 0}
                  data-testid="button-submit-quote"
                >
                  {mutation.isPending ? "Submitting..." : "Submit Quote Request"}
                </Button>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <Package className="h-8 w-8 text-primary" />
                    <p className="text-sm text-muted-foreground">Competitive pricing</p>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <Globe className="h-8 w-8 text-primary" />
                    <p className="text-sm text-muted-foreground">Global shipping</p>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <CheckCircle2 className="h-8 w-8 text-primary" />
                    <p className="text-sm text-muted-foreground">24-hour response</p>
                  </div>
                </div>
              </div>
            </form>
          </Form>
        </div>
      </section>
    </div>
  );
}
