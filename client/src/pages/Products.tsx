import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Check, Download } from "lucide-react";
import woodPelletsImg from "@assets/generated_images/Premium_wood_pellets_product_ae902b93.png";
import woodShavingsImg from "@assets/generated_images/Wood_shavings_for_bedding_00a21d54.png";
import charcoalImg from "@assets/generated_images/Premium_charcoal_briquettes_product_e1fb8157.png";
import woodBriquettesImg from "@assets/generated_images/Wood_briquettes_fuel_blocks_79d670e0.png";
import firewoodImg from "@assets/generated_images/Seasoned_hardwood_firewood_logs_762fa155.png";
import woodChipsImg from "@assets/generated_images/Natural_wood_chips_product_d117087e.png";
import sawdustImg from "@assets/generated_images/Fine_sawdust_powder_product_228292ec.png";

const products = [
  {
    id: "wood-pellets",
    name: "Premium Wood Pellets",
    shortDescription: "High-efficiency heating and industrial pellets",
    description: "Our premium wood pellets are manufactured to the highest standards, providing consistent heat output with minimal ash residue. Perfect for residential heating, industrial boilers, and power generation applications.",
    image: woodPelletsImg,
    applications: ["Residential Heating", "Industrial Boilers", "Power Generation", "Commercial Heating"],
    specifications: [
      "Diameter: 6-8mm",
      "Length: 10-40mm",
      "Moisture Content: <8%",
      "Ash Content: <0.7%",
      "BTU Rating: 8,000-8,500 BTU/lb",
      "Bulk Density: 650 kg/m³",
    ],
  },
  {
    id: "wood-shavings",
    name: "Wood Shavings",
    shortDescription: "Premium animal bedding and industrial applications",
    description: "Soft, absorbent wood shavings ideal for animal bedding, packaging, and industrial uses. Our shavings are dust-free, heat-treated, and sourced from sustainably managed forests.",
    image: woodShavingsImg,
    applications: ["Animal Bedding", "Poultry Farming", "Packaging Material", "Composting"],
    specifications: [
      "Particle Size: 3-10mm",
      "Moisture Content: <15%",
      "Dust Content: <3%",
      "Heat Treated: Yes",
      "Packaging: Compressed bales",
      "Absorption Rate: 4:1",
    ],
  },
  {
    id: "charcoal",
    name: "Premium Charcoal",
    shortDescription: "BBQ and industrial grade charcoal",
    description: "Long-burning, high-heat charcoal perfect for BBQ, grilling, and industrial heating applications. Produced from hardwood with consistent quality and minimal smoke.",
    image: charcoalImg,
    applications: ["BBQ & Grilling", "Industrial Heating", "Metal Processing", "Activated Carbon Production"],
    specifications: [
      "Fixed Carbon: >75%",
      "Moisture Content: <5%",
      "Ash Content: <8%",
      "Burn Time: 4-5 hours",
      "Heat Output: 7,000+ BTU/lb",
      "Size: 40-150mm",
    ],
  },
  {
    id: "wood-briquettes",
    name: "Wood Briquettes",
    shortDescription: "Compressed wood fuel blocks",
    description: "High-density compressed biomass fuel offering extended burn time and exceptional heat output. Our briquettes are made from sawdust and wood waste with no additives.",
    image: woodBriquettesImg,
    applications: ["Heating Systems", "Industrial Furnaces", "Power Plants", "Residential Stoves"],
    specifications: [
      "Dimensions: 60-90mm diameter",
      "Moisture Content: <10%",
      "Ash Content: <1.5%",
      "Density: 1,100-1,200 kg/m³",
      "BTU Rating: 8,500-9,000 BTU/lb",
      "Burn Time: 6-8 hours",
    ],
  },
  {
    id: "firewood",
    name: "Seasoned Firewood",
    shortDescription: "Premium hardwood for heating",
    description: "Properly seasoned hardwood logs ready for immediate use. Our firewood is air-dried to optimal moisture content, ensuring clean burning and maximum heat output.",
    image: firewoodImg,
    applications: ["Residential Heating", "Wood Stoves", "Fireplaces", "Outdoor Fire Pits"],
    specifications: [
      "Length: 16-20 inches",
      "Moisture Content: <20%",
      "Wood Type: Mixed Hardwood",
      "Seasoning Time: 12+ months",
      "BTU Rating: 24-28 million BTU/cord",
      "Split Size: 3-6 inches",
    ],
  },
  {
    id: "wood-chips",
    name: "Wood Chips",
    shortDescription: "Landscaping and biomass fuel",
    description: "Uniform wood chips suitable for landscaping mulch, biomass boilers, and playground surfaces. Available in various grades and sizes to meet your specific needs.",
    image: woodChipsImg,
    applications: ["Landscaping Mulch", "Biomass Fuel", "Playground Surfaces", "Animal Bedding"],
    specifications: [
      "Chip Size: 20-50mm",
      "Moisture Content: 30-45%",
      "Wood Type: Mixed softwood/hardwood",
      "Bulk Density: 250-350 kg/m³",
      "Applications: Multiple",
      "Packaging: Bulk or bagged",
    ],
  },
  {
    id: "sawdust",
    name: "Industrial Sawdust",
    shortDescription: "Fine sawdust for industrial and agricultural use",
    description: "Clean, fine sawdust suitable for animal bedding, composting, manufacturing, and fuel pellet production. Sourced from quality lumber operations.",
    image: sawdustImg,
    applications: ["Animal Bedding", "Pellet Production", "Composting", "Manufacturing"],
    specifications: [
      "Particle Size: <3mm",
      "Moisture Content: 10-15%",
      "Wood Type: Mixed species",
      "Contaminants: <0.5%",
      "Packaging: Bulk or compressed",
      "Purity: >98%",
    ],
  },
];

export default function Products() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 md:py-20 bg-card border-b border-card-border">
        <div className="max-w-7xl mx-auto px-6 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Products
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Premium biomass fuels and wood products sourced from sustainable forestry. 
            Competitive wholesale pricing with global delivery available.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Card
                key={product.id}
                id={product.id}
                className="overflow-hidden hover-elevate active-elevate-2 transition-all flex flex-col"
                data-testid={`card-product-${product.id}`}
              >
                <div className="aspect-square overflow-hidden bg-muted">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 flex-1 flex flex-col">
                  <h3 className="text-2xl font-semibold text-foreground mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {product.shortDescription}
                  </p>
                  <p className="text-sm text-foreground leading-relaxed mb-6 flex-1">
                    {product.description}
                  </p>

                  {/* Applications */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-foreground mb-3">
                      Applications
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {product.applications.map((app, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Specifications */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-foreground mb-3">
                      Key Specifications
                    </h4>
                    <ul className="space-y-2">
                      {product.specifications.slice(0, 3).map((spec, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="space-y-3 mt-auto">
                    <Link href="/quote" className="block">
                      <Button className="w-full" data-testid={`button-get-quote-${product.id}`}>
                        Get Quote
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      data-testid={`button-download-specs-${product.id}`}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download Specs PDF
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bulk Pricing Info */}
      <section className="py-16 md:py-20 bg-card">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
            Volume Discounts Available
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Take advantage of our competitive wholesale pricing. The more you order, the more you save. 
            Contact our sales team for custom quotes on large orders and long-term supply agreements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote">
              <Button size="lg" data-testid="button-request-bulk-quote">
                Request Bulk Quote
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" data-testid="button-contact-sales">
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
