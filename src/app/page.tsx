import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, Check, LayoutGrid, Palette, Rocket, Wind } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between border-b">
        <Link href="/" className="flex items-center gap-2" prefetch={false}>
          <Wind className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">Obroni Sites</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="#features" className="hover:text-primary transition-all duration-300" prefetch={false}>Features</Link>
          <Link href="/templates" className="hover:text-primary transition-all duration-300" prefetch={false}>Templates</Link>
          <Link href="/seo-tool" className="hover:text-primary transition-all duration-300" prefetch={false}>SEO Tool</Link>
          <Link href="#testimonials" className="hover:text-primary transition-all duration-300" prefetch={false}>Testimonials</Link>
          <Link href="#pricing" className="hover:text-primary transition-all duration-300" prefetch={false}>Pricing</Link>
          <Link href="/contact" className="hover:text-primary transition-all duration-300" prefetch={false}>Contact</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button asChild className="transition-transform duration-300 hover:scale-105">
            <Link href="/templates">Get Started</Link>
          </Button>
        </div>
      </header>
      <main className="flex-1">
        <section className="py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Elegant Websites for Creatives. Made Simple.
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Stand out with a professionally designed website template. Perfect for photographers, designers, and artists who want a stunning online presence without the complexity.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button size="lg" asChild className="transition-transform duration-300 hover:scale-105">
                    <Link href="/templates">
                      Browse Templates <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
              <Image
                src="https://placehold.co/600x400.png"
                width={600}
                height={400}
                alt="Hero Image"
                data-ai-hint="elegant website design"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last shadow-lg"
              />
            </div>
          </div>
        </section>
        
        <section className="py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6 text-center">
            <div className="space-y-3">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">The Problem</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Struggling to Get Your Business Online?</h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                  You know you need a professional website to attract customers, but the cost, time, and technical skills required feel overwhelming. You're not alone. Many Ghanaian entrepreneurs face the same challenge.
                </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-2 items-start">
              <div className="text-left p-6 rounded-lg border bg-background/50">
                  <h3 className="text-xl font-bold mb-2">The Solution: Your Website, Simplified</h3>
                  <p className="text-muted-foreground">Obroni Sites provides beautiful, ready-to-use website templates specifically for Ghanaian businesses. We handle the technical setup, so you can focus on what you do best—running your business. Get a stunning, professional website in days, not months, at a fraction of the cost.</p>
              </div>
               <div className="text-left p-6 rounded-lg border bg-background/50">
                  <h3 className="text-xl font-bold mb-2">Accept Payments with Ease</h3>
                  <p className="text-muted-foreground">Start selling online and accept payments seamlessly. Our websites come with Mobile Money (MoMo) integration, allowing your customers to pay with their preferred method. It's simple, secure, and built for the Ghanaian market.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">How It Works</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Launch Your Stunning Site in 3 Steps</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We've streamlined the process to get you online beautifully, and fast.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-3 md:gap-12 mt-12">
              <HowItWorksStep
                icon={<LayoutGrid className="h-10 w-10 text-primary" />}
                step="1"
                title="Choose Your Template"
                description="Select a design that perfectly captures your brand and aesthetic."
              />
              <HowItWorksStep
                icon={<Palette className="h-10 w-10 text-primary" />}
                step="2"
                title="We Set It Up For You"
                description="We'll install the template and help you add your content and branding."
              />
              <HowItWorksStep
                icon={<Rocket className="h-10 w-10 text-primary" />}
                step="3"
                title="Launch &amp; Grow"
                description="Go live with your new professional website and attract your dream clients."
              />
            </div>
          </div>
        </section>
        
        <section id="features" className="py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Designed for Excellence</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Every template is crafted with the features you need to succeed.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-2 mt-12">
              <FeatureCard
                title="Stunning, Modern Designs"
                description="Our templates are professionally designed to be visually striking and timeless, ensuring your work is the star."
              />
              <FeatureCard
                title="Fully Customizable"
                description="Easily change colors, fonts, and layouts to match your unique brand identity."
              />
              <FeatureCard
                title="Mobile-First & Responsive"
                description="Your portfolio will look flawless on any device, from desktop monitors to smartphones."
              />
              <FeatureCard
                title="SEO-Optimized"
                description="Built with best practices to help you rank higher on search engines and attract more visitors."
              />
            </div>
          </div>
        </section>

        <section id="templates" className="py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                 <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Find Your Perfect Design</h2>
                 <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                   Browse our curated collection of premium website templates.
                 </p>
              </div>
              <div className="mt-6">
                <Button size="lg" asChild className="transition-transform duration-300 hover:scale-105">
                    <Link href="/templates">
                      Explore All Templates <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
                Trusted by Creatives Like You
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Hear what our customers have to say about their experience.
              </p>
            </div>
            <div className="grid w-full grid-cols-1 lg:grid-cols-2 gap-8 pt-8">
              <TestimonialCard
                quote="The process was unbelievably simple, and the final result is a website that I'm truly proud of. The support team was fantastic."
                name="Ama Serwaa"
                title="Photographer"
                avatarSrc="https://placehold.co/100x100.png"
                data-ai-hint="smiling woman"
              />
              <TestimonialCard
                quote="I wanted a high-end look without the high-end price tag. Obroni Sites delivered exactly that. My new portfolio site has already brought in new clients."
                name="Kojo Mensah"
                title="Graphic Designer"
                avatarSrc="https://placehold.co/100x100.png"
                data-ai-hint="professional man"
              />
            </div>
          </div>
        </section>
        
        <section id="faq" className="py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Frequently Asked Questions</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Have questions? We have answers.
                </p>
              </div>
            </div>
            <div className="mx-auto max-w-3xl w-full mt-12">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>What does 'no coding required' really mean?</AccordionTrigger>
                  <AccordionContent>
                    It means you don't need to write a single line of code. Simply choose a template, provide your content (text and images), and we handle the rest. We build and launch the site for you.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Can I use my own domain name?</AccordionTrigger>
                  <AccordionContent>
                    Yes, absolutely! You can connect your own custom domain to your new website. We can guide you through the process if you need help.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>What kind of support do you offer?</AccordionTrigger>
                  <AccordionContent>
                    We offer dedicated local support via email and chat. Our team is based in Ghana and is ready to assist you with any questions or issues you may have.
                  </AccordionContent>
                </AccordionItem>
                 <AccordionItem value="item-4">
                  <AccordionTrigger>How long does it take to get my website live?</AccordionTrigger>
                  <AccordionContent>
                    Once you've chosen your template and provided your content, we typically have your website live within 3-5 business days. It's that fast!
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>

        <section id="pricing" className="py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Pricing</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Simple, One-Time Pricing.</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Invest in your online presence. One payment, lifetime ownership.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-2 mt-12 justify-center">
               <PricingCard
                planName="Template"
                price="GH₵ 800"
                priceDescription="One-time payment"
                features={[
                  "Your Choice of Template",
                  "Lifetime Ownership",
                  "1 Year of Hosting Included",
                  "Basic Setup Support",
                ]}
                buttonText="Get Started"
              />
              <PricingCard
                planName="Template + Support"
                price="GH₵ 1,500"
                priceDescription="One-time payment"
                features={[
                  "Everything in Template, plus:",
                  "Priority Email & Chat Support",
                  "Content Integration Assistance",
                  "Annual Website Health Check",
                ]}
                buttonText="Choose Pro Support"
                isFeatured={true}
              />
            </div>
          </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32">
          <div className="container text-center">
             <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Ready to Elevate Your Brand?</h2>
             <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mt-4">
               Find the perfect template to showcase your work and grow your business.
             </p>
             <div className="mt-6">
                <Button size="lg" asChild className="transition-transform duration-300 hover:scale-105">
                    <Link href="/templates">
                      Browse Templates <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
             </div>
          </div>
        </section>
      </main>
      <footer className="bg-background p-6 md:py-12 w-full border-t">
        <div className="container max-w-7xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-sm">
          <div className="grid gap-1">
            <h3 className="font-semibold">Company</h3>
            <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">About Us</Link>
            <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Our Team</Link>
            <Link href="/contact" prefetch={false} className="hover:text-primary transition-all duration-300">Contact</Link>
          </div>
          <div className="grid gap-1">
            <h3 className="font-semibold">Product</h3>
            <Link href="#features" prefetch={false} className="hover:text-primary transition-all duration-300">Features</Link>
            <Link href="/templates" prefetch={false} className="hover:text-primary transition-all duration-300">Templates</Link>
            <Link href="#pricing" prefetch={false} className="hover:text-primary transition-all duration-300">Pricing</Link>
          </div>
          <div className="grid gap-1">
            <h3 className="font-semibold">Resources</h3>
            <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Blog</Link>
            <Link href="/seo-tool" prefetch={false} className="hover:text-primary transition-all duration-300">SEO Tool</Link>
            <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Community</Link>
          </div>
          <div className="grid gap-1">
            <h3 className="font-semibold">Legal</h3>
            <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Terms of Service</Link>
            <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Privacy Policy</Link>
          </div>
          <div className="grid gap-1">
            <h3 className="font-semibold">Connect</h3>
            <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Facebook</Link>
            <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Instagram</Link>
            <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Twitter</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function HowItWorksStep({ icon, step, title, description }: { icon: React.ReactNode; step: string, title: string; description: string }) {
  return (
    <div className="grid gap-4 text-center relative group">
      <div className="flex justify-center items-center">
        <div className="absolute top-5 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-secondary rounded-full h-16 w-16 flex items-center justify-center font-bold text-2xl text-primary/20">{step}</div>
        <div className="relative z-10 bg-background rounded-full p-4 border shadow-sm transition-transform duration-300 group-hover:scale-110">
          {icon}
        </div>
      </div>
      <div className="grid gap-1">
        <h3 className="text-xl font-bold font-headline">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="grid gap-1 text-left p-4 rounded-lg hover:bg-background transition-all duration-300">
      <h3 className="text-xl font-bold font-headline">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

function TestimonialCard({ quote, name, title, avatarSrc, 'data-ai-hint': dataAiHint }: { quote: string; name: string; title: string; avatarSrc: string; "data-ai-hint": string; }) {
  return (
    <Card className="transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardContent className="p-6">
        <blockquote className="text-lg font-semibold leading-snug">
          “{quote}”
        </blockquote>
        <div className="flex items-center gap-4 mt-4">
          <Avatar>
            <AvatarImage src={avatarSrc} data-ai-hint={dataAiHint} />
            <AvatarFallback>{name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{name}</p>
            <p className="text-sm text-muted-foreground">{title}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function PricingCard({ planName, price, priceDescription, features, buttonText, isFeatured = false }: { planName: string; price: string; priceDescription: string; features: string[]; buttonText: string; isFeatured?: boolean; }) {
  return (
    <Card className={cn("flex flex-col w-full max-w-sm transition-all duration-300 hover:shadow-2xl hover:scale-105", isFeatured && "border-primary ring-2 ring-primary shadow-xl")}>
       <CardHeader>
        <CardTitle className="text-2xl font-bold font-headline">{planName}</CardTitle>
        <p className="text-4xl font-extrabold">{price}</p>
        <p className="text-muted-foreground">{priceDescription}</p>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between">
        <ul className="space-y-3 mb-6">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-2">
              <Check className="h-5 w-5 text-primary" />
              <span className="text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
        <Button className="w-full transition-transform duration-300 hover:scale-105" variant={isFeatured ? 'default' : 'outline'}>{buttonText}</Button>
      </CardContent>
    </Card>
  );
}
