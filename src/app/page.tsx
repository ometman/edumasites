import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, Check, LayoutGrid, Paintbrush, Smartphone, Sparkles, Wind, Target, Palette, Rocket, Annoyed, PartyPopper } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between border-b">
        <Link href="#" className="flex items-center gap-2" prefetch={false}>
          <Wind className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">Obroni Sites</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="#features" className="hover:text-primary transition-all duration-300" prefetch={false}>Features</Link>
          <Link href="#how-it-works" className="hover:text-primary transition-all duration-300" prefetch={false}>How It Works</Link>
          <Link href="#testimonials" className="hover:text-primary transition-all duration-300" prefetch={false}>Testimonials</Link>
          <Link href="#pricing" className="hover:text-primary transition-all duration-300" prefetch={false}>Pricing</Link>
          <Link href="#faq" className="hover:text-primary transition-all duration-300" prefetch={false}>FAQ</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button variant="ghost">Log In</Button>
          <Button asChild className="transition-transform duration-300 hover:scale-105">
            <Link href="/dashboard">Get Started</Link>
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
                    Get Your Business Online in Ghana. Fast. Easy.
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Obroni Sites empowers Ghanaian businesses to create professional, mobile-friendly websites with zero technical skills. Start with a beautiful template, customize it, and get online today.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button size="lg" asChild className="transition-transform duration-300 hover:scale-105">
                    <Link href="/dashboard">
                      Start for Free <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
              <Image
                src="https://placehold.co/600x400.png"
                width={600}
                height={400}
                alt="Hero Image"
                data-ai-hint="website builder interface"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last shadow-lg"
              />
            </div>
          </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-4">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">The Problem</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Struggling to Get Your Business Online?</h2>
                <p className="text-muted-foreground">
                  You know you need a website, but the process seems complicated and expensive. You don't have time to learn code, and hiring a developer costs too much. You're worried about hidden costs and a lack of local support.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2"><Annoyed className="h-5 w-5 mt-1 text-destructive" /> <span>Web development is complex and time-consuming.</span></li>
                    <li className="flex items-start gap-2"><Annoyed className="h-5 w-5 mt-1 text-destructive" /> <span>Hiring professionals is expensive for a small business.</span></li>
                    <li className="flex items-start gap-2"><Annoyed className="h-5 w-5 mt-1 text-destructive" /> <span>Lack of digital skills feels like a major barrier.</span></li>
                </ul>
              </div>
               <div className="space-y-4">
                <div className="inline-block rounded-lg bg-primary/20 text-primary-foreground px-3 py-1 text-sm">The Solution</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Your All-in-One Website Solution.</h2>
                <p className="text-muted-foreground">
                  Obroni Sites is the simple, empowering answer. We provide an all-in-one platform designed specifically for Ghanaian entrepreneurs. Get a beautiful, professional website in just a few clicks, with no technical skills needed.
                </p>
                 <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2"><PartyPopper className="h-5 w-5 mt-1 text-primary" /> <span>Launch your website in minutes, not months.</span></li>
                    <li className="flex items-start gap-2"><PartyPopper className="h-5 w-5 mt-1 text-primary" /> <span>No coding required with our easy visual editor.</span></li>
                    <li className="flex items-start gap-2"><PartyPopper className="h-5 w-5 mt-1 text-primary" /> <span>Transparent pricing with hosting, domain, and local support included.</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">How It Works</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Get Your Website Live in 3 Simple Steps</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Creating your online presence has never been easier.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-3 md:gap-12 mt-12">
              <HowItWorksStep
                icon={<Target className="h-10 w-10 text-primary" />}
                step="1"
                title="Choose a Template"
                description="Select a professionally designed template that fits your business."
              />
              <HowItWorksStep
                icon={<Palette className="h-10 w-10 text-primary" />}
                step="2"
                title="Customize Your Site"
                description="Use our simple visual editor to add your text, images, and brand colors."
              />
              <HowItWorksStep
                icon={<Rocket className="h-10 w-10 text-primary" />}
                step="3"
                title="Publish &amp; Grow"
                description="Launch your website with one click and start attracting customers online."
              />
            </div>
          </div>
        </section>

        <section id="features" className="py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Everything You Need to Succeed Online</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our platform is packed with features designed specifically for the needs of Ghanaian SMEs.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-2 mt-12">
              <FeatureCard
                icon={<Paintbrush className="h-8 w-8 text-primary" />}
                title="Intuitive Visual Editor"
                description="No code, no problem. Our drag-and-drop editor makes building your website as easy as creating a presentation."
              />
              <FeatureCard
                icon={<LayoutGrid className="h-8 w-8 text-primary" />}
                title="Localized Templates"
                description="Choose from a library of beautiful templates designed for Ghanaian businesses, from fashion boutiques to consultants."
              />
              <FeatureCard
                icon={<Smartphone className="h-8 w-8 text-primary" />}
                title="Mobile Money Ready"
                description="Easily accept payments through MTN Mobile Money (MoMo), Vodafone Cash, and more with our seamless e-commerce integration."
              />
              <FeatureCard
                icon={<Sparkles className="h-8 w-8 text-primary" />}
                title="AI-Powered SEO"
                description="Get found on Google. Our AI automatically generates SEO-friendly titles and descriptions for your business."
              />
            </div>
          </div>
        </section>
        <section id="testimonials" className="py-12 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
                Loved by Ghanaian Entrepreneurs
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Hear what our customers have to say about their experience with Obroni Sites.
              </p>
            </div>
            <div className="grid w-full grid-cols-1 lg:grid-cols-2 gap-8 pt-8">
              <TestimonialCard
                quote="Obroni Sites made it so simple to get my boutique online. I had my website up and running in one afternoon, and I'm already getting new customers!"
                name="Adwoa Mensah"
                title="Owner, Adwoa's Fashion"
                avatarSrc="https://placehold.co/100x100.png"
                data-ai-hint="smiling woman"
              />
              <TestimonialCard
                quote="As a consultant, having a professional website is crucial. The AI SEO tool is a game-changer. I'm ranking higher on Google and getting more leads than ever."
                name="Kofi Annan Jr."
                title="Business Consultant"
                avatarSrc="https://placehold.co/100x100.png"
                data-ai-hint="professional man"
              />
            </div>
          </div>
        </section>
        <section id="pricing" className="py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Pricing</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Simple, Transparent Pricing. No Hidden Costs.</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Choose a plan that works for you. All plans include our core features, hosting, and local support.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
               <PricingCard
                planName="Starter"
                price="Free"
                priceDescription="For personal projects"
                features={[
                  "1 Website",
                  "AI SEO Tools",
                  "Localized Templates",
                  "Community Support",
                ]}
                buttonText="Get Started"
              />
              <PricingCard
                planName="Pro"
                price="GH₵ 50"
                priceDescription="/month"
                features={[
                  "3 Websites",
                  "AI SEO Tools",
                  "Mobile Money (MoMo) Payments",
                  "Email Support",
                ]}
                buttonText="Choose Pro"
                isFeatured={true}
              />
              <PricingCard
                planName="Business"
                price="GH₵ 150"
                priceDescription="/month"
                features={[
                  "Unlimited Websites",
                  "Custom Domain",
                  "Advanced Analytics",
                  "Priority Support",
                ]}
                buttonText="Contact Sales"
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
                  <AccordionTrigger>Can I use my own domain name?</AccordionTrigger>
                  <AccordionContent>
                    Yes, you can connect your own custom domain on our Business plan. If you don't have one, you can purchase one through us.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Do I need any technical skills?</AccordionTrigger>
                  <AccordionContent>
                    Not at all! Our platform is designed for everyone. The intuitive drag-and-drop editor makes it easy to build a beautiful website without writing a single line of code.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>How do I accept Mobile Money (MoMo) payments?</AccordionTrigger>
                  <AccordionContent>
                    On our Pro and Business plans, you can easily integrate with popular Ghanaian payment gateways to accept Mobile Money and card payments directly on your site.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                  <AccordionTrigger>What if I need help?</AccordionTrigger>
                  <AccordionContent>
                    We offer community support on our free plan, and dedicated email and priority support on our paid plans. We're a local team, here to help you succeed!
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container text-center">
             <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Ready to Build Your Online Presence?</h2>
             <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mt-4">
               Join hundreds of Ghanaian businesses thriving online with Obroni Sites.
             </p>
             <div className="mt-6">
                <Button size="lg" asChild className="transition-transform duration-300 hover:scale-105">
                    <Link href="/dashboard">
                      Start for Free <ArrowRight className="ml-2 h-4 w-4" />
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
            <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Contact</Link>
          </div>
          <div className="grid gap-1">
            <h3 className="font-semibold">Product</h3>
            <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Features</Link>
            <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Templates</Link>
            <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Pricing</Link>
          </div>
          <div className="grid gap-1">
            <h3 className="font-semibold">Resources</h3>
            <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Blog</Link>
            <Link href="#" prefetch={false} className="hover:text-primary transition-all duration-300">Support Center</Link>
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

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="grid gap-1 text-left p-4 rounded-lg hover:bg-background transition-all duration-300">
      <div className="flex items-center gap-4">
        {icon}
        <h3 className="text-xl font-bold font-headline">{title}</h3>
      </div>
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
    <Card className={cn("flex flex-col transition-all duration-300 hover:shadow-2xl hover:scale-105", isFeatured && "border-primary ring-2 ring-primary shadow-xl")}>
       <CardHeader className="text-center">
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
