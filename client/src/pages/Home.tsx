import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Package, Globe, DollarSign, Shield, Users, TrendingUp, Leaf, Clock } from "lucide-react";
import heroImage from "@assets/generated_images/Biomass_warehouse_facility_hero_9516c712.png";
import woodPelletsImg from "@assets/generated_images/Premium_wood_pellets_product_ae902b93.png";
import woodShavingsImg from "@assets/generated_images/Wood_shavings_for_bedding_00a21d54.png";
import charcoalImg from "@assets/generated_images/Premium_charcoal_briquettes_product_e1fb8157.png";
import woodBriquettesImg from "@assets/generated_images/Wood_briquettes_fuel_blocks_79d670e0.png";
import { useEffect, useState } from "react";

const featuredProducts = [
  {
    id: "wood-pellets",
    name: "Premium Wood Pellets",
    description: "High-efficiency heating pellets with low ash content and consistent BTU output.",
    image: woodPelletsImg,
  },
  {
    id: "wood-shavings",
    name: "Wood Shavings",
    description: "Soft, absorbent bedding ideal for livestock and animal care applications.",
    image: woodShavingsImg,
  },
  {
    id: "charcoal",
    name: "Premium Charcoal",
    description: "Long-burning BBQ and industrial grade charcoal with superior heat retention.",
    image: charcoalImg,
  },
  {
    id: "wood-briquettes",
    name: "Wood Briquettes",
    description: "Compressed biomass fuel blocks offering extended burn time and minimal waste.",
    image: woodBriquettesImg,
  },
];

const valueProps = [
  {
    icon: Shield,
    title: "Premium Quality",
    description: "Rigorously tested products meeting the highest industry standards for consistency and performance.",
  },
  {
    icon: DollarSign,
    title: "Wholesale Pricing",
    description: "Competitive bulk pricing that maximizes your margins without compromising on quality.",
  },
  {
    icon: Globe,
    title: "Global Shipping",
    description: "Comprehensive logistics solutions delivering to customers worldwide with reliable tracking.",
  },
];

const trustIndicators = [
  { icon: Users, label: "500+ Customers", value: "Worldwide" },
  { icon: Package, label: "50M+ Tons", value: "Delivered" },
  { icon: TrendingUp, label: "15+ Years", value: "In Business" },
  { icon: Clock, label: "24/7", value: "Support" },
];

const testimonials = [
  {
    quote: "Outstanding quality and reliable delivery. Huntsville Pellets has been our go-to supplier for three years running.",
    author: "Michael Chen",
    company: "Chen Industries",
    location: "Singapore",
  },
  {
    quote: "The wholesale pricing is unbeatable, and their logistics team makes international shipping seamless.",
    author: "Sarah Martinez",
    company: "Martinez Energy Solutions",
    location: "Spain",
  },
  {
    quote: "Professional service, consistent product quality, and excellent customer support. Highly recommended!",
    author: "James O'Brien",
    company: "Atlantic Biomass Co.",
    location: "Ireland",
  },
];

export default function Home() {
  const [currentProductIndex, setCurrentProductIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProductIndex((prev) => (prev + 1) % featuredProducts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/70" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight" data-testid="text-hero-title">
            Quality Biomass Fuels at Wholesale Prices
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed max-w-3xl mx-auto">
            Global logistics excellence delivering premium wood pellets, charcoal, and biomass products worldwide
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote">
              <Button size="lg" className="text-lg px-8 backdrop-blur-md" data-testid="button-hero-get-quote">
                Get Wholesale Quote
              </Button>
            </Link>
            <Link href="/products">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20"
                data-testid="button-hero-view-products"
              >
                View Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-card border-y border-card-border">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {trustIndicators.map((item, index) => (
              <div key={index} className="text-center" data-testid={`trust-indicator-${index}`}>
                <item.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                <div className="text-3xl md:text-4xl font-bold text-foreground mb-1" data-testid={`text-trust-value-${index}`}>{item.value}</div>
                <div className="text-sm text-muted-foreground" data-testid={`text-trust-label-${index}`}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Carousel */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our premium selection of biomass fuels designed for industrial and commercial applications
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Card
                key={product.id}
                className="overflow-hidden hover-elevate active-elevate-2 transition-all cursor-pointer"
                data-testid={`card-product-${product.id}`}
              >
                <div className="aspect-square overflow-hidden bg-muted">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{product.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {product.description}
                  </p>
                  <Link href={`/products#${product.id}`}>
                    <Button variant="outline" size="sm" className="w-full" data-testid={`button-learn-more-${product.id}`}>
                      Learn More
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/products">
              <Button size="lg" variant="outline" data-testid="button-view-all-products">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-16 md:py-20 bg-card">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Why Choose Huntsville Pellets
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We deliver uncompromising quality and exceptional value to businesses worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {valueProps.map((prop, index) => (
              <Card key={index} className="p-8 text-center" data-testid={`value-prop-${index}`}>
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-6">
                  <prop.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">{prop.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{prop.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
                <Leaf className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-primary">Sustainable & Renewable</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
                Committed to Environmental Excellence
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Our biomass fuels are sourced from sustainable forestry practices and agricultural waste, providing a carbon-neutral alternative to fossil fuels. By choosing Huntsville Pellets, you're not just getting quality products—you're investing in a greener future.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-muted-foreground">100% renewable and biodegradable materials</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-muted-foreground">Carbon-neutral energy production</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-muted-foreground">Certified sustainable forestry partnerships</span>
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-lg bg-primary/5 flex items-center justify-center">
                <Leaf className="h-32 w-32 text-primary/20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-20 bg-card">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Trusted by businesses worldwide for quality and reliability
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8" data-testid={`testimonial-${index}`}>
                <div className="mb-6">
                  <svg className="h-8 w-8 text-primary/20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
                <p className="text-muted-foreground italic leading-relaxed mb-6" data-testid={`text-testimonial-quote-${index}`}>
                  "{testimonial.quote}"
                </p>
                <div className="border-t border-card-border pt-4">
                  <p className="font-semibold text-foreground" data-testid={`text-testimonial-author-${index}`}>{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground" data-testid={`text-testimonial-company-${index}`}>{testimonial.company}</p>
                  <p className="text-sm text-muted-foreground" data-testid={`text-testimonial-location-${index}`}>{testimonial.location}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
            Ready to Partner with Us?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Get competitive wholesale pricing on premium biomass fuels with global delivery. 
            Our team is ready to help you find the perfect solution for your business needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote">
              <Button size="lg" className="text-lg px-8" data-testid="button-cta-get-quote">
                Get Your Quote
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-lg px-8" data-testid="button-cta-contact">
                Contact Sales Team
              </Button>
            </Link>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-6 justify-center items-center text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              <span>Free shipping quotes</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <span>24-hour response time</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <span>Quality guaranteed</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
