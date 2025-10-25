import { Card } from "@/components/ui/card";
import { Shield, Award, Globe, Users, Leaf, TrendingUp, Check } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const whyChooseUs = [
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Every product undergoes rigorous testing to meet international standards. Our quality control processes ensure consistency and reliability in every shipment.",
  },
  {
    icon: Award,
    title: "Industry Expertise",
    description: "Over 15 years of experience in biomass fuel distribution. Our team brings deep knowledge of global markets and logistics solutions.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Serving customers in over 40 countries with reliable shipping partnerships and comprehensive logistics support worldwide.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description: "Dedicated account managers and 24/7 customer support ensure your needs are met promptly and professionally.",
  },
];

const certifications = [
  { name: "FSC Certified", description: "Forest Stewardship Council" },
  { name: "ISO 9001", description: "Quality Management" },
  { name: "ISO 14001", description: "Environmental Management" },
  { name: "ENplus A1", description: "Pellet Quality" },
];

const faqs = [
  {
    question: "What is your minimum order quantity?",
    answer: "Our minimum order quantities vary by product. For most biomass fuels, we require a minimum of 20 tons per order. However, we're flexible and can discuss custom arrangements for regular customers or specific project needs.",
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes, we ship worldwide! We have established partnerships with major shipping companies and can arrange container shipping, bulk cargo, or specialized transport based on your location and order size. We handle all export documentation and logistics.",
  },
  {
    question: "What payment terms do you offer?",
    answer: "We offer flexible payment terms including Letter of Credit (LC), wire transfer, and net-30 terms for established customers. Payment arrangements can be discussed based on order size and customer relationship.",
  },
  {
    question: "How do you ensure product quality?",
    answer: "Every batch undergoes comprehensive laboratory testing for moisture content, ash content, BTU rating, and other key specifications. We provide certificates of analysis with each shipment and maintain strict quality control throughout our supply chain.",
  },
  {
    question: "What are your typical delivery timeframes?",
    answer: "Delivery times depend on your location and order size. Domestic orders typically ship within 5-10 business days. International orders range from 2-6 weeks depending on destination. We provide tracking information and regular updates throughout the shipping process.",
  },
  {
    question: "Can you provide custom packaging?",
    answer: "Absolutely! We offer various packaging options including bulk bags, small bags, shrink-wrapped pallets, and custom branded packaging. Our team can work with you to develop packaging solutions that meet your specific requirements.",
  },
  {
    question: "Are your products sustainably sourced?",
    answer: "Yes, sustainability is core to our operations. All our wood products come from FSC-certified forests or sustainable agricultural waste. We're committed to renewable energy and maintain strict environmental standards throughout our supply chain.",
  },
  {
    question: "Do you offer product samples?",
    answer: "Yes, we can provide samples for evaluation purposes. Contact our sales team to discuss your requirements, and we'll arrange to send representative samples of the products you're interested in.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 md:py-20 bg-card border-b border-card-border">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About Huntsville Pellets
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            Leading the biomass fuel industry with quality products, competitive pricing, and unmatched customer service since 2009.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-8 text-center">
            Our Story
          </h2>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Founded in 2009 in Huntsville, Texas, Huntsville Pellets LLC began with a simple mission: 
              to provide businesses worldwide with access to premium biomass fuels at competitive wholesale prices.
            </p>
            <p>
              What started as a local wood pellet supplier has grown into a global biomass fuel distributor 
              serving customers in over 40 countries. Our success is built on three pillars: uncompromising 
              quality, transparent pricing, and reliable logistics.
            </p>
            <p>
              Today, we've delivered over 50 million tons of biomass products, helping businesses transition 
              to renewable energy sources while maintaining cost-effectiveness. Our team of logistics experts 
              and quality control specialists ensures every shipment meets the highest standards.
            </p>
            <p>
              As we continue to grow, our commitment remains unchanged: providing our customers with the 
              best biomass fuel solutions backed by exceptional service and sustainable practices.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-20 bg-card">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-12 text-center">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyChooseUs.map((item, index) => (
              <Card key={index} className="p-8" data-testid={`why-choose-${index}`}>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section id="sustainability" className="py-16 md:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
                <Leaf className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-primary">Environmental Commitment</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
                Sustainability at Our Core
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                We believe in doing business responsibly. Our biomass products are derived from renewable 
                resources, offering a carbon-neutral alternative to fossil fuels while supporting sustainable 
                forestry practices.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-foreground block mb-1">100% Renewable Materials</span>
                    <span className="text-muted-foreground">All products sourced from sustainable, renewable resources</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-foreground block mb-1">Carbon Neutral Operations</span>
                    <span className="text-muted-foreground">Offsetting emissions through reforestation programs</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-foreground block mb-1">Certified Partnerships</span>
                    <span className="text-muted-foreground">FSC-certified suppliers and sustainable forestry partners</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-foreground block mb-1">Waste Reduction</span>
                    <span className="text-muted-foreground">Converting wood waste into valuable energy resources</span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <Card className="p-6 text-center" data-testid="stat-tons-delivered">
                <TrendingUp className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="text-4xl font-bold text-foreground mb-2" data-testid="text-stat-value-tons">50M+</div>
                <div className="text-sm text-muted-foreground" data-testid="text-stat-label-tons">Tons Delivered</div>
              </Card>
              <Card className="p-6 text-center" data-testid="stat-renewable">
                <Leaf className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="text-4xl font-bold text-foreground mb-2" data-testid="text-stat-value-renewable">100%</div>
                <div className="text-sm text-muted-foreground" data-testid="text-stat-label-renewable">Renewable</div>
              </Card>
              <Card className="p-6 text-center" data-testid="stat-countries">
                <Globe className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="text-4xl font-bold text-foreground mb-2" data-testid="text-stat-value-countries">40+</div>
                <div className="text-sm text-muted-foreground" data-testid="text-stat-label-countries">Countries</div>
              </Card>
              <Card className="p-6 text-center" data-testid="stat-customers">
                <Users className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="text-4xl font-bold text-foreground mb-2" data-testid="text-stat-value-customers">500+</div>
                <div className="text-sm text-muted-foreground" data-testid="text-stat-label-customers">Customers</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 md:py-20 bg-card">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-12 text-center">
            Certifications & Standards
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <Card key={index} className="p-6 text-center" data-testid={`certification-${index}`}>
                <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2" data-testid={`text-cert-name-${index}`}>{cert.name}</h3>
                <p className="text-sm text-muted-foreground" data-testid={`text-cert-description-${index}`}>{cert.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 md:py-20 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-card-border rounded-lg px-6"
                data-testid={`faq-${index}`}
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
