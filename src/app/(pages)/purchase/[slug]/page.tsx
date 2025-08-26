"use client";

import { templates } from "@/lib/templates";
import { notFound, useRouter } from "next/navigation";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { CreditCard } from "lucide-react";
import { useState } from "react";

export default function PurchasePage({ params }: { params: { slug: string } }) {
  const router = useRouter();
  const template = templates.find((t) => t.slug === params.slug);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  if (!template) {
    notFound();
  }

  const handlePurchase = () => {
    const message = `Hello, I would like to purchase the "${template.name}" template. My name is ${name} and my email is ${email}. Please provide me with the payment details and next steps.`;
    router.push(`/contact?template=${encodeURIComponent(template.name)}&message=${encodeURIComponent(message)}`);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
        <div className="space-y-4">
          <Image
            src={template.imageUrl}
            alt={template.name}
            width={600}
            height={400}
            data-ai-hint={template.hint}
            className="w-full h-auto object-cover rounded-lg shadow-lg"
          />
          <h1 className="text-3xl font-bold font-headline">{template.name}</h1>
          <p className="text-lg text-muted-foreground">{template.category}</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Complete Your Purchase</CardTitle>
            <CardDescription>Fill in your details to begin the purchase process.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex justify-between items-baseline">
                <p className="text-lg font-semibold">Template Price:</p>
                <p className="text-2xl font-bold font-headline">GH₵ {template.price}</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="Enter your email address" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={handlePurchase} disabled={!name || !email}>
              <CreditCard className="mr-2 h-4 w-4" />
              Proceed to Purchase Inquiry
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
