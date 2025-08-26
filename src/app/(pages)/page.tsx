import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  LayoutGrid,
  Palette,
  Rocket,
} from 'lucide-react';
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-poppins',
});

function HowItWorksStep({
  icon,
  step,
  title,
  description,
}: {
  icon: React.ReactNode;
  step: string;
  title: string;
  description: string;
}) {
  return (
    <div className="grid gap-4 text-center relative group">
      <div className="flex justify-center items-center">
        <div className="absolute top-5 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-secondary rounded-full h-16 w-16 flex items-center justify-center font-bold text-2xl text-primary/20">
          {step}
        </div>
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

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="grid gap-1 text-left p-4 rounded-lg hover:bg-background transition-all duration-300">
      <h3 className="text-xl font-bold font-headline">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

function TestimonialCard({
  quote,
  name,
  title,
  avatarSrc,
  ...props
}: {
  quote: string;
  name: string;
  title: string;
  avatarSrc: string;
  [key: string]: any;
}) {
  return (
    <Card
      className="transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
      {...props}
    >
      <CardContent className="p-6">
        <blockquote className="text-lg font-semibold leading-snug">
          “{quote}”
        </blockquote>
        <div className="flex items-center gap-4 mt-4">
          <Avatar>
            <AvatarImage
              src={avatarSrc}
              alt={`${name}'s avatar`}
              data-ai-hint={props['data-ai-hint']}
            />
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

function PricingCard({
  planName,
  price,
  priceDescription,
  features,
  buttonText,
  isFeatured = false,
}: {
  planName: string;
  price: string;
  priceDescription: string;
  features: string[];
  buttonText: string;
  isFeatured?: boolean;
}) {
  return (
    <Card
      className={`flex flex-col ${isFeatured ? 'border-primary shadow-lg' : ''}`}
    >
      <CardHeader className="p-6">
        <CardTitle className="text-xl font-bold font-headline">{planName}</CardTitle>
        <p className="text-4xl font-bold">{price}</p>
        <p className="text-muted-foreground">{priceDescription}</p>
      </CardHeader>
      <CardContent className="flex-1 p-6 grid gap-4">
        <ul className="grid gap-2 text-muted-foreground">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-primary" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <div className="p-6">
        <Button
          size="lg"
          className="w-full transition-transform duration-300 hover:scale-105"
          variant={isFeatured ? 'default' : 'outline'}
        >
          {buttonText}
        </Button>
      </div>
    </Card>
  );
}

function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

import { CardHeader, CardTitle } from '@/components/ui/card';
export default function Home() {
  return (
    <>
      <section className="py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className={`${poppins.variable} text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline`}>
                  Elegant Websites for Creatives. Made Simple.
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Stand out with a professionally designed website template.
                  Perfect for photographers, designers, and artists who want a
                  stunning online presence without the complexity.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button
                  size="lg"
                  asChild
                  className="transition-transform duration-300 hover:scale-105"
                >
                  <Link href="/templates">
                    Browse Templates <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <Image
              src="https://picsum.photos/600/400"
              width={600}
              height={400}
              alt="Hero Image"
              data-ai-hint="elegant website design"
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last shadow-lg"
            />
          </div>
        </div>
      </section>

      <section id="problem" className="py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
                The Problem
              </div>
              <h2 className="mt-4 text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
                Struggling to Get Your Business Online in Ghana?
              </h2>
              <p className="mt-4 max-w-3xl text-muted-foreground md:text-xl/relaxed">
                Many Ghanaian entrepreneurs find it complex and costly to
                create a professional website. Technical hurdles, unclear
                pricing, and a lack of local payment options like Mobile Money
                (MoMo) make it difficult to establish a strong online presence.
              </p>
            </div>
            <div>
              <div className="inline-block rounded-lg bg-primary text-primary-foreground px-3 py-1 text-sm">
                The Solution
              </div>
              <h2 className="mt-4 text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
                Your Professional Website, Simplified.
              </h2>
              <p className="mt-4 max-w-3xl text-muted-foreground md:text-xl/relaxed">
                Adwuma Sites provides beautiful, ready-to-use website templates
                designed for Ghanaian businesses. We handle the technical side,
                offer clear, one-time pricing, and integrate essential local
                tools like MoMo, so you can focus on what you do best—running
                your business.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
                How It Works
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                Launch Your Stunning Site in 3 Steps
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We've streamlined the process to get you online beautifully, and
                fast.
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
              title="Launch & Grow"
              description="Go live with your new professional website and attract your dream clients."
            />
          </div>
        </div>
      </section>

      <section id="features" className="py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
                Key Features
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                Designed for Excellence
              </h2>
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
      
      <section id="testimonials" className="py-12 md:py-24 lg:py-32">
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
              avatarSrc="https://picsum.photos/100/100?random=7"
              data-ai-hint="smiling woman"
            />
            <TestimonialCard
              quote="I wanted a high-end look without the high-end price tag. Adwuma Sites delivered exactly that. My new portfolio site has already brought in new clients."
              name="Kojo Mensah"
              title="Graphic Designer"
              avatarSrc="https://picsum.photos/100/100?random=8"
              data-ai-hint="professional man"
            />
          </div>
        </div>
      </section>

      <section id="pricing" className="py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
                Pricing
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                Clear, Transparent Pricing.
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Choose a beautiful template and get online with a simple one-time payment. No hidden fees.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 mt-12 justify-center">
            <PricingCard
              planName="Template License"
              price="GH₵ 1,200"
              priceDescription="One-time payment"
              features={[
                'Your Choice of Premium Template',
                'Lifetime Ownership of the Design',
                'Full Setup & Content Integration',
                '1 Year of Free Hosting & Domain',
              ]}
              buttonText="Browse Templates"
            />
            <PricingCard
              planName="Support & Maintenance"
              price="GH₵ 500"
              priceDescription="Per year (optional)"
              features={[
                'Priority Email & Chat Support',
                'Annual Website Health Check',
                'Software Updates & Security',
                'Minor Content Updates',
              ]}
              buttonText="Add Support"
              isFeatured={true}
            />
          </div>
        </div>
      </section>

      <section id="faq" className="py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6 max-w-4xl mx-auto">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                Frequently Asked Questions
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Have questions? We've got answers.
              </p>
            </div>
          </div>
          <div className="mt-12">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>What do I get when I purchase a template?</AccordionTrigger>
                <AccordionContent>
                  You receive the complete website template files, lifetime ownership, and one year of free hosting. We also provide basic setup support to get you started.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Can I customize the template?</AccordionTrigger>
                <AccordionContent>
                  Yes! The templates are fully customizable. You can easily change colors, fonts, and layouts to match your brand. If you need help, our support packages offer content integration assistance.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Do I need to know how to code?</AccordionTrigger>
                <AccordionContent>
                  Not at all. Our service is designed for everyone, regardless of technical skill. We handle the technical setup, so you can focus on your content and business.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger>What is Mobile Money (MoMo) integration?</AccordionTrigger>
                <AccordionContent>
                  We can help you integrate popular Ghanaian payment gateways that support Mobile Money, allowing you to easily accept payments from your customers directly on your website.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 lg:py-32">
        <div className="container text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            Ready to Elevate Your Brand?
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mt-4">
            Find the perfect template to showcase your work and grow your
            business.
          </p>
          <div className="mt-6">
            <Button
              size="lg"
              asChild
              className="transition-transform duration-300 hover:scale-105"
            >
              <Link href="/templates">
                Browse Templates <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
