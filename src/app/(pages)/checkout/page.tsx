"use client";

import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { CreditCard, ShoppingCart } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null; // Or a loading spinner
  }

  const handlePurchaseInquiry = () => {
    const templateNames = cartItems.map(item => item.name).join(', ');
    const total = getCartTotal();
    const message = `Hello, I would like to purchase the following templates: ${templateNames}. The total price is GH₵ ${total}. My name is ${name} and my email is ${email}. Please provide me with the payment details and next steps.`;
    
    clearCart();
    
    router.push(`/contact?message=${encodeURIComponent(message)}`);
  };

  if (cartItems.length === 0) {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
            <div className="flex flex-col items-center justify-center text-center space-y-4">
                <ShoppingCart className="h-16 w-16 text-muted-foreground" />
                <h1 className="text-3xl font-bold font-headline">Your Cart is Empty</h1>
                <p className="text-muted-foreground">You haven't added any templates to your cart yet.</p>
                <Button asChild>
                    <Link href="/templates">Browse Templates</Link>
                </Button>
            </div>
        </div>
    )
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
        <div className="space-y-6">
            <h1 className="text-3xl font-bold font-headline">Your Order</h1>
            <Card>
                <CardContent className="p-4 space-y-4">
                    {cartItems.map((item) => (
                        <div key={item.slug} className="flex items-center gap-4">
                            <Image src={item.imageUrl} alt={item.name} width={80} height={80} className="rounded-md object-cover" />
                            <div className="flex-1">
                                <p className="font-semibold">{item.name}</p>
                                <p className="text-sm text-muted-foreground">{item.category}</p>
                            </div>
                            <p className="font-semibold">GH₵ {item.price}</p>
                        </div>
                    ))}
                    <Separator />
                    <div className="flex justify-between items-center text-lg font-bold">
                        <p>Total</p>
                        <p>GH₵ {getCartTotal()}</p>
                    </div>
                </CardContent>
            </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Complete Your Purchase</CardTitle>
            <CardDescription>
              Fill in your details to begin the purchase process. We'll email you with payment information.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <Button
              className="w-full"
              onClick={handlePurchaseInquiry}
              disabled={!name || !email || cartItems.length === 0}
            >
              <CreditCard className="mr-2 h-4 w-4" />
              Proceed to Purchase Inquiry
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
