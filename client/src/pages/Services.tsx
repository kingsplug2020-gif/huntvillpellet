import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  DollarSign, 
  Globe, 
  Package, 
  Shield, 
  Truck, 
  FileText,
  Clock,
  CheckCircle2
} from "lucide-react";

const services = [
  {
    icon: DollarSign,
    title: "Wholesale Pricing Programs",
    description: "Access competitive bulk pricing tailored to your business needs. Our tiered pricing structure ensures you get the best value, whether you're ordering containers or full vessels.",
    features: [
      "Volume-based discounts",
      "Long-term contract pricing",
      "Flexible payment terms",
      "Price protection programs",
    ],
  },
  {
    icon: Globe,
    title: "International Shipping",
    description: "Comprehensive global logistics solutions with partnerships across major shipping lines. We handle all documentation, customs, and delivery coordination.",
    features: [
      "Worldwide container shipping",
      "Door-to-door delivery",
      "Export documentation",
      "Customs clearance assistance",
    ],
  },
  {
    icon: Package,
    title: "Custom Packaging",
    description: "Tailored packaging solutions to meet your specific requirements. From bulk bags to branded packaging, we offer complete flexibility.",
    features: [
      "Bulk bags (500kg-1000kg)",
      "Small retail bags (10kg-25kg)",
      "Private label packaging",
      "Palletized shipments",
    ],
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Every product undergoes rigorous testing and inspection. We provide certificates of analysis and maintain full traceability throughout the supply chain.",
    features: [
      "Laboratory testing",
      "Batch certification",
      "Quality guarantees",
      "Product traceability",
    ],
  },
  {
    icon: Truck,
    title: "Logistics Management",
    description: "End-to-end logistics support from warehouse to your facility. Real-time tracking and dedicated logistics coordinators ensure smooth delivery.",
    features: [
      "Real-time shipment tracking",
      "Dedicated coordinators",
      "Multi-modal transport",
      "Warehousing solutions",
    ],
  },
  {
    icon: FileText,
    title: "Documentation Support",
    description: "Complete assistance with all required paperwork, certifications, and compliance documents for international trade.",
    features: [
      "Export certificates",
      "Phytosanitary documents",
      "Bills of lading",
      "Insurance documentation",
    ],
  },
];

const shippingZones = [
  {
    region: "North America",
    deliveryTime: "5-10 business days",
    description: "Fast domestic and regional shipping across US, Canada, and Mexico",
  },
  {
    region: "Europe",
    deliveryTime: "2-3 weeks",
    description: "Container shipping to all major European ports with customs support",
  },
  {
    region: "Asia",
    deliveryTime: "3-4 weeks",
    description: "Regular shipments to China, Japan, Korea, and Southeast Asia",
  },
  {
    region: "South America",
    deliveryTime: "3-5 weeks",
    description: "Reliable service to Brazil, Argentina, Chile, and neighboring countries",
  },
  {
    region: "Middle East",
    deliveryTime: "3-4 weeks",
    description: "Direct shipping to UAE, Saudi Arabia, and Gulf regions",
  },
  {
    region: "Africa",
    deliveryTime: "4-6 weeks",
    description: "Coverage of major African ports with full logistics support",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 md:py-20 bg-card border-b border-card-border">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            Comprehensive solutions for all your biomass fuel needs, from procurement to delivery.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="p-8" data-testid={`service-${index}`}>
                <div className="flex gap-4 mb-6">
                  <div className="flex-shrink-0">
                    <div className="h-14 w-14 rounded-lg bg-primary/10 flex items-center justify-center">
                      <service.icon className="h-7 w-7 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-foreground mb-3">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
                <ul className="space-y-2 ml-[72px]">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Shipping Capabilities */}
      <section id="shipping" className="py-16 md:py-20 bg-card scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
              Global Shipping Capabilities
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We ship to over 40 countries worldwide with established logistics partners and 
              comprehensive documentation support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {shippingZones.map((zone, index) => (
              <Card key={index} className="p-6" data-testid={`shipping-zone-${index}`}>
                <div className="flex items-start gap-3 mb-4">
                  <Globe className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-1" data-testid={`text-zone-region-${index}`}>
                      {zone.region}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <Clock className="h-4 w-4" />
                      <span data-testid={`text-zone-delivery-${index}`}>{zone.deliveryTime}</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-zone-description-${index}`}>
                  {zone.description}
                </p>
              </Card>
            ))}
          </div>

          <div className="bg-primary/5 rounded-lg p-8 border border-primary/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <Package className="h-10 w-10 text-primary mx-auto mb-3" />
                <h4 className="font-semibold text-foreground mb-2">Full Container Loads</h4>
                <p className="text-sm text-muted-foreground">
                  20ft and 40ft containers for large orders
                </p>
              </div>
              <div>
                <Truck className="h-10 w-10 text-primary mx-auto mb-3" />
                <h4 className="font-semibold text-foreground mb-2">Consolidated Shipping</h4>
                <p className="text-sm text-muted-foreground">
                  LCL options for smaller quantities
                </p>
              </div>
              <div>
                <Globe className="h-10 w-10 text-primary mx-auto mb-3" />
                <h4 className="font-semibold text-foreground mb-2">Door-to-Door</h4>
                <p className="text-sm text-muted-foreground">
                  Complete delivery to your facility
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Let's discuss your specific requirements and create a customized solution 
            for your business needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote">
              <Button size="lg" data-testid="button-request-quote">
                Request a Quote
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" data-testid="button-contact-us">
                Contact Our Team
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
